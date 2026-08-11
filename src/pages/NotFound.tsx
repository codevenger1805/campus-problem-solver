import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="paper-dots flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-10 text-center text-charcoal">
      <span className="flex size-12 items-center justify-center rounded-2xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep shadow-clay-sm">
        <GraduationCap className="size-6" />
      </span>
      <p className="mt-6 font-serif text-5xl font-bold tracking-tight">404</p>
      <h1 className="mt-2 font-serif text-xl font-bold">This page isn't on campus</h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal-soft">
        The page you're looking for doesn't exist or has moved. Head back to
        the dashboard and keep going.
      </p>
      <Button
        asChild
        className="clay-press mt-6 rounded-2xl bg-charcoal text-ivory shadow-clay-btn hover:bg-charcoal/90"
      >
        <Link to="/app">Back to dashboard</Link>
      </Button>
    </div>
  );
}
