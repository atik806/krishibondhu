import type { SampleId } from "@/data/diseases";

export interface TourStep {
  href: string;
  title: string;
  caption: string;
  sample?: SampleId;
}

// Same order as the 3-minute video script (section 2a–2b), so the team can
// screen-record the guided demo straight through.
export const TOUR_STEPS: TourStep[] = [
  { href: "/app/", title: "Farmer home", caption: "Bangla-first home screen. One big button: take a photo of the sick crop.", sample: "blast" },
  { href: "/app/scan/", title: "Take a photo", caption: "Works offline. Pick a sample leaf to see the flow (the real camera arrives in the build phase).", sample: "blast" },
  { href: "/app/diagnosis/", title: "Diagnosis + heatmap", caption: "The on-device model names the disease with a confidence score, and the heatmap shows where it looked.", sample: "blast" },
  { href: "/app/treatment/", title: "IPM-first treatment", caption: "Field practices first, chemicals last, read aloud in Bangla for farmers who can't read well.", sample: "blast" },
  { href: "/app/weather/", title: "Weather-smart spraying", caption: "Rain in 6 hours, so: don't spray today. Best window tomorrow 7–9 AM.", sample: "blast" },
  { href: "/app/diagnosis/", title: "\"Not sure\" guardrail", caption: "A blurry or non-leaf photo is never guessed. It goes to a human expert.", sample: "unknown" },
  { href: "/app/alerts/", title: "Village early warning", caption: "Cases cluster by upazila, so nearby farmers are warned before the disease reaches them." },
  { href: "/officer/#map", title: "Outbreak map", caption: "Officers and NGOs see clusters forming across upazilas." },
  { href: "/officer/#queue", title: "Expert queue", caption: "Low-confidence and severe cases land here for an agriculture expert to answer." },
  { href: "/officer/#sdg", title: "SDG impact panel", caption: "The product logs its own proof for SDG 2.3 and 2.4: sprays avoided, losses avoided, farmers reached." },
  { href: "/dealer/", title: "Dealer Pro (revenue)", caption: "Free for farmers. Agro-dealers pay ৳400/month and become the distribution channel." },
  { href: "/how-it-works/", title: "How it's built", caption: "Architecture, the team's own AI (not a wrapper), and the 10-day build plan." },
];
