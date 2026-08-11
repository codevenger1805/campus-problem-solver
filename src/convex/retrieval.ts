import { KNOWLEDGE_BASE, type KnowledgeEntry } from "./knowledgeBase";

export type RetrievedEntry = {
  entry: KnowledgeEntry;
  score: number;
};

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "have",
  "has",
  "had",
  "was",
  "were",
  "are",
  "can",
  "you",
  "your",
  "my",
  "me",
  "to",
  "of",
  "in",
  "on",
  "at",
  "is",
  "it",
  "i",
  "a",
  "an",
  "do",
  "does",
  "did",
  "how",
  "what",
  "when",
  "where",
  "who",
  "why",
  "not",
  "no",
  "but",
  "if",
  "please",
  "help",
  "need",
  "want",
  "about",
  "this",
  "that",
  "will",
  "would",
  "should",
  "could",
  "there",
  "them",
  "they",
  "we",
  "our",
  "get",
  "got",
  "make",
  "taking",
  "take",
  "been",
  "being",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9%.\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

/** Score a problem text against a knowledge entry. */
function scoreEntry(entry: KnowledgeEntry, tokens: string[]): number {
  let score = 0;
  const title = entry.title.toLowerCase();
  const summary = entry.summary.toLowerCase();
  const factsText = entry.steps
    .map((s) => `${s.title} ${s.description}`)
    .join(" ")
    .toLowerCase();
  const docText = entry.documents
    .map((d) => `${d.name} ${d.purpose}`)
    .join(" ")
    .toLowerCase();

  for (const token of tokens) {
    if (entry.keywords.some((k) => k.includes(token))) score += 4;
    if (title.includes(token)) score += 3;
    if (summary.includes(token)) score += 2;
    if (factsText.includes(token)) score += 1;
    if (docText.includes(token)) score += 1;
  }

  // Boost when several tokens match (keeps multi-topic problems focused)
  const matchedTokens = tokens.filter(
    (t) =>
      entry.keywords.some((k) => k.includes(t)) ||
      title.includes(t) ||
      summary.includes(t) ||
      factsText.includes(t),
  ).length;
  if (matchedTokens >= 3) score += 3;
  if (matchedTokens >= 5) score += 3;

  return score;
}

/**
 * Retrieve the most relevant knowledge entries for a problem statement.
 * Returns entries with a positive score, best first. An empty result means
 * the knowledge base has nothing reliable to say about the problem.
 */
export function retrieveKnowledge(problem: string, limit = 6): RetrievedEntry[] {
  const tokens = tokenize(problem);
  if (tokens.length === 0) return [];

  return KNOWLEDGE_BASE.map((entry) => ({
    entry,
    score: scoreEntry(entry, tokens),
  }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** Highest-scoring category across retrieved entries, if any. */
export function dominantCategory(results: RetrievedEntry[]): string | undefined {
  if (results.length === 0) return undefined;
  const counts = new Map<string, number>();
  for (const r of results) {
    counts.set(r.entry.category, (counts.get(r.entry.category) ?? 0) + r.score);
  }
  let best: string | undefined;
  let bestScore = 0;
  for (const [category, score] of counts) {
    if (score > bestScore) {
      best = category;
      bestScore = score;
    }
  }
  return best;
}
