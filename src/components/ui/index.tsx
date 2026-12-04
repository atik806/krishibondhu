import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Card({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cx("rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(20,83,45,0.06),0_8px_24px_-12px_rgba(20,83,45,0.18)] ring-1 ring-forest-900/5", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

type Tone = "green" | "gold" | "red" | "amber" | "blue" | "gray" | "dark";
const TONES: Record<Tone, string> = {
  green: "bg-forest-50 text-forest-700 ring-forest-200",
  gold: "bg-paddy-50 text-paddy-700 ring-paddy-300",
  red: "bg-red-50 text-red-700 ring-red-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  blue: "bg-sky-50 text-sky-800 ring-sky-200",
  gray: "bg-stone-100 text-stone-700 ring-stone-200",
  dark: "bg-forest-900/80 text-white ring-white/20",
};

export function Badge({ tone = "green", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", TONES[tone], className)}>
      {children}
    </span>
  );
}

export function SampleBadge({ className }: { className?: string }) {
  return (
    <Badge tone="gold" className={className}>
      Sample data · demo only
    </Badge>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  onClick,
}: {
  href: string;
  variant?: "primary" | "gold" | "ghost" | "outline";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const v = {
    primary: "bg-forest-700 text-white hover:bg-forest-800",
    gold: "bg-paddy-500 text-forest-900 hover:bg-paddy-300",
    ghost: "text-forest-700 hover:bg-forest-50",
    outline: "ring-1 ring-forest-300 text-forest-700 bg-white hover:bg-forest-50",
  }[variant];
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cx("inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold transition active:scale-[0.98]", v, className)}
    >
      {children}
    </Link>
  );
}

export function ProgressBar({ value, tone = "green", label }: { value: number; tone?: "green" | "gold" | "red"; label?: string }) {
  const color = { green: "bg-forest-500", gold: "bg-paddy-500", red: "bg-red-500" }[tone];
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={cx("h-full rounded-full transition-[width] duration-700", color)} style={{ width: `${value}%` }} />
    </div>
  );
}

export function SectionTitle({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx("mb-2 flex items-end justify-between gap-2", className)}>
      <h2 className="text-base font-bold text-forest-900">{children}</h2>
      {action}
    </div>
  );
}
