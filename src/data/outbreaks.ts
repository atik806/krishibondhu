// SAMPLE DATA. Upazila coordinates are real (approximate centroids) so the schematic map
// looks right; every case count and cluster below is made up for the demo.

import type { Bi } from "@/components/i18n/LanguageProvider";

export interface Upazila {
  id: string;
  name: Bi;
  district: Bi;
  lon: number;
  lat: number;
}

export const UPAZILAS: Upazila[] = [
  { id: "trishal", name: { bn: "ত্রিশাল", en: "Trishal" }, district: { bn: "ময়মনসিংহ", en: "Mymensingh" }, lon: 90.4, lat: 24.58 },
  { id: "mym-sadar", name: { bn: "ময়মনসিংহ সদর", en: "Mymensingh Sadar" }, district: { bn: "ময়মনসিংহ", en: "Mymensingh" }, lon: 90.41, lat: 24.76 },
  { id: "gafargaon", name: { bn: "গফরগাঁও", en: "Gafargaon" }, district: { bn: "ময়মনসিংহ", en: "Mymensingh" }, lon: 90.56, lat: 24.43 },
  { id: "kishoreganj", name: { bn: "কিশোরগঞ্জ সদর", en: "Kishoreganj Sadar" }, district: { bn: "কিশোরগঞ্জ", en: "Kishoreganj" }, lon: 90.78, lat: 24.43 },
  { id: "bogura", name: { bn: "বগুড়া সদর", en: "Bogura Sadar" }, district: { bn: "বগুড়া", en: "Bogura" }, lon: 89.37, lat: 24.85 },
  { id: "rangpur", name: { bn: "রংপুর সদর", en: "Rangpur Sadar" }, district: { bn: "রংপুর", en: "Rangpur" }, lon: 89.25, lat: 25.75 },
  { id: "dinajpur", name: { bn: "দিনাজপুর সদর", en: "Dinajpur Sadar" }, district: { bn: "দিনাজপুর", en: "Dinajpur" }, lon: 88.64, lat: 25.63 },
  { id: "rajshahi", name: { bn: "পবা", en: "Paba" }, district: { bn: "রাজশাহী", en: "Rajshahi" }, lon: 88.62, lat: 24.4 },
  { id: "jashore", name: { bn: "যশোর সদর", en: "Jashore Sadar" }, district: { bn: "যশোর", en: "Jashore" }, lon: 89.21, lat: 23.17 },
  { id: "cumilla", name: { bn: "কুমিল্লা সদর", en: "Cumilla Sadar" }, district: { bn: "কুমিল্লা", en: "Cumilla" }, lon: 91.18, lat: 23.46 },
  { id: "sylhet", name: { bn: "সিলেট সদর", en: "Sylhet Sadar" }, district: { bn: "সিলেট", en: "Sylhet" }, lon: 91.87, lat: 24.9 },
  { id: "barishal", name: { bn: "বরিশাল সদর", en: "Barishal Sadar" }, district: { bn: "বরিশাল", en: "Barishal" }, lon: 90.35, lat: 22.7 },
];

export type DiseaseKey = "blast" | "brown-spot" | "blb";

export const DISEASE_COLOR: Record<DiseaseKey, string> = {
  blast: "#dc2626",
  "brown-spot": "#b45309",
  blb: "#ca8a04",
};

export const DISEASE_LABEL: Record<DiseaseKey, Bi> = {
  blast: { bn: "ব্লাস্ট", en: "Blast" },
  "brown-spot": { bn: "বাদামি দাগ", en: "Brown spot" },
  blb: { bn: "পাতা পোড়া", en: "Leaf blight" },
};

export interface CaseReport {
  upazila: string;
  disease: DiseaseKey;
  count: number; // diagnoses in the last 7 days
}

export const REPORTS: CaseReport[] = [
  { upazila: "trishal", disease: "blast", count: 23 },
  { upazila: "mym-sadar", disease: "blast", count: 17 },
  { upazila: "gafargaon", disease: "blast", count: 11 },
  { upazila: "kishoreganj", disease: "blast", count: 6 },
  { upazila: "bogura", disease: "brown-spot", count: 9 },
  { upazila: "rangpur", disease: "brown-spot", count: 5 },
  { upazila: "dinajpur", disease: "blb", count: 7 },
  { upazila: "rajshahi", disease: "brown-spot", count: 3 },
  { upazila: "jashore", disease: "blb", count: 8 },
  { upazila: "cumilla", disease: "blb", count: 4 },
  { upazila: "sylhet", disease: "blast", count: 2 },
  { upazila: "barishal", disease: "brown-spot", count: 3 },
];

export interface Cluster {
  id: string;
  disease: DiseaseKey;
  center: { lon: number; lat: number };
  radiusKm: number;
  cases: number;
  upazilas: string[];
  status: "active" | "watch";
  alertedFarmers: number;
  since: Bi;
}

/** Planned engine: DBSCAN / grid + threshold on the last 7 days of diagnoses (built Dec 11–20). */
export const CLUSTERS: Cluster[] = [
  {
    id: "C-014",
    disease: "blast",
    center: { lon: 90.45, lat: 24.6 },
    radiusKm: 28,
    cases: 51,
    upazilas: ["trishal", "mym-sadar", "gafargaon"],
    status: "active",
    alertedFarmers: 1240,
    since: { bn: "৩ দিন আগে", en: "3 days ago" },
  },
  {
    id: "C-015",
    disease: "blb",
    center: { lon: 89.21, lat: 23.17 },
    radiusKm: 16,
    cases: 8,
    upazilas: ["jashore"],
    status: "watch",
    alertedFarmers: 0,
    since: { bn: "আজ", en: "Today" },
  },
];

export interface FarmerAlert {
  id: string;
  disease: DiseaseKey;
  where: Bi;
  distanceKm: number;
  cases: number;
  when: Bi;
  advice: Bi;
  level: "danger" | "watch";
}

export const FARMER_ALERTS: FarmerAlert[] = [
  {
    id: "a1",
    disease: "blast",
    where: { bn: "ত্রিশাল ও ময়মনসিংহ সদর", en: "Trishal & Mymensingh Sadar" },
    distanceKm: 4,
    cases: 51,
    when: { bn: "৩ দিন ধরে বাড়ছে", en: "Rising for 3 days" },
    advice: {
      bn: "আজই জমি দেখুন। ইউরিয়া আপাতত বন্ধ রাখুন, জমিতে পানি রাখুন।",
      en: "Check your field today. Pause urea and keep water standing.",
    },
    level: "danger",
  },
  {
    id: "a2",
    disease: "brown-spot",
    where: { bn: "গফরগাঁও", en: "Gafargaon" },
    distanceKm: 19,
    cases: 6,
    when: { bn: "এই সপ্তাহে", en: "This week" },
    advice: { bn: "পটাশ ও জিংক সার ঠিক আছে কিনা দেখুন।", en: "Check potash and zinc levels." },
    level: "watch",
  },
];

// Bangladesh bounding box used by the schematic map projection.
export const BD_BOUNDS = { minLon: 88.0, maxLon: 92.7, minLat: 20.6, maxLat: 26.7 };
