"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "bn" | "en";
export type Bi = { bn: string; en: string };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  /** Pick the string for the current language: L("বাংলা", "English") or L({bn, en}) */
  L: (bnOrPair: string | Bi, en?: string) => string;
};

const LanguageContext = createContext<Ctx | null>(null);
const KEY = "kb-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Bangla-first: farmers are the primary users.
  const [lang, setLangState] = useState<Lang>("bn");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "bn" || saved === "en") setLangState(saved);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  }, []);

  const toggle = useCallback(() => setLang(lang === "bn" ? "en" : "bn"), [lang, setLang]);

  const L = useCallback(
    (bnOrPair: string | Bi, en?: string) => {
      if (typeof bnOrPair === "object") return bnOrPair[lang];
      return lang === "bn" ? bnOrPair : (en ?? bnOrPair);
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, L }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

/** Bengali digits for numbers shown in Bangla mode */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export function toBnDigits(input: string | number) {
  return String(input).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function useNum() {
  const { lang } = useLang();
  return (n: string | number) => (lang === "bn" ? toBnDigits(n) : String(n));
}
