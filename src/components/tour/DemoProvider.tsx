"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { SampleId } from "@/data/diseases";
import { TOUR_STEPS } from "./steps";

type Ctx = {
  /** Which sample leaf photo the farmer "took" (drives the scripted diagnosis). */
  sample: SampleId;
  setSample: (s: SampleId) => void;
  /** Guided-demo step index, or null when the tour is off. */
  step: number | null;
  startTour: () => void;
  goTo: (i: number) => void;
  stopTour: () => void;
};

const DemoContext = createContext<Ctx | null>(null);
const KEY = "kb-demo";

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [sample, setSampleState] = useState<SampleId>("blast");
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { sample?: SampleId; step?: number | null };
        if (saved.sample) setSampleState(saved.sample);
        if (typeof saved.step === "number") setStep(saved.step);
      }
    } catch {
      /* ignore bad storage */
    }
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(KEY, JSON.stringify({ sample, step }));
  }, [sample, step]);

  const setSample = useCallback((s: SampleId) => setSampleState(s), []);

  const goTo = useCallback(
    (i: number) => {
      const s = TOUR_STEPS[i];
      if (!s) return;
      if (s.sample) setSampleState(s.sample);
      setStep(i);
      router.push(s.href);
    },
    [router],
  );

  const startTour = useCallback(() => goTo(0), [goTo]);
  const stopTour = useCallback(() => setStep(null), []);

  return (
    <DemoContext.Provider value={{ sample, setSample, step, startTour, goTo, stopTour }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}
