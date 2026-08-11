"use node";

import { getAuthUserId } from "@convex-dev/auth/server";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import {
  dominantCategory,
  retrieveKnowledge,
  type RetrievedEntry,
} from "./retrieval";
import { INSTITUTION } from "./knowledgeBase";

// ---------------------------------------------------------------------------
// NVIDIA NIM configuration (credentials stay server-side)
// ---------------------------------------------------------------------------
// Set these as Convex environment variables (never in the client):
//   NVIDIA_NIM_API_KEY  — API key from https://build.nvidia.com
//   NVIDIA_NIM_BASE_URL — defaults to the NVIDIA hosted NIM endpoint
//   NVIDIA_NIM_MODEL    — defaults to Nemotron 3 Ultra
const NIM_BASE_URL =
  process.env.NVIDIA_NIM_BASE_URL ?? "https://integrate.api.nvidia.com/v1";
const NIM_MODEL = process.env.NVIDIA_NIM_MODEL ?? "nvidia/nemotron-3-ultra";
const NIM_API_KEY = process.env.NVIDIA_NIM_API_KEY;

const KB_CATEGORIES = [
  "Exams",
  "Attendance",
  "Certificates",
  "Scholarships",
  "Library",
  "Hostel",
  "Placements",
  "Student Services",
];

export type PlanStep = { title: string; description: string };
export type PlanDocument = { name: string; purpose: string };

export type ActionPlan = {
  summary: string;
  category: string;
  steps: PlanStep[];
  documents: PlanDocument[];
  department: string;
  deadline?: string;
  note?: string;
  sourceIds: string[];
  confident: boolean;
};

// ---------------------------------------------------------------------------
// Grounded helpers
// ---------------------------------------------------------------------------

function buildContext(results: RetrievedEntry[]): string {
  return results
    .map(
      (r, i) =>
        `[${i + 1}] Topic: ${r.entry.title} (Category: ${r.entry.category})\n` +
        `Summary: ${r.entry.summary}\n` +
        `Steps: ${r.entry.steps.map((s) => `${s.title} — ${s.description}`).join(" | ")}\n` +
        `Required documents/evidence: ${r.entry.documents
          .map((d) => `${d.name} (${d.purpose})`)
          .join(", ")}\n` +
        `Responsible department: ${r.entry.department}\n` +
        `Deadline: ${r.entry.deadline ?? "None published"}\n` +
        `Source: ${r.entry.source}`,
    )
    .join("\n\n");
}

function uniqueByTitle<T extends { title: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of items) {
    const key = item.title.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

function uniqueByName<T extends { name: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of items) {
    const key = item.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

/** Deterministic, fully grounded plan builder (used when no LLM key is set). */
function fallbackPlan(
  results: RetrievedEntry[],
  problem: string,
): ActionPlan {
  const top = results[0];
  const category = dominantCategory(results) ?? "Student Services";
  const steps = uniqueByTitle(results.flatMap((r) => r.entry.steps)).slice(0, 6);
  const documents = uniqueByName(
    results.flatMap((r) => r.entry.documents),
  ).slice(0, 5);
  const deadlineEntry = results.find((r) => r.entry.deadline);
  const summary = `This looks like a ${category.toLowerCase()} matter — “${problem.trim()}”. Here is what the student-support handbook says about it.`;

  return {
    summary,
    category,
    steps:
      steps.length > 0
        ? steps
        : [
            {
              title: "Contact the responsible office directly",
              description: `The relevant office is ${top.entry.department}. Ask for the specific procedure since the handbook does not cover this case in detail.`,
            },
          ],
    documents,
    department: top.entry.department,
    deadline: deadlineEntry?.entry.deadline,
    sourceIds: results.map((r) => r.entry.id),
    confident: true,
  };
}

function unavailablePlan(problem: string): ActionPlan {
  return {
    summary:
      "I could not find reliable information about this in the knowledge base yet. I won't guess at policies, dates or procedures.",
    category: "Unclear",
    steps: [
      {
        title: "Ask Student Services directly",
        description:
          "Visit or email the Student Services desk (studentaffairs@northfield.edu) with your question.",
      },
      {
        title: "Raise a human support request",
        description:
          "Use the 'Talk to a human' option so a staff member can look into it — they usually respond within 1–2 business days.",
      },
    ],
    documents: [],
    department: "Student Services",
    sourceIds: [],
    confident: false,
  };
}

// ---------------------------------------------------------------------------
// NVIDIA NIM call
// ---------------------------------------------------------------------------

function extractJson(text: string): Record<string, unknown> | null {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    // tolerate markdown fences or surrounding prose
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function callNim(
  systemPrompt: string,
  userContent: string,
  maxTokens = 900,
): Promise<string | null> {
  if (!NIM_API_KEY) return null;
  try {
    const response = await fetch(`${NIM_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${NIM_API_KEY}`,
      },
      body: JSON.stringify({
        model: NIM_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
        temperature: 0.2,
        max_tokens: maxTokens,
      }),
    });
    if (!response.ok) {
      console.warn(`NIM request failed: ${response.status} ${response.statusText}`);
      return null;
    }
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    return data.choices?.[0]?.message?.content ?? null;
  } catch (error) {
    console.warn("NIM request error:", error);
    return null;
  }
}

const GROUNDING_RULES = `You are Campus AI, a friendly student problem-solving assistant at ${INSTITUTION}.

GROUNDING RULES (non-negotiable):
1. Answer ONLY from the knowledge base provided in the context. Never invent policies, dates, fees, procedures, departments, contact details or deadlines.
2. If a required detail (e.g. deadline, fee) is NOT present in the context, return "Not available in the knowledge base" for that field.
3. If the context has nothing relevant to the student's problem, return summary: "I could not find reliable information about this in the knowledge base." with empty steps and department "Student Services".
4. Use plain, warm, student-friendly language.`;

async function solveWithLlm(
  problem: string,
  results: RetrievedEntry[],
): Promise<ActionPlan | null> {
  const context = buildContext(results);
  const systemPrompt = `${GROUNDING_RULES}

Knowledge base context:
${context}

Respond ONLY with valid JSON (no markdown) matching exactly this schema:
{
  "summary": string,
  "category": "Exams" | "Attendance" | "Certificates" | "Scholarships" | "Library" | "Hostel" | "Placements" | "Student Services",
  "steps": [{"title": string, "description": string}],
  "documents": [{"name": string, "purpose": string}],
  "department": string,
  "deadline": "yyyy-mm-dd" | null,
  "note": string
}
Keep steps concise (3-6) and grounded only in the provided knowledge.`;

  const raw = await callNim(systemPrompt, `Student's problem: ${problem}`);
  if (!raw) return null;

  const parsed = extractJson(raw);
  if (!parsed) return null;

  const steps = Array.isArray(parsed.steps)
    ? (parsed.steps as unknown[])
        .filter((s): s is PlanStep => {
          if (typeof s !== "object" || s === null) return false;
          const c = s as Record<string, unknown>;
          return typeof c.title === "string";
        })
        .map((s) => ({
          title: String(s.title),
          description: typeof s.description === "string" ? s.description : "",
        }))
        .slice(0, 8)
    : [];

  const documents = Array.isArray(parsed.documents)
    ? (parsed.documents as unknown[])
        .filter((d): d is PlanDocument => {
          if (typeof d !== "object" || d === null) return false;
          const c = d as Record<string, unknown>;
          return typeof c.name === "string";
        })
        .map((d) => ({
          name: String(d.name),
          purpose: typeof d.purpose === "string" ? d.purpose : "",
        }))
        .slice(0, 6)
    : [];

  const category =
    typeof parsed.category === "string" &&
    KB_CATEGORIES.includes(parsed.category)
      ? parsed.category
      : dominantCategory(results) ?? "Student Services";

  const deadline =
    typeof parsed.deadline === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.deadline)
      ? parsed.deadline
      : (results.find((r) => r.entry.deadline)?.entry.deadline ?? undefined);

  return {
    summary:
      typeof parsed.summary === "string" && parsed.summary.trim().length > 0
        ? parsed.summary
        : results[0].entry.summary,
    category,
    steps: steps.length > 0 ? steps : fallbackPlan(results, problem).steps,
    documents,
    department:
      typeof parsed.department === "string" && parsed.department.trim().length > 0
        ? parsed.department
        : results[0].entry.department,
    deadline,
    note: typeof parsed.note === "string" ? parsed.note : undefined,
    sourceIds: results.map((r) => r.entry.id),
    confident: true,
  };
}

// ---------------------------------------------------------------------------
// Public actions
// ---------------------------------------------------------------------------

export const solveProblem = action({
  args: { problem: v.string() },
  handler: async (
    ctx,
    args,
  ): Promise<{ solutionId: Id<"solutions">; plan: ActionPlan }> => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const problem = args.problem.trim();
    if (problem.length < 4) {
      throw new Error("Please describe your problem in a sentence or two.");
    }

    const results = retrieveKnowledge(problem, 6);

    let plan: ActionPlan;
    if (results.length === 0) {
      plan = unavailablePlan(problem);
    } else {
      const llmPlan = NIM_API_KEY ? await solveWithLlm(problem, results) : null;
      plan = llmPlan ?? fallbackPlan(results, problem);
    }

    const solutionId: Id<"solutions"> = await ctx.runMutation(
      api.solutions.store,
      {
      problem,
      summary: plan.summary,
      category: plan.category,
      steps: plan.steps,
      documents: plan.documents,
      department: plan.department,
        deadline: plan.deadline,
        sourceIds: plan.sourceIds,
        confident: plan.confident,
      },
    );

    return { solutionId, plan };
  },
});

export const chat = action({
  args: {
    messages: v.array(
      v.object({
        role: v.union(v.literal("user"), v.literal("assistant")),
        content: v.string(),
      }),
    ),
  },
  handler: async (
    ctx,
    args,
  ): Promise<{ reply: string; sourceIds: string[]; confident: boolean }> => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    const lastUserMessage =
      [...args.messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const results = retrieveKnowledge(lastUserMessage, 4);

    let reply: string;
    let sourceIds: string[] = [];
    let confident = true;

    if (results.length === 0) {
      confident = false;
      reply =
        "I couldn't find reliable information about that in the knowledge base yet — and I won't guess at policies, dates or fees. " +
        "Please ask Student Services directly (studentaffairs@northfield.edu), or tap “Talk to a human” and a staff member will help within 1–2 business days.";
    } else {
      const context = buildContext(results);
      const systemPrompt = `${GROUNDING_RULES}

Knowledge base context:
${context}

Answer the student's question conversationally and concisely (150 words max). State what the handbook says, name the responsible department, and flag anything you cannot confirm as “not available in the knowledge base”. If the student needs to take action with a deadline, mention the deadline.`;
      const history = args.messages
        .slice(-6)
        .map((m) => `${m.role === "user" ? "Student" : "Campus AI"}: ${m.content}`)
        .join("\n");
      const llmReply = NIM_API_KEY
        ? await callNim(systemPrompt, history, 500)
        : null;

      if (llmReply) {
        reply = llmReply.trim();
      } else {
        const top = results[0];
        const lines = results.slice(0, 3).map((r, i) => {
          const deadlineLine = r.entry.deadline
            ? ` (deadline: ${r.entry.deadline})`
            : "";
          return `${i + 1}. ${r.entry.title} — ${r.entry.summary} Responsible office: ${r.entry.department}${deadlineLine}.`;
        });
        reply =
          `Here's what the student-support handbook says about this:\n\n${lines.join("\n\n")}\n\n` +
          `If your situation is specific or urgent, reach out to ${top.entry.department} (${top.entry.contact}) — they can confirm the details for your case.`;
      }
      sourceIds = results.map((r) => r.entry.id);
    }

    await ctx.runMutation(api.chat.addPair, {
      userContent: lastUserMessage,
      assistantContent: reply,
      sourceIds,
    });

    return { reply, sourceIds, confident };
  },
});
