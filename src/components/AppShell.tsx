import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { GraduationCap, Menu, LogOut, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const NAV_ITEMS = [
  { to: "/app", label: "Home", end: true },
  { to: "/app/actions", label: "My Actions", end: false },
  { to: "/app/deadlines", label: "Deadlines", end: false },
  { to: "/app/services", label: "Services", end: false },
  { to: "/app/support", label: "AI Support", end: false },
];

function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left"
      aria-label="Campus AI home"
    >
      <span className="flex size-9 items-center justify-center rounded-2xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep shadow-clay-sm">
        <GraduationCap className="size-5" />
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-lg font-bold tracking-tight text-charcoal">
          Campus AI
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-soft/70">
          student support
        </span>
      </span>
    </button>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1.5" aria-label="Primary">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "clay-press rounded-2xl border px-3.5 py-2.5 text-sm font-semibold transition-colors",
              isActive
                ? "border-charcoal/10 bg-ivory text-charcoal shadow-clay-sm"
                : "border-transparent text-charcoal-soft hover:bg-cream-deep/70 hover:text-charcoal",
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

function SidebarFooter() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const initial =
    user?.name?.trim().charAt(0).toUpperCase() ??
    user?.email?.charAt(0).toUpperCase() ??
    "S";

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch {
      // stay put
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-cream-deep/60 p-3 shadow-clay-inner">
      <Avatar className="size-9 rounded-xl">
        <AvatarFallback className="rounded-xl bg-amber-soft text-amber-deep text-sm font-bold">
          {initial}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-charcoal">
          {user?.name ?? "Student"}
        </p>
        <p className="truncate text-[11px] text-charcoal-soft/80">
          {user?.email ?? "guest session"}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleSignOut}
        aria-label="Sign out"
        className="size-8 shrink-0 rounded-xl text-charcoal-soft hover:text-destructive"
      >
        <LogOut className="size-4" />
      </Button>
    </div>
  );
}

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col gap-6 border-r border-charcoal/10 bg-sand/60 p-5 lg:flex">
        <BrandMark />
        <NavList />
        <div className="mt-auto">
          <SidebarFooter />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-charcoal/10 bg-cream/90 px-4 py-3 backdrop-blur lg:hidden">
        <BrandMark />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="rounded-xl"
        >
          <Menu className="size-5" />
        </Button>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-charcoal/30"
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col gap-6 bg-cream p-5 shadow-clay-lg">
            <div className="flex items-center justify-between">
              <BrandMark />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-xl"
              >
                <X className="size-5" />
              </Button>
            </div>
            <NavList onNavigate={() => setMobileOpen(false)} />
            <div className="mt-auto">
              <SidebarFooter />
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="px-4 py-6 sm:px-6 lg:ml-60 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-4xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
