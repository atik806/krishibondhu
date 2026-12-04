// SAMPLE DATA. Hard-coded forecast for the mockup. The real app (Dec 11–20) will read
// Open-Meteo through the team's backend and apply the team's own spray-risk rules.

import type { Bi } from "@/components/i18n/LanguageProvider";

export type Sky = "sun" | "cloud" | "rain" | "storm";

export interface HourSlot {
  time: string; // "07:00"
  sky: Sky;
  rainChance: number; // %
  sprayOk: boolean;
}

export interface DayForecast {
  day: Bi;
  sky: Sky;
  hi: number;
  lo: number;
  rainChance: number;
  humidity: number;
}

export const LOCATION: Bi = { bn: "ত্রিশাল, ময়মনসিংহ", en: "Trishal, Mymensingh" };

export const NOW = {
  temp: 27,
  humidity: 88,
  wind: 9, // km/h
  sky: "cloud" as Sky,
  rainInHours: 6,
};

export const HOURS: HourSlot[] = [
  { time: "07:00", sky: "sun", rainChance: 5, sprayOk: true },
  { time: "09:00", sky: "cloud", rainChance: 10, sprayOk: true },
  { time: "12:00", sky: "cloud", rainChance: 25, sprayOk: false },
  { time: "15:00", sky: "cloud", rainChance: 55, sprayOk: false },
  { time: "18:00", sky: "rain", rainChance: 80, sprayOk: false },
  { time: "21:00", sky: "storm", rainChance: 85, sprayOk: false },
];

export const DAYS: DayForecast[] = [
  { day: { bn: "আজ", en: "Today" }, sky: "rain", hi: 29, lo: 22, rainChance: 80, humidity: 88 },
  { day: { bn: "কাল", en: "Tomorrow" }, sky: "cloud", hi: 28, lo: 21, rainChance: 20, humidity: 82 },
  { day: { bn: "পরশু", en: "Day after" }, sky: "sun", hi: 30, lo: 21, rainChance: 5, humidity: 74 },
];

/** Team rule (planned): blast risk rises with leaf wetness: humidity ≥ 85% and 20–28 °C night/day. */
export const BLAST_RISK = { level: 78, label: { bn: "বেশি", en: "High" } };

export const SPRAY_ADVICE = {
  today: {
    bn: "আজ স্প্রে করবেন না। ৬ ঘণ্টার মধ্যে বৃষ্টি, ওষুধ ধুয়ে যাবে।",
    en: "Don't spray today. Rain in 6 hours will wash it off.",
  },
  best: { bn: "কাল সকাল ৭–৯টা", en: "Tomorrow 7–9 AM" },
};
