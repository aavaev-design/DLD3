"use client";

import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { AnnualDataItem } from "@/data/dldIndexData";
import { TiltCard } from "@/components/ui/TiltCard";

interface AnnualChartProps {
  data: AnnualDataItem[];
  title: string;
  showYoY: boolean;
  showActual: boolean;
}

const CustomAnnualTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-4 border border-white/20 bg-black/95 backdrop-blur-xl text-xs font-mono shadow-2xl">
        <div className="text-white font-bold border-b border-white/10 pb-1.5 mb-2 uppercase tracking-wider">
          YEAR: {label}
        </div>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} className="flex items-center justify-between gap-4 py-0.5">
            <span style={{ color: entry.color }} className="font-semibold">{entry.name}:</span>
            <span className="font-bold text-white">
              {entry.value} {entry.name.includes("%") ? "%" : ""}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const AnnualChart: React.FC<AnnualChartProps> = ({
  data,
  showYoY,
  showActual,
}) => {
  return (
    <TiltCard maxTilt={16} glareOpacity={0.25} scaleOnHover={1.0}>
      <div className="glass-panel p-6 border border-[#287A43]/20 rounded-2xl bg-white/95 backdrop-blur-md relative font-mono shadow-lg h-full text-[#2D312F]">
        <span className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#287A43] rounded-tl-sm" />
        <span className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#5B9D62] rounded-tr-sm" />
        <span className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#287A43] rounded-bl-sm" />
        <span className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#5B9D62] rounded-br-sm" />

        <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#2D312F]/10">
          <div>
            <span className="text-[10px] text-[#287A43] uppercase tracking-widest block font-bold">
              ANNUAL HORIZON AGGREGATION
            </span>
            <h3 className="font-serif text-lg text-[#2D312F] font-semibold tracking-wide uppercase">
              ANNUAL COMPARISON (2020 - 2026)
            </h3>
          </div>
        </div>

        <div className="w-full h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(45, 49, 47, 0.08)" />
              <XAxis dataKey="year" stroke="#2D312F" fontSize={10} tickLine={false} />
              <YAxis
                yAxisId="left"
                orientation="left"
                stroke="#2D312F"
                fontSize={10}
                domain={["auto", "auto"]}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#287A43"
                fontSize={10}
                tickFormatter={(v) => `${v}%`}
              />

              <Tooltip content={<CustomAnnualTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px", color: "#2D312F" }} />

              {showYoY && (
                <Bar
                  yAxisId="right"
                  dataKey="yoy"
                  name="Avg YoY Rate %"
                  fill="#287A43" // Deep Green
                  opacity={0.85}
                  barSize={24}
                  radius={[4, 4, 0, 0]}
                />
              )}

              {showActual && (
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="actualIndex"
                  name="Year-End Index Level"
                  stroke="#2D312F" // Dark Charcoal Line
                  strokeWidth={3}
                  dot={{ r: 4.5, fill: "#5B9D62", stroke: "#287A43" }}
                  activeDot={{ r: 7, fill: "#AE2C33" }}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </TiltCard>
  );
};
