"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Cloud, CloudRain, CloudLightning, Volume2, Pause } from "lucide-react";
import type { Sky } from "@/data/weather";
import { useLang } from "@/components/i18n/LanguageProvider";
import { cx } from "@/components/ui";

export function SkyIcon({ sky, className }: { sky: Sky; className?: string }) {
  const map = {
    sun: <Sun className={cx("text-paddy-500", className)} aria-hidden />,
    cloud: <Cloud className={cx("text-stone-400", className)} aria-hidden />,
    rain: <CloudRain className={cx("text-sky-600", className)} aria-hidden />,
    storm: <CloudLightning className={cx("text-indigo-600", className)} aria-hidden />,
  };
  return map[sky];
}

/**
 * "বাংলায় শুনুন" button. Plays a recording the team makes (public/audio/treatment-bn.mp3).
 * If the file is not there yet, it still animates for 6 s so the mockup flow can be recorded.
 * No text-to-speech engine is used in the Round 1 mockup.
 */
export function VoiceButton({ src = "/audio/treatment-bn.mp3" }: { src?: string }) {
  const { L } = useLang();
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      audio.current?.pause();
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const stop = () => {
    audio.current?.pause();
    if (timer.current) clearTimeout(timer.current);
    setPlaying(false);
  };

  const play = () => {
    setPlaying(true);
    const a = new Audio(src);
    audio.current = a;
    a.onended = () => setPlaying(false);
    a.play().catch(() => {
      // No recording yet: fake a 6-second playback so the UI still demos.
      timer.current = setTimeout(() => setPlaying(false), 6000);
    });
  };

  return (
    <button
      type="button"
      onClick={playing ? stop : play}
      aria-pressed={playing}
      className={cx(
        "flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 text-left font-semibold transition active:scale-[0.99]",
        playing ? "bg-forest-700 text-white" : "bg-paddy-500 text-forest-900",
      )}
    >
      <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-full", playing ? "bg-white/15" : "bg-white/40")}>
        {playing ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </span>
      <span className="flex-1">
        <span className="block text-base">{playing ? L("শুনছেন…", "Playing…") : L("বাংলায় শুনুন", "Listen in Bangla")}</span>
        <span className="block text-xs font-medium opacity-80">{L("পড়তে না পারলেও বুঝবেন", "For farmers who can't read well")}</span>
      </span>
      <span className="flex h-8 items-center gap-[3px]" aria-hidden>
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className={cx("block w-[3px] origin-center rounded-full", playing ? "animate-wave bg-paddy-300" : "bg-forest-900/40")}
            style={{ height: `${[14, 24, 18, 30, 20, 26, 12][i]}px`, animationDelay: `${i * 0.1}s`, transform: playing ? undefined : "scaleY(0.5)" }}
          />
        ))}
      </span>
    </button>
  );
}

export function ConfidenceMeter({ value }: { value: number }) {
  const { L } = useLang();
  const pct = Math.round(value * 100);
  const tone = value >= 0.8 ? "bg-forest-500" : value >= 0.6 ? "bg-paddy-500" : "bg-red-500";
  const label = value >= 0.8 ? L("উচ্চ আস্থা", "High confidence") : value >= 0.6 ? L("মাঝারি আস্থা", "Medium confidence") : L("কম আস্থা", "Low confidence");
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span className="font-medium text-stone-600">{label}</span>
        <span className="text-xl font-bold text-forest-900">{pct}%</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-stone-200">
        <div className={cx("h-full rounded-full transition-[width] duration-1000", tone)} style={{ width: `${pct}%` }} />
        {/* guardrail threshold marker at 60% */}
        <div className="absolute inset-y-0 left-[60%] w-0.5 bg-forest-900/60" title="60% threshold" />
      </div>
      <p className="mt-1 text-[11px] text-stone-500">{L("৬০%-এর নিচে হলে বিশেষজ্ঞের কাছে পাঠানো হয়", "Below 60% the case goes to a human expert")}</p>
    </div>
  );
}
