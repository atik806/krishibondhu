"use client";

import { ChevronLeft, ChevronRight, X, PlayCircle } from "lucide-react";
import { useEffect } from "react";
import { useDemo } from "./DemoProvider";
import { TOUR_STEPS } from "./steps";

/** Slim guided-demo bar for judges. English captions; fixed to the bottom of the viewport. */
export function TourBar() {
  const { step, goTo, stopTour } = useDemo();
  const active = step !== null;

  useEffect(() => {
    document.documentElement.style.setProperty("--tour-h", active ? "76px" : "0px");
  }, [active]);

  if (step === null) return null;
  const s = TOUR_STEPS[step];
  const last = step === TOUR_STEPS.length - 1;

  return (
    <div
      role="region"
      aria-label="Guided demo"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-forest-900/40 bg-forest-900/95 text-white shadow-2xl backdrop-blur"
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center gap-3 px-3 sm:px-6">
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <PlayCircle className="h-5 w-5 text-paddy-300" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wider text-paddy-300">Guided demo</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="rounded-full bg-paddy-500 px-2 py-0.5 text-xs font-bold text-forest-900">
              {step + 1}/{TOUR_STEPS.length}
            </span>
            <span className="truncate">{s.title}</span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs text-forest-100 sm:text-sm">{s.caption}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            aria-label="Previous step"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {last ? (
            <button
              type="button"
              onClick={stopTour}
              className="h-10 rounded-full bg-paddy-500 px-4 text-sm font-bold text-forest-900 hover:bg-paddy-300"
            >
              Finish
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goTo(step + 1)}
              className="flex h-10 items-center gap-1 rounded-full bg-paddy-500 pl-4 pr-3 text-sm font-bold text-forest-900 hover:bg-paddy-300"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={stopTour}
            aria-label="Close guided demo"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="h-1 bg-white/10">
        <div
          className="h-full bg-paddy-500 transition-all"
          style={{ width: `${((step + 1) / TOUR_STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
