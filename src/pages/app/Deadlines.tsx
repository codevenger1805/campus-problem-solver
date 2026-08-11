import { api } from "@/convex/_generated/api";
import { CategoryChip, ClayCard, PageHeader, daysUntil, formatDate } from "@/components/clay";
import { useQuery } from "convex/react";
import { CalendarClock, CalendarDays, CheckCircle2, Loader2 } from "lucide-react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

export default function Deadlines() {
  const deadlines = useQuery(api.deadlines.list);

  const groups = useMemo(() => {
    if (!deadlines) return [];
    const sorted = [...deadlines].sort((a, b) => a.date.localeCompare(b.date));
    const now = new Date();
    const past = sorted.filter((d) => daysUntil(d.date) < 0);
    const thisWeek = sorted.filter((d) => {
      const du = daysUntil(d.date);
      return du >= 0 && du <= 7;
    });
    const thisMonth = sorted.filter((d) => {
      const du = daysUntil(d.date);
      return du > 7 && du <= 31;
    });
    const later = sorted.filter((d) => daysUntil(d.date) > 31);
    return [
      { key: "past", label: "Passed", items: past, tone: "muted" as const },
      { key: "week", label: "This week", items: thisWeek, tone: "urgent" as const },
      { key: "month", label: "This month", items: thisMonth, tone: "soon" as const },
      { key: "later", label: "Later", items: later, tone: "later" as const },
    ].filter((g) => g.items.length > 0);
  }, [deadlines]);

  if (deadlines === undefined) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-charcoal-soft" />
      </div>
    );
  }

  const toneClasses = {
    urgent: { chip: "bg-rose-soft text-rose-deep border-rose-deep/25", ring: "ring-rose/30" },
    soon: { chip: "bg-amber-soft text-amber-deep border-amber-deep/25", ring: "ring-amber/30" },
    later: { chip: "bg-sage-soft text-sage-deep border-sage-deep/20", ring: "ring-sage/30" },
    muted: { chip: "bg-sand text-charcoal-soft border-charcoal/15", ring: "ring-charcoal/10" },
  } as const;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Deadlines"
        title="Don't let a date sneak up on you"
        description="Upcoming academic and administrative deadlines from the handbook, plus due dates you've set in My Actions."
      />

      {groups.length === 0 ? (
        <ClayCard className="p-6 text-center">
          <CalendarClock className="mx-auto size-8 text-charcoal-soft" />
          <p className="mt-3 font-semibold text-charcoal">No deadlines on the calendar yet</p>
          <p className="mt-1 text-sm text-charcoal-soft">
            Deadlines from the handbook will appear here automatically.
          </p>
        </ClayCard>
      ) : (
        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <section key={group.key}>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg font-bold text-charcoal">{group.label}</h2>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[11px] font-bold",
                    toneClasses[group.tone].chip,
                  )}
                >
                  {group.items.length}
                </span>
              </div>
              <ul className="mt-3 grid gap-3">
                {group.items.map((d) => {
                  const du = daysUntil(d.date);
                  return (
                    <li key={d.id}>
                      <ClayCard
                        accent={d.kind === "action" ? "bg-amber" : undefined}
                        className="flex items-center gap-4 p-4"
                      >
                        <div
                          className={cn(
                            "flex size-12 shrink-0 flex-col items-center justify-center rounded-2xl border border-charcoal/10 shadow-clay-inner",
                            group.tone === "urgent"
                              ? "bg-rose-soft"
                              : group.tone === "soon"
                                ? "bg-amber-soft"
                                : group.tone === "muted"
                                  ? "bg-sand"
                                  : "bg-sage-soft",
                          )}
                        >
                          <span className="font-serif text-base font-bold leading-none text-charcoal">
                            {new Date(`${d.date}T00:00:00`).getDate()}
                          </span>
                          <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-charcoal-soft">
                            {new Date(`${d.date}T00:00:00`).toLocaleDateString("en-GB", {
                              month: "short",
                            })}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-charcoal">{d.title}</p>
                            <CategoryChip category={d.category} className="px-2 py-0.5" />
                          </div>
                          <p className="mt-0.5 text-xs text-charcoal-soft">
                            {formatDate(d.date)}
                            {du >= 0 ? ` · ${du === 0 ? "today" : `in ${du} day${du === 1 ? "" : "s"}`}` : " · passed"}
                            {" · "}
                            {d.kind === "action" ? "from My Actions" : d.source}
                          </p>
                        </div>
                        <div className="hidden shrink-0 sm:block">
                          {du >= 0 ? (
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold",
                                toneClasses[group.tone].chip,
                              )}
                            >
                              <CalendarDays className="size-3" />
                              {du === 0 ? "Today" : `${du}d`}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-sand px-2.5 py-1 text-xs font-bold text-charcoal-soft">
                              <CheckCircle2 className="size-3" />
                              Done
                            </span>
                          )}
                        </div>
                      </ClayCard>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
