import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { CategoryChip, ClayCard, PageHeader, formatDate, daysUntil } from "@/components/clay";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery } from "convex/react";
import { Check, CheckCircle2, Loader2, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type Status = "todo" | "in_progress" | "done";
type Filter = "all" | Status;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "todo", label: "To do" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
];

const STATUS_LABEL: Record<Status, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

function StatusPill({ status }: { status: Status }) {
  const classes: Record<Status, string> = {
    todo: "bg-sand text-charcoal-soft border-charcoal/15",
    in_progress: "bg-amber-soft text-amber-deep border-amber-deep/25",
    done: "bg-sage-soft text-sage-deep border-sage-deep/20",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        classes[status],
      )}
    >
      {status === "done" && <Check className="size-3" />}
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function Actions() {
  const actions = useQuery(api.actions.list);
  const setStatus = useMutation(api.actions.setStatus);
  const removeAction = useMutation(api.actions.remove);
  const [filter, setFilter] = useState<Filter>("all");
  const [busyId, setBusyId] = useState<Id<"actions"> | null>(null);

  const filtered = useMemo(() => {
    if (!actions) return [];
    const list = filter === "all" ? actions : actions.filter((a) => a.status === filter);
    const order: Status[] = ["todo", "in_progress", "done"];
    return [...list].sort(
      (a, b) =>
        order.indexOf(a.status) - order.indexOf(b.status) ||
        (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"),
    );
  }, [actions, filter]);

  const counts = useMemo(() => {
    const c = { todo: 0, in_progress: 0, done: 0 };
    for (const a of actions ?? []) c[a.status] += 1;
    return c;
  }, [actions]);

  if (actions === undefined) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-charcoal-soft" />
      </div>
    );
  }

  const handleToggle = async (id: Id<"actions">, status: Status) => {
    setBusyId(id);
    try {
      await setStatus({ actionId: id, status: status === "done" ? "todo" : "done" });
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (id: Id<"actions">) => {
    setBusyId(id);
    try {
      await removeAction({ actionId: id });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="My Actions"
        title="Your plan, tracked"
        description="Recommended steps you've saved as tasks. Tick them off as you go — deadlines roll into the Deadlines page automatically."
      />

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3">
        {(
          [
            { label: "To do", value: counts.todo, chip: "bg-sand" },
            { label: "In progress", value: counts.in_progress, chip: "bg-amber-soft" },
            { label: "Done", value: counts.done, chip: "bg-sage-soft" },
          ] as const
        ).map((s) => (
          <ClayCard key={s.label} className="p-4">
            <div className={cn("mb-2 size-2 rounded-full", s.chip)} />
            <p className="font-serif text-2xl font-bold text-charcoal">{s.value}</p>
            <p className="text-xs font-semibold text-charcoal-soft">{s.label}</p>
          </ClayCard>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={cn(
              "clay-press rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
              filter === f.value
                ? "border-charcoal/15 bg-charcoal text-ivory shadow-clay-sm"
                : "border-charcoal/15 bg-ivory text-charcoal-soft hover:text-charcoal",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <ClayCard className="p-4">
          <Empty className="py-10">
            <EmptyMedia variant="icon" className="rounded-2xl bg-sand">
              <CheckCircle2 className="size-5 text-charcoal-soft" />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>No {filter === "all" ? "" : STATUS_LABEL[filter].toLowerCase() + " "}actions yet</EmptyTitle>
              <EmptyDescription>
                Solve a problem on the Home page and save its steps here — they'll
                show up with status, category and deadline.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </ClayCard>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((a) => {
            const due = a.dueDate ? daysUntil(a.dueDate) : null;
            const done = a.status === "done";
            return (
              <li key={a._id}>
                <ClayCard
                  className={cn("p-4 transition-opacity", done && "opacity-70")}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      aria-label={done ? "Mark as to do" : "Mark as done"}
                      onClick={() => handleToggle(a._id, a.status)}
                      disabled={busyId === a._id}
                      className={cn(
                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        done
                          ? "border-sage bg-sage text-ivory"
                          : "border-charcoal/25 bg-ivory text-transparent hover:border-sage hover:text-sage/40",
                      )}
                    >
                      {busyId === a._id ? (
                        <Loader2 className="size-3.5 animate-spin text-charcoal-soft" />
                      ) : (
                        <Check className="size-3.5" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={cn(
                            "text-sm font-semibold text-charcoal",
                            done && "line-through decoration-charcoal/40",
                          )}
                        >
                          {a.title}
                        </p>
                        <CategoryChip category={a.category} className="px-2 py-0.5" />
                      </div>
                      {a.description && (
                        <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
                          {a.description}
                        </p>
                      )}
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {due !== null && (
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                              done
                                ? "border-charcoal/15 bg-cream text-charcoal-soft"
                                : due < 0
                                  ? "border-rose-deep/25 bg-rose-soft text-rose-deep"
                                  : due <= 7
                                    ? "border-amber-deep/25 bg-amber-soft text-amber-deep"
                                    : "border-charcoal/15 bg-cream text-charcoal-soft",
                            )}
                          >
                            {due < 0
                              ? `Overdue · ${formatDate(a.dueDate!)}`
                              : due === 0
                                ? "Due today"
                                : `${due} day${due === 1 ? "" : "s"} left · ${formatDate(a.dueDate!)}`}
                          </span>
                        )}
                        <StatusPill status={a.status} />
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Delete action"
                        onClick={() => handleRemove(a._id)}
                        disabled={busyId === a._id}
                        className="size-8 rounded-xl text-charcoal-soft hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </ClayCard>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
