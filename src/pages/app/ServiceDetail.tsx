import { api } from "@/convex/_generated/api";
import { CategoryChip, CategoryIcon, CategoryTile, ClayCard } from "@/components/clay";
import { useQuery } from "convex/react";
import { ArrowLeft, ArrowRight, Clock3, Loader2, MapPin, MessageSquareText, Phone } from "lucide-react";
import { useParams, Link } from "react-router";
import { categoryTheme } from "@/lib/categories";
import { cn } from "@/lib/utils";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const services = useQuery(api.services.list);

  if (services === undefined) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-6 animate-spin text-charcoal-soft" />
      </div>
    );
  }

  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="flex flex-col gap-6">
        <Link
          to="/app/services"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-charcoal/15 bg-ivory px-3.5 py-1.5 text-sm font-semibold text-charcoal-soft shadow-clay-sm transition-colors hover:text-charcoal"
        >
          <ArrowLeft className="size-4" />
          Back to services
        </Link>
        <ClayCard className="p-8 text-center">
          <p className="font-serif text-xl font-bold text-charcoal">Office not found</p>
          <p className="mt-1 text-sm text-charcoal-soft">
            That service isn't in the directory. Head back and search again.
          </p>
        </ClayCard>
      </div>
    );
  }

  const related = services
    .filter((s) => s.category === service.category && s.id !== service.id)
    .slice(0, 3);

  const details = [
    { icon: MapPin, label: "Location", value: service.location },
    { icon: Phone, label: "Contact", value: service.contact },
    { icon: Clock3, label: "Hours", value: service.hours },
  ];

  return (
    <div className="flex flex-col gap-6">
      <Link
        to="/app/services"
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-charcoal/15 bg-ivory px-3.5 py-1.5 text-sm font-semibold text-charcoal-soft shadow-clay-sm transition-colors hover:text-charcoal"
      >
        <ArrowLeft className="size-4" />
        Back to services
      </Link>

      {/* Header */}
      <ClayCard accent={categoryTheme(service.category).dot} className="p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <CategoryTile
            category={service.category}
            className="size-14 rounded-[1.25rem]"
            iconClassName="size-7"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                {service.name}
              </h1>
              <CategoryChip category={service.category} />
            </div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal-soft">
              {service.description}
            </p>
          </div>
        </div>
      </ClayCard>

      {/* Practical details */}
      <section>
        <h2 className="font-serif text-lg font-bold text-charcoal">Practical details</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {details.map((d) => (
            <ClayCard key={d.label} className="p-4">
              <d.icon className="size-4 text-charcoal-soft" />
              <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-charcoal-soft/70">
                {d.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-charcoal">{d.value}</p>
            </ClayCard>
          ))}
        </div>
      </section>

      {/* Topics */}
      {service.tags.length > 0 && (
        <section>
          <h2 className="font-serif text-lg font-bold text-charcoal">What students ask about</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="clay-press rounded-full border border-charcoal/15 bg-cream px-3 py-1.5 text-xs font-semibold capitalize text-charcoal-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Ask Campus AI */}
      <ClayCard className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep">
            <MessageSquareText className="size-5" />
          </span>
          <div>
            <p className="font-serif text-lg font-bold text-charcoal">
              Not sure this is the right office?
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-charcoal-soft">
              Describe your problem and Campus AI will point you to the right
              place, documents and steps — with sources.
            </p>
          </div>
        </div>
        <Link
          to="/app/support"
          className={cn(
            "clay-press inline-flex shrink-0 items-center gap-2 rounded-2xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-ivory shadow-clay-btn hover:bg-charcoal/90",
          )}
        >
          Ask Campus AI
          <ArrowRight className="size-4" />
        </Link>
      </ClayCard>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="font-serif text-lg font-bold text-charcoal">
            Other {service.category.toLowerCase()} services
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/app/services/${r.id}`}
                  className="group block h-full rounded-[1.75rem] outline-none focus-visible:ring-[3px] focus-visible:ring-terracotta/30"
                >
                  <ClayCard className="flex h-full flex-col gap-2 p-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:border-charcoal/20">
                    <CategoryIcon category={r.category} className="size-4 text-charcoal-soft" />
                    <p className="font-serif text-sm font-bold leading-snug text-charcoal">
                      {r.name}
                    </p>
                    <p className="line-clamp-2 text-xs leading-relaxed text-charcoal-soft">
                      {r.description}
                    </p>
                  </ClayCard>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
