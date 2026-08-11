import type { LucideIcon } from "lucide-react";
import {
  Award,
  BedDouble,
  Briefcase,
  CalendarCheck,
  ClipboardList,
  HelpCircle,
  Library,
  LifeBuoy,
  type LucideProps,
} from "lucide-react";
import { categoryTheme } from "@/lib/categories";
import { cn } from "@/lib/utils";

/** Plush clay surface with optional colored accent bar on top. */
export function ClayCard({
  className,
  accent,
  children,
  ...props
}: React.ComponentProps<"div"> & { accent?: string }) {
  return (
    <div
      className={cn("clay relative overflow-hidden", className)}
      {...props}
    >
      {accent && (
        <div
          className={cn("absolute inset-x-0 top-0 h-1.5", accent)}
          aria-hidden
        />
      )}
      {children}
    </div>
  );
}

export function CategoryChip({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const theme = categoryTheme(category);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        theme.chip,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", theme.dot)} />
      {category}
    </span>
  );
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Exams: ClipboardList,
  Attendance: CalendarCheck,
  Certificates: Award,
  Scholarships: Award,
  Library: Library,
  Hostel: BedDouble,
  Placements: Briefcase,
  "Student Services": LifeBuoy,
  Unclear: HelpCircle,
};

export function CategoryIcon({
  category,
  className,
  ...props
}: { category: string } & LucideProps) {
  const Icon = CATEGORY_ICONS[category] ?? HelpCircle;
  return <Icon className={className} {...props} />;
}

export function CategoryTile({
  category,
  className,
  iconClassName,
}: {
  category: string;
  className?: string;
  iconClassName?: string;
}) {
  const theme = categoryTheme(category);
  return (
    <div
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-2xl border border-charcoal/10",
        theme.tile,
        className,
      )}
    >
      <CategoryIcon category={category} className={cn("size-5", theme.text, iconClassName)} />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal-soft/70">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-soft">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}

/** Format an ISO date nicely (e.g. "Tue, 15 Oct"). */
export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function formatDateTime(ts: number): string {
  return new Date(ts).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Days until a given ISO date (negative if in the past). */
export function daysUntil(iso: string): number {
  const target = new Date(`${iso}T00:00:00`).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((target - today) / 86_400_000);
}
