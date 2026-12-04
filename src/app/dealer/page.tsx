"use client";

import Link from "next/link";
import { Camera, AlertTriangle, Info, CloudRain, Check, ShieldCheck, BadgeCheck } from "lucide-react";
import { DashboardShell, Kpi, Panel } from "@/components/dashboard/Shell";
import { Badge, ProgressBar, cx } from "@/components/ui";
import { CUSTOMERS, DEALER, DEALER_KPIS, DEALER_TOP, DEMAND_HINTS } from "@/data/dashboard";

export default function DealerDashboard() {
  return (
    <DashboardShell
      role="Dealer Pro"
      user={DEALER.shop}
      title={DEALER.shop}
      subtitle={`${DEALER.upazila} · agro-input dealer using KrishiBondhu to diagnose customers' crops correctly`}
      actions={
        <Link href="/app/scan/" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-paddy-500 px-4 font-semibold text-forest-900 hover:bg-paddy-300">
          <Camera className="h-4 w-4" /> Diagnose for a customer
        </Link>
      }
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {DEALER_KPIS.map((k, i) => (
          <Kpi key={k.label} label={k.label} value={k.value} accent={i === 0} />
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel title="Demand hints" desc="From nearby outbreak clusters and the weather rules" className="xl:col-span-2">
          <ul className="space-y-2">
            {DEMAND_HINTS.map((h, i) => (
              <li key={i} className={cx("flex gap-3 rounded-xl p-3 text-sm ring-1", h.level === "danger" ? "bg-red-50 ring-red-200" : h.level === "watch" ? "bg-sky-50 ring-sky-200" : "bg-forest-50 ring-forest-100")}>
                {h.level === "danger" ? <AlertTriangle className="h-5 w-5 shrink-0 text-red-600" /> : h.level === "watch" ? <CloudRain className="h-5 w-5 shrink-0 text-sky-700" /> : <Info className="h-5 w-5 shrink-0 text-forest-600" />}
                <span className="text-stone-800">{h.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-stone-500">
            <ShieldCheck className="h-3.5 w-3.5 text-forest-600" /> Correct advice always comes first. Hints never push a product the diagnosis doesn&apos;t need.
          </p>
        </Panel>

        <Panel title="Top diseases this week">
          <ul className="space-y-3">
            {DEALER_TOP.map((d) => (
              <li key={d.disease}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-forest-900">{d.disease}</span>
                  <span className="text-stone-500">{d.count}</span>
                </div>
                <ProgressBar value={d.share} tone={d.disease === "Rice Blast" ? "red" : "gold"} label={d.disease} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel title="Customer history" desc="Every farmer you helped, so the next visit starts from what happened last time" className="xl:col-span-2">
          <div className="-mx-4 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                  <th className="px-4 py-2 font-semibold sm:px-2">Farmer</th>
                  <th className="px-2 py-2 font-semibold">Village</th>
                  <th className="px-2 py-2 font-semibold">Crop</th>
                  <th className="px-2 py-2 font-semibold">Last diagnosis</th>
                  <th className="px-2 py-2 font-semibold">Advice given</th>
                  <th className="px-2 py-2 font-semibold">When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {CUSTOMERS.map((c) => (
                  <tr key={c.id} className="hover:bg-stone-50">
                    <td className="px-4 py-2.5 font-semibold text-forest-900 sm:px-2">{c.id}</td>
                    <td className="px-2 py-2.5">{c.village}</td>
                    <td className="px-2 py-2.5">{c.crop}</td>
                    <td className="px-2 py-2.5">
                      <Badge tone={c.last === "Healthy" ? "green" : c.last.startsWith("Not sure") ? "blue" : "red"}>{c.last}</Badge>
                    </td>
                    <td className="px-2 py-2.5 text-stone-600">{c.advice}</td>
                    <td className="px-2 py-2.5 text-stone-500">{c.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <section className="rounded-2xl bg-forest-900 p-5 text-white">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-paddy-300">
            <BadgeCheck className="h-4 w-4" /> Your plan
          </p>
          <p className="mt-2 text-2xl font-bold">{DEALER.plan}</p>
          <p className="mt-1">
            <span className="text-4xl font-bold text-paddy-300">৳{DEALER.price}</span>
            <span className="text-forest-100"> / month</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-forest-50">
            {["Unlimited diagnoses for customers", "Customer history & follow-ups", "Outbreak + weather demand hints", "Verified product guidance (IPM first)", "Priority expert replies"].map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="h-4 w-4 shrink-0 text-paddy-300" /> {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-white/10 p-3 text-xs text-forest-100">
            Farmers always use KrishiBondhu for free. Pay with bKash. Price to be validated in dealer interviews.
          </p>
        </section>
      </div>
    </DashboardShell>
  );
}
