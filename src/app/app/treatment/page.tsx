"use client";

import Link from "next/link";
import { Tractor, Bug, FlaskConical, ShieldCheck, CloudRain, BookOpen, CheckCircle2, Ban } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { VoiceButton } from "@/components/farmer/bits";
import { Card, Badge, cx } from "@/components/ui";
import { SAMPLES, type IpmStep } from "@/data/diseases";
import { SPRAY_ADVICE } from "@/data/weather";
import { useDemo } from "@/components/tour/DemoProvider";

export default function TreatmentPage() {
  const { L } = useLang();
  const { sample } = useDemo();
  // If the guardrail sample is selected, show the blast plan (the treatment screen needs a disease).
  const s = SAMPLES[sample === "unknown" ? "blast" : sample];

  const groups: { key: string; icon: typeof Tractor; title: string; sub: string; steps: IpmStep[]; tone: string }[] = [
    { key: "c", icon: Tractor, title: L("১. মাঠের যত্ন", "1. Field practices"), sub: L("আগে এগুলো করুন", "Do these first"), steps: s.ipm.cultural, tone: "bg-forest-600" },
    { key: "b", icon: Bug, title: L("২. জৈব ও প্রতিরোধ", "2. Biological & prevention"), sub: L("রাসায়নিক ছাড়া", "Without chemicals"), steps: s.ipm.biological, tone: "bg-forest-500" },
    { key: "x", icon: FlaskConical, title: L("৩. রাসায়নিক (শেষ উপায়)", "3. Chemical (last resort)"), sub: L("শুধু দরকার হলে", "Only if needed"), steps: s.ipm.chemical, tone: "bg-paddy-600" },
  ];

  return (
    <div className="pb-6">
      <AppHeader title={L("কী করবেন", "What to do")} subtitle={L(s.name)} back="/app/diagnosis/" />

      <div className="space-y-4 px-4 pt-4">
        <VoiceButton />

        <div className="flex items-center gap-2 rounded-2xl bg-forest-50 p-3 text-sm text-forest-900 ring-1 ring-forest-200">
          <ShieldCheck className="h-5 w-5 shrink-0 text-forest-600" />
          <span>
            <b>{L("সমন্বিত বালাই ব্যবস্থাপনা (IPM) আগে।", "IPM first.")}</b>{" "}
            {L("রাসায়নিক শুধু শেষ উপায়।", "Chemicals are only the last option.")}
          </span>
        </div>

        {/* spray verdict */}
        <div className={cx("flex gap-3 rounded-2xl p-3.5 ring-1", s.spray.needed ? "bg-paddy-50 ring-paddy-300" : "bg-forest-50 ring-forest-200")}>
          {s.spray.needed ? <FlaskConical className="h-6 w-6 shrink-0 text-paddy-700" /> : <Ban className="h-6 w-6 shrink-0 text-forest-600" />}
          <div>
            <p className="font-bold text-forest-900">{s.spray.needed ? L("স্প্রে হয়তো লাগবে", "Spray may be needed") : L("স্প্রে লাগবে না", "No spray needed")}</p>
            <p className="text-sm text-stone-700">{L(s.spray.note)}</p>
          </div>
        </div>

        {/* IPM ladder */}
        <ol className="space-y-3">
          {groups.map((g) => (
            <li key={g.key}>
              <Card className="p-0">
                <div className="flex items-center gap-3 border-b border-stone-100 p-3">
                  <span className={cx("grid h-10 w-10 place-items-center rounded-xl text-white", g.tone)}>
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-bold text-forest-900">{g.title}</h2>
                    <p className="text-xs text-stone-500">{g.sub}</p>
                  </div>
                </div>
                {g.steps.length === 0 ? (
                  <p className="flex items-center gap-2 p-3 text-sm font-medium text-forest-700">
                    <CheckCircle2 className="h-4 w-4" /> {L("এই রোগে দরকার নেই", "Not needed for this disease")}
                  </p>
                ) : (
                  <ul className="divide-y divide-stone-100">
                    {g.steps.map((st, i) => (
                      <li key={i} className="flex gap-3 p-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-500" />
                        <div>
                          <p className="font-semibold text-forest-900">{L(st.title)}</p>
                          <p className="text-sm text-stone-600">{L(st.detail)}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </li>
          ))}
        </ol>

        {/* weather timing */}
        <Link href="/app/weather/" className="flex items-center gap-3 rounded-2xl bg-sky-50 p-3.5 ring-1 ring-sky-200">
          <CloudRain className="h-7 w-7 shrink-0 text-sky-700" />
          <div className="text-sm">
            <p className="font-bold text-sky-950">{L(SPRAY_ADVICE.today)}</p>
            <p className="text-sky-900">{L("ভালো সময়:", "Best time:")} <b>{L(SPRAY_ADVICE.best)}</b></p>
          </div>
        </Link>

        {s.safety.en && (
          <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-900 ring-1 ring-red-200">
            <b>{L("সাবধান:", "Safety:")}</b> {L(s.safety)}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-stone-500">
          <BookOpen className="h-4 w-4" />
          <span>{s.source}</span>
        </div>
        <Badge tone="gold">{L("ডেমো কনটেন্ট · যাচাই করা হবে", "Demo content · to be verified")}</Badge>
      </div>
    </div>
  );
}
