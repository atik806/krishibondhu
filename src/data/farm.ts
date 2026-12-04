// SAMPLE DATA: a fictional demo farmer. Not a real person.

import type { Bi } from "@/components/i18n/LanguageProvider";
import type { SampleId } from "./diseases";

export const FARMER = {
  name: { bn: "রহিম মিয়া", en: "Rahim Mia" } as Bi,
  village: { bn: "বালিপাড়া, ত্রিশাল", en: "Balipara, Trishal" } as Bi,
  helper: { bn: "ছেলে সাকিব ফোন চালায়", en: "Son Sakib uses the phone" } as Bi,
};

export interface Plot {
  id: string;
  name: Bi;
  crop: Bi;
  areaDecimal: number; // শতাংশ
  stage: Bi;
  health: "good" | "watch" | "sick";
}

export const PLOTS: Plot[] = [
  { id: "p1", name: { bn: "পুকুরপাড়ের জমি", en: "Pond-side plot" }, crop: { bn: "বোরো ধান · ব্রি ধান২৮", en: "Boro rice · BRRI dhan28" }, areaDecimal: 66, stage: { bn: "কুশি পর্যায়", en: "Tillering" }, health: "sick" },
  { id: "p2", name: { bn: "রাস্তার ধারের জমি", en: "Roadside plot" }, crop: { bn: "বোরো ধান · ব্রি ধান৮৯", en: "Boro rice · BRRI dhan89" }, areaDecimal: 40, stage: { bn: "কুশি পর্যায়", en: "Tillering" }, health: "watch" },
  { id: "p3", name: { bn: "বাড়ির পাশের জমি", en: "Homestead plot" }, crop: { bn: "আলু", en: "Potato" }, areaDecimal: 20, stage: { bn: "গাছ বাড়ছে", en: "Vegetative" }, health: "good" },
];

export interface HistoryItem {
  id: string;
  sample: SampleId;
  date: Bi;
  plot: Bi;
  outcome: Bi;
  status: "treating" | "recovered" | "expert";
  sprayAvoided?: boolean;
}

export const HISTORY: HistoryItem[] = [
  { id: "h1", sample: "blast", date: { bn: "আজ, সকাল ৮:১০", en: "Today, 8:10 AM" }, plot: { bn: "পুকুরপাড়ের জমি", en: "Pond-side plot" }, outcome: { bn: "চিকিৎসা চলছে", en: "Treatment in progress" }, status: "treating" },
  { id: "h2", sample: "unknown", date: { bn: "গতকাল", en: "Yesterday" }, plot: { bn: "রাস্তার ধারের জমি", en: "Roadside plot" }, outcome: { bn: "বিশেষজ্ঞ উত্তর দিয়েছেন", en: "Expert replied" }, status: "expert" },
  { id: "h3", sample: "brown-spot", date: { bn: "গত আমন মৌসুম", en: "Last Aman season" }, plot: { bn: "পুকুরপাড়ের জমি", en: "Pond-side plot" }, outcome: { bn: "সার দিয়ে সেরেছে · স্প্রে লাগেনি", en: "Fixed with fertiliser · no spray needed" }, status: "recovered", sprayAvoided: true },
  { id: "h4", sample: "blb", date: { bn: "গত আমন মৌসুম", en: "Last Aman season" }, plot: { bn: "রাস্তার ধারের জমি", en: "Roadside plot" }, outcome: { bn: "পানি সরিয়ে সেরেছে", en: "Fixed by draining" }, status: "recovered", sprayAvoided: true },
];

export const SEASON = [
  { key: "boro", name: { bn: "বোরো", en: "Boro" } as Bi, months: { bn: "নভে–মে", en: "Nov–May" } as Bi, active: true },
  { key: "aus", name: { bn: "আউশ", en: "Aus" } as Bi, months: { bn: "মার্চ–আগ", en: "Mar–Aug" } as Bi, active: false },
  { key: "aman", name: { bn: "আমন", en: "Aman" } as Bi, months: { bn: "জুন–ডিসে", en: "Jun–Dec" } as Bi, active: false },
];
