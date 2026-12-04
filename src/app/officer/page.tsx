"use client";

import { useState } from "react";
import { AlertTriangle, Eye, Info, Send, CheckCircle2, Clock, Target } from "lucide-react";
import { DashboardShell, Kpi, Panel } from "@/components/dashboard/Shell";
import { OutbreakMap } from "@/components/dashboard/OutbreakMap";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { LeafImage } from "@/components/farmer/LeafImage";
import { Badge, cx } from "@/components/ui";
import { CLUSTERS, DISEASE_LABEL, UPAZILAS } from "@/data/outbreaks";
import { ALERT_LOG, EXPERT_CASES, SDG_KPIS } from "@/data/dashboard";

export default function OfficerDashboard() {
  const [replied, setReplied] = useState<string[]>([]);
  const [draft, setDraft] = useState<Record<string, string>>({});

  return (
    <DashboardShell
      role="Officer / NGO view"
      user="Upazila Agriculture Office (demo)"
      title="Crop health · Mymensingh division"
      subtitle="Outbreak clusters, expert queue and SDG impact. Updated every 15 min in the real build."
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Active outbreak clusters" value="2" sub="1 active · 1 watch" accent />
        <Kpi label="Diagnoses (7 days)" value="1,284" delta="+38% vs last week" />
        <Kpi label="Cases waiting for expert" value={String(EXPERT_CASES.filter((c) => c.status === "new").length - replied.length)} delta="avg reply 1 h 40 m" />
        <Kpi label="Farmers alerted" value="1,240" delta="SMS + in-app" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Panel id="map" title="Outbreak map" desc="Each dot is an upazila. Circles are clusters found by the outbreak engine." className="xl:col-span-3">
          <OutbreakMap />
        </Panel>

        <div className="space-y-4 xl:col-span-2">
          <Panel title="Clusters">
            <ul className="space-y-2">
              {CLUSTERS.map((c) => (
                <li key={c.id} className={cx("rounded-xl p-3 ring-1", c.status === "active" ? "bg-red-50 ring-red-200" : "bg-amber-50 ring-amber-200")}>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-forest-900">
                      {c.id} · {DISEASE_LABEL[c.disease].en}
                    </p>
                    <Badge tone={c.status === "active" ? "red" : "amber"}>{c.status === "active" ? "Active" : "Watch"}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-stone-700">
                    {c.cases} cases · {c.radiusKm} km radius · since {c.since.en}
                  </p>
                  <p className="text-xs text-stone-500">{c.upazilas.map((id) => UPAZILAS.find((u) => u.id === id)?.name.en).join(", ")}</p>
                  {c.status === "active" ? (
                    <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-red-700">
                      <Send className="h-3.5 w-3.5" /> Alert sent to {c.alertedFarmers.toLocaleString("en-US")} farmers
                    </p>
                  ) : (
                    <button type="button" className="mt-2 rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white">
                      Send alert to nearby farmers
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Alert log">
            <ul className="space-y-2.5">
              {ALERT_LOG.map((a, i) => (
                <li key={i} className="flex gap-2.5 text-sm">
                  {a.level === "danger" ? <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" /> : a.level === "watch" ? <Eye className="h-4 w-4 shrink-0 text-amber-600" /> : <Info className="h-4 w-4 shrink-0 text-sky-600" />}
                  <span className="text-stone-700">
                    <b className="mr-1 text-stone-900">{a.time}</b>
                    {a.text}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <Panel id="queue" title="Expert queue" desc="The guardrail sends low-confidence, non-leaf and severe cases here. The AI never guesses." className="mt-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {EXPERT_CASES.map((c) => {
            const done = c.status === "replied" || replied.includes(c.id);
            return (
              <article key={c.id} className="flex flex-col overflow-hidden rounded-2xl ring-1 ring-stone-200">
                <LeafImage sample={c.sample} compact className="aspect-[16/9]" />
                <div className="flex flex-1 flex-col p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-500">{c.id}</span>
                    {done ? <Badge tone="green"><CheckCircle2 className="h-3 w-3" />Replied</Badge> : <Badge tone="amber"><Clock className="h-3 w-3" />{c.waiting}</Badge>}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-forest-900">{c.farmer}</p>
                  <p className="text-xs text-stone-500">{c.upazila}</p>
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-stone-50 px-2 py-1.5 text-xs">
                    <span>AI: <b>{c.aiGuess}</b></span>
                    <span className={cx("font-bold", c.confidence < 0.6 ? "text-red-600" : "text-forest-700")}>{Math.round(c.confidence * 100)}%</span>
                  </div>
                  <p className="mt-1 text-[11px] text-stone-500">Why here: {c.reason}</p>
                  {done ? (
                    <p className="mt-2 rounded-lg bg-forest-50 p-2 text-xs text-forest-900">{c.reply ?? draft[c.id] ?? "Reply sent to farmer in Bangla."}</p>
                  ) : (
                    <div className="mt-auto pt-2">
                      <label className="sr-only" htmlFor={`r-${c.id}`}>Reply to {c.id}</label>
                      <textarea
                        id={`r-${c.id}`}
                        rows={2}
                        placeholder="Write advice (sent in Bangla)…"
                        value={draft[c.id] ?? ""}
                        onChange={(e) => setDraft((d) => ({ ...d, [c.id]: e.target.value }))}
                        className="w-full resize-none rounded-lg border border-stone-200 p-2 text-xs focus:border-forest-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setReplied((r) => [...r, c.id])}
                        className="mt-1.5 w-full rounded-lg bg-forest-700 py-2 text-xs font-semibold text-white hover:bg-forest-800"
                      >
                        Send reply
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Panel title="Diagnoses by disease · last 7 days" className="xl:col-span-2">
          <TrendChart />
        </Panel>
        <Panel
          id="sdg"
          title="SDG impact panel"
          desc="The product logs this proof itself: every diagnosis, advice followed and spray avoided becomes a KPI event."
          right={<Badge tone="gold">Sample numbers</Badge>}
          className="xl:col-span-3"
        >
          <div className="mb-3 flex flex-wrap gap-2">
            {[
              { t: "2.3", d: "Small-farmer productivity & income", c: "bg-[#DDA63A]" },
              { t: "2.4", d: "Sustainable, resilient farming", c: "bg-[#DDA63A]" },
              { t: "12.4", d: "Less chemical release", c: "bg-[#BF8B2E]" },
              { t: "13.1", d: "Climate resilience", c: "bg-[#3F7E44]" },
            ].map((s) => (
              <span key={s.t} className="flex items-center gap-2 rounded-xl bg-stone-50 py-1 pl-1 pr-3 text-xs ring-1 ring-stone-200">
                <span className={cx("rounded-lg px-2 py-1 font-bold text-white", s.c)}>{s.t}</span>
                {s.d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {SDG_KPIS.map((k) => (
              <div key={k.key} className="rounded-xl bg-forest-50 p-3 ring-1 ring-forest-100">
                <p className="text-[11px] font-medium text-stone-600">{k.label}</p>
                <p className="text-xl font-bold text-forest-900">{k.value}</p>
                <p className="text-[11px] text-forest-700">
                  <b>{k.sub}</b> · {k.delta}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-stone-500">
            <Target className="h-3.5 w-3.5" /> Pilot targets are set with the partner NGO before launch. All figures above are illustrative.
          </p>
        </Panel>
      </div>
    </DashboardShell>
  );
}
