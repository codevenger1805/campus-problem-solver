import { KNOWLEDGE_BASE } from "@/convex/knowledgeBase";
import { CategoryChip } from "@/components/clay";
import { ChevronDown, FileText } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function resolveSources(sourceIds: string[]) {
  return sourceIds
    .map((id) => KNOWLEDGE_BASE.find((e) => e.id === id))
    .filter((e): e is (typeof KNOWLEDGE_BASE)[number] => Boolean(e));
}

export function SourcesList({
  sourceIds,
  defaultOpen = false,
}: {
  sourceIds: string[];
  defaultOpen?: boolean;
}) {
  const sources = resolveSources(sourceIds);
  const [open, setOpen] = useState(defaultOpen);

  if (sources.length === 0) return null;

  return (
    <div className="rounded-2xl border border-charcoal/10 bg-cream/60">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-charcoal">
          <FileText className="size-4 text-charcoal-soft" />
          Sources ({sources.length})
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-charcoal-soft transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <ul className="space-y-3 border-t border-charcoal/10 px-4 py-3">
          {sources.map((source) => (
            <li key={source.id} className="text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-charcoal">{source.title}</span>
                <CategoryChip category={source.category} className="px-2 py-0.5" />
              </div>
              <p className="mt-1 leading-relaxed text-charcoal-soft">
                {source.summary}
              </p>
              <p className="mt-1 text-xs italic text-charcoal-soft/80">
                — {source.source}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
