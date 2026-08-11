import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { categoryTheme } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Problem Solver",
    text: "Describe any campus problem in plain words and get a grounded action plan — steps, documents, department, deadline and sources.",
    accent: "bg-terracotta-soft text-terracotta-deep",
    bar: "bg-terracotta",
  },
  {
    icon: ClipboardList,
    title: "My Actions",
    text: "Save recommended steps as tracked tasks with status, so nothing you were told to do slips through the cracks.",
    accent: "bg-sage-soft text-sage-deep",
    bar: "bg-sage",
  },
  {
    icon: CalendarClock,
    title: "Deadlines",
    text: "Upcoming academic and administrative deadlines in one view — including the due dates you've set yourself.",
    accent: "bg-amber-soft text-amber-deep",
    bar: "bg-amber",
  },
  {
    icon: LifeBuoy,
    title: "Student Services",
    text: "A searchable directory of academic, administrative, campus and career offices — locations, contacts and hours.",
    accent: "bg-rose-soft text-rose-deep",
    bar: "bg-rose",
  },
  {
    icon: MessageSquareText,
    title: "AI Support",
    text: "A conversational assistant grounded in the student-support knowledge base. It never guesses, and it shows its sources.",
    accent: "bg-peach-soft text-peach-deep",
    bar: "bg-peach",
  },
  {
    icon: UserRound,
    title: "Human Escalation",
    text: "When reliable information isn't available, hand it to a real person in Student Services with one click.",
    accent: "bg-sand text-charcoal-soft",
    bar: "bg-charcoal-soft",
  },
];

const CATEGORIES = [
  "Exams",
  "Attendance",
  "Certificates",
  "Scholarships",
  "Library",
  "Hostel",
  "Placements",
  "Student Services",
];

const STEPS = [
  {
    n: "01",
    title: "Describe it",
    text: "Type your problem the way you'd tell a friend — 'I lost my hall ticket and exams start Friday.'",
    accent: "bg-terracotta-soft text-terracotta-deep",
  },
  {
    n: "02",
    title: "We retrieve, not guess",
    text: "The assistant searches the student-support handbook and pulls the rules that actually apply to your situation.",
    accent: "bg-amber-soft text-amber-deep",
  },
  {
    n: "03",
    title: "Act on it",
    text: "Get clear steps, required documents, the responsible department and any deadline — with sources you can check.",
    accent: "bg-sage-soft text-sage-deep",
  },
];

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  };
}

export default function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const goToApp = () => {
    if (isAuthenticated) {
      navigate("/app");
    } else {
      navigate("/auth?returnTo=/app");
    }
  };

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5"
            aria-label="CampusAI"
          >
            <span className="flex size-9 items-center justify-center rounded-2xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep shadow-clay-sm">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-serif text-lg font-bold tracking-tight">CampusAI</span>
          </button>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-charcoal-soft md:flex">
            <a href="#how" className="hover:text-charcoal">How it works</a>
            <a href="#features" className="hover:text-charcoal">Features</a>
            <a href="#categories" className="hover:text-charcoal">Topics</a>
          </nav>
          <Button
            onClick={goToApp}
            className="clay-press rounded-2xl bg-charcoal text-ivory shadow-clay-btn hover:bg-charcoal/90"
          >
            {isAuthenticated ? "Open dashboard" : "Sign in"}
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="paper-dots relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-24">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-ivory px-3.5 py-1.5 text-xs font-bold text-charcoal-soft shadow-clay-sm">
              <ShieldCheck className="size-3.5 text-sage-deep" />
              Every answer grounded in the handbook — sources included
            </span>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Campus problems,
              <br />
              solved{" "}
              <span className="relative inline-block text-terracotta">
                step by step.
                <span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-terracotta-soft/60" />
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
              Describe a problem in your own words. CampusAI looks up the actual
              rules, then hands you a clear plan — what to do, what to carry,
              who to see and by when.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={goToApp}
                className="clay-press rounded-2xl bg-terracotta px-7 text-ivory shadow-clay-btn hover:bg-terracotta-deep"
              >
                Solve your first problem
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })
                }
                className="clay-press rounded-2xl border-charcoal/15 bg-ivory text-charcoal-soft hover:text-charcoal"
              >
                See how it works
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-charcoal-soft">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-sage-deep" /> No invented policies
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-sage-deep" /> Departments &amp; deadlines
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-sage-deep" /> Sources on every answer
              </span>
            </div>
          </motion.div>

          {/* Mock plan card */}
          <motion.div {...fadeUp(0.15)} className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-terracotta-soft/30" />
            <div className="clay p-6 shadow-clay-lg">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-deep/25 bg-amber-soft px-2.5 py-1 text-xs font-bold text-amber-deep">
                  <Sparkles className="size-3" />
                  Grounded answer
                </span>
                <span className="rounded-full border border-charcoal/15 bg-cream px-2.5 py-1 text-xs font-bold text-charcoal-soft">
                  Exams
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-charcoal">
                Lost your hall ticket? Here's what the handbook says — act within
                this week.
              </p>
              <ol className="mt-4 space-y-2.5">
                {[
                  { t: "Report it on the student portal", d: "under Examinations → Hall Ticket" },
                  { t: "Download the reissued ticket", d: "ready within 2 working days" },
                  { t: "Carry ID + printed ticket to the exam", d: "duplicate isn't issued at the hall" },
                ].map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-charcoal/10 bg-cream/70 p-3"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-[11px] font-bold text-terracotta-deep">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{s.t}</p>
                      <p className="text-xs text-charcoal-soft">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-charcoal/10 bg-ivory p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal-soft/70">
                    Responsible
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-charcoal">
                    Controller of Examinations
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-deep/25 bg-amber-soft/50 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-deep/80">
                    Deadline
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-amber-deep">
                    Before exam day
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-charcoal/10 bg-cream/70 px-3.5 py-2.5 text-xs text-charcoal-soft">
                <FileText className="size-3.5 shrink-0 text-charcoal-soft" />
                Source: Examinations Handbook 2026
              </div>
            </div>
            {/* Floating chips */}
            <div className="absolute -left-5 top-8 hidden rotate-[-4deg] rounded-2xl border border-charcoal/10 bg-ivory px-3.5 py-2 text-xs font-bold text-charcoal shadow-clay-lg sm:block">
              🎓 Attendance <span className="text-sage-deep">75%</span>
            </div>
            <div className="absolute -right-4 bottom-16 hidden rotate-[3deg] rounded-2xl border border-charcoal/10 bg-ivory px-3.5 py-2 text-xs font-bold text-charcoal shadow-clay-lg sm:block">
              📅 Scholarship <span className="text-rose-deep">Oct 15</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div {...fadeUp(0)} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
            How it works
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            From “what do I do??” to a plan you can follow
          </h2>
        </motion.div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div key={step.n} {...fadeUp(0.1 * i)}>
              <div className="clay flex h-full flex-col gap-4 p-6">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-2xl border border-charcoal/10 font-serif text-lg font-bold",
                    step.accent,
                  )}
                >
                  {step.n}
                </span>
                <h3 className="font-serif text-xl font-bold text-charcoal">{step.title}</h3>
                <p className="text-sm leading-relaxed text-charcoal-soft">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="paper-dots-soft border-y border-charcoal/10 bg-sand/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <motion.div {...fadeUp(0)} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-deep">
              The whole toolkit
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              More than a chatbot — a support desk in your pocket
            </h2>
          </motion.div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} {...fadeUp(0.06 * i)}>
                <div className="clay group relative flex h-full flex-col gap-3 p-6">
                  <span className={cn("absolute inset-x-0 top-0 h-1.5 rounded-t-[1.75rem]", f.bar)} />
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-2xl border border-charcoal/10",
                      f.accent,
                    )}
                  >
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="font-serif text-lg font-bold text-charcoal">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal-soft">{f.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div {...fadeUp(0)} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage-deep">
            Covered topics
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Every corner of campus life
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
            The knowledge base covers the questions students actually ask — from
            hall tickets to hostel pipes.
          </p>
        </motion.div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((c, i) => {
            const theme = categoryTheme(c);
            return (
              <motion.span
                key={c}
                {...fadeUp(0.04 * i)}
                className={cn(
                  "clay-press inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold",
                  theme.chip,
                )}
              >
                <span className={cn("size-2 rounded-full", theme.dot)} />
                {c}
              </motion.span>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="paper-dots relative overflow-hidden rounded-[2.5rem] border border-charcoal/10 bg-charcoal px-6 py-16 text-center text-ivory shadow-clay-lg sm:px-12">
          <div className="absolute -left-10 -top-10 size-40 rounded-full bg-terracotta/30 blur-2xl" />
          <div className="absolute -bottom-12 -right-8 size-48 rounded-full bg-amber/25 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-3.5 py-1.5 text-xs font-bold">
              <GraduationCap className="size-3.5 text-amber-soft" />
              Built for students, grounded in the handbook
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your campus, finally sorted out
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ivory/70">
              Stop guessing who to email and what to carry. Start solving —
              it takes less than a minute.
            </p>
            <Button
              size="lg"
              onClick={goToApp}
              className="clay-press mt-8 rounded-2xl bg-terracotta px-8 text-ivory shadow-clay-btn hover:bg-terracotta-deep"
            >
              Start solving now
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-charcoal/10 bg-sand/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-charcoal-soft sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep">
              <GraduationCap className="size-4" />
            </span>
            <span className="font-serif font-bold text-charcoal">CampusAI</span>
            <span className="text-xs">— Student Problem-Solving Assistant</span>
          </div>
          <p className="text-xs">
            Demo knowledge base. CampusAI never invents policies, dates or fees —
            if it doesn't know, it says so.
          </p>
        </div>
      </footer>
    </div>
  );
}
