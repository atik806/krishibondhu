"use client";

import { useRouter } from "next/navigation";
import { Camera, Sun, Hand, Focus, WifiOff, ImageIcon } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { LeafImage } from "@/components/farmer/LeafImage";
import { SAMPLE_ORDER, SAMPLES } from "@/data/diseases";
import { useDemo } from "@/components/tour/DemoProvider";
import { cx } from "@/components/ui";

/**
 * Camera screen (mock). In Round 1 there is no real camera or model: the farmer
 * picks one of four sample leaves and the next screen shows a scripted result.
 */
export default function ScanPage() {
  const { L } = useLang();
  const router = useRouter();
  const { sample, setSample } = useDemo();

  const shoot = () => router.push("/app/diagnosis/");

  return (
    <div className="flex min-h-full flex-col bg-[#0b1a10]">
      <AppHeader title={L("ছবি তুলুন", "Take a photo")} subtitle={L("পাতাটা ফ্রেমের মধ্যে রাখুন", "Keep the leaf inside the frame")} back="/app/" />

      {/* viewfinder */}
      <div className="relative mx-4 mt-3 aspect-[4/5] overflow-hidden rounded-3xl">
        <LeafImage sample={sample} fill />
        {/* framing guide */}
        <div className="pointer-events-none absolute inset-6 rounded-2xl border-2 border-dashed border-white/80" aria-hidden />
        {["left-4 top-4 border-l-4 border-t-4", "right-4 top-4 border-r-4 border-t-4", "left-4 bottom-4 border-l-4 border-b-4", "right-4 bottom-4 border-r-4 border-b-4"].map((c) => (
          <span key={c} className={cx("pointer-events-none absolute h-8 w-8 rounded-sm border-paddy-500", c)} aria-hidden />
        ))}
        <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
          <WifiOff className="mr-1 inline h-3 w-3" />
          {L("ইন্টারনেট ছাড়াই কাজ করে", "Works without internet")}
        </span>
      </div>

      {/* tips */}
      <ul className="mx-4 mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-medium text-forest-100">
        <li className="rounded-xl bg-white/5 p-2"><Sun className="mx-auto mb-1 h-4 w-4 text-paddy-300" />{L("আলোতে তুলুন", "Good light")}</li>
        <li className="rounded-xl bg-white/5 p-2"><Focus className="mx-auto mb-1 h-4 w-4 text-paddy-300" />{L("কাছ থেকে, স্থির", "Close & steady")}</li>
        <li className="rounded-xl bg-white/5 p-2"><Hand className="mx-auto mb-1 h-4 w-4 text-paddy-300" />{L("একটা পাতা", "One leaf")}</li>
      </ul>

      {/* sample picker */}
      <div className="mx-4 mt-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-paddy-300">
          <ImageIcon className="h-3.5 w-3.5" /> {L("ডেমো: একটি নমুনা ছবি বাছুন", "Demo: pick a sample photo")}
        </p>
        <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={L("নমুনা ছবি", "Sample photos")}>
          {SAMPLE_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={sample === id}
              onClick={() => setSample(id)}
              className={cx(
                "overflow-hidden rounded-xl text-left ring-2 transition",
                sample === id ? "ring-paddy-500" : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <LeafImage sample={id} compact className="aspect-square" />
              <span className="block truncate bg-white/10 px-1 py-0.5 text-[10px] text-white">
                {id === "unknown" ? L("ঝাপসা ছবি", "Blurry photo") : L(SAMPLES[id].name)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* shutter */}
      <div className="mt-auto flex items-center justify-center pb-5 pt-5">
        <button
          type="button"
          onClick={shoot}
          aria-label={L("ছবি তুলুন", "Take photo")}
          className="grid h-20 w-20 place-items-center rounded-full bg-white ring-4 ring-paddy-500 ring-offset-4 ring-offset-[#0b1a10] transition active:scale-95"
        >
          <Camera className="h-9 w-9 text-forest-800" />
        </button>
      </div>
    </div>
  );
}
