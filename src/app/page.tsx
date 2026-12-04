"use client";

import Link from "next/link";
import {
  PlayCircle, Smartphone, Store, Map, Cpu, Camera, ScanSearch, Volume2, CloudRain, Radar, UserRound,
  WifiOff, Sprout, ArrowRight, ShieldCheck,
} from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { LangToggle } from "@/components/i18n/LangToggle";
import { useDemo } from "@/components/tour/DemoProvider";
import { LeafImage } from "@/components/farmer/LeafImage";
import { cx } from "@/components/ui";
import { PHOTO_CREDITS } from "@/data/credits";

export default function Hub() {
  const { L, lang } = useLang();
  const { startTour } = useDemo();

  const problems = [
    { bn: "কাছে কোনো কৃষি বিশেষজ্ঞ নেই", en: "No expert nearby to see the sick plant" },
    { bn: "দোকানির পরামর্শে ভুল বা বেশি স্প্রে", en: "Wrong or extra sprays on a seller's guess" },
    { bn: "বৃষ্টির আগে স্প্রে, টাকা ধুয়ে যায়", en: "Spraying right before rain wastes money" },
    { bn: "রোগ ছড়ানোর আগাম খবর নেই", en: "No early warning when disease spreads" },
  ];

  const flow = [
    { icon: Camera, bn: "ছবি তুলুন", en: "Photo" },
    { icon: ScanSearch, bn: "অফলাইনে রোগ নির্ণয়", en: "Offline diagnosis" },
    { icon: Volume2, bn: "বাংলায় IPM পরামর্শ", en: "Bangla IPM advice" },
    { icon: CloudRain, bn: "আবহাওয়া বুঝে স্প্রে", en: "Weather-smart spray" },
    { icon: Radar, bn: "এলাকায় সতর্কতা", en: "Village alert" },
  ];

  const entries = [
    {
      href: "/app/",
      icon: Smartphone,
      tag: L("কৃষক · বিনামূল্যে", "Farmer · free"),
      title: L("কৃষকের অ্যাপ", "Farmer app"),
      desc: L("ছবি তুলে রোগ নির্ণয়, বাংলায় পরামর্শ, আবহাওয়া ও এলাকার সতর্কতা।", "Photo diagnosis, Bangla voice advice, spray timing and village alerts."),
      cls: "bg-paddy-500 text-forest-900",
    },
    {
      href: "/dealer/",
      icon: Store,
      tag: L("ডিলার · ৳৪০০/মাস", "Dealer · ৳400/mo"),
      title: L("ডিলার প্রো", "Dealer Pro"),
      desc: L("দোকানে বসেই সঠিক রোগ নির্ণয়, ক্রেতার ইতিহাস ও চাহিদার ইঙ্গিত।", "Agro-dealers diagnose correctly for customers, with history and demand hints."),
      cls: "bg-white text-forest-900",
    },
    {
      href: "/officer/",
      icon: Map,
      tag: L("কর্মকর্তা / এনজিও", "Officer / NGO"),
      title: L("রোগ মানচিত্র ও বিশেষজ্ঞ সারি", "Outbreak map & expert queue"),
      desc: L("উপজেলা ভিত্তিক রোগের ক্লাস্টার, বিশেষজ্ঞের উত্তর ও SDG প্রভাব।", "Upazila clusters, expert replies and the SDG impact panel."),
      cls: "bg-white text-forest-900",
    },
  ];

  return (
    <div lang={lang} className="pb-[var(--tour-h,0px)]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/paddy-hero.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/90 to-forest-900/55" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-900/80 to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
          <nav aria-label="Main" className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-paddy-500 text-forest-900"><Sprout className="h-5 w-5" /></span>
              KrishiBondhu
            </span>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-1 text-sm md:flex">
                {[
                  { href: "/app/", bn: "কৃষক অ্যাপ", en: "Farmer app" },
                  { href: "/dealer/", bn: "ডিলার", en: "Dealer" },
                  { href: "/officer/", bn: "কর্মকর্তা / এনজিও", en: "Officer / NGO" },
                  { href: "/how-it-works/", bn: "কীভাবে কাজ করে", en: "How it works" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-forest-100 hover:bg-white/10 hover:text-white">
                    {L(l.bn, l.en)}
                  </Link>
                ))}
              </div>
              <Link href="/how-it-works/" className="text-sm text-forest-100 hover:text-white md:hidden">{L("কীভাবে কাজ করে", "How it works")}</Link>
              <LangToggle tone="dark" />
            </div>
          </nav>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-paddy-300 ring-1 ring-white/15">
                Aethermind 2026 · Category 2.1 Agriculture · SDG 2.3 & 2.4
              </p>
              <h1 className="mt-4 text-5xl font-bold leading-[1.05] sm:text-6xl">
                <span lang="bn" className="block text-paddy-300">কৃষিবন্ধু</span>
                <span className="mt-1 block text-3xl font-semibold text-white sm:text-4xl">
                  {L("কৃষকের ডিজিটাল সাথী", "A digital companion for farmers")}
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-forest-100">
                {L(
                  "অসুস্থ ফসলের ছবি তুলুন, সঙ্গে সঙ্গে ইন্টারনেট ছাড়াই বাংলায় রোগ নির্ণয় ও নিরাপদ, আবহাওয়া-বুঝে চিকিৎসা। আর রোগ ছড়ানোর আগেই পুরো গ্রাম সতর্ক।",
                  "Photograph a sick crop and get an instant, offline, Bangla-voice diagnosis with safe, weather-smart treatment, while the system warns whole villages before a disease spreads.",
                )}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={startTour}
                  className="inline-flex min-h-13 items-center gap-2 rounded-2xl bg-paddy-500 px-6 py-3 text-lg font-bold text-forest-900 shadow-lg shadow-black/20 transition hover:bg-paddy-300 active:scale-[0.98]"
                >
                  <PlayCircle className="h-6 w-6" /> {L("গাইডেড ডেমো শুরু করুন", "Start guided demo")}
                </button>
                <Link href="/app/" className="inline-flex min-h-13 items-center gap-2 rounded-2xl px-5 py-3 font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">
                  {L("নিজে ঘুরে দেখুন", "Explore freely")} <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              <p className="mt-3 text-xs text-forest-300">
                {L("১২ ধাপ · প্রায় ২ মিনিট · নমুনা তথ্য", "12 steps · about 2 minutes · sample data")}
              </p>
            </div>

            {/* hero visual: diagnosis card */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-6 rounded-[48px] bg-paddy-500/20 blur-3xl" aria-hidden />
              <div className="relative rotate-1 overflow-hidden rounded-[32px] bg-cream text-ink shadow-2xl ring-8 ring-[#0b1a10]">
                <LeafImage sample="blast" heatmap className="aspect-[4/3]" />
                <div className="space-y-2 p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 rounded-full bg-forest-50 px-2 py-0.5 text-[11px] font-semibold text-forest-700 ring-1 ring-forest-200">
                      <WifiOff className="h-3 w-3" /> {L("অফলাইন", "Offline")}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-stone-500">
                      {L("১.৮ সেকেন্ড", "1.8 s")}
                      <span className="rounded-full bg-paddy-50 px-2 py-0.5 text-[10px] font-semibold text-paddy-700 ring-1 ring-paddy-300">{L("ডেমো", "Demo")}</span>
                    </span>
                  </div>
                  <p lang="bn" className="text-2xl font-bold text-forest-900">ধানের ব্লাস্ট রোগ</p>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-stone-200"><div className="h-full w-[94%] rounded-full bg-forest-500" /></div>
                    <span className="text-sm font-bold">94%</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-paddy-500 px-3 py-2 text-sm font-bold text-forest-900">
                    <Volume2 className="h-4 w-4" /> <span lang="bn">বাংলায় শুনুন</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 flex -rotate-2 items-center gap-2 rounded-2xl bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xl">
                <Radar className="h-4 w-4" /> {L("৪ কিমি দূরে ব্লাস্ট ছড়াচ্ছে", "Blast spreading 4 km away")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <figure className="relative overflow-hidden rounded-3xl shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/farmer-brri.jpg" alt="A farmer working in a paddy field at BRRI, Rajshahi" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-sm text-white">
            <span className="font-semibold">{L("রাজশাহী, বাংলাদেশ", "Rajshahi, Bangladesh")}</span>
            <span className="block text-[11px] text-white/75">Photo: Tahmid Reza · CC BY-SA 4.0</span>
          </figcaption>
        </figure>
        <div>
        <p className="text-xs font-bold uppercase tracking-widest text-paddy-700">{L("সমস্যা", "The problem")}</p>
        <h2 className="mt-1 max-w-2xl text-3xl font-bold text-forest-900">
          {L("ফসলে রোগ হলে কৃষক আন্দাজে চলেন, তাই অতিরিক্ত রাসায়নিক ব্যবহার হয়।", "When a crop gets sick, farmers have to guess, and too many chemicals get used.")}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {problems.map((p, i) => (
            <li key={i} className="rounded-2xl bg-white p-4 ring-1 ring-forest-900/5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-sm font-bold text-red-700">{i + 1}</span>
              <p className="mt-3 font-semibold text-forest-900">{L(p.bn, p.en)}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* FLOW */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-paddy-700">{L("সমাধান", "The core flow")}</p>
          <h2 className="mt-1 text-3xl font-bold text-forest-900">{L("একটা ছবি থেকে পুরো গ্রামের সুরক্ষা", "From one photo to a protected village")}</h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-5">
            {flow.map((f, i) => (
              <li key={i} className="relative flex flex-col items-center rounded-2xl bg-cream p-4 text-center ring-1 ring-forest-900/5">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700 text-white"><f.icon className="h-6 w-6" /></span>
                <span className="mt-2 text-xs font-bold text-paddy-700">{i + 1}</span>
                <span className="font-semibold text-forest-900">{L(f.bn, f.en)}</span>
                {i < flow.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-forest-300 sm:block" aria-hidden />}
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-stone-600">
            <UserRound className="h-4 w-4 text-forest-600" />
            {L("AI নিশ্চিত না হলে আন্দাজ নয়, সরাসরি মানুষ বিশেষজ্ঞের কাছে যায়।", "If the AI isn't sure it never guesses. The case goes to a human expert.")}
          </p>
        </div>
      </section>

      {/* ENTRY CARDS */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-paddy-700">{L("তিনটি ভূমিকা", "Three views")}</p>
        <h2 className="mt-1 text-3xl font-bold text-forest-900">{L("কৃষকের জন্য বিনামূল্যে, খরচ দেয় ব্যবসা", "Free for farmers, paid for by businesses")}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {entries.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className={cx("group flex flex-col rounded-3xl p-6 ring-1 ring-forest-900/10 transition hover:-translate-y-1 hover:shadow-xl", e.cls)}
            >
              <span className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-white"><e.icon className="h-6 w-6" /></span>
                <span className="rounded-full bg-forest-900/10 px-2.5 py-0.5 text-xs font-bold">{e.tag}</span>
              </span>
              <span className="mt-5 text-xl font-bold">{e.title}</span>
              <span className="mt-1 flex-1 text-sm opacity-80">{e.desc}</span>
              <span className="mt-5 inline-flex items-center gap-1 font-semibold">
                {L("খুলুন", "Open")} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SDG + tech strip */}
      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-14 sm:px-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-[#DDA63A] p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-white/80">UN SDG</p>
          <p className="mt-2 text-2xl font-bold">Target 2.3 · Target 2.4</p>
          <p className="mt-2 text-white/90">
            {L(
              "ক্ষুদ্র কৃষকের উৎপাদন ও আয় বাড়ানো, কম রাসায়নিকে টেকসই চাষ। প্রমাণ অ্যাপ নিজেই রাখে: ফসলের ক্ষতি কমানো, অপ্রয়োজনীয় স্প্রে এড়ানো, সতর্কতা পৌঁছানো।",
              "Raise small-farmer productivity and income, and farm sustainably with fewer chemicals. The app logs its own proof: crop loss avoided, unnecessary sprays avoided, alerts delivered.",
            )}
          </p>
          <p className="mt-3 text-sm text-white/80">{L("সহায়ক: ১২.৪ ও ১৩.১", "Supporting: 12.4 and 13.1")}</p>
        </div>
        <Link href="/how-it-works/" className="group rounded-3xl bg-forest-900 p-6 text-white">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-paddy-300"><Cpu className="h-4 w-4" /> {L("প্রযুক্তি", "Technology")}</p>
          <p className="mt-2 text-2xl font-bold">{L("নিজেদের AI, কোনো চ্যাটবট র‍্যাপার নয়", "Our own AI, not a chatbot wrapper")}</p>
          <p className="mt-2 text-forest-100">
            {L(
              "ফোনে চলা নিজস্ব ইমেজ মডেল, বাংলা চিকিৎসা জ্ঞানভান্ডার, আবহাওয়া ও রোগ-ঝুঁকির নিয়ম, এবং রোগ ক্লাস্টার ইঞ্জিন।",
              "An image model that runs on the phone, our own Bangla treatment knowledge base, weather and disease-risk rules, and an outbreak clustering engine.",
            )}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 font-semibold text-paddy-300">
            {L("আর্কিটেকচার ও ১০ দিনের পরিকল্পনা", "Architecture & 10-day plan")} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </section>

      <footer className="border-t border-forest-900/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-forest-600" />
            Round 1 static frontend mockup · all data is sample data · no backend or AI code before Dec 11 (Rulebook §5.3)
          </p>
          <p>Open source (MIT) · AI tools disclosed in README</p>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-6 text-[11px] leading-relaxed text-stone-400 sm:px-8">
          <span className="font-semibold text-stone-500">Credits: </span>
          {PHOTO_CREDITS.map((c, i) => (
            <span key={c.file}>
              {i > 0 && " · "}
              <a href={c.url} className="underline decoration-stone-300 hover:text-stone-600" target="_blank" rel="noreferrer">
                {c.what}
              </a>{" "}
              by {c.author} ({c.license})
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
