"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Camera, CloudSun, Sprout, Bell, ArrowLeft, WifiOff } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { LangToggle } from "@/components/i18n/LangToggle";
import { cx } from "@/components/ui";

const NAV = [
  { href: "/app/", icon: Home, bn: "হোম", en: "Home" },
  { href: "/app/weather/", icon: CloudSun, bn: "আবহাওয়া", en: "Weather" },
  { href: "/app/scan/", icon: Camera, bn: "ছবি", en: "Scan", primary: true },
  { href: "/app/alerts/", icon: Bell, bn: "সতর্কতা", en: "Alerts" },
  { href: "/app/farm/", icon: Sprout, bn: "আমার খামার", en: "My Farm" },
];

/**
 * On phones: full-screen app. On larger screens: a phone mock-up with a side panel
 * explaining what judges are looking at.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const { L, lang } = useLang();
  const path = usePathname();

  return (
    <div className="min-h-dvh bg-forest-900 field-texture md:flex md:items-center md:justify-center md:gap-12 md:p-6 md:pb-[calc(var(--tour-h,0px)+24px)]">
      {/* side panel for judges (desktop only) */}
      <aside className="hidden max-w-xs text-white md:block">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-forest-100 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to demo hub
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-paddy-300">Farmer app · PWA</p>
        <h1 className="mt-1 text-3xl font-bold">
          KrishiBondhu <span lang="bn" className="block text-2xl text-paddy-300">কৃষিবন্ধু</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest-100">
          What a smallholder farmer (or the young family member helping them) sees on a low-cost Android phone.
          Bangla-first, big buttons, voice for low literacy, and the AI runs on the phone so it works with no internet.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <LangToggle tone="dark" />
        </div>
        <p className="mt-6 rounded-xl bg-white/5 p-3 text-xs leading-relaxed text-forest-100 ring-1 ring-white/10">
          Round 1 static mockup. Diagnoses, weather and alerts are <b className="text-paddy-300">sample data</b>. The real
          model, backend and database are built during the official build phase (Dec 11–20).
        </p>
      </aside>

      {/* the phone */}
      <div
        className={cx(
          "relative mx-auto flex h-[calc(100dvh-var(--tour-h,0px))] w-full flex-col overflow-hidden bg-cream",
          "md:h-[820px] md:max-h-[calc(100dvh-var(--tour-h,0px)-48px)] md:w-[392px] md:rounded-[44px] md:border-[10px] md:border-[#0b1a10] md:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]",
        )}
      >
        {/* status bar */}
        <div className="flex h-7 shrink-0 items-center justify-between bg-forest-700 px-5 text-[11px] font-medium text-white/90">
          <span className="hidden md:inline">9:41</span>
          <Link href="/" className="-ml-1 flex items-center gap-1 rounded-full px-1.5 py-0.5 hover:bg-white/10 md:hidden">
            <ArrowLeft className="h-3 w-3" aria-hidden /> {L("ডেমো হাব", "Demo hub")}
          </Link>
          <span className="hidden h-5 w-24 rounded-full bg-[#0b1a10] md:block" aria-hidden />
          <span className="flex items-center gap-1">
            <WifiOff className="h-3 w-3" aria-hidden /> {L("অফলাইন", "Offline")}
          </span>
        </div>

        <main lang={lang} className="no-scrollbar relative flex-1 overflow-y-auto">
          {children}
        </main>

        {/* bottom nav */}
        <nav aria-label={L("প্রধান মেনু", "Main menu")} className="shrink-0 border-t border-forest-100 bg-white px-2 pb-2 pt-1.5">
          <ul className="grid grid-cols-5 items-end">
            {NAV.map((n) => {
              const active = path === n.href || (n.href === "/app/scan/" && path === "/app/diagnosis/");
              const Icon = n.icon;
              return (
                <li key={n.href} className="flex justify-center">
                  {n.primary ? (
                    <Link
                      href={n.href}
                      aria-label={L(n.bn, n.en)}
                      className="-mt-7 grid h-16 w-16 place-items-center rounded-full bg-paddy-500 text-forest-900 shadow-lg ring-4 ring-white transition active:scale-95"
                    >
                      <Icon className="h-7 w-7" />
                    </Link>
                  ) : (
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium",
                        active ? "text-forest-700" : "text-stone-500",
                      )}
                    >
                      <Icon className={cx("h-6 w-6", active && "fill-forest-100")} />
                      <span lang={lang}>{L(n.bn, n.en)}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/** Coloured header inside the phone */
export function AppHeader({
  title,
  subtitle,
  back,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  right?: React.ReactNode;
}) {
  const { L } = useLang();
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 bg-forest-700 px-4 pb-3 pt-2 text-white">
      {back && (
        <Link href={back} aria-label={L("পিছনে", "Back")} className="-ml-1 grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">
          <ArrowLeft className="h-5 w-5" />
        </Link>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-bold leading-tight">{title}</h1>
        {subtitle && <p className="truncate text-xs text-forest-100">{subtitle}</p>}
      </div>
      {right ?? <LangToggle tone="dark" />}
    </header>
  );
}
