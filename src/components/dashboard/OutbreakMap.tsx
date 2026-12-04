"use client";

import { useState } from "react";
import { UPAZILAS, REPORTS, CLUSTERS, DISEASE_COLOR, DISEASE_LABEL, BD_BOUNDS, type DiseaseKey } from "@/data/outbreaks";
import { useLang } from "@/components/i18n/LanguageProvider";
import { cx } from "@/components/ui";

import { DISTRICTS, MAP_W, MAP_H, MAP_K } from "@/data/bdMap";

// Real district boundaries (geoBoundaries / BBS / OCHA, CC BY 3.0 IGO), same projection as bdMap.ts.
const W = MAP_W;
const H = MAP_H;
const px = (lon: number) => (lon - BD_BOUNDS.minLon) * 100 * MAP_K;
const py = (lat: number) => (BD_BOUNDS.maxLat - lat) * 100;
const KM_PER_UNIT = 1.11; // 1 unit = 0.01° of latitude ≈ 1.11 km (x is latitude-corrected too)

// Our district names → the spelling used in the boundary data
const GEO_NAME: Record<string, string> = { Bogura: "Bogra", Jashore: "Jessore", Cumilla: "Comilla", Barishal: "Barisal" };
const geoName = (en: string) => GEO_NAME[en] ?? en;

export function OutbreakMap({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { L } = useLang();
  const [filter, setFilter] = useState<DiseaseKey | "all">("all");
  const [hover, setHover] = useState<string | null>(null);

  const reports = REPORTS.filter((r) => filter === "all" || r.disease === filter);
  // Shade each district by the disease with the most reports there (last 7 days)
  const shade = new Map<string, { disease: DiseaseKey; count: number; inCluster: boolean }>();
  for (const r of reports) {
    const u = UPAZILAS.find((x) => x.id === r.upazila)!;
    const key = geoName(u.district.en);
    const inCluster = CLUSTERS.some((c) => c.status === "active" && c.upazilas.includes(r.upazila));
    const prev = shade.get(key);
    if (!prev || r.count > prev.count) shade.set(key, { disease: r.disease, count: (prev?.count ?? 0) + r.count, inCluster: inCluster || !!prev?.inCluster });
    else prev.count += r.count;
  }
  const hovered = hover ? REPORTS.find((r) => r.upazila === hover) : null;
  const hoveredU = hover ? UPAZILAS.find((u) => u.id === hover) : null;

  return (
    <div className={cx("relative", className)}>
      {!compact && (
        <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by disease">
          {(["all", "blast", "brown-spot", "blb"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              aria-pressed={filter === k}
              className={cx(
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 transition",
                filter === k ? "bg-forest-700 text-white ring-forest-700" : "bg-white text-stone-700 ring-stone-200 hover:bg-stone-50",
              )}
            >
              {k !== "all" && <span className="h-2.5 w-2.5 rounded-full" style={{ background: DISEASE_COLOR[k] }} />}
              {k === "all" ? L("সব রোগ", "All diseases") : L(DISEASE_LABEL[k])}
            </button>
          ))}
        </div>
      )}

      <svg viewBox={`-10 -10 ${W + 20} ${H + 20}`} className={cx("mx-auto h-auto w-full", compact ? "max-h-[280px]" : "max-h-[680px]")} role="img" aria-label={L("বাংলাদেশের জেলাভিত্তিক রোগ মানচিত্র", "District-level disease map of Bangladesh")}>
        <defs>
          <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="#14532d" opacity="0.08" />
          </pattern>
        </defs>
        <rect x={-10} y={-10} width={W + 20} height={H + 20} fill="#e6f0f7" rx={16} />
        {/* Bay of Bengal label */}
        {!compact && (
          <text x={W * 0.42} y={H - 18} fontSize={14} fontStyle="italic" fill="#5b7fa3" opacity={0.8}>
            {L("বঙ্গোপসাগর", "Bay of Bengal")}
          </text>
        )}
        <g strokeLinejoin="round">
          {DISTRICTS.map((d) => {
            const sh = shade.get(d.name);
            return (
              <path
                key={d.name}
                d={d.d}
                fill={sh ? DISEASE_COLOR[sh.disease] : "#f6f3e8"}
                fillOpacity={sh ? (sh.inCluster ? 0.32 : 0.16) : 1}
                stroke="#14532d"
                strokeOpacity={0.28}
                strokeWidth={compact ? 0.9 : 0.7}
              >
                <title>{`${d.name}${sh ? ` · ${sh.count} reports` : ""}`}</title>
              </path>
            );
          })}
        </g>

        {/* clusters */}
        {CLUSTERS.filter((c) => filter === "all" || c.disease === filter).map((c) => (
          <g key={c.id}>
            <circle
              cx={px(c.center.lon)}
              cy={py(c.center.lat)}
              r={c.radiusKm / KM_PER_UNIT}
              fill={DISEASE_COLOR[c.disease]}
              fillOpacity={c.status === "active" ? 0.16 : 0.08}
              stroke={DISEASE_COLOR[c.disease]}
              strokeWidth={2}
              strokeDasharray={c.status === "active" ? undefined : "6 5"}
            >
              {c.status === "active" && (
                <animate attributeName="r" values={`${c.radiusKm / KM_PER_UNIT};${c.radiusKm / KM_PER_UNIT + 8};${c.radiusKm / KM_PER_UNIT}`} dur="2.4s" repeatCount="indefinite" />
              )}
            </circle>
            {!compact && (
              <text x={px(c.center.lon) + c.radiusKm / KM_PER_UNIT + 6} y={py(c.center.lat) - 6} fontSize={15} fontWeight={700} fill={DISEASE_COLOR[c.disease]}>
                {c.id} · {c.cases}
              </text>
            )}
          </g>
        ))}

        {/* upazila pins */}
        {reports.map((r, i) => {
          const u = UPAZILAS.find((x) => x.id === r.upazila)!;
          const radius = Math.max(5, Math.min(14, 3 + Math.sqrt(r.count) * 2));
          return (
            <g
              key={r.upazila}
              className="animate-drop cursor-pointer"
              style={{ animationDelay: `${i * 60}ms` }}
              onMouseEnter={() => setHover(r.upazila)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(r.upazila)}
              onBlur={() => setHover(null)}
              tabIndex={compact ? -1 : 0}
              aria-label={`${u.name.en}: ${r.count} ${DISEASE_LABEL[r.disease].en} cases`}
            >
              <circle cx={px(u.lon)} cy={py(u.lat)} r={radius} fill={DISEASE_COLOR[r.disease]} stroke="#fff" strokeWidth={2.5} />
              {!compact && r.count >= 9 && (
                <text x={px(u.lon)} y={py(u.lat) + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">
                  {r.count}
                </text>
              )}
            </g>
          );
        })}

        {/* labels for a few anchors */}
        {!compact &&
          [
            { t: "Dhaka", lon: 90.41, lat: 23.81 },
            { t: "Chattogram", lon: 91.83, lat: 22.36 },
            { t: "Khulna", lon: 89.56, lat: 22.82 },
          ].map((c) => (
            <g key={c.t}>
              <circle cx={px(c.lon)} cy={py(c.lat)} r={3} fill="#1c2a1f" />
              <text x={px(c.lon) + 6} y={py(c.lat) + 4} fontSize={13} fill="#1c2a1f" opacity={0.6}>
                {c.t}
              </text>
            </g>
          ))}
      </svg>

      {hovered && hoveredU && !compact && (
        <div className="pointer-events-none absolute left-3 top-14 rounded-xl bg-white/95 px-3 py-2 text-sm shadow-lg ring-1 ring-stone-200">
          <p className="font-bold text-forest-900">{L(hoveredU.name)}</p>
          <p className="text-stone-600">
            {hovered.count} · {L(DISEASE_LABEL[hovered.disease])} · {L("৭ দিনে", "last 7 days")}
          </p>
        </div>
      )}

      {!compact && (
        <p className="mt-2 text-[11px] text-stone-500">
          {L("জেলা সীমানা: geoBoundaries / BBS · নমুনা তথ্য", "District boundaries: geoBoundaries / BBS, OCHA (CC BY 3.0 IGO) · sample case data")}
        </p>
      )}
    </div>
  );
}
