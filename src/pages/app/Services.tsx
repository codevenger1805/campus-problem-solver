import { api } from "@/convex/_generated/api";
import { ClayCard, PageHeader } from "@/components/clay";
import { useQuery } from "convex/react";
import { ArrowRight, Building2, Clock3, Loader2, MapPin, Phone, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

const CATEGORY_FILTERS = [
  "All",
  "Academic",
  "Administrative",
  "Campus",
  "Career",
] as const;

type Category = (typeof CATEGORY_FILTERS)[number];

const CATEGORY_TILE: Record<string, string> = {
  Academic: "bg-terracotta-soft text-terracotta-deep",
  Administrative: "bg-amber-soft text-amber-deep",
  Campus: "bg-sage-soft text-sage-deep",
  Career: "bg-rose-soft text-rose-deep",
};

export default function Services() {
  const services = useQuery(api.services.list);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");

  const filtered = useMemo(() => {
    if (!services) return [];
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory = category === "All" || s.category === category;
      const matchesQuery =
        q.length === 0 ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [services, query, category]);

  if (services === undefined) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-charcoal-soft" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Student Services"
        title="Find the right office"
        description="Browse the campus directory of academic, administrative, campus and career services — where they are, how to reach them and when they're open. Open any office for full details."
      />

      {/* Search + filters */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-charcoal-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, offices, keywords… (e.g. transcript, hostel, placement)"
            className="h-11 w-full rounded-2xl border border-charcoal/15 bg-ivory pl-10 pr-4 text-sm shadow-clay-inner outline-none transition-colors placeholder:text-charcoal-soft/60 focus-visible:border-terracotta focus-visible:ring-terracotta/20 focus-visible:ring-[3px]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "clay-press rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                category === c
                  ? "border-charcoal/15 bg-charcoal text-ivory shadow-clay-sm"
                  : "border-charcoal/15 bg-ivory text-charcoal-soft hover:text-charcoal",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <ClayCard className="p-8 text-center">
          <p className="font-serif text-lg font-bold text-charcoal">No services found</p>
          <p className="mt-1 text-sm text-charcoal-soft">
            Try a different keyword or category.
          </p>
        </ClayCard>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {filtered.map((s) => (
            <li key={s.id}>
              <Link
                to={`/app/services/${s.id}`}
                className="group block h-full rounded-[1.75rem] outline-none focus-visible:ring-[3px] focus-visible:ring-terracotta/30"
              >
                <ClayCard className="flex h-full flex-col gap-3 p-5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:border-charcoal/20 group-focus-visible:border-terracotta/40">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-2xl border border-charcoal/10",
                        CATEGORY_TILE[s.category] ?? "bg-sand text-charcoal-soft",
                      )}
                    >
                      <Building2 className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-bold text-charcoal">{s.name}</h3>
                      <span className="mt-1 inline-flex rounded-full border border-charcoal/15 bg-cream px-2 py-0.5 text-[11px] font-bold text-charcoal-soft">
                        {s.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-charcoal-soft">{s.description}</p>
                  <ul className="mt-auto space-y-1.5 text-xs text-charcoal-soft">
                    <li className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0" />
                      {s.location}
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="size-3.5 shrink-0" />
                      {s.contact}
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock3 className="size-3.5 shrink-0" />
                      {s.hours}
                    </li>
                  </ul>
                  <div className="flex items-center justify-between border-t border-charcoal/10 pt-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal-soft">
                      View details
                    </span>
                    <ArrowRight className="size-4 text-charcoal-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-terracotta-deep" />
                  </div>
                </ClayCard>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
