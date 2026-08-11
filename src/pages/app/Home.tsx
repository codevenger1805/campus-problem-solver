import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { CategoryChip, CategoryTile, ClayCard, formatDateTime } from "@/components/clay";
import { EscalateDialog } from "@/components/EscalateDialog";
import { SourcesList } from "@/components/SourcesList";
import { useAuth } from "@/hooks/use-auth";
import { categoryTheme } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { useAction, useMutation, useQuery } from "convex/react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  FileText,
  Loader2,
  MessageSquareText,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  UserRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Plan = {
  summary: string;
  category: string;
  steps: { title: string; description: string }[];
  documents: { name: string; purpose: string }[];
  department: string;
  deadline?: string;
  note?: string;
  sourceIds: string[];
  confident: boolean;
};

type SolutionView = { solutionId: Id<"solutions">; plan: Plan };

const EXAMPLES = [
  "Lost my exam hall ticket, exams start next week",
  "My attendance is below 75% and I'm at risk of detention",
  "Two of my exams are on the same day",
  "How do I apply for the merit scholarship?",
  "I need a bonafide certificate for a bank loan",
  "I have one backlog — can I still register for placements?",
];

const SOLVING_PHASES = [
  "Reading your problem…",
  "Searching the student-support handbook…",
  "Checking deadlines and required documents…",
  "Preparing your grounded action plan…",
];

function SolveComposer({
  problem,
  setProblem,
  solving,
  phase,
  onSolve,
  onExample,
}: {
  problem: string;
  setProblem: (v: string) => void;
  solving: boolean;
  phase: number;
  onSolve: () => void;
  onExample: (v: string) => void;
}) {
  return (
    <ClayCard className="p-5 sm:p-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-charcoal-soft/70">
        <Sparkles className="size-3.5" />
        Describe your problem
      </div>
      <Textarea
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="e.g. I lost my hall ticket and the exam is on Friday. What do I need to do and who do I contact?"
        rows={4}
        className="mt-4 resize-none rounded-2xl border-charcoal/15 bg-ivory text-[15px] leading-relaxed shadow-clay-inner focus-visible:border-terracotta focus-visible:ring-terracotta/20"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.slice(0, 4).map((ex) => (
          <button
            key={ex}
            type="button"
            disabled={solving}
            onClick={() => onExample(ex)}
            className="clay-press rounded-full border border-charcoal/15 bg-cream px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:border-charcoal/30 hover:text-charcoal disabled:opacity-50"
          >
            {ex}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-charcoal-soft/80">
          Answers are grounded in the student-support handbook — no invented
          policies or dates.
        </p>
        <Button
          size="lg"
          onClick={onSolve}
          disabled={solving || problem.trim().length < 4}
          className="clay-press shrink-0 rounded-2xl bg-charcoal px-6 text-ivory shadow-clay-btn hover:bg-charcoal/90"
        >
          {solving ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Solving…
            </>
          ) : (
            <>
              Solve my problem
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </div>
      {solving && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-cream/70 px-4 py-3">
          <span className="flex gap-1">
            {SOLVING_PHASES.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "size-1.5 rounded-full bg-terracotta transition-opacity",
                  i === phase ? "opacity-100" : "opacity-25",
                )}
              />
            ))}
          </span>
          <p className="text-sm font-medium text-charcoal-soft">
            {SOLVING_PHASES[phase]}
          </p>
        </div>
      )}
    </ClayCard>
  );
}

function PlanCard({
  view,
  onSaved,
  onEscalate,
}: {
  view: SolutionView;
  onSaved: (count: number) => void;
  onEscalate: () => void;
}) {
  const { plan } = view;
  const createAction = useMutation(api.actions.create);
  const setFeedback = useMutation(api.solutions.setFeedback);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedbackState] = useState<"helpful" | "not_helpful" | null>(null);
  const theme = categoryTheme(plan.category);

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      for (const step of plan.steps) {
        await createAction({
          title: step.title,
          description: step.description,
          category: plan.category,
          dueDate: plan.deadline,
          sourceIds: plan.sourceIds,
        });
      }
      setSaved(true);
      onSaved(plan.steps.length);
    } finally {
      setSaving(false);
    }
  };

  const handleFeedback = async (value: "helpful" | "not_helpful") => {
    setFeedbackState(value);
    try {
      await setFeedback({ solutionId: view.solutionId, feedback: value });
    } catch {
      // non-critical
    }
  };

  if (!plan.confident) {
    return (
      <ClayCard className="p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-charcoal/10 bg-sand text-charcoal-soft">
            <MessageSquareText className="size-6" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-charcoal">
              We couldn't find reliable information on this
            </h3>
            <p className="mt-2 leading-relaxed text-charcoal-soft">{plan.summary}</p>
            <ul className="mt-4 space-y-3">
              {plan.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sand text-xs font-bold text-charcoal-soft">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{step.title}</p>
                    <p className="text-sm text-charcoal-soft">{step.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Button
                onClick={onEscalate}
                className="clay-press rounded-2xl bg-peach-deep text-ivory shadow-clay-btn hover:bg-peach-deep/90"
              >
                <UserRound className="size-4" />
                Talk to a human
              </Button>
            </div>
          </div>
        </div>
      </ClayCard>
    );
  }

  return (
    <ClayCard accent={theme.dot} className="p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CategoryChip category={plan.category} />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-deep/20 bg-sage-soft px-2.5 py-1 text-xs font-semibold text-sage-deep">
          <CheckCircle2 className="size-3.5" />
          Grounded in the handbook
        </span>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-charcoal">{plan.summary}</p>

      {/* Steps */}
      <h4 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-charcoal-soft/70">
        Your action plan
      </h4>
      <ol className="mt-3 space-y-3">
        {plan.steps.map((step, i) => (
          <li
            key={i}
            className="flex gap-3 rounded-2xl border border-charcoal/10 bg-cream/60 p-3.5"
          >
            <span
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                theme.tile,
                theme.text,
              )}
            >
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-charcoal">{step.title}</p>
              {step.description && (
                <p className="mt-0.5 text-sm leading-relaxed text-charcoal-soft">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* Documents */}
      {plan.documents.length > 0 && (
        <>
          <h4 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-charcoal-soft/70">
            Required documents &amp; evidence
          </h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {plan.documents.map((doc) => (
              <li
                key={doc.name}
                className="flex items-start gap-2.5 rounded-2xl border border-charcoal/10 bg-ivory p-3"
              >
                <FileText className="mt-0.5 size-4 shrink-0 text-charcoal-soft" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">{doc.name}</p>
                  <p className="text-xs text-charcoal-soft">{doc.purpose}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Meta */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-charcoal/10 bg-cream/60 p-3.5">
          <Building2 className="mt-0.5 size-4 shrink-0 text-charcoal-soft" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-soft/70">
              Responsible department
            </p>
            <p className="text-sm font-semibold text-charcoal">{plan.department}</p>
          </div>
        </div>
        {plan.deadline ? (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-deep/25 bg-amber-soft/50 p-3.5">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-amber-deep" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-deep/80">
                Deadline
              </p>
              <p className="text-sm font-semibold text-amber-deep">{plan.deadline}</p>
            </div>
          </div>
        ) : null}
      </div>

      {plan.note && (
        <p className="mt-4 rounded-2xl border border-amber-deep/25 bg-amber-soft/40 px-4 py-3 text-sm text-amber-deep">
          <span className="font-semibold">Note: </span>
          {plan.note}
        </p>
      )}

      <div className="mt-5">
        <SourcesList sourceIds={plan.sourceIds} />
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-3 border-t border-charcoal/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button
            onClick={handleSaveAll}
            disabled={saving || saved}
            variant={saved ? "secondary" : "default"}
            className="clay-press rounded-2xl bg-terracotta text-ivory shadow-clay-btn hover:bg-terracotta-deep"
          >
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : saved ? (
              <Check className="size-4" />
            ) : (
              <Check className="size-4" />
            )}
            {saved ? "Added to My Actions" : "Save all as actions"}
          </Button>
          <Button
            variant="ghost"
            onClick={onEscalate}
            className="rounded-2xl text-charcoal-soft hover:text-charcoal"
          >
            <UserRound className="size-4" />
            Talk to a human
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-charcoal-soft/80">
            Was this helpful?
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Helpful"
            onClick={() => handleFeedback("helpful")}
            className={cn(
              "size-9 rounded-xl",
              feedback === "helpful" &&
                "bg-sage-soft text-sage-deep hover:bg-sage-soft",
            )}
          >
            <ThumbsUp className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Not helpful"
            onClick={() => handleFeedback("not_helpful")}
            className={cn(
              "size-9 rounded-xl",
              feedback === "not_helpful" &&
                "bg-rose-soft text-rose-deep hover:bg-rose-soft",
            )}
          >
            <ThumbsDown className="size-4" />
          </Button>
        </div>
      </div>
    </ClayCard>
  );
}

export default function Home() {
  const { user } = useAuth();
  const [problem, setProblem] = useState("");
  const [solving, setSolving] = useState(false);
  const [phase, setPhase] = useState(0);
  const [view, setView] = useState<SolutionView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const recent = useQuery(api.solutions.listRecent, { limit: 5 });
  const solveProblem = useAction(api.ai.solveProblem);

  useEffect(() => {
    if (!solving) return;
    const interval = setInterval(() => {
      setPhase((p) => Math.min(p + 1, SOLVING_PHASES.length - 1));
    }, 1100);
    return () => clearInterval(interval);
  }, [solving]);

  const handleSolve = async () => {
    if (problem.trim().length < 4 || solving) return;
    setSolving(true);
    setPhase(0);
    setError(null);
    setView(null);
    try {
      const result = await solveProblem({ problem: problem.trim() });
      setView(result);
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong — try again.");
    } finally {
      setSolving(false);
    }
  };

  const firstName = user?.name?.split(" ")[0];

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal-soft/70">
          Problem solver
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {firstName ? `What's on your mind, ${firstName}?` : "What's on your mind?"}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-soft">
          Describe any academic or campus problem in your own words. Campus AI
          turns it into a clear, actionable plan — steps, documents,
          department, deadlines and sources.
        </p>
      </header>

      <SolveComposer
        problem={problem}
        setProblem={setProblem}
        solving={solving}
        phase={phase}
        onSolve={handleSolve}
        onExample={(ex) => setProblem(ex)}
      />

      {error && (
        <div className="rounded-2xl border border-destructive/30 bg-rose-soft/50 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </div>
      )}

      {savedBanner && (
        <div className="flex items-center gap-2 rounded-2xl border border-sage-deep/20 bg-sage-soft px-4 py-3 text-sm font-semibold text-sage-deep">
          <CheckCircle2 className="size-4" />
          {savedBanner}
        </div>
      )}

      <div ref={resultRef} className="scroll-mt-6">
        {view && (
          <PlanCard
            view={view}
            onSaved={(count) =>
              setSavedBanner(`${count} action${count === 1 ? "" : "s"} added to My Actions.`)
            }
            onEscalate={() => setEscalateOpen(true)}
          />
        )}
      </div>

      {/* Recent solves */}
      {recent && recent.length > 0 && (
        <section>
          <h2 className="font-serif text-xl font-bold text-charcoal">Recent problems</h2>
          <div className="mt-3 grid gap-3">
            {recent.slice(0, 4).map((s) => (
              <button
                key={s._id}
                type="button"
                onClick={() =>
                  setView({
                    solutionId: s._id,
                    plan: {
                      summary: s.summary,
                      category: s.category,
                      steps: s.steps,
                      documents: s.documents,
                      department: s.department,
                      deadline: s.deadline,
                      sourceIds: s.sourceIds,
                      confident: s.confident,
                    },
                  })
                }
                className="clay-press flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-ivory p-3.5 text-left shadow-clay-sm hover:border-charcoal/25"
              >
                <CategoryTile category={s.category} className="size-9" iconClassName="size-4" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-charcoal">{s.problem}</p>
                  <p className="text-xs text-charcoal-soft">
                    {formatDateTime(s.createdAt)}
                    {s.feedback ? ` · ${s.feedback === "helpful" ? "helpful" : "not helpful"}` : ""}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-charcoal-soft">
                  View plan
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <EscalateDialog
        key={escalateOpen ? "open" : "closed"}
        open={escalateOpen}
        onOpenChange={setEscalateOpen}
        defaultTopic={problem.trim() ? problem.trim().slice(0, 80) : undefined}
        defaultMessage={problem.trim() || undefined}
      />
    </div>
  );
}
