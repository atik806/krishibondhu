"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Store, Map, Smartphone, Cpu, Sprout, LogOut } from "lucide-react";
import { cx, SampleBadge } from "@/components/ui";

const LINKS = [
  { href: "/officer/", icon: Map, label: "Officer / NGO", short: "Officer" },
  { href: "/dealer/", icon: Store, label: "Dealer Pro", short: "Dealer" },
  { href: "/app/", icon: Smartphone, label: "Farmer app", short: "Farmer" },
  { href: "/how-it-works/", icon: Cpu, label: "How it works", short: "How" },
];

export function DashboardShell({
  role,
  user,
  title,
  subtitle,
  actions,
  children,
}: {
  role: string;
  user: string;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const path = usePathname();
  return (
    <div className="min-h-dvh bg-[#f3f1e8] pb-[var(--tour-h,0px)] lg:flex">
      <aside className="sticky top-0 z-20 flex items-center gap-2 bg-forest-900 px-4 py-3 text-white lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-1 lg:px-3 lg:py-5">
        <Link href="/" aria-label="KrishiBondhu demo hub" className="flex shrink-0 items-center gap-2 px-1 sm:px-2 lg:mb-6">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-paddy-500 text-forest-900">
            <Sprout className="h-5 w-5" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-bold">KrishiBondhu</span>
            <span lang="bn" className="block text-xs text-paddy-300">কৃষিবন্ধু</span>
          </span>
        </Link>
        <nav aria-label="Dashboards" className="no-scrollbar ml-auto flex gap-1 overflow-x-auto lg:ml-0 lg:flex-col">
          {LINKS.map((l) => {
            const active = path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                aria-label={l.label}
                title={l.label}
                className={cx(
                  "flex shrink-0 flex-col items-center gap-0.5 rounded-xl px-2.5 py-1.5 text-[10px] font-medium transition sm:flex-row sm:gap-2.5 sm:px-3 sm:py-2 sm:text-sm",
                  active ? "bg-white/15 text-white" : "text-forest-100 hover:bg-white/10",
                )}
              >
                <l.icon className="h-4 w-4" />
                <span className="sm:hidden" aria-hidden>{l.short}</span>
                <span className="hidden sm:inline">{l.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto hidden rounded-xl bg-white/5 p-3 text-xs text-forest-100 ring-1 ring-white/10 lg:block">
          <p className="flex items-center gap-1.5 font-semibold text-white">
            <LayoutDashboard className="h-3.5 w-3.5" /> {role}
          </p>
          <p className="mt-0.5">{user}</p>
          <p className="mt-2 flex items-center gap-1 opacity-70">
            <LogOut className="h-3 w-3" /> Role-based login (build phase)
          </p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-end justify-between gap-3 px-4 pb-2 pt-6 sm:px-8">
          <div>
            <SampleBadge />
            <h1 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">{title}</h1>
            <p className="text-sm text-stone-600">{subtitle}</p>
          </div>
          {actions}
        </header>
        <main className="px-4 pb-10 pt-4 sm:px-8">{children}</main>
      </div>
    </div>
  );
}

export function Kpi({ label, value, sub, delta, accent = false }: { label: string; value: string; sub?: string; delta?: string; accent?: boolean }) {
  return (
    <div className={cx("rounded-2xl p-4 ring-1", accent ? "bg-forest-700 text-white ring-forest-700" : "bg-white ring-forest-900/5")}>
      <p className={cx("text-xs font-medium", accent ? "text-forest-100" : "text-stone-500")}>{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px]">
        {sub && <span className={cx("font-semibold", accent ? "text-paddy-300" : "text-forest-600")}>{sub}</span>}
        {delta && <span className={accent ? "text-forest-100" : "text-stone-500"}>{delta}</span>}
      </div>
    </div>
  );
}

export function Panel({ id, title, desc, right, children, className }: { id?: string; title: string; desc?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cx("scroll-mt-24 rounded-2xl bg-white p-4 ring-1 ring-forest-900/5 sm:p-5", className)}>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-bold text-forest-900">{title}</h2>
          {desc && <p className="text-xs text-stone-500">{desc}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}
