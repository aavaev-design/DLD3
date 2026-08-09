"use client";

import React from "react";
import { SlidersHorizontal, Calendar, Eye, Activity } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { TiltCard } from "@/components/ui/TiltCard";

export type ComparisonMode = "all" | "qoq" | "yoy";

interface ControlPanelProps {
  allPeriods: string[];
  startPeriod: string;
  setStartPeriod: (period: string) => void;
  endPeriod: string;
  setEndPeriod: (period: string) => void;
  comparisonMode: ComparisonMode;
  setComparisonMode: (mode: ComparisonMode) => void;
  showQoQ: boolean;
  setShowQoQ: (show: boolean) => void;
  showYoY: boolean;
  setShowYoY: (show: boolean) => void;
  showActual: boolean;
  setShowActual: (show: boolean) => void;
  onApplyPreset: (preset: "full" | "surge" | "recent") => void;
  lang?: Language;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  allPeriods,
  startPeriod,
  setStartPeriod,
  endPeriod,
  setEndPeriod,
  comparisonMode,
  setComparisonMode,
  showQoQ,
  setShowQoQ,
  showYoY,
  setShowYoY,
  showActual,
  setShowActual,
  onApplyPreset,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <TiltCard maxTilt={5} scaleOnHover={1.01}>
      <div className="glass-panel p-6 border border-[#287A43]/20 bg-white/95 backdrop-blur-md relative font-mono text-xs shadow-lg h-full text-[#2D312F]">
        <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#287A43]" />
        <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#5B9D62]" />
        <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#287A43]" />
        <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#5B9D62]" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-3 border-b border-[#2D312F]/10">
          <div className="flex items-center gap-2 text-[#2D312F] uppercase tracking-widest font-bold">
            <SlidersHorizontal className="w-4 h-4 text-[#287A43]" />
            <span>GLOBAL DYNAMIC CONTROL PANEL</span>
          </div>

          {/* Horizon Presets */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onApplyPreset("full")}
              className="px-3 py-1 bg-[#287A43]/10 hover:bg-[#287A43]/20 border border-[#287A43]/30 text-[#287A43] transition uppercase text-[10px] cursor-pointer rounded-md font-bold"
            >
              {t.presetFull}
            </button>
            <button
              onClick={() => onApplyPreset("surge")}
              className="px-3 py-1 bg-[#5B9D62]/15 hover:bg-[#5B9D62]/25 border border-[#5B9D62]/30 text-[#5B9D62] transition uppercase text-[10px] cursor-pointer rounded-md font-bold"
            >
              {t.presetSurge}
            </button>
            <button
              onClick={() => onApplyPreset("recent")}
              className="px-3 py-1 bg-[#AE2C33]/10 hover:bg-[#AE2C33]/20 border border-[#AE2C33]/30 text-[#AE2C33] transition uppercase text-[10px] cursor-pointer rounded-md font-bold"
            >
              {t.presetRecent}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Date Horizon Pickers */}
          <div className="flex flex-col gap-2">
            <label className="text-[#2D312F]/70 uppercase tracking-wider flex items-center gap-1.5 text-[11px] font-bold">
              <Calendar className="w-3.5 h-3.5 text-[#287A43]" />
              <span>
                {t.startPeriod} &mdash; {t.endPeriod}
              </span>
            </label>
            <div className="flex items-center gap-2">
              <select
                value={startPeriod}
                onChange={(e) => setStartPeriod(e.target.value)}
                className="w-full bg-white border border-[#287A43]/30 text-[#2D312F] px-3 py-2 rounded-lg focus:border-[#287A43] outline-none cursor-pointer font-bold shadow-sm"
              >
                {allPeriods.map((p) => (
                  <option key={`start-${p}`} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <span className="text-[#2D312F]/40">&rarr;</span>
              <select
                value={endPeriod}
                onChange={(e) => setEndPeriod(e.target.value)}
                className="w-full bg-white border border-[#287A43]/30 text-[#2D312F] px-3 py-2 rounded-lg focus:border-[#5B9D62] outline-none cursor-pointer font-bold shadow-sm"
              >
                {allPeriods.map((p) => (
                  <option key={`end-${p}`} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Comparison Mode Selectors */}
          <div className="flex flex-col gap-2">
            <label className="text-[#2D312F]/70 uppercase tracking-wider flex items-center gap-1.5 text-[11px] font-bold">
              <Activity className="w-3.5 h-3.5 text-[#5B9D62]" />
              <span>{t.comparisonMode}</span>
            </label>
            <div className="flex items-center gap-1 glass-panel p-1 border border-[#287A43]/20 bg-white rounded-lg">
              <button
                onClick={() => setComparisonMode("all")}
                className={`flex-1 py-1.5 text-[10px] tracking-wider uppercase transition cursor-pointer rounded-md font-bold ${
                  comparisonMode === "all"
                    ? "bg-[#287A43] text-white shadow-md"
                    : "text-[#2D312F]/60 hover:text-[#287A43]"
                }`}
              >
                {t.allMetrics}
              </button>
              <button
                onClick={() => setComparisonMode("qoq")}
                className={`flex-1 py-1.5 text-[10px] tracking-wider uppercase transition cursor-pointer rounded-md font-bold ${
                  comparisonMode === "qoq"
                    ? "bg-[#5B9D62] text-white shadow-md"
                    : "text-[#2D312F]/60 hover:text-[#5B9D62]"
                }`}
              >
                {t.qoqOnly}
              </button>
              <button
                onClick={() => setComparisonMode("yoy")}
                className={`flex-1 py-1.5 text-[10px] tracking-wider uppercase transition cursor-pointer rounded-md font-bold ${
                  comparisonMode === "yoy"
                    ? "bg-[#287A43] text-white shadow-md"
                    : "text-[#2D312F]/60 hover:text-[#287A43]"
                }`}
              >
                {t.yoyOnly}
              </button>
            </div>
          </div>

          {/* Series Visibility Checkboxes / Toggles */}
          <div className="flex flex-col gap-2">
            <label className="text-[#2D312F]/70 uppercase tracking-wider flex items-center gap-1.5 text-[11px] font-bold">
              <Eye className="w-3.5 h-3.5 text-[#2D312F]" />
              <span>{t.displayModes}</span>
            </label>
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                onClick={() => setShowActual(!showActual)}
                className={`px-3 py-1.5 border rounded-lg transition text-[10px] uppercase cursor-pointer ${
                  showActual
                    ? "bg-[#2D312F]/10 border-[#2D312F] text-[#2D312F] font-bold"
                    : "border-[#2D312F]/15 text-[#2D312F]/50 hover:text-[#2D312F]"
                }`}
              >
                {t.showActual}
              </button>
              <button
                onClick={() => setShowQoQ(!showQoQ)}
                className={`px-3 py-1.5 border rounded-lg transition text-[10px] uppercase cursor-pointer ${
                  showQoQ
                    ? "bg-[#5B9D62]/15 border-[#5B9D62] text-[#5B9D62] font-bold"
                    : "border-[#2D312F]/15 text-[#2D312F]/50 hover:text-[#2D312F]"
                }`}
              >
                {t.showQoQ}
              </button>
              <button
                onClick={() => setShowYoY(!showYoY)}
                className={`px-3 py-1.5 border rounded-lg transition text-[10px] uppercase cursor-pointer ${
                  showYoY
                    ? "bg-[#287A43]/15 border-[#287A43] text-[#287A43] font-bold"
                    : "border-[#2D312F]/15 text-[#2D312F]/50 hover:text-[#2D312F]"
                }`}
              >
                {t.showYoY}
              </button>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};
