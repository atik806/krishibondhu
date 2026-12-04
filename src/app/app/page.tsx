"use client";

import Link from "next/link";
import { Camera, AlertTriangle, ChevronRight, Droplets, Sprout, Leaf, MessageCircleQuestion } from "lucide-react";
import { useLang, useNum } from "@/components/i18n/LanguageProvider";
import { LangToggle } from "@/components/i18n/LangToggle";
import { Card, SectionTitle, Badge } from "@/components/ui";
import { SkyIcon } from "@/components/farmer/bits";
import { LeafImage } from "@/components/farmer/LeafImage";
import { FARMER, HISTORY } from "@/data/farm";
import { NOW, SPRAY_ADVICE, LOCATION } from "@/data/weather";
import { FARMER_ALERTS } from "@/data/outbreaks";
import { SAMPLES } from "@/data/diseases";
import { useDemo } from "@/components/tour/DemoProvider";

export default function FarmerHome() {
  const { L } = useLang();
  const n = useNum();
  const { setSample } = useDemo();
  const alert = FARMER_ALERTS[0];

  return (
    <div className="pb-6">
      {/* greeting */}
      <section className="relative overflow-hidden bg-forest-700 px-4 pb-16 pt-3 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/paddy-gaibandha.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/85 via-forest-800/70 to-forest-700/80" aria-hidden />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-sm text-forest-100">{L("আসসালামু আলাইকুম,", "Good morning,")}</p>
            <h1 className="text-2xl font-bold">{L(FARMER.name)}</h1>
            <p className="text-xs text-forest-100">{L(FARMER.village)}</p>
          </div>
          <LangToggle tone="dark" />
        </div>
      </section>

      {/* big primary action */}
      <div className="relative -mt-12 px-4">
        <Link
          href="/app/scan/"
          className="flex items-center gap-4 rounded-3xl bg-paddy-500 p-5 text-forest-900 shadow-xl shadow-paddy-700/20 ring-4 ring-white transition active:scale-[0.99]"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/50">
            <Camera className="h-9 w-9" />
          </span>
          <span className="flex-1">
            <span className="block text-2xl font-bold leading-tight">{L("ছবি তুলুন", "Take a photo")}</span>
            <span className="block text-sm font-medium">{L("অসুস্থ পাতার ছবি দিন, ২ সেকেন্ডে উত্তর", "Photo of the sick leaf, answer in 2 seconds")}</span>
          </span>
          <ChevronRight className="h-6 w-6" />
        </Link>
      </div>

      <div className="space-y-5 px-4 pt-5">
        {/* outbreak alert */}
        <Link href="/app/alerts/" className="block animate-pop">
          <div className="flex gap-3 rounded-2xl bg-red-50 p-3.5 ring-1 ring-red-200">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-600 text-white">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-red-800">
                {L("সতর্কতা: কাছে ব্লাস্ট রোগ ছড়াচ্ছে", "Alert: Blast spreading nearby")}
              </p>
              <p className="text-sm text-red-900/80">
                {n(alert.distanceKm)} {L("কিমি দূরে", "km away")} · {n(alert.cases)} {L("টি জমিতে", "fields")} · {L(alert.when)}
              </p>
            </div>
            <ChevronRight className="h-5 w-5 self-center text-red-700" />
          </div>
        </Link>

        {/* weather spray card */}
        <Link href="/app/weather/" className="block">
          <Card className="flex items-center gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sky-50">
              <SkyIcon sky={NOW.sky} className="h-8 w-8" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-stone-500">
                {L(LOCATION)} · {n(NOW.temp)}°C · <Droplets className="inline h-3 w-3" /> {n(NOW.humidity)}%
              </p>
              <p className="font-bold leading-snug text-forest-900">{L(SPRAY_ADVICE.today)}</p>
              <p className="text-sm font-semibold text-forest-600">
                {L("ভালো সময়:", "Best time:")} {L(SPRAY_ADVICE.best)}
              </p>
            </div>
          </Card>
        </Link>

        {/* quick actions */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { href: "/app/farm/", icon: Sprout, bn: "আমার খামার", en: "My Farm" },
            { href: "/app/treatment/", icon: Leaf, bn: "চিকিৎসা", en: "Treatment" },
            { href: "/app/expert/", icon: MessageCircleQuestion, bn: "বিশেষজ্ঞ", en: "Expert" },
          ].map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl bg-white text-sm font-semibold text-forest-800 ring-1 ring-forest-100"
            >
              <q.icon className="h-6 w-6 text-forest-600" />
              {L(q.bn, q.en)}
            </Link>
          ))}
        </div>

        {/* recent */}
        <section>
          <SectionTitle
            action={
              <Link href="/app/farm/" className="text-sm font-semibold text-forest-600">
                {L("সব দেখুন", "See all")}
              </Link>
            }
          >
            {L("সাম্প্রতিক পরীক্ষা", "Recent checks")}
          </SectionTitle>
          <ul className="space-y-2">
            {HISTORY.slice(0, 2).map((h) => {
              const s = SAMPLES[h.sample];
              return (
                <li key={h.id}>
                  <Link
                    href={h.status === "expert" ? "/app/expert/" : "/app/diagnosis/"}
                    onClick={() => setSample(h.sample)}
                    className="flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-forest-100"
                  >
                    <LeafImage sample={h.sample} compact className="h-14 w-14 shrink-0 rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-forest-900">{L(s.name)}</p>
                      <p className="truncate text-xs text-stone-500">
                        {L(h.date)} · {L(h.plot)}
                      </p>
                    </div>
                    <Badge tone={h.status === "expert" ? "blue" : "amber"}>{L(h.outcome)}</Badge>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
