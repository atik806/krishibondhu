"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cpu, WifiOff, Flame, ChevronRight, RotateCcw, UserRound, ShieldAlert, Info } from "lucide-react";
import { useLang, useNum } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { LeafImage } from "@/components/farmer/LeafImage";
import { ConfidenceMeter } from "@/components/farmer/bits";
import { Badge, Card, cx } from "@/components/ui";
import { SAMPLES } from "@/data/diseases";
import { useDemo } from "@/components/tour/DemoProvider";

const SCAN_MS = 2000;

/**
 * DEMO: simulated result. No model runs here: after a 2-second scan animation the
 * pre-written result for the chosen sample is shown. The real on-device model
 * (TensorFlow.js / ONNX Runtime Web) is built during Dec 11–20.
 */
export default function DiagnosisPage() {
  const { L } = useLang();
  const n = useNum();
  const { sample } = useDemo();
  const s = SAMPLES[sample];
  const [scanning, setScanning] = useState(true);
  const [heat, setHeat] = useState(true);

  useEffect(() => {
    setScanning(true);
    const t = setTimeout(() => setScanning(false), SCAN_MS);
    return () => clearTimeout(t);
  }, [sample]);

  const sevTone = s.severity === "high" ? "red" : s.severity === "medium" ? "amber" : "green";
  const sevLabel = { high: L("গুরুতর", "Severe"), medium: L("মাঝারি", "Moderate"), low: L("হালকা", "Mild") }[s.severity];

  return (
    <div className="pb-6">
      <AppHeader title={L("রোগ নির্ণয়", "Diagnosis")} subtitle={L(s.crop)} back="/app/scan/" />

      {/* photo + heatmap */}
      <div className="relative mx-4 mt-3 aspect-square overflow-hidden rounded-3xl shadow-lg">
        <LeafImage sample={sample} heatmap={!scanning && heat} fill />
        {scanning && (
          <>
            <div className="absolute inset-0 bg-forest-900/30" />
            <div className="absolute inset-x-0 h-1 animate-scan bg-paddy-300 shadow-[0_0_24px_6px_rgba(240,205,107,0.8)]" />
          </>
        )}
        {!scanning && s.lesions.length > 0 && (
          <button
            type="button"
            onClick={() => setHeat((h) => !h)}
            aria-pressed={heat}
            className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"
          >
            <Flame className="h-3.5 w-3.5 text-orange-400" />
            {L("হিটম্যাপ", "Heatmap")} {heat ? L("চালু", "on") : L("বন্ধ", "off")}
          </button>
        )}
      </div>

      {scanning ? (
        <div className="mx-4 mt-5 text-center" aria-live="polite">
          <Cpu className="mx-auto h-8 w-8 animate-pulse text-forest-600" />
          <p className="mt-2 text-lg font-bold text-forest-900">{L("পাতা পরীক্ষা করা হচ্ছে…", "Checking the leaf…")}</p>
          <p className="text-sm text-stone-500">{L("ফোনেই হচ্ছে, ইন্টারনেট লাগছে না", "Running on the phone, no internet needed")}</p>
        </div>
      ) : s.isGuardrail ? (
        <GuardrailResult />
      ) : (
        <div className="mx-4 mt-4 animate-pop space-y-4" aria-live="polite">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone="green"><WifiOff className="h-3 w-3" /> {L("অফলাইন · ফোনে", "Offline · on-device")}</Badge>
            <Badge tone="gray">{L(`${n("1.8")} সেকেন্ড`, "1.8 s")}</Badge>
            <Badge tone="gold">{L("ডেমো ফলাফল", "Demo result")}</Badge>
          </div>

          <Card>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">{L("সম্ভাব্য রোগ", "Likely disease")}</p>
                <h2 className="text-2xl font-bold text-forest-900">{L(s.name)}</h2>
                <p className="text-sm italic text-stone-500">{s.scientific}</p>
              </div>
              <Badge tone={sevTone}>{sevLabel}</Badge>
            </div>
            <div className="mt-4">
              <ConfidenceMeter value={s.confidence} />
            </div>
            <p className="mt-4 flex gap-2 rounded-xl bg-forest-50 p-3 text-sm text-forest-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
              {L(s.symptoms)}
            </p>
            {s.lesions.length > 0 && (
              <p className="mt-2 text-xs text-stone-500">
                <Flame className="mr-1 inline h-3 w-3 text-orange-500" />
                {L("লাল অংশে AI রোগের চিহ্ন দেখেছে (Grad-CAM)", "Red areas show where the AI saw the disease (Grad-CAM)")}
              </p>
            )}
          </Card>

          <Link
            href="/app/treatment/"
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-forest-700 text-lg font-bold text-white transition active:scale-[0.99]"
          >
            {L("কী করবেন দেখুন", "See what to do")} <ChevronRight className="h-5 w-5" />
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/app/scan/" className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-white text-sm font-semibold text-forest-700 ring-1 ring-forest-200">
              <RotateCcw className="h-4 w-4" /> {L("আবার তুলুন", "Retake")}
            </Link>
            <Link href="/app/expert/" className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-white text-sm font-semibold text-forest-700 ring-1 ring-forest-200">
              <UserRound className="h-4 w-4" /> {L("বিশেষজ্ঞকে দেখান", "Ask an expert")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function GuardrailResult() {
  const { L } = useLang();
  const s = SAMPLES.unknown;
  return (
    <div className="mx-4 mt-4 animate-pop space-y-4" aria-live="polite">
      <div className="rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-300">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-400 text-amber-950">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-amber-950">{L("নিশ্চিত নই", "Not sure")}</h2>
            <p className="text-sm font-medium text-amber-900">{L("আমরা আন্দাজে উত্তর দিই না", "We never guess")}</p>
          </div>
        </div>
        <p className="mt-3 text-[15px] text-amber-950">{L(s.symptoms)}</p>
        <div className="mt-3">
          <ConfidenceMeter value={s.confidence} />
        </div>
        <p className="mt-3 rounded-xl bg-white/70 p-2.5 text-sm font-semibold text-amber-950">{L(s.spray.note)}</p>
      </div>
      <Link
        href="/app/expert/"
        className={cx("flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-forest-700 text-lg font-bold text-white")}
      >
        <UserRound className="h-5 w-5" /> {L("বিশেষজ্ঞের কাছে পাঠান", "Send to an expert")}
      </Link>
      <Link
        href="/app/scan/"
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white font-semibold text-forest-700 ring-1 ring-forest-200"
      >
        <RotateCcw className="h-4 w-4" /> {L("আবার ছবি তুলুন", "Retake photo")}
      </Link>
    </div>
  );
}
