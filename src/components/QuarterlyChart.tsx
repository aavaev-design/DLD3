"use client";

import React from "react";
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { QuarterDataItem } from "@/data/dldIndexData";
import { TiltCard } from "@/components/ui/TiltCard";

interface QuarterlyChartProps {
  data: QuarterDataItem[];
  title: string;
  showQoQ: boolean;
  showYoY: boolean;
  showActual: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-4 border border-white/20 bg-black/95 backdrop-blur-xl text-xs font-mono shadow-2xl">
        <div className="text-white font-bold border-b border-white/10 pb-1.5 mb-2 uppercase tracking-wider">
          PERIOD: {label}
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

export const QuarterlyChart: React.FC<QuarterlyChartProps> = ({
  data,
  title,
  showQoQ,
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
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest block font-bold mb-1">
              <span className="text-[#5B9D62]">QUARTER-ON-QUARTER</span>
              <span className="text-[#2D312F]/40">•</span>
              <span className="text-[#287A43]">ANNUAL VALUATION</span>
            </div>
            <h3 className="font-serif text-lg text-[#2D312F] font-semibold tracking-wide uppercase">
              {title} &mdash; QUARTERLY BREAKDOWN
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
              <XAxis
                dataKey="period"
                stroke="#2D312F"
                fontSize={10}
                tickLine={false}
              />
              {/* Left Y-Axis for Actual Index Score (Dark Charcoal) */}
              <YAxis
                yAxisId="left"
                orientation="left"
                stroke="#2D312F"
                fontSize={10}
                domain={["auto", "auto"]}
                tickFormatter={(v) => `${v}`}
              />
              {/* Right Y-Axis for Percentage Growth Rates (Primary Green) */}
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#287A43"
                fontSize={10}
                tickFormatter={(v) => `${v}%`}
              />

              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px", color: "#2D312F" }} />

              {showQoQ && (
                <Bar
                  yAxisId="right"
                  dataKey="qoq"
                  name="QoQ Growth %"
                  fill="#5B9D62" // Primary Green
                  opacity={0.9}
                  barSize={12}
                  radius={[3, 3, 0, 0]}
                />
              )}

              {showYoY && (
                <Bar
                  yAxisId="right"
                  dataKey="yoy"
                  name="YoY Growth %"
                  fill="#287A43" // Deep Green
                  opacity={0.85}
                  barSize={12}
                  radius={[3, 3, 0, 0]}
                />
              )}

              {showActual && (
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="actualIndex"
                  name="Actual Index Level"
                  stroke="#2D312F"
                  strokeWidth={3}
                  dot={{ r: 3.5, fill: "#5B9D62", strokeWidth: 1.5, stroke: "#287A43" }}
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
