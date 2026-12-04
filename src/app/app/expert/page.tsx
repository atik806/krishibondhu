"use client";

import { useEffect, useState } from "react";
import { Send, Inbox, UserCheck, MessageSquareText, Phone } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { LeafImage } from "@/components/farmer/LeafImage";
import { Card, Badge, cx } from "@/components/ui";
import { useDemo } from "@/components/tour/DemoProvider";

/** Expert-queue flow from the farmer's side. Statuses advance on a timer (demo only). */
export default function ExpertPage() {
  const { L } = useLang();
  const { sample } = useDemo();
  const [stage, setStage] = useState(0); // 0 sent, 1 seen, 2 replied

  useEffect(() => {
    const a = setTimeout(() => setStage(1), 1200);
    const b = setTimeout(() => setStage(2), 2800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const steps = [
    { icon: Send, label: L("পাঠানো হয়েছে", "Sent") },
    { icon: Inbox, label: L("বিশেষজ্ঞ দেখছেন", "Expert reviewing") },
    { icon: UserCheck, label: L("উত্তর এসেছে", "Replied") },
  ];

  return (
    <div className="pb-6">
      <AppHeader title={L("বিশেষজ্ঞের পরামর্শ", "Ask an expert")} subtitle={L("কেস EX-208", "Case EX-208")} back="/app/" />
      <div className="space-y-4 px-4 pt-4">
        <Card className="flex gap-3 p-3">
          <LeafImage sample={sample} compact className="h-20 w-20 shrink-0 rounded-xl" />
          <div className="text-sm">
            <p className="font-semibold text-forest-900">{L("আপনার ছবি ও তথ্য পাঠানো হয়েছে", "Your photo and details were sent")}</p>
            <p className="text-stone-600">{L("বোরো ধান · ত্রিশাল · পুকুরপাড়ের জমি", "Boro rice · Trishal · Pond-side plot")}</p>
            <Badge tone="amber" className="mt-1">{L("AI নিশ্চিত ছিল না", "AI was not sure")}</Badge>
          </div>
        </Card>

        {/* progress */}
        <ol className="flex items-center justify-between rounded-2xl bg-white p-3 ring-1 ring-forest-100" aria-label={L("কেসের অবস্থা", "Case status")}>
          {steps.map((s, i) => (
            <li key={i} className="flex flex-1 flex-col items-center gap-1 text-center">
              <span className={cx("grid h-10 w-10 place-items-center rounded-full transition", i <= stage ? "bg-forest-600 text-white" : "bg-stone-100 text-stone-400")}>
                <s.icon className="h-5 w-5" />
              </span>
              <span className={cx("text-[11px] font-medium", i <= stage ? "text-forest-800" : "text-stone-400")}>{s.label}</span>
            </li>
          ))}
        </ol>

        {stage < 2 ? (
          <p className="text-center text-sm text-stone-500" aria-live="polite">
            {L("সাধারণত ২ ঘণ্টার মধ্যে উত্তর আসে", "Experts usually reply within 2 hours")}
          </p>
        ) : (
          <div className="animate-pop rounded-3xl bg-white p-4 shadow-lg ring-1 ring-forest-200" aria-live="polite">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-700 font-bold text-white">কৃ</span>
              <div>
                <p className="font-bold text-forest-900">{L("কৃষি বিশেষজ্ঞ (ডেমো)", "Agri expert (demo)")}</p>
                <p className="text-xs text-stone-500">{L("উপসহকারী কৃষি কর্মকর্তা · ত্রিশাল", "Sub-Assistant Agriculture Officer · Trishal")}</p>
              </div>
            </div>
            <p className="mt-3 flex gap-2 rounded-2xl bg-forest-50 p-3 text-[15px] text-forest-900">
              <MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
              {L(
                "ছবিটা ঝাপসা। মনে হচ্ছে খোল পোড়া রোগের শুরু। গাছের গোড়ার দিকের পাতার কাছ থেকে আরেকটা ছবি দিন। আপাতত কোনো স্প্রে করবেন না।",
                "The photo is blurry. It may be early sheath blight. Send a close photo of the lower stem. Don't spray anything for now.",
              )}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-forest-700 font-semibold text-white">
                <Send className="h-4 w-4" /> {L("নতুন ছবি", "New photo")}
              </button>
              <button type="button" className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-white font-semibold text-forest-700 ring-1 ring-forest-200">
                <Phone className="h-4 w-4" /> {L("কল করুন", "Call")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
