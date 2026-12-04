"use client";

import { Languages } from "lucide-react";
import { useLang } from "./LanguageProvider";

export function LangToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang } = useLang();
  const base =
    tone === "dark"
      ? "bg-white/10 text-white ring-white/20"
      : "bg-white text-forest-800 ring-forest-200";
  return (
    <div
      role="group"
      aria-label="Language / ভাষা"
      className={`inline-flex items-center gap-1 rounded-full p-1 text-sm font-semibold ring-1 ${base}`}
    >
      <Languages className="ml-1.5 h-4 w-4 opacity-70" aria-hidden />
      {(["bn", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 transition ${
            lang === l
              ? "bg-paddy-500 text-forest-900"
              : tone === "dark"
                ? "hover:bg-white/10"
                : "hover:bg-forest-50"
          }`}
        >
          {l === "bn" ? "বাং" : "EN"}
        </button>
      ))}
    </div>
  );
}
