"use client";

import { Droplets, Wind, Thermometer, CloudRain, CheckCircle2, XCircle, Sprout } from "lucide-react";
import { useLang, useNum } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { SkyIcon } from "@/components/farmer/bits";
import { Card, SectionTitle, Badge, cx } from "@/components/ui";
import { NOW, HOURS, DAYS, LOCATION, SPRAY_ADVICE, BLAST_RISK } from "@/data/weather";

export default function WeatherPage() {
  const { L } = useLang();
  const n = useNum();

  return (
    <div className="pb-6">
      <AppHeader title={L("আবহাওয়া ও স্প্রে", "Weather & spraying")} subtitle={L(LOCATION)} back="/app/" />

      <div className="space-y-4 px-4 pt-4">
        {/* big verdict */}
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-sky-700 to-indigo-800 p-5 text-white shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-sky-100">{L("এখন", "Now")}</p>
              <p className="text-5xl font-bold">{n(NOW.temp)}°</p>
            </div>
            <SkyIcon sky="rain" className="h-16 w-16 !text-white/90" />
          </div>
          <div className="mt-3 flex gap-4 text-sm text-sky-50">
            <span className="flex items-center gap-1"><Droplets className="h-4 w-4" />{n(NOW.humidity)}%</span>
            <span className="flex items-center gap-1"><Wind className="h-4 w-4" />{n(NOW.wind)} {L("কিমি/ঘ", "km/h")}</span>
            <span className="flex items-center gap-1"><CloudRain className="h-4 w-4" />{L(`${n(NOW.rainInHours)} ঘণ্টায় বৃষ্টি`, `Rain in ${NOW.rainInHours} h`)}</span>
          </div>
          <div className="mt-4 rounded-2xl bg-white/15 p-3 backdrop-blur">
            <p className="flex items-center gap-2 text-lg font-bold">
              <XCircle className="h-6 w-6 text-red-300" /> {L("আজ স্প্রে করবেন না", "Don't spray today")}
            </p>
            <p className="text-sm text-sky-50">{L(SPRAY_ADVICE.today)}</p>
            <p className="mt-2 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-5 w-5 text-green-300" /> {L("ভালো সময়:", "Best window:")} {L(SPRAY_ADVICE.best)}
            </p>
          </div>
        </div>

        {/* hourly spray window */}
        <section>
          <SectionTitle>{L("আজকের স্প্রে সময়", "Today's spray window")}</SectionTitle>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
            {HOURS.map((h) => (
              <div
                key={h.time}
                className={cx(
                  "flex w-[72px] shrink-0 flex-col items-center gap-1 rounded-2xl p-2.5 text-center ring-1",
                  h.sprayOk ? "bg-forest-50 ring-forest-200" : "bg-white ring-stone-200",
                )}
              >
                <span className="text-xs font-semibold text-stone-600">{n(h.time)}</span>
                <SkyIcon sky={h.sky} className="h-7 w-7" />
                <span className="text-xs text-sky-700">{n(h.rainChance)}%</span>
                {h.sprayOk ? (
                  <CheckCircle2 className="h-5 w-5 text-forest-600" aria-label={L("স্প্রে করা যাবে", "OK to spray")} />
                ) : (
                  <XCircle className="h-5 w-5 text-red-400" aria-label={L("স্প্রে নয়", "Don't spray")} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* disease risk */}
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-bold text-forest-900">
              <Sprout className="h-5 w-5 text-forest-600" /> {L("ব্লাস্ট রোগের ঝুঁকি", "Blast disease risk")}
            </h2>
            <Badge tone="red">{L(BLAST_RISK.label)}</Badge>
          </div>
          <div className="relative mt-3 h-3 rounded-full bg-gradient-to-r from-forest-300 via-paddy-300 to-red-500">
            <span
              className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-red-600 shadow"
              style={{ left: `${BLAST_RISK.level}%` }}
            />
          </div>
          <p className="mt-3 flex gap-2 text-sm text-stone-600">
            <Thermometer className="h-4 w-4 shrink-0 text-stone-400" />
            {L(
              "বাতাসে আর্দ্রতা বেশি (৮৮%) ও রাতে ঠান্ডা, তাই ব্লাস্ট ছড়ানোর ঝুঁকি বেশি। আজই জমি দেখুন।",
              "High humidity (88%) and cool nights raise the blast risk. Check your field today.",
            )}
          </p>
        </Card>

        {/* 3-day */}
        <section>
          <SectionTitle>{L("৩ দিনের পূর্বাভাস", "3-day forecast")}</SectionTitle>
          <Card className="divide-y divide-stone-100 p-0">
            {DAYS.map((d) => (
              <div key={d.day.en} className="flex items-center gap-3 px-4 py-3">
                <span className="w-20 font-semibold text-forest-900">{L(d.day)}</span>
                <SkyIcon sky={d.sky} className="h-6 w-6" />
                <span className="flex-1 text-sm text-sky-700">
                  <CloudRain className="mr-1 inline h-3.5 w-3.5" />
                  {n(d.rainChance)}%
                </span>
                <span className="text-sm font-semibold">{n(d.hi)}° <span className="text-stone-400">{n(d.lo)}°</span></span>
              </div>
            ))}
          </Card>
        </section>

        <p className="text-center text-xs text-stone-500">
          {L("নমুনা আবহাওয়া · আসল অ্যাপে Open-Meteo + আমাদের নিজস্ব স্প্রে নিয়ম", "Sample weather · real app uses Open-Meteo + our own spray rules")}
        </p>
      </div>
    </div>
  );
}
