"use client";

import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TREND } from "@/data/dashboard";

export function TrendChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={TREND} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="gBlast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dc2626" stopOpacity={0.35} />
              <stop offset="1" stopColor="#dc2626" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e7e5e4" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#78716c" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "#78716c" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e7e5e4", fontSize: 12 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Area type="monotone" dataKey="blast" name="Blast" stroke="#dc2626" strokeWidth={2.5} fill="url(#gBlast)" />
          <Area type="monotone" dataKey="brownSpot" name="Brown spot" stroke="#b45309" strokeWidth={2} fill="transparent" />
          <Area type="monotone" dataKey="blb" name="Leaf blight" stroke="#ca8a04" strokeWidth={2} strokeDasharray="5 4" fill="transparent" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
