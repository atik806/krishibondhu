"use client";

import { AlertTriangle, Eye, MapPin, Users } from "lucide-react";
import { useLang, useNum } from "@/components/i18n/LanguageProvider";
import { AppHeader } from "@/components/farmer/PhoneFrame";
import { OutbreakMap } from "@/components/dashboard/OutbreakMap";
import { Card, Badge, cx } from "@/components/ui";
import { FARMER_ALERTS, DISEASE_LABEL, CLUSTERS } from "@/data/outbreaks";

export default function AlertsPage() {
  const { L } = useLang();
  const n = useNum();
  const c = CLUSTERS[0];

  return (
    <div className="pb-6">
      <AppHeader title={L("এলাকার সতর্কতা", "Area alerts")} subtitle={L("আপনার আশেপাশে রোগ ছড়ানো", "Disease spreading near you")} back="/app/" />
      <div className="space-y-4 px-4 pt-4">
        <Card className="p-2">
          <OutbreakMap compact />
          <div className="flex items-center justify-between px-2 pb-1 pt-2 text-xs text-stone-600">
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-forest-600" />{L("আপনি: ত্রিশাল", "You: Trishal")}</span>
            <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{n(c.alertedFarmers.toLocaleString("en-US"))} {L("জন কৃষককে জানানো হয়েছে", "farmers alerted")}</span>
          </div>
        </Card>

        <ul className="space-y-3">
          {FARMER_ALERTS.map((a) => (
            <li key={a.id}>
              <div className={cx("rounded-2xl p-4 ring-1", a.level === "danger" ? "bg-red-50 ring-red-200" : "bg-amber-50 ring-amber-200")}>
                <div className="flex items-start gap-3">
                  <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-full text-white", a.level === "danger" ? "bg-red-600" : "bg-amber-500")}>
                    {a.level === "danger" ? <AlertTriangle className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h2 className="text-lg font-bold text-forest-900">{L(DISEASE_LABEL[a.disease])}</h2>
                      <Badge tone={a.level === "danger" ? "red" : "amber"}>{a.level === "danger" ? L("সতর্ক থাকুন", "Act now") : L("নজর রাখুন", "Watch")}</Badge>
                    </div>
                    <p className="text-sm text-stone-700">
                      {L(a.where)} · {n(a.distanceKm)} {L("কিমি", "km")} · {n(a.cases)} {L("টি রিপোর্ট", "reports")}
                    </p>
                    <p className="text-xs text-stone-500">{L(a.when)}</p>
                  </div>
                </div>
                <p className="mt-3 rounded-xl bg-white/80 p-2.5 text-[15px] font-medium text-forest-900">{L(a.advice)}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="text-center text-xs text-stone-500">
          {L("একই এলাকায় অনেক রিপোর্ট এলে সিস্টেম নিজেই সতর্ক করে · নমুনা তথ্য", "When many reports cluster in one area the system alerts automatically · sample data")}
        </p>
      </div>
    </div>
  );
}
