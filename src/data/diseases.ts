// SAMPLE DATA for the Round 1 static mockup. Nothing here comes from a model.
// Treatment text is written as general IPM-first guidance and must be checked
// against published BRRI / DAE material before the real knowledge base is built
// (Dec 11–20). No chemical doses are given on purpose: the app tells farmers to
// follow the product label and confirm with their Sub-Assistant Agriculture Officer.

import type { Bi } from "@/components/i18n/LanguageProvider";

export type SampleId = "blast" | "brown-spot" | "blb" | "unknown";
export type Severity = "low" | "medium" | "high";

/** A heatmap hot-spot, in % of the photo's own width / height. */
export interface Lesion {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

export interface Photo {
  src: string;
  w: number;
  h: number;
  credit: string; // short attribution shown on the photo
}

export interface IpmStep {
  title: Bi;
  detail: Bi;
}

export interface Sample {
  id: SampleId;
  name: Bi;
  scientific?: string;
  crop: Bi;
  /** Simulated confidence shown in the mockup (0–1). The real model ships Dec 11–20. */
  confidence: number;
  severity: Severity;
  photo: Photo;
  isGuardrail: boolean;
  symptoms: Bi;
  lesions: Lesion[];
  spray: { needed: boolean; note: Bi };
  ipm: { cultural: IpmStep[]; biological: IpmStep[]; chemical: IpmStep[] };
  safety: Bi;
  source: string;
}

export const SAMPLES: Record<SampleId, Sample> = {
  blast: {
    id: "blast",
    name: { bn: "ধানের ব্লাস্ট রোগ", en: "Rice Blast" },
    scientific: "Magnaporthe oryzae",
    crop: { bn: "ধান (বোরো)", en: "Rice (Boro)" },
    confidence: 0.94,
    severity: "high",
    isGuardrail: false,
    symptoms: {
      bn: "পাতায় চোখের মতো লম্বাটে দাগ, মাঝখানে ধূসর ও কিনারা বাদামি।",
      en: "Eye- or spindle-shaped spots with grey centres and brown borders on the leaf.",
    },
    photo: { src: "/photos/blast.jpg", w: 640, h: 475, credit: "Photo: Yulin Jia, USDA-ARS · Public domain" },
    lesions: [{ x: 49, y: 49, rx: 27, ry: 14 }],
    spray: {
      needed: true,
      note: {
        bn: "দাগ দ্রুত বাড়লে অনুমোদিত ছত্রাকনাশক লাগতে পারে। আগে আবহাওয়া দেখুন।",
        en: "If spots spread fast, an approved fungicide may be needed. Check the weather first.",
      },
    },
    ipm: {
      cultural: [
        {
          title: { bn: "ইউরিয়া সার আপাতত বন্ধ রাখুন", en: "Pause extra urea for now" },
          detail: {
            bn: "বেশি নাইট্রোজেনে ব্লাস্ট বাড়ে। পটাশ সার সুষম মাত্রায় দিন।",
            en: "Excess nitrogen makes blast worse. Keep potash balanced.",
          },
        },
        {
          title: { bn: "জমিতে পানি ধরে রাখুন", en: "Keep standing water in the field" },
          detail: {
            bn: "শুকনো জমিতে রোগ বেশি ছড়ায়। ২–৩ সেমি পানি রাখুন।",
            en: "Blast spreads more in dry fields. Keep 2–3 cm of water.",
          },
        },
      ],
      biological: [
        {
          title: { bn: "আক্রান্ত পাতা সরিয়ে ফেলুন", en: "Remove badly infected leaves" },
          detail: {
            bn: "আক্রান্ত খড় ও নাড়া পুড়িয়ে না ফেলে মাটিতে পচিয়ে দিন বা সরিয়ে দিন।",
            en: "Remove infected straw and stubble from the field after harvest.",
          },
        },
        {
          title: { bn: "পরের মৌসুমে প্রতিরোধী জাত", en: "Resistant variety next season" },
          detail: {
            bn: "BRRI-র সুপারিশ করা ব্লাস্ট-সহনশীল জাত বেছে নিন।",
            en: "Choose a BRRI-recommended blast-tolerant variety.",
          },
        },
      ],
      chemical: [
        {
          title: { bn: "শেষ উপায়: অনুমোদিত ছত্রাকনাশক", en: "Last resort: approved fungicide" },
          detail: {
            bn: "শুধু দাগ বাড়তে থাকলে। মাত্রা লেবেল দেখে, উপসহকারী কৃষি কর্মকর্তার সাথে নিশ্চিত হয়ে।",
            en: "Only if spots keep spreading. Follow the label dose and confirm with your SAAO.",
          },
        },
      ],
    },
    safety: {
      bn: "স্প্রে করার সময় মাস্ক ও গ্লাভস পরুন। বাতাসের উল্টো দিকে স্প্রে করবেন না। পুকুর থেকে দূরে রাখুন।",
      en: "Wear a mask and gloves. Never spray into the wind. Keep away from ponds.",
    },
    source: "IPM-first guidance · to be verified against BRRI / DAE publications",
  },

  "brown-spot": {
    id: "brown-spot",
    name: { bn: "ধানের বাদামি দাগ রোগ", en: "Rice Brown Spot" },
    scientific: "Bipolaris oryzae",
    crop: { bn: "ধান (আমন)", en: "Rice (Aman)" },
    confidence: 0.88,
    severity: "medium",
    isGuardrail: false,
    symptoms: {
      bn: "পাতায় তিলের মতো ছোট গোল বাদামি দাগ। প্রায়ই মাটিতে পুষ্টির ঘাটতির লক্ষণ।",
      en: "Small, round, sesame-like brown spots. Often a sign of poor soil nutrition.",
    },
    photo: { src: "/photos/brown-spot.jpg", w: 1280, h: 669, credit: "Photo: D. Groth, LSU AgCenter · CC BY 3.0 US" },
    lesions: [
      { x: 43, y: 41, rx: 6, ry: 8 },
      { x: 40, y: 31, rx: 3, ry: 4 },
      { x: 69, y: 44, rx: 5, ry: 7 },
      { x: 73, y: 31, rx: 7, ry: 6 },
      { x: 89, y: 37, rx: 9, ry: 8 },
      { x: 29, y: 63, rx: 6, ry: 6 },
      { x: 46, y: 70, rx: 6, ry: 5 },
      { x: 16, y: 48, rx: 6, ry: 5 },
      { x: 17, y: 60, rx: 3, ry: 4 },
      { x: 34, y: 72, rx: 5, ry: 4 },
    ],
    spray: {
      needed: false,
      note: {
        bn: "সাধারণত স্প্রে লাগে না। সঠিক সার দিলেই নিয়ন্ত্রণে আসে।",
        en: "Usually no spray needed. Balanced fertiliser brings it under control.",
      },
    },
    ipm: {
      cultural: [
        {
          title: { bn: "সুষম সার দিন", en: "Apply balanced fertiliser" },
          detail: {
            bn: "পটাশ ও দস্তা (জিংক) ঘাটতি থাকলে পূরণ করুন। মাটি পরীক্ষা করান।",
            en: "Correct potash and zinc shortages. Get a soil test.",
          },
        },
      ],
      biological: [
        {
          title: { bn: "শোধন করা বীজ ব্যবহার", en: "Use treated, healthy seed" },
          detail: {
            bn: "পরের মৌসুমে সুস্থ ও শোধন করা বীজ বপন করুন।",
            en: "Sow healthy, treated seed next season.",
          },
        },
      ],
      chemical: [],
    },
    safety: {
      bn: "অপ্রয়োজনীয় কীটনাশক কিনবেন না। টাকা ও মাটি দুটোই বাঁচবে।",
      en: "Don't buy unnecessary pesticide. You save money and protect the soil.",
    },
    source: "IPM-first guidance · to be verified against BRRI / DAE publications",
  },

  blb: {
    id: "blb",
    name: { bn: "ধানের পাতা পোড়া রোগ (BLB)", en: "Bacterial Leaf Blight" },
    scientific: "Xanthomonas oryzae pv. oryzae",
    crop: { bn: "ধান (আমন)", en: "Rice (Aman)" },
    confidence: 0.91,
    severity: "high",
    isGuardrail: false,
    symptoms: {
      bn: "পাতার আগা ও কিনারা থেকে ঢেউ খেলানো হলুদ-সাদা শুকিয়ে যাওয়া।",
      en: "Wavy yellow-white drying that starts from the leaf tip and edges.",
    },
    photo: { src: "/photos/blb.jpg", w: 1280, h: 891, credit: "Photo: D. Groth, LSU AgCenter · CC BY 3.0 US" },
    lesions: [
      { x: 45, y: 32, rx: 4, ry: 10 },
      { x: 39, y: 57, rx: 4, ry: 10 },
      { x: 64, y: 46, rx: 4, ry: 11 },
      { x: 59, y: 68, rx: 4, ry: 9 },
    ],
    spray: {
      needed: false,
      note: {
        bn: "এটি ব্যাকটেরিয়াজনিত। ছত্রাকনাশক স্প্রে কাজ করবে না, টাকা নষ্ট হবে।",
        en: "This is bacterial. Fungicide sprays will not work and waste money.",
      },
    },
    ipm: {
      cultural: [
        {
          title: { bn: "জমির পানি সরিয়ে দিন", en: "Drain the field for a few days" },
          detail: {
            bn: "৩–৪ দিন পানি সরিয়ে জমি শুকিয়ে নিন, তারপর আবার সেচ দিন।",
            en: "Drain for 3–4 days, then irrigate again.",
          },
        },
        {
          title: { bn: "ইউরিয়া বন্ধ রাখুন", en: "Stop urea top-dressing" },
          detail: {
            bn: "বাড়তি নাইট্রোজেনে রোগ বাড়ে। পটাশ দিন।",
            en: "Extra nitrogen spreads the disease. Apply potash instead.",
          },
        },
      ],
      biological: [
        {
          title: { bn: "আক্রান্ত জমির পানি অন্য জমিতে যেতে দেবেন না", en: "Don't let water flow to other plots" },
          detail: {
            bn: "পানির সাথে ব্যাকটেরিয়া ছড়ায়।",
            en: "The bacteria spread through field water.",
          },
        },
      ],
      chemical: [],
    },
    safety: {
      bn: "দোকানদার ছত্রাকনাশক দিতে চাইলে বলুন: এটা ব্যাকটেরিয়াজনিত রোগ।",
      en: "If a seller offers a fungicide, tell them this is a bacterial disease.",
    },
    source: "IPM-first guidance · to be verified against BRRI / DAE publications",
  },

  unknown: {
    id: "unknown",
    name: { bn: "নিশ্চিত নই", en: "Not sure" },
    crop: { bn: "অজানা", en: "Unknown" },
    confidence: 0.31,
    severity: "low",
    isGuardrail: true,
    symptoms: {
      bn: "ছবিটা ঝাপসা বা এটা পাতার ছবি নয়। আন্দাজে উত্তর দেব না।",
      en: "The photo is blurry or isn't a leaf. KrishiBondhu will not guess.",
    },
    photo: { src: "/photos/farmer-field.jpg", w: 1280, h: 960, credit: "Photo: Md. Alamgir Kobir · CC BY-SA 4.0" },
    lesions: [],
    spray: {
      needed: false,
      note: { bn: "বিশেষজ্ঞের উত্তরের আগে কিছু স্প্রে করবেন না।", en: "Don't spray anything before the expert replies." },
    },
    ipm: { cultural: [], biological: [], chemical: [] },
    safety: { bn: "", en: "" },
    source: "Guardrail: confidence below 60% threshold",
  },
};

export const SAMPLE_ORDER: SampleId[] = ["blast", "brown-spot", "blb", "unknown"];

/** The confidence below which the app refuses to diagnose (planned value, to tune on real data). */
export const CONFIDENCE_THRESHOLD = 0.6;
