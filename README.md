# KrishiBondhu · কৃষিবন্ধু

**A digital companion for farmers.** Photograph a sick crop and get an instant, offline,
Bangla-voice diagnosis with safe, weather-smart treatment, while the system warns whole villages
before a disease spreads.

Aethermind 2026 (BUCC) · **Category 2.1 Agriculture** · **SDG Targets 2.3 and 2.4**
(supporting 12.4 and 13.1)

> **Round 1 status: static frontend mockup only.** Under Rulebook §3.2 and §5.3, this repository
> holds no backend logic, database schema, API integration or AI/ML code before
> **December 11, 2026, 12:00 PM**. Every diagnosis, forecast, alert and KPI in the mockup is
> hard-coded **sample data**, and the diagnosis result is a scripted animation.

- **Live mockup:** https://krishibondhu-alpha.vercel.app
- **Pitch deck (PDF):** _add Google Drive link_
- **Video pitch:** _add YouTube link_

## The problem

When a crop gets sick, Bangladeshi smallholders rarely have an expert nearby. They guess, or ask
the pesticide seller, and often spray the wrong chemical, too much of it, too late, or right before
the rain. Nobody sees a disease spreading across a village until it is too late.

## What the mockup shows

| Route | Who | What |
|---|---|---|
| `/` | Judges | Demo hub and a **12-step guided demo** (same order as the video) |
| `/app` | Farmer | Bangla-first home: one big "ছবি তুলুন" (take a photo) button, spray advice, area alert |
| `/app/scan` → `/app/diagnosis` | Farmer | Photo → disease + confidence + Grad-CAM-style heatmap, and the **"Not sure" guardrail** |
| `/app/treatment` | Farmer | IPM-first steps (field → biological → chemical last), "Listen in Bangla" |
| `/app/weather` | Farmer | "Rain in 6 h, don't spray today", best spray window, blast-risk meter |
| `/app/alerts`, `/app/farm`, `/app/expert` | Farmer | Village outbreak alerts, My Farm history, expert reply |
| `/officer` | DAE officer / NGO | Outbreak map, clusters, alert log, **expert queue**, **SDG impact panel** |
| `/dealer` | Agro-input dealer | Dealer Pro (৳400/month): customer history, demand hints |
| `/how-it-works` | Judges | Architecture, why it isn't a wrapper, 10-day build plan, model targets |

The farmer screens default to Bangla, with a বাং / EN toggle on every screen.

## Planned architecture (built Dec 11–20)

See [`docs/architecture.md`](docs/architecture.md) and [`docs/build-plan.md`](docs/build-plan.md).

- **App:** Next.js PWA, Bangla-first, installs on Android and works offline
- **AI:** our own fine-tuned MobileNetV3 / EfficientNet-B0 leaf-disease model running in the
  browser (TensorFlow.js or ONNX Runtime Web), with an unknown class, a confidence threshold and Grad-CAM
- **Backend:** FastAPI · **Database:** PostgreSQL + PostGIS
- **Our own logic:** Bangla IPM knowledge base, weather spray-risk rules, outbreak clustering engine

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out (fails if any server feature is added)
```

Deploy: import the repo in Vercel (framework: Next.js). The build output is fully static.

## AI & third-party tools used (Rulebook §7.2)

| Tool | What it was used for |
|---|---|
| **Claude Code (Anthropic, Claude Opus 5.5)** | Helped write this static frontend mockup (UI components, sample data, page layouts) and documentation, Dec 4, 2026 |
| Claude (Anthropic) | Helped draft the pitch deck text, video script and team planning prompt |
| Next.js, React (MIT) | Frontend framework |
| Tailwind CSS (MIT) | Styling |
| lucide-react (ISC) | Icons |
| Recharts (MIT) | Dashboard chart |
| Google Fonts: Hind Siliguri, Inter (SIL Open Font License) | Bangla and Latin typefaces |

**Photos** (Wikimedia Commons, openly licensed; they keep their own licence, not MIT):

| File | Shows | Author | Licence |
|---|---|---|---|
| `public/photos/blast.jpg` | [Rice blast lesion](https://commons.wikimedia.org/wiki/File:Rice_blast_Magnaporthe_grisea.jpg) | Yulin Jia, USDA-ARS | Public domain |
| `public/photos/brown-spot.jpg` | [Rice brown spot](https://commons.wikimedia.org/wiki/File:Cochliobolus_miyabeanus.jpg) | Donald Groth, LSU AgCenter (Bugwood.org) | CC BY 3.0 US |
| `public/photos/blb.jpg` | [Bacterial leaf blight](https://commons.wikimedia.org/wiki/File:Bacterial_blight_of_rice.jpeg) | Donald Groth, LSU AgCenter (Bugwood.org) | CC BY 3.0 US |
| `public/photos/paddy-hero.jpg` | [Paddy field in Bangladesh](https://commons.wikimedia.org/wiki/File:Paddy_field_in_Bangladesh.jpg) | TarequlmrRZX | CC BY-SA 4.0 |
| `public/photos/paddy-gaibandha.jpg` | [Paddy field, Gaibandha](https://commons.wikimedia.org/wiki/File:Paddy_field,_Gaibandha,_Bangladesh_1.JPG) | Ibrahim Husain Meraj | CC BY-SA 3.0 |
| `public/photos/farmer-brri.jpg` | [Farmer in a paddy field, BRRI Rajshahi](https://commons.wikimedia.org/wiki/File:Farmer_working_in_a_Paddy_Field_in_BRRI_Rajshahi.jpg) | Tahmid Reza | CC BY-SA 4.0 |
| `public/photos/farmer-field.jpg` | [Farmers transplanting rice](https://commons.wikimedia.org/wiki/File:Farmer_working_in_a_field,_Bangladesh.jpg) (shown blurred as the "not a leaf" sample) | Md. Alamgir Kobir | CC BY-SA 4.0 |

**Map:** district boundaries from [geoBoundaries](https://www.geoboundaries.org) (BGD ADM2,
simplified), source Bangladesh Bureau of Statistics (BBS) / OCHA ROAP, licence **CC BY 3.0 IGO**. They
are converted to static SVG paths in `src/data/bdMap.ts`, so the site makes no map API calls.
The upazila pin coordinates are approximate public centroids.

No image in this project is AI-generated. The heatmap overlays are drawn by
hand for the mockup. They are not model output.

_Add every new AI tool, dataset, model and API here as the build progresses._

## Data honesty

All names (e.g. "Rahim Mia", "Sample Krishi Bitan"), case counts, KPIs and prices are placeholders
for the mockup. The treatment text is general IPM-first guidance, gives **no chemical doses**, and
will be verified against BRRI / BARI / DAE publications before the real knowledge base is built.
Model numbers on `/how-it-works` are **targets**, not results.

## Licence

[MIT](LICENSE)
