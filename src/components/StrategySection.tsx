"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Zap,
  TrendingUp,
  ChevronRight,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { TiltCard } from "@/components/ui/TiltCard";

interface StrategySectionProps {
  onNavigateToIndexes: () => void;
  lang?: Language;
}

export const StrategySection: React.FC<StrategySectionProps> = ({
  onNavigateToIndexes,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];
  const [selectedPillar, setSelectedPillar] = useState<number>(0);
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);

  const pillars = [
    {
      id: 0,
      titleEn: "Distinctive Value",
      titleAr: "القيمة المميزة",
      weight: "65%",
      icon: Award,
      accentColor: "#287A43", // Deep Green
      activeBorder: "border-[#287A43] shadow-[0_10px_35px_rgba(40,122,67,0.2)]",
      badgeBg: "bg-[#287A43]/10 text-[#287A43] border-[#287A43]/30",
      iconBg: "bg-[#287A43]/10 text-[#287A43] border-[#287A43]/30",
      itemsEn: [
        "Main Government Functions",
        "Societal Value",
        "Human Capital and Emiratization",
        "Resources Management",
      ],
      itemsAr: [
        "المهام الحكومية الرئيسية",
        "القيمة المجتمعية",
        "رأس المال البشري والتوطين",
        "إدارة الموارد",
      ],
      descEn:
        "Evaluating core government operations, economic and societal impact, Emiratization goals, and sustainable resource management.",
      descAr:
        "تقييم العمليات الحكومية الرئيسية، الأثر الاقتصادي والمجتمعي، أهداف التوطين، وإدارة الموارد المستدامة.",
    },
    {
      id: 1,
      titleEn: "The Vision",
      titleAr: "الرؤية",
      weight: "25%",
      icon: TrendingUp,
      accentColor: "#5B9D62", // Primary Green
      activeBorder: "border-[#5B9D62] shadow-[0_10px_35px_rgba(91,157,98,0.25)]",
      badgeBg: "bg-[#5B9D62]/10 text-[#5B9D62] border-[#5B9D62]/30",
      iconBg: "bg-[#5B9D62]/10 text-[#5B9D62] border-[#5B9D62]/30",
      itemsEn: [
        "Development Management",
        "Strategic Intent for Organizational Leadership",
      ],
      itemsAr: [
        "إدارة التطوير",
        "التوجه الاستراتيجي للريادة المؤسسية",
      ],
      descEn:
        "Setting forward-looking development objectives, institutional strategic leadership, and real estate market resilience.",
      descAr:
        "تحديد أهداف التطوير المستقبلية، والريادة الاستراتيجية المؤسسية، ومرونة السوق العقاري.",
    },
    {
      id: 2,
      titleEn: "Development Enablers",
      titleAr: "ممكنات التطوير",
      weight: "10%",
      icon: Zap,
      accentColor: "#287A43", // Deep Green
      activeBorder: "border-[#5B9D62] shadow-[0_10px_35px_rgba(91,157,98,0.25)]",
      badgeBg: "bg-[#B8E0BE]/50 text-[#287A43] border-[#5B9D62]/30",
      iconBg: "bg-[#B8E0BE]/50 text-[#287A43] border-[#5B9D62]/30",
      itemsEn: [
        "Innovation",
        "Data Management and Organizational Learning",
        "Artificial Intelligence and Digital Enablement",
      ],
      itemsAr: [
        "الابتكار",
        "إدارة البيانات والتعلم المؤسسي",
        "الذكاء الاصطناعي والتمكين الرقمي",
      ],
      descEn:
        "Pioneering digital real estate ecosystem, instant AI valuations, open data pipelines, and continuous innovation.",
      descAr:
        "الريادة في المنظومة العقارية الرقمية، التقييم الآلي بالذكاء الاصطناعي، حوكمة البيانات المفتوحة، والابتكار المستمر.",
    },
  ];

  return (
    <section
      className={`relative w-full h-full min-h-screen flex flex-col justify-between pt-20 pb-12 px-6 md:px-12 lg:px-16 bg-transparent text-[#2D312F] overflow-y-auto selection:bg-[#B8E0BE] selection:text-[#287A43] pointer-events-none ${lang === "ar" ? "font-arabic" : ""
        }`}
    >
      {/* Spline 3D Background - embedded directly so mouse events reach iframe natively */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden">
        <iframe
          src="https://my.spline.design/projectpromolookatmouse-Sc0I8ObfmCsqZoOQ6WOt7z75/"
          frameBorder="0"
          className="w-full h-full border-none scale-105"
          style={{ width: "100%", height: "100%" }}
          title="Spline 3D Section 2 Strategy Background"
        />
        {/* Ambient gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/50 pointer-events-none" />
      </div>
      {/* Header Banner & Cards Stack Container - Left Aligned 1/2.5 (40%) Width */}
      <div className="w-full lg:w-[40%] max-w-xl xl:max-w-2xl pt-4 pointer-events-auto relative z-10">
        <div className="glass-panel p-6 sm:p-7 border border-[#287A43]/20 bg-white/90 backdrop-blur-md relative mb-6 shadow-lg">
          <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#287A43]" />
          <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#5B9D62]" />
          <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#287A43]" />
          <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#5B9D62]" />

          <div className="flex items-center gap-2 mb-2 font-mono text-[11px] tracking-[0.3em] uppercase font-bold">
            <Building2 className="w-4 h-4 text-[#287A43]" />
            <span className="text-[#287A43]">{t.strategyOffice}</span>
          </div>

          <div className="w-full flex flex-col gap-3">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#2D312F] uppercase tracking-wider leading-tight">
                {t.strategyTitle}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#2D312F]/80 font-normal mt-2">
                {t.strategyDesc}
              </p>
            </div>

            <button
              onClick={onNavigateToIndexes}
              className="group flex items-center gap-3 px-6 py-2.5 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-lg shadow-[#287A43]/25 cursor-pointer whitespace-nowrap self-start rounded-lg mt-1"
            >
              <span>{t.proceedAnalytics}</span>
              <ChevronRight
                className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
                  lang === "ar" ? "rotate-180 group-hover:-translate-x-1" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Strategy Section Grid - Left-Aligned 1/2.5 (40%) Screen Width Pillars Cards */}
        <div className="w-full mb-8">
          <div
            className="w-full flex flex-col gap-4 pointer-events-auto"
            onMouseLeave={() => setHoveredPillar(null)}
          >
            {pillars.map((pillar) => {
              const IconComp = pillar.icon;
              const isSelected = selectedPillar === pillar.id;
              const isHovered = hoveredPillar === pillar.id;
              const isAnyHovered = hoveredPillar !== null;
              const isOtherHovered = isAnyHovered && !isHovered;

              return (
                <motion.div
                  key={pillar.id}
                  onMouseEnter={() => setHoveredPillar(pillar.id)}
                  animate={{
                    scale: isHovered ? 1.05 : isOtherHovered ? 0.93 : 1,
                    y: isHovered ? -8 : isOtherHovered ? 4 : 0,
                    opacity: isOtherHovered ? 0.5 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 22,
                  }}
                  className={`relative ${isHovered ? "z-30" : "z-1"}`}
                >
                  <div
                    onClick={() => setSelectedPillar(pillar.id)}
                    className={`glass-panel p-5 sm:p-6 border rounded-2xl transition-all duration-300 cursor-pointer relative ${isSelected || isHovered
                        ? `${pillar.activeBorder} bg-white/95 shadow-[0_15px_40px_rgba(40,122,67,0.18)]`
                        : "border-[#287A43]/15 bg-white/85 hover:border-[#287A43]/35"
                      }`}
                  >
                    {/* Bolder corner accent lines */}
                    <span
                      className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 rounded-tl-sm transition-opacity"
                      style={{ borderColor: pillar.accentColor, opacity: isHovered ? 1 : 0.6 }}
                    />
                    <span
                      className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 rounded-tr-sm transition-opacity"
                      style={{ borderColor: pillar.accentColor, opacity: isHovered ? 1 : 0.6 }}
                    />
                    <span
                      className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 rounded-bl-sm transition-opacity"
                      style={{ borderColor: pillar.accentColor, opacity: isHovered ? 1 : 0.6 }}
                    />
                    <span
                      className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 rounded-br-sm transition-opacity"
                      style={{ borderColor: pillar.accentColor, opacity: isHovered ? 1 : 0.6 }}
                    />

                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl border ${pillar.iconBg}`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#2D312F] tracking-wide">
                            {lang === "ar" ? pillar.titleAr : pillar.titleEn}
                          </h3>
                        </div>
                      </div>

                      <div className={`font-mono text-xl font-bold px-3 py-1 border rounded-lg ${pillar.badgeBg}`}>
                        {pillar.weight}
                      </div>
                    </div>

                    <p className="font-sans text-xs text-[#2D312F]/80 mb-3 leading-relaxed">
                      {lang === "ar" ? pillar.descAr : pillar.descEn}
                    </p>

                    <div className="grid grid-cols-1 gap-2 pt-3 border-t border-[#2D312F]/10">
                      {(lang === "ar" ? pillar.itemsAr : pillar.itemsEn).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-[11px] font-mono text-[#2D312F] bg-[#B8E0BE]/20 px-2.5 py-1.5 rounded-lg border border-[#5B9D62]/20"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: pillar.accentColor }} />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="w-full max-w-none pt-4 border-t border-[#2D312F]/15 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-[#2D312F]/70 uppercase pointer-events-auto relative z-10">
        <span>DUBAI LAND DEPARTMENT &bull; STRATEGY OFFICE</span>
        <span className="text-[#287A43] font-bold">GOVERNMENT EXCELLENCE CYCLE 2026</span>
      </div>
    </section>
  );
};
