"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Zap,
  TrendingUp,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";

interface StrategySectionProps {
  onNavigateToIndexes: () => void;
  lang?: Language;
}

interface SubCriterion {
  code: string;
  nameEn: string;
  nameAr: string;
  weight: string;
}

interface Criterion {
  code: string;
  nameEn: string;
  nameAr: string;
  weight: string;
  subCriteria?: SubCriterion[];
}

interface Pillar {
  id: number;
  pillarCode: string;
  titleEn: string;
  titleAr: string;
  weight: string;
  icon: React.ElementType;
  accentColor: string;
  activeBorder: string;
  badgeBg: string;
  iconBg: string;
  descEn: string;
  descAr: string;
  criteria: Criterion[];
}

export const StrategySection: React.FC<StrategySectionProps> = ({
  onNavigateToIndexes,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];
  const isAr = lang === "ar";

  // State to track expanded pillars (IDs) - starts empty for staggered opening animation
  const [expandedPillars, setExpandedPillars] = useState<number[]>([]);

  // State to track expanded criteria (Criterion Codes e.g. "1", "3", "9")
  const [expandedCriteria, setExpandedCriteria] = useState<string[]>([]);

  // Flag to track if evaluator has manually clicked a pillar to pause auto-cycling
  const [isManualInteraction, setIsManualInteraction] = useState<boolean>(false);

  // Sequential Infinite Cycling Animation (Pillar 1 -> Collapse -> Pillar 2 -> Collapse -> Pillar 3 -> Collapse -> Loop back to Pillar 1)
  useEffect(() => {
    if (isManualInteraction) return;

    let activeTimers: NodeJS.Timeout[] = [];

    const startAnimationCycle = () => {
      activeTimers.forEach((t) => clearTimeout(t));
      activeTimers = [];

      // Phase 1: Open Pillar 1 (The Vision - 25%)
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([0]);
          setExpandedCriteria(["1", "2"]);
        }, 500)
      );

      // Collapse Pillar 1 before opening Pillar 2
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([]);
          setExpandedCriteria([]);
        }, 4200)
      );

      // Phase 2: Open Pillar 2 (Distinctive Value - 65%)
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([1]);
          setExpandedCriteria(["3", "4", "5", "6"]);
        }, 5100)
      );

      // Collapse Pillar 2 before opening Pillar 3
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([]);
          setExpandedCriteria([]);
        }, 8800)
      );

      // Phase 3: Open Pillar 3 (Development Enablers - 10%)
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([2]);
          setExpandedCriteria(["9"]);
        }, 9700)
      );

      // Collapse Pillar 3 before loop restarts
      activeTimers.push(
        setTimeout(() => {
          setExpandedPillars([]);
          setExpandedCriteria([]);
        }, 13400)
      );
    };

    // Initial cycle trigger
    startAnimationCycle();

    // Repeat cycle infinitely every 14.3 seconds
    const cycleInterval = setInterval(() => {
      startAnimationCycle();
    }, 14300);

    return () => {
      activeTimers.forEach((t) => clearTimeout(t));
      clearInterval(cycleInterval);
    };
  }, [isManualInteraction]);

  const togglePillar = (id: number) => {
    setIsManualInteraction(true);
    setExpandedPillars((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleCriterion = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedCriteria((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const expandAll = () => {
    setExpandedPillars([0, 1, 2]);
    setExpandedCriteria(["1", "2", "3", "4", "5", "6", "9"]);
  };

  const collapseAll = () => {
    setExpandedPillars([]);
    setExpandedCriteria([]);
  };

  const pillars: Pillar[] = [
    {
      id: 0,
      pillarCode: "Pillar 1",
      titleEn: "The Vision",
      titleAr: "الرؤية",
      weight: "25%",
      icon: TrendingUp,
      accentColor: "#5B9D62",
      activeBorder: "border-[#5B9D62] shadow-[0_10px_35px_rgba(91,157,98,0.25)]",
      badgeBg: "bg-[#5B9D62]/10 text-[#5B9D62] border-[#5B9D62]/30",
      iconBg: "bg-[#5B9D62]/10 text-[#5B9D62] border-[#5B9D62]/30",
      descEn:
        "Setting forward-looking development objectives, institutional strategic leadership, organizational agility, and corporate governance.",
      descAr:
        "تحديد أهداف التطوير المستقبلية، والريادة الاستراتيجية المؤسسية، والرشاقة وحوكمة المؤسسة.",
      criteria: [
        {
          code: "1",
          nameEn: "Development Management",
          nameAr: "إدارة التطوير",
          weight: "9%",
          subCriteria: [
            { code: "1-1", nameEn: "Change Management", nameAr: "إدارة التغيير", weight: "2.5%" },
            { code: "1-2", nameEn: "Organizational Agility", nameAr: "الرشاقة المؤسسية", weight: "4%" },
            { code: "1-3", nameEn: "Corporate Governance", nameAr: "الحوكمة المؤسسية", weight: "2.5%" },
          ],
        },
        {
          code: "2",
          nameEn: "The Strategic Intent",
          nameAr: "التوجه الاستراتيجي",
          weight: "16%",
          subCriteria: [
            { code: "2-1", nameEn: "Future Readiness", nameAr: "الجاهزية للمستقبل", weight: "2%" },
            { code: "2-2", nameEn: "Dubai Priorities and Plan", nameAr: "أولويات وخطط دبي", weight: "10%**" },
            {
              code: "2-3",
              nameEn: "Strategic Intent and Global Competitiveness Ranking",
              nameAr: "التوجه الاستراتيجي والتنافسية العالمية",
              weight: "4%**",
            },
          ],
        },
      ],
    },
    {
      id: 1,
      pillarCode: "Pillar 2",
      titleEn: "Distinctive Value",
      titleAr: "القيمة المميزة",
      weight: "65%",
      icon: Award,
      accentColor: "#287A43",
      activeBorder: "border-[#287A43] shadow-[0_10px_35px_rgba(40,122,67,0.2)]",
      badgeBg: "bg-[#287A43]/10 text-[#287A43] border-[#287A43]/30",
      iconBg: "bg-[#287A43]/10 text-[#287A43] border-[#287A43]/30",
      descEn:
        "Evaluating core government operations, integrated services, societal value, Emiratization targets, and financial resources management.",
      descAr:
        "تقييم العمليات الحكومية الرئيسية، والخدمات المتكاملة، والقيمة المجتمعية، ومستهدفات التوطين وإدارة الموارد المالية.",
      criteria: [
        {
          code: "3",
          nameEn: "Main Government Functions",
          nameAr: "المهام الحكومية الرئيسية",
          weight: "40%",
          subCriteria: [
            { code: "3-1", nameEn: "Processes Management", nameAr: "إدارة العمليات", weight: "10%**" },
            {
              code: "3-2",
              nameEn: "Management of Projects, Initiatives and Policies",
              nameAr: "إدارة المشاريع والمبادرات والسياسات",
              weight: "10%**",
            },
            {
              code: "3-3",
              nameEn: "Integrated Government Services",
              nameAr: "الخدمات الحكومية المتكاملة",
              weight: "20%**",
            },
          ],
        },
        {
          code: "4",
          nameEn: "Societal Value",
          nameAr: "القيمة المجتمعية",
          weight: "6%",
          subCriteria: [
            { code: "4-1", nameEn: "Partnership", nameAr: "الشراكة", weight: "2%" },
            {
              code: "4-2",
              nameEn: "Socio-Economic and Environmental Sustainability",
              nameAr: "الاستدامة الاقتصادية والاجتماعية والبيئية",
              weight: "2%**",
            },
            { code: "4-3", nameEn: "Government Communication", nameAr: "الاتصال الحكومي", weight: "2%" },
          ],
        },
        {
          code: "5",
          nameEn: "Human Capital and Emiratization",
          nameAr: "رأس المال البشري والتوطين",
          weight: "10%**",
          subCriteria: [
            { code: "5-1", nameEn: "Managing Professional Talents", nameAr: "إدارة المواهب والكوادر المهنية", weight: "6%" },
            { code: "5-2", nameEn: "Emiratization", nameAr: "التوطين", weight: "4%" },
          ],
        },
        {
          code: "6",
          nameEn: "Resources Management",
          nameAr: "إدارة الموارد",
          weight: "9%",
          subCriteria: [
            { code: "6-1", nameEn: "Financial Management", nameAr: "الإدارة المالية", weight: "5%**" },
            { code: "6-2", nameEn: "Assets Management", nameAr: "إدارة الأصول", weight: "2%**" },
            {
              code: "6-3",
              nameEn: "Management of Supply and Suppliers",
              nameAr: "إدارة التوريد والموردين",
              weight: "2%**",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      pillarCode: "Pillar 3",
      titleEn: "Development Enablers",
      titleAr: "ممكنات التطوير",
      weight: "10%",
      icon: Zap,
      accentColor: "#287A43",
      activeBorder: "border-[#5B9D62] shadow-[0_10px_35px_rgba(91,157,98,0.25)]",
      badgeBg: "bg-[#B8E0BE]/50 text-[#287A43] border-[#5B9D62]/30",
      iconBg: "bg-[#B8E0BE]/50 text-[#287A43] border-[#5B9D62]/30",
      descEn:
        "Pioneering innovation, organizational data governance, artificial intelligence, and cutting-edge digital enablement.",
      descAr:
        "الريادة في الابتكار، وحوكمة البيانات المؤسسية، والذكاء الاصطناعي والتمكين الرقمي الحديث.",
      criteria: [
        { code: "7", nameEn: "Innovation", nameAr: "الابتكار", weight: "4%" },
        {
          code: "8",
          nameEn: "Data Management and Organizational Learning",
          nameAr: "إدارة البيانات والتعلم المؤسسي",
          weight: "2%",
        },
        {
          code: "9",
          nameEn: "Artificial Intelligence (AI) and Digital Enablement",
          nameAr: "الذكاء الاصطناعي والتمكين الرقمي",
          weight: "4%",
          subCriteria: [
            { code: "9-1", nameEn: "Artificial Intelligence", nameAr: "الذكاء الاصطناعي", weight: "2%" },
            { code: "9-2", nameEn: "Digital Enablement", nameAr: "التمكين الرقمي", weight: "2%" },
          ],
        },
      ],
    },
  ];

  return (
    <section
      className={`relative w-full h-full min-h-screen flex flex-col justify-between items-start pt-20 pb-12 px-4 sm:px-8 md:px-12 lg:px-16 bg-transparent text-[#2D312F] overflow-y-auto selection:bg-[#B8E0BE] selection:text-[#287A43] pointer-events-none ${
        isAr ? "font-arabic" : ""
      }`}
      style={{ alignItems: "flex-start" }}
    >
      {/* Spline 3D Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0 overflow-hidden">
        <iframe
          src="https://my.spline.design/projectpromolookatmouse-Sc0I8ObfmCsqZoOQ6WOt7z75/"
          frameBorder="0"
          className="w-full h-full border-none scale-105"
          style={{ width: "100%", height: "100%" }}
          title="Spline 3D Section 2 Excellence Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/50 pointer-events-none" />
      </div>

      {/* Header Banner & Cards Stack Container - Pinned to Left Side in both LTR and RTL */}
      <div
        className="w-full lg:w-[48%] xl:w-[45%] max-w-2xl pt-4 pointer-events-auto relative z-10"
        style={{ marginLeft: 0, marginRight: "auto" }}
      >
        {/* Header Panel */}
        <div className="glass-panel p-5 sm:p-6 border border-[#287A43]/20 bg-white/90 backdrop-blur-md relative mb-5 shadow-lg">
          <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#287A43]" />
          <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#5B9D62]" />
          <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#287A43]" />
          <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#5B9D62]" />



          <div className="w-full flex flex-col gap-3">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D312F] uppercase tracking-wider leading-tight">
                {t.strategyTitle}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#2D312F]/80 font-normal mt-1.5 leading-relaxed">
                {t.strategyDesc}
              </p>
            </div>

            <button
              onClick={onNavigateToIndexes}
              className="group flex items-center gap-2.5 px-5 py-2 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-lg shadow-[#287A43]/25 cursor-pointer whitespace-nowrap self-start rounded-lg mt-1"
            >
              <span>{t.proceedAnalytics}</span>
              <ChevronRight
                className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
                  isAr ? "rotate-180 group-hover:-translate-x-1" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Collapsible Pillars Stack */}
        <div className="w-full mb-8 flex flex-col gap-4">
          {pillars.map((pillar) => {
            const IconComp = pillar.icon;
            const isExpanded = expandedPillars.includes(pillar.id);

            return (
              <div
                key={pillar.id}
                className="glass-panel border rounded-2xl transition-all duration-300 relative overflow-hidden bg-white/95 shadow-md hover:border-[#287A43]/40"
                style={{ borderColor: pillar.accentColor + "40" }}
              >
                {/* Pillar Header (Clickable to Expand / Collapse) */}
                <div
                  onClick={() => togglePillar(pillar.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#287A43]/5 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`p-2.5 rounded-xl border shrink-0 ${pillar.iconBg}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-[#2D312F]/10 font-bold text-[#2D312F]/70">
                          {pillar.pillarCode}
                        </span>
                      </div>
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-[#2D312F] truncate tracking-wide mt-0.5">
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className={`font-mono text-sm sm:text-base font-bold px-2.5 py-1 border rounded-lg ${pillar.badgeBg}`}>
                      {pillar.weight}
                    </div>

                    <div className="p-1.5 rounded-full bg-[#2D312F]/5 text-[#2D312F]/70">
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Collapsible Content Area */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.85, ease: [0.33, 1, 0.68, 1] }}
                      className="overflow-hidden border-t border-[#2D312F]/10"
                    >
                      <div className="p-4 sm:p-5 bg-white/60 space-y-3">
                        <p className="font-sans text-xs text-[#2D312F]/80 leading-relaxed mb-3">
                          {isAr ? pillar.descAr : pillar.descEn}
                        </p>

                        {/* Criteria List */}
                        <div className="space-y-2.5">
                          {pillar.criteria.map((criterion) => {
                            const hasSub = criterion.subCriteria && criterion.subCriteria.length > 0;
                            const isCritExpanded = expandedCriteria.includes(criterion.code);

                            return (
                              <div
                                key={criterion.code}
                                className="rounded-xl border border-[#287A43]/20 bg-white/90 overflow-hidden shadow-sm"
                              >
                                {/* Criterion Header */}
                                <div
                                  onClick={(e) => hasSub && toggleCriterion(criterion.code, e)}
                                  className={`px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs font-mono text-[#2D312F] ${
                                    hasSub ? "cursor-pointer hover:bg-[#287A43]/5" : ""
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="shrink-0 w-6 h-6 rounded-md bg-[#287A43] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                                      {criterion.code}
                                    </span>
                                    <span className="font-semibold font-sans text-xs sm:text-sm text-[#2D312F] truncate">
                                      {isAr ? criterion.nameAr : criterion.nameEn}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className="px-2 py-0.5 rounded bg-[#287A43]/10 font-bold text-[#287A43] text-[11px]">
                                      {criterion.weight}
                                    </span>

                                    {hasSub && (
                                      <motion.div
                                        animate={{ rotate: isCritExpanded ? 180 : 0 }}
                                        transition={{ duration: 0.55 }}
                                        className="text-[#2D312F]/50"
                                      >
                                        <ChevronDown className="w-3.5 h-3.5" />
                                      </motion.div>
                                    )}
                                  </div>
                                </div>

                                {/* Sub-criteria Collapsible List */}
                                {hasSub && (
                                  <AnimatePresence initial={false}>
                                    {isCritExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
                                        className="overflow-hidden border-t border-[#2D312F]/10 bg-[#B8E0BE]/15 px-3 py-2 space-y-1.5"
                                      >
                                        {criterion.subCriteria!.map((sub) => (
                                          <div
                                            key={sub.code}
                                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#5B9D62]/20 text-[11px] font-mono text-[#2D312F]"
                                          >
                                            <div className="flex items-center gap-2 min-w-0">
                                              <span className="px-1.5 py-0.5 rounded bg-[#5B9D62]/15 text-[#287A43] font-bold text-[10px] shrink-0">
                                                {sub.code}
                                              </span>
                                              <span className="font-sans text-xs text-[#2D312F]/90 truncate">
                                                {isAr ? sub.nameAr : sub.nameEn}
                                              </span>
                                            </div>
                                            <span className="px-2 py-0.5 rounded bg-[#5B9D62]/20 font-bold text-[#287A43] text-[11px] shrink-0">
                                              {sub.weight}
                                            </span>
                                          </div>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Bar */}
      <div className="w-full max-w-none pt-4 border-t border-[#2D312F]/15 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-[#2D312F]/70 uppercase pointer-events-auto relative z-10">
        <span>DUBAI LAND DEPARTMENT &bull; EXCELLENCE OFFICE</span>
        <span className="text-[#287A43] font-bold">GOVERNMENT EXCELLENCE CYCLE 2026</span>
      </div>
    </section>
  );
};
