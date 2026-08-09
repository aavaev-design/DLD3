"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Award, BarChart3, Coins } from "lucide-react";
import { QuarterDataItem } from "@/data/dldIndexData";
import { Language, TRANSLATIONS } from "@/data/translations";
import { TiltCard } from "@/components/ui/TiltCard";

interface KPISummaryProps {
  latestData: QuarterDataItem;
  baselineData: QuarterDataItem;
  subTabLabel: string;
  lang?: Language;
}

export const KPISummary: React.FC<KPISummaryProps> = ({
  latestData,
  baselineData,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const periodGrowth = Number(
    (
      ((latestData.actualIndex - baselineData.actualIndex) /
        baselineData.actualIndex) *
      100
    ).toFixed(1)
  );

  const kpis = [
    {
      title: t.latestIndex,
      value: latestData.actualIndex.toFixed(1),
      subtitle: `Period: ${latestData.period}`,
      change: `${latestData.qoq >= 0 ? "+" : ""}${latestData.qoq}% QoQ`,
      isPositive: latestData.qoq >= 0,
      icon: Award,
      accentColor: "#287A43", // Deep Green
      badgeBg: "bg-[#B8E0BE]/50 border-[#5B9D62]/40 text-[#287A43]",
    },
    {
      title: t.qoqGrowth,
      value: `${latestData.qoq >= 0 ? "+" : ""}${latestData.qoq}%`,
      subtitle: `Preceding Quarter`,
      change: `MoM: ${latestData.mom}%`,
      isPositive: latestData.qoq >= 0,
      icon: TrendingUp,
      accentColor: "#5B9D62", // Primary Green
      badgeBg: "bg-[#5B9D62]/10 border-[#5B9D62]/30 text-[#5B9D62]",
    },
    {
      title: t.yoyGrowth,
      value: `${latestData.yoy >= 0 ? "+" : ""}${latestData.yoy}%`,
      subtitle: `Vs Year Ago Quarter`,
      change: `Period Growth: ${periodGrowth}%`,
      isPositive: latestData.yoy >= 0,
      icon: BarChart3,
      accentColor: "#287A43", // Deep Green
      badgeBg: "bg-[#287A43]/10 border-[#287A43]/30 text-[#287A43]",
    },
    {
      title: t.totalSalesValue,
      value: `AED ${latestData.salesValueBillion}B`,
      subtitle: `Transactions: ${latestData.salesVolume.toLocaleString()} units`,
      change: `Audited Pipeline`,
      isPositive: true,
      icon: Coins,
      accentColor: "#AE2C33", // Primary Red (Used Sparingly as Accent)
      badgeBg: "bg-[#AE2C33]/10 border-[#AE2C33]/30 text-[#AE2C33]",
    },
  ];

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 font-mono py-2"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {kpis.map((kpi, idx) => {
        const IconComponent = kpi.icon;
        const isHovered = hoveredIdx === idx;
        const isAnyHovered = hoveredIdx !== null;
        const isOtherHovered = isAnyHovered && !isHovered;

        return (
          <motion.div
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            animate={{
              scale: isHovered ? 1.10 : isOtherHovered ? 0.88 : 1,
              y: isHovered ? -12 : isOtherHovered ? 6 : 0,
              opacity: isOtherHovered ? 0.40 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 22,
            }}
            className={`relative ${isHovered ? "z-30" : "z-1"}`}
          >
            <TiltCard maxTilt={22} glareOpacity={0.35} scaleOnHover={1.0}>
              <div
                className={`glass-panel p-6 border rounded-2xl bg-white/95 backdrop-blur-md relative group transition-all duration-300 shadow-lg h-full ${
                  isHovered
                    ? "border-[#287A43] bg-white shadow-[0_15px_40px_rgba(40,122,67,0.18)]"
                    : "border-[#287A43]/15 hover:border-[#287A43]/35"
                }`}
                style={{
                  boxShadow: isHovered
                    ? `0 15px 40px -5px ${kpi.accentColor}30`
                    : `0 4px 20px -5px ${kpi.accentColor}10`,
                }}
              >
                {/* Bolder corner accent lines */}
                <span
                  className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 rounded-tl-sm transition-opacity"
                  style={{ borderColor: kpi.accentColor, opacity: isHovered ? 1 : 0.7 }}
                />
                <span
                  className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 rounded-tr-sm transition-opacity"
                  style={{ borderColor: kpi.accentColor, opacity: isHovered ? 1 : 0.7 }}
                />
                <span
                  className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 rounded-bl-sm transition-opacity"
                  style={{ borderColor: kpi.accentColor, opacity: isHovered ? 1 : 0.7 }}
                />
                <span
                  className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 rounded-br-sm transition-opacity"
                  style={{ borderColor: kpi.accentColor, opacity: isHovered ? 1 : 0.7 }}
                />

                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[10px] uppercase tracking-widest truncate font-semibold"
                    style={{ color: kpi.accentColor }}
                  >
                    {kpi.title}
                  </span>
                  <IconComponent
                    className="w-4 h-4 group-hover:scale-110 transition-transform"
                    style={{ color: kpi.accentColor }}
                  />
                </div>

                <div className="text-2xl sm:text-3xl font-bold text-[#2D312F] tracking-wide mb-1.5">
                  {kpi.value}
                </div>

                <div className="flex items-center justify-between text-[10px] pt-2.5 border-t border-[#2D312F]/10">
                  <span className="text-[#2D312F]/70 font-sans">{kpi.subtitle}</span>
                  <span
                    className={`flex items-center gap-0.5 font-bold px-2 py-0.5 rounded-md border ${kpi.badgeBg}`}
                  >
                    {kpi.isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-[#AE2C33]" />
                    )}
                    {kpi.change}
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        );
      })}
    </div>
  );
};
