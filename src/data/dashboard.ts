// SAMPLE DATA for the Dealer and Officer/NGO dashboards. Every name is a placeholder
// and every number is made up for the Round 1 mockup. Real KPIs are logged by the
// product itself once it is built (Dec 11–20).

import type { SampleId } from "./diseases";

export interface ExpertCase {
  id: string;
  farmer: string;
  upazila: string;
  sample: SampleId;
  aiGuess: string;
  confidence: number;
  reason: string;
  waiting: string;
  status: "new" | "replied";
  reply?: string;
}

export const EXPERT_CASES: ExpertCase[] = [
  { id: "EX-208", farmer: "Farmer #1182 (via dealer)", upazila: "Trishal", sample: "unknown", aiGuess: "—", confidence: 0.31, reason: "Blurry / not a leaf", waiting: "12 min", status: "new" },
  { id: "EX-207", farmer: "Farmer #0947", upazila: "Gafargaon", sample: "brown-spot", aiGuess: "Brown spot?", confidence: 0.54, reason: "Low confidence", waiting: "38 min", status: "new" },
  { id: "EX-206", farmer: "Farmer #1019", upazila: "Mymensingh Sadar", sample: "blast", aiGuess: "Blast", confidence: 0.97, reason: "Severe case · auto-escalated", waiting: "1 h", status: "new" },
  { id: "EX-205", farmer: "Farmer #0711", upazila: "Trishal", sample: "unknown", aiGuess: "—", confidence: 0.22, reason: "Not a leaf", waiting: "—", status: "replied", reply: "Looks like sheath blight early stage. Retake photo of the lower stem." },
];

export const SDG_KPIS = [
  { key: "farmers", label: "Farmers reached", value: "3,412", sub: "SDG 2.3", delta: "+412 this week" },
  { key: "diagnoses", label: "Diagnoses run", value: "8,960", sub: "offline on phone", delta: "92% offline" },
  { key: "sprays", label: "Unnecessary sprays avoided", value: "1,138", sub: "SDG 2.4 · 12.4", delta: "≈ ৳5.1 lakh saved" },
  { key: "ipm", label: "Advice that was IPM-first", value: "87%", sub: "SDG 2.4", delta: "target ≥ 80%" },
  { key: "loss", label: "Crop loss avoided (est.)", value: "৳18.4 lakh", sub: "SDG 2.3", delta: "farmer-reported" },
  { key: "alerts", label: "Outbreak alerts delivered", value: "2,605", sub: "SDG 13.1", delta: "2 active clusters" },
];

export const TREND = [
  { day: "Mon", blast: 6, brownSpot: 4, blb: 3 },
  { day: "Tue", blast: 9, brownSpot: 5, blb: 2 },
  { day: "Wed", blast: 14, brownSpot: 3, blb: 4 },
  { day: "Thu", blast: 18, brownSpot: 6, blb: 5 },
  { day: "Fri", blast: 24, brownSpot: 4, blb: 6 },
  { day: "Sat", blast: 31, brownSpot: 5, blb: 7 },
  { day: "Sun", blast: 38, brownSpot: 6, blb: 8 },
];

export const ALERT_LOG = [
  { time: "08:42", text: "Cluster C-014 (Blast) grew to 51 cases · alert sent to 1,240 farmers in 3 upazilas", level: "danger" as const },
  { time: "07:15", text: "Watch zone C-015 (Leaf blight) opened in Jashore Sadar · 8 cases", level: "watch" as const },
  { time: "Yesterday", text: "Weather rule: high blast risk in Mymensingh (humidity 88%) · spray-timing tips sent", level: "info" as const },
];

// ---------- Dealer ----------

export const DEALER = {
  shop: "Sample Krishi Bitan (demo shop)",
  upazila: "Trishal, Mymensingh",
  plan: "Dealer Pro",
  price: 400,
};

export const DEALER_KPIS = [
  { label: "Diagnoses at your shop today", value: "14" },
  { label: "Farmers served this month", value: "126" },
  { label: "Sprays you advised against", value: "31" },
  { label: "Repeat visits", value: "68%" },
];

export const DEALER_TOP = [
  { disease: "Rice Blast", count: 42, share: 58 },
  { disease: "Brown Spot", count: 17, share: 23 },
  { disease: "Leaf Blight", count: 14, share: 19 },
];

export const DEMAND_HINTS = [
  { text: "Blast cluster within 5 km · expect more blast-related questions this week", level: "danger" as const },
  { text: "Potash (MoP) demand likely up: brown-spot advice recommends balanced potash", level: "info" as const },
  { text: "Rain tomorrow evening · advise customers to spray tomorrow 7–9 AM", level: "watch" as const },
];

export const CUSTOMERS = [
  { id: "#1182", village: "Balipara", crop: "Boro rice", last: "Blast", advice: "IPM steps + fungicide only if spreading", when: "Today" },
  { id: "#1175", village: "Dhanikhola", crop: "Boro rice", last: "Brown spot", advice: "Potash + zinc · no spray", when: "Today" },
  { id: "#1160", village: "Balipara", crop: "Potato", last: "Healthy", advice: "No action", when: "Yesterday" },
  { id: "#1131", village: "Kanihari", crop: "Boro rice", last: "Not sure → expert", advice: "Expert replied", when: "2 days ago" },
  { id: "#1098", village: "Dhanikhola", crop: "Boro rice", last: "Leaf blight", advice: "Drain field · no fungicide", when: "3 days ago" },
];
