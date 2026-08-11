/**
 * Category → clay palette mapping. Class strings are kept literal so Tailwind
 * can see them at build time.
 */
export type CategoryTheme = {
  chip: string; // soft pill background + deep text
  dot: string; // solid accent dot
  tile: string; // icon tile background
  text: string; // deep accent text
};

const FALLBACK: CategoryTheme = {
  chip: "bg-sand text-charcoal-soft border-charcoal/15",
  dot: "bg-charcoal-soft",
  tile: "bg-sand",
  text: "text-charcoal-soft",
};

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  Exams: {
    chip: "bg-terracotta-soft text-terracotta-deep border-terracotta-deep/20",
    dot: "bg-terracotta",
    tile: "bg-terracotta-soft",
    text: "text-terracotta-deep",
  },
  Attendance: {
    chip: "bg-sage-soft text-sage-deep border-sage-deep/20",
    dot: "bg-sage",
    tile: "bg-sage-soft",
    text: "text-sage-deep",
  },
  Certificates: {
    chip: "bg-amber-soft text-amber-deep border-amber-deep/25",
    dot: "bg-amber",
    tile: "bg-amber-soft",
    text: "text-amber-deep",
  },
  Scholarships: {
    chip: "bg-rose-soft text-rose-deep border-rose-deep/20",
    dot: "bg-rose",
    tile: "bg-rose-soft",
    text: "text-rose-deep",
  },
  Library: {
    chip: "bg-olive-soft text-olive border-olive/25",
    dot: "bg-olive",
    tile: "bg-olive-soft",
    text: "text-olive",
  },
  Hostel: {
    chip: "bg-peach-soft text-peach-deep border-peach-deep/25",
    dot: "bg-peach",
    tile: "bg-peach-soft",
    text: "text-peach-deep",
  },
  Placements: {
    chip: "bg-terracotta-soft/70 text-terracotta-deep border-terracotta-deep/20",
    dot: "bg-terracotta-deep",
    tile: "bg-terracotta-soft/70",
    text: "text-terracotta-deep",
  },
  "Student Services": {
    chip: "bg-sand text-charcoal-soft border-charcoal/15",
    dot: "bg-charcoal-soft",
    tile: "bg-sand",
    text: "text-charcoal-soft",
  },
  Unclear: {
    chip: "bg-sand text-charcoal-soft border-charcoal/15",
    dot: "bg-charcoal-soft",
    tile: "bg-sand",
    text: "text-charcoal-soft",
  },
};

export function categoryTheme(category: string): CategoryTheme {
  return CATEGORY_THEMES[category] ?? FALLBACK;
}
