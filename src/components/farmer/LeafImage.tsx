/* eslint-disable @next/next/no-img-element -- static export: plain <img> is intended */
import type { SampleId } from "@/data/diseases";
import { SAMPLES } from "@/data/diseases";
import { cx } from "@/components/ui";

/**
 * A sample crop photo (openly licensed, credited in README and on the photo).
 *
 * Full view: the whole photo is shown without cropping, centred over a blurred copy of itself.
 * The heatmap is an SVG that uses the photo's own pixel size as its viewBox with the same
 * "meet" fit, so the hot-spots always land on the real lesions whatever the frame size.
 *
 * Compact view: a cropped thumbnail with no heatmap.
 */
export function LeafImage({
  sample,
  heatmap = false,
  className,
  compact = false,
  fill = false,
}: {
  sample: SampleId;
  heatmap?: boolean;
  className?: string;
  compact?: boolean;
  /** Fill the nearest positioned parent (absolute inset-0) instead of sizing itself. */
  fill?: boolean;
}) {
  const s = SAMPLES[sample];
  const { src, w, h, credit } = s.photo;
  const blurry = sample === "unknown";
  const alt = blurry ? "Blurry photo that is not a leaf" : `${s.name.en} on a rice leaf`;

  if (compact) {
    return (
      <div className={cx(fill ? "absolute inset-0" : "relative", "overflow-hidden bg-forest-900", className)}>
        <img src={src} alt={alt} loading="lazy" className={cx("h-full w-full object-cover", blurry && "scale-110 blur-[3px]")} />
      </div>
    );
  }

  return (
    <div className={cx(fill ? "absolute inset-0" : "relative", "overflow-hidden bg-forest-900", className)}>
      {/* blurred backdrop fills the frame */}
      <img src={src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
      {/* the photo itself, never cropped */}
      <img
        src={src}
        alt={alt}
        className={cx("absolute inset-0 h-full w-full object-contain", blurry && "blur-[5px]")}
      />

      {heatmap && s.lesions.length > 0 && (
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 h-full w-full animate-fade"
          aria-hidden
        >
          <defs>
            <radialGradient id={`heat-${sample}`}>
              <stop offset="0" stopColor="#dc2626" stopOpacity="0.85" />
              <stop offset="0.35" stopColor="#f97316" stopOpacity="0.6" />
              <stop offset="0.65" stopColor="#facc15" stopOpacity="0.35" />
              <stop offset="1" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
          </defs>
          {s.lesions.map((l, i) => (
            <ellipse
              key={i}
              cx={(l.x / 100) * w}
              cy={(l.y / 100) * h}
              rx={(l.rx / 100) * w * 1.5}
              ry={(l.ry / 100) * h * 1.5}
              fill={`url(#heat-${sample})`}
              style={{ mixBlendMode: "multiply" }}
            />
          ))}
        </svg>
      )}

      <span className="absolute bottom-1.5 left-1.5 max-w-[90%] truncate rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-medium text-white/90">
        {credit}
      </span>
    </div>
  );
}
