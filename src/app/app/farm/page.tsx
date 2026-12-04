"use client";

import Link from "next/link";
import { Ruler, Leaf, CheckCircle2, UserRound, Clock, Ban } from "lucide-react";
import { useLang, useNum } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { LeafImage } from "@/components/farmer/LeafImage";
import { Card, SectionTitle, Badge, cx } from "@/components/ui";
import { FARMER, PLOTS, HISTORY, SEASON } from "@/data/farm";
import { SAMPLES } from "@/data/diseases";
import { useDemo } from "@/components/tour/DemoProvider";

export default function FarmPage() {
  const { L } = useLang();
  const n = useNum();
  const { setSample } = useDemo();
  const avoided = HISTORY.filter((h) => h.sprayAvoided).length;

  return (
    <div className="pb-6">
      <AppHeader title={L("আমার খামার", "My Farm")} subtitle={`${L(FARMER.name)} · ${L(FARMER.helper)}`} back="/app/" />
      <div className="space-y-5 px-4 pt-4">
        {/* season strip */}
        <div className="grid grid-cols-3 gap-2">
          {SEASON.map((s) => (
            <div key={s.key} className={cx("rounded-2xl p-2.5 text-center ring-1", s.active ? "bg-forest-700 text-white ring-forest-700" : "bg-white text-stone-600 ring-stone-200")}>
              <p className="font-bold">{L(s.name)}</p>
              <p className="text-[11px] opacity-80">{L(s.months)}</p>
            </div>
          ))}
        </div>

        {/* companion insight */}
        <div className="rounded-2xl bg-paddy-50 p-3.5 ring-1 ring-paddy-300">
          <p className="font-semibold text-forest-900">
            {L("মনে রাখবেন: গত আমনে পুকুরপাড়ের জমিতে বাদামি দাগ হয়েছিল। এবার পটাশ সার আগেই দিন।", "Reminder: last Aman your pond-side plot had brown spot. Apply potash early this time.")}
          </p>
          <p className="mt-1 flex items-center gap-1 text-sm text-paddy-700">
            <Ban className="h-4 w-4" /> {L(`এই বছর ${n(avoided)} বার অপ্রয়োজনীয় স্প্রে বাঁচিয়েছেন`, `You avoided ${avoided} unnecessary sprays this year`)}
          </p>
        </div>

        {/* plots */}
        <section>
          <SectionTitle>{L("আমার জমি", "My plots")}</SectionTitle>
          <ul className="space-y-2">
            {PLOTS.map((p) => (
              <li key={p.id}>
                <Card className="flex items-center gap-3 p-3">
                  <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-xl", p.health === "sick" ? "bg-red-100 text-red-700" : p.health === "watch" ? "bg-amber-100 text-amber-700" : "bg-forest-100 text-forest-700")}>
                    <Leaf className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-forest-900">{L(p.name)}</p>
                    <p className="truncate text-xs text-stone-500">{L(p.crop)} · {L(p.stage)}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-stone-500"><Ruler className="h-3.5 w-3.5" />{n(p.areaDecimal)} {L("শতাংশ", "dec")}</span>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        {/* history */}
        <section>
          <SectionTitle>{L("আগের পরীক্ষা ও ফলাফল", "Past checks & results")}</SectionTitle>
          <ol className="relative space-y-3 border-l-2 border-forest-100 pl-4">
            {HISTORY.map((h) => {
              const s = SAMPLES[h.sample];
              const Icon = h.status === "recovered" ? CheckCircle2 : h.status === "expert" ? UserRound : Clock;
              return (
                <li key={h.id} className="relative">
                  <span className="absolute -left-[27px] top-3 grid h-5 w-5 place-items-center rounded-full bg-white ring-2 ring-forest-200">
                    <Icon className={cx("h-3.5 w-3.5", h.status === "recovered" ? "text-forest-600" : h.status === "expert" ? "text-sky-600" : "text-amber-600")} />
                  </span>
                  <Link
                    href={h.status === "expert" ? "/app/expert/" : "/app/diagnosis/"}
                    onClick={() => setSample(h.sample)}
                    className="flex gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-forest-100"
                  >
                    <LeafImage sample={h.sample} compact className="h-14 w-14 shrink-0 rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-stone-500">{L(h.date)} · {L(h.plot)}</p>
                      <p className="font-semibold text-forest-900">{L(s.name)}</p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <Badge tone={h.status === "recovered" ? "green" : h.status === "expert" ? "blue" : "amber"}>{L(h.outcome)}</Badge>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
