"use client";

import Link from "next/link";
import { Smartphone, Server, Database, Radar, CloudSun, LayoutDashboard, BrainCircuit, BookOpenCheck, Network, ArrowDown, ArrowRight, Check, ArrowLeft } from "lucide-react";
import { Badge, cx } from "@/components/ui";

const BOXES = {
  phone: { icon: Smartphone, title: "Farmer PWA (Next.js)", lines: ["Bangla-first UI + voice", "On-device model (TF.js / ONNX Web)", "Works offline, syncs later"] },
  api: { icon: Server, title: "FastAPI backend", lines: ["Sync & diagnosis log", "Expert queue · alerts", "KPI events for SDG proof"] },
  db: { icon: Database, title: "PostgreSQL + PostGIS", lines: ["farmers, dealers, farms", "diagnoses, outbreak_clusters", "expert_cases, kpi_events"] },
  outbreak: { icon: Radar, title: "Outbreak engine", lines: ["DBSCAN / grid + threshold", "Runs on a schedule", "Creates village alerts"] },
  weather: { icon: CloudSun, title: "Weather + rules", lines: ["Open-Meteo forecast", "Our spray-timing rules", "Our disease-risk rules"] },
  dash: { icon: LayoutDashboard, title: "Dealer & Officer dashboards", lines: ["Role-based login", "Map, charts, expert replies", "SDG impact panel"] },
};

function Box({ k, accent }: { k: keyof typeof BOXES; accent?: boolean }) {
  const b = BOXES[k];
  return (
    <div className={cx("rounded-2xl p-4 ring-1", accent ? "bg-forest-700 text-white ring-forest-700" : "bg-white ring-forest-900/10")}>
      <p className="flex items-center gap-2 font-bold">
        <b.icon className={cx("h-5 w-5", accent ? "text-paddy-300" : "text-forest-600")} /> {b.title}
      </p>
      <ul className={cx("mt-2 space-y-0.5 text-sm", accent ? "text-forest-100" : "text-stone-600")}>
        {b.lines.map((l) => (
          <li key={l}>· {l}</li>
        ))}
      </ul>
    </div>
  );
}

const OWN = [
  { icon: BrainCircuit, t: "Own image model", d: "MobileNetV3 / EfficientNet-B0 fine-tuned on Bangladeshi rice-leaf datasets + our own field photos. Unknown class, confidence threshold, Grad-CAM." },
  { icon: BookOpenCheck, t: "Own Bangla knowledge base", d: "IPM-first treatment curated from BRRI, BARI and DAE guidance. No free-form chemical advice from any LLM." },
  { icon: CloudSun, t: "Own weather & risk rules", d: "Spray-window and disease-risk rules on top of the raw forecast." },
  { icon: Network, t: "Own outbreak engine", d: "Clusters diagnoses by disease and upazila, then alerts nearby farmers." },
];

const PLAN = [
  ["D1", "Backend, database and auth scaffold · dataset cleaning"],
  ["D2–3", "Model training v1 · export to the browser for offline use"],
  ["D4", "Diagnosis flow end to end"],
  ["D5", "Treatment knowledge base + Bangla voice · guardrail + expert queue"],
  ["D6", "Weather and spray-risk rules"],
  ["D7", "Outbreak engine, map and alerts"],
  ["D8", "Dealer & Officer dashboards · SDG impact panel"],
  ["D9", "Real-photo testing · model v2 · seed demo data · bug fixes"],
  ["D10", "Polish · README · model card · metrics · backup demo video"],
];

const TARGETS = [
  ["Top-1 accuracy (held-out set)", "≥ 90%"],
  ["Macro F1 on real Bangladesh field photos", "≥ 0.80"],
  ["Inference time on a ৳12k Android phone", "≤ 2 s"],
  ["Model size (offline download)", "≤ 15 MB"],
  ["Non-leaf / blurry images caught by guardrail", "≥ 95%"],
];

export default function HowItWorks() {
  return (
    <div className="min-h-dvh pb-[var(--tour-h,0px)]">
      <header className="relative overflow-hidden bg-forest-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/paddy-gaibandha.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest-900/85" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8">
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm">
            <Link href="/" className="mr-3 inline-flex items-center gap-2 text-forest-100 hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Demo hub
            </Link>
            {[
              { href: "/app/", label: "Farmer app" },
              { href: "/dealer/", label: "Dealer" },
              { href: "/officer/", label: "Officer / NGO" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full px-3 py-1 text-forest-100 ring-1 ring-white/20 hover:bg-white/10 hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
          <h1 className="mt-6 text-4xl font-bold">How KrishiBondhu works</h1>
          <p className="mt-2 max-w-2xl text-forest-100">
            The planned architecture, what makes it more than an AI wrapper, and how the team builds it during the official 10-day build
            phase (Dec 11–20). This mockup contains <b className="text-paddy-300">no backend, database or AI code</b>, as Rulebook §5.3 requires.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8">
        {/* architecture */}
        <section>
          <h2 className="text-2xl font-bold text-forest-900">Architecture</h2>
          <div className="mt-5 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <Box k="phone" accent />
            <ArrowRight className="mx-auto hidden h-6 w-6 text-forest-300 lg:block" aria-hidden />
            <ArrowDown className="mx-auto h-6 w-6 text-forest-300 lg:hidden" aria-hidden />
            <div className="space-y-3">
              <Box k="api" />
              <Box k="db" />
            </div>
            <ArrowRight className="mx-auto hidden h-6 w-6 text-forest-300 lg:block" aria-hidden />
            <ArrowDown className="mx-auto h-6 w-6 text-forest-300 lg:hidden" aria-hidden />
            <div className="space-y-3">
              <Box k="outbreak" />
              <Box k="weather" />
              <Box k="dash" />
            </div>
          </div>
          <p className="mt-3 text-sm text-stone-600">
            The diagnosis runs on the phone, so the server cost per diagnosis is close to zero and the app works in villages with no internet.
          </p>
        </section>

        {/* not a wrapper */}
        <section>
          <h2 className="text-2xl font-bold text-forest-900">Why it isn&apos;t a wrapper</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OWN.map((o) => (
              <div key={o.t} className="rounded-2xl bg-white p-4 ring-1 ring-forest-900/5">
                <o.icon className="h-7 w-7 text-forest-600" />
                <p className="mt-2 font-bold text-forest-900">{o.t}</p>
                <p className="mt-1 text-sm text-stone-600">{o.d}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* plan */}
          <section>
            <h2 className="text-2xl font-bold text-forest-900">10-day build plan</h2>
            <p className="text-sm text-stone-600">Small daily commits from every coder&apos;s own GitHub account, on at least 8 of the 10 days.</p>
            <ol className="mt-4 space-y-2">
              {PLAN.map(([d, t]) => (
                <li key={d} className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-forest-900/5">
                  <span className="w-12 shrink-0 font-bold text-paddy-700">{d}</span>
                  <span className="text-sm text-stone-700">{t}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* targets */}
          <section>
            <h2 className="text-2xl font-bold text-forest-900">Model targets</h2>
            <p className="text-sm text-stone-600">
              These are goals, not results. Real accuracy, F1 and the confusion matrix go in the README once the model is trained.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/5">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-stone-100">
                  {TARGETS.map(([m, v]) => (
                    <tr key={m}>
                      <td className="p-3 text-stone-700">{m}</td>
                      <td className="p-3 text-right font-bold text-forest-900">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3"><Badge tone="gold">Targets · not measured yet</Badge></div>

            <h3 className="mt-8 text-lg font-bold text-forest-900">Business model</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
              {[
                "Free for farmers, always",
                "Dealer Pro subscription: about ৳300–500 per shop per month",
                "Clearly labelled, verified agri-input listings (IPM advice always first)",
                "Anonymised crop-health dashboards for NGOs, MFIs and insurers",
              ].map((x) => (
                <li key={x} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-forest-600" />{x}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
