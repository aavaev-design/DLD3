"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DLD_DATA,
  PrimaryTab,
  SubTab,
  getAnnualData,
} from "@/data/dldIndexData";
import { HeroSection } from "@/components/HeroSection";
import { StrategySection } from "@/components/StrategySection";
import { ControlPanel, ComparisonMode } from "@/components/ControlPanel";
import { KPISummary } from "@/components/KPISummary";
import { QuarterlyChart } from "@/components/QuarterlyChart";
import { AnnualChart } from "@/components/AnnualChart";
import { DataTable } from "@/components/DataTable";
import { SplineBackground } from "@/components/SplineBackground";
import { OrbitalWheelHUD } from "@/components/OrbitalWheelHUD";
import { Language, TRANSLATIONS } from "@/data/translations";
import { Languages, RotateCcw, Download, Sparkles } from "lucide-react";

export default function DashboardPage() {
  // Language toggle state: "en" | "ar"
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang];

  // Active section state: 0 = Hero, 1 = Strategy, 2 = DUBAI INDEXES
  const [activeSection, setActiveSection] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const isTransitioningRef = useRef<boolean>(false);

  // Viewport Section Navigation Handler
  const goToSection = useCallback(
    (index: number) => {
      if (index < 0 || index > 2 || index === activeSection || isTransitioningRef.current)
        return;

      isTransitioningRef.current = true;
      setDirection(index > activeSection ? 1 : -1);
      setActiveSection(index);

      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 3000);
    },
    [activeSection]
  );

  // Wheel & Keyboard listeners for Pinned Viewport Navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 20 || isTransitioningRef.current) return;

      const target = e.target as HTMLElement;
      const scrollable = target.closest(".overflow-y-auto") as HTMLElement | null;

      if (scrollable) {
        if (e.deltaY > 0) {
          const isAtBottom =
            Math.abs(
              scrollable.scrollHeight - scrollable.clientHeight - scrollable.scrollTop
            ) < 6;
          if (!isAtBottom) return;
        } else if (e.deltaY < 0) {
          const isAtTop = scrollable.scrollTop <= 4;
          if (!isAtTop) return;
        }
      }

      if (e.deltaY > 0 && activeSection < 2) {
        goToSection(activeSection + 1);
      } else if (e.deltaY < 0 && activeSection > 0) {
        goToSection(activeSection - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioningRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (activeSection < 2) goToSection(activeSection + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (activeSection > 0) goToSection(activeSection - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeSection, goToSection]);

  // Section 03 Datasets State
  const [primaryTab, setPrimaryTab] = useState<PrimaryTab>("residential");
  const [subTab, setSubTab] = useState<SubTab>("general");

  const baseSeries = DLD_DATA[primaryTab][subTab] || DLD_DATA.residential.general;
  const allPeriods = useMemo(() => baseSeries.map((d) => d.period), [baseSeries]);

  const [startPeriod, setStartPeriod] = useState<string>("2020.1");
  const [endPeriod, setEndPeriod] = useState<string>("2026.2");
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>("all");

  const [showQoQ, setShowQoQ] = useState<boolean>(true);
  const [showYoY, setShowYoY] = useState<boolean>(true);
  const [showActual, setShowActual] = useState<boolean>(true);

  // State for dynamic chart hover scaling
  const [hoveredChartIdx, setHoveredChartIdx] = useState<number | null>(null);

  // Filter quarterly dataset based on range
  const filteredQuarterlyData = useMemo(() => {
    const rawList = DLD_DATA[primaryTab][subTab] || DLD_DATA.residential.general;
    const startIdx = rawList.findIndex((d) => d.period === startPeriod);
    const endIdx = rawList.findIndex((d) => d.period === endPeriod);

    if (startIdx === -1 || endIdx === -1 || startIdx > endIdx) {
      return rawList;
    }
    return rawList.slice(startIdx, endIdx + 1);
  }, [primaryTab, subTab, startPeriod, endPeriod]);

  // Aggregate annual dataset
  const filteredAnnualData = useMemo(() => {
    return getAnnualData(filteredQuarterlyData);
  }, [filteredQuarterlyData]);

  const latestData =
    filteredQuarterlyData[filteredQuarterlyData.length - 1] || baseSeries[baseSeries.length - 1];
  const baselineData = filteredQuarterlyData[0] || baseSeries[0];

  const handleApplyPreset = (preset: "full" | "surge" | "recent") => {
    if (preset === "full") {
      setStartPeriod("2020.1");
      setEndPeriod("2026.2");
    } else if (preset === "surge") {
      setStartPeriod("2022.1");
      setEndPeriod("2024.4");
    } else if (preset === "recent") {
      setStartPeriod("2024.1");
      setEndPeriod("2026.2");
    }
  };

  const handleReset = () => {
    setPrimaryTab("residential");
    setSubTab("general");
    setStartPeriod("2020.1");
    setEndPeriod("2026.2");
    setComparisonMode("all");
    setShowQoQ(true);
    setShowYoY(true);
    setShowActual(true);
  };

  const handleExportCSV = () => {
    const headers = [
      "Period",
      "Year",
      "Quarter",
      "Actual Index Level",
      "QoQ %",
      "YoY %",
      "MoM %",
      "Sales Volume",
      "Sales Value (AED Billion)",
    ];
    const rows = filteredQuarterlyData.map((d) => [
      d.period,
      d.year,
      d.quarter,
      d.actualIndex,
      d.qoq,
      d.yoy,
      d.mom,
      d.salesVolume,
      d.salesValueBillion,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `DLD_Real_Estate_Index_${primaryTab}_${subTab}_${startPeriod}_to_${endPeriod}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Codrops PageTransitions Scale Down / Scale Up Variants (3 Seconds Animation)
  const sectionVariants: Record<string, any> = {
    initial: (dir: number) => ({
      opacity: 0,
      scale: dir > 0 ? 0.65 : 1.35,
      filter: "blur(12px)",
    }),
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 3.0,
        ease: [0.7, 0, 0.3, 1],
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: dir > 0 ? 0.65 : 1.35,
      filter: "blur(12px)",
      transition: {
        duration: 3.0,
        ease: [0.7, 0, 0.3, 1],
      },
    }),
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#FFFFFF] text-[#2D312F] select-none">
      {/* Persistent Spline 3D Scene Background Controller */}
      <SplineBackground activeSection={activeSection} />

      {/* Floating Language Switcher Pill */}
      <div
        className={`fixed top-6 z-50 pointer-events-auto ${
          lang === "ar" ? "right-6" : "left-6"
        }`}
      >
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="flex items-center gap-2 px-3.5 py-1.5 bg-[#B8E0BE]/30 hover:bg-[#B8E0BE]/60 border border-[#5B9D62]/30 text-[#287A43] text-xs font-mono font-bold uppercase transition rounded-full backdrop-blur-md shadow-md cursor-pointer"
          title="Toggle Language"
        >
          <Languages className="w-3.5 h-3.5 text-[#287A43]" />
          <span>{lang === "en" ? "عربي" : "EN"}</span>
        </button>
      </div>

      {/* Orbital Radial Arc Wheel HUD Navigation */}
      <OrbitalWheelHUD
        activeSection={activeSection}
        goToSection={goToSection}
        lang={lang}
        items={[
          { idx: 0, label: t.heroNav },
          { idx: 1, label: t.strategyNav },
          { idx: 2, label: t.indexesNav },
        ]}
      />

      {/* Main Single-Screen Pinned Viewport Container */}
      <main className="relative z-10 w-full h-screen">
        <AnimatePresence custom={direction} mode="popLayout">
          {activeSection === 0 && (
            <motion.div
              key="section-0"
              custom={direction}
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <HeroSection
                onNavigateToStrategy={() => goToSection(1)}
                lang={lang}
              />
            </motion.div>
          )}

          {activeSection === 1 && (
            <motion.div
              key="section-1"
              custom={direction}
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <StrategySection
                onNavigateToIndexes={() => goToSection(2)}
                lang={lang}
              />
            </motion.div>
          )}

          {activeSection === 2 && (
            <motion.div
              key="section-2"
              custom={direction}
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 w-full h-full overflow-y-auto px-6 md:px-12 lg:px-16 pt-8 pb-16 selection:bg-[#B8E0BE] selection:text-[#287A43] pointer-events-auto"
            >
              <div className="w-full max-w-none flex flex-col gap-6">
                {/* Section 03 Category & Controls Header Bar */}
                <div className="glass-panel p-4 border border-[#287A43]/20 bg-white/90 backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-4 shadow-lg text-[#2D312F]">
                  <div className="flex items-center gap-3">
                    <img
                      src="/Logo.png"
                      alt="Dubai Land Department Logo"
                      className="h-8 w-auto object-contain"
                    />
                    <div className="h-6 w-[1px] bg-[#2D312F]/20" />
                    <div className="flex items-center gap-2 font-mono text-xs text-[#287A43] uppercase font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-[#5B9D62]" />
                      <span>{t.dubaiIndexes}</span>
                    </div>
                  </div>

                  {/* Primary & Sub Category Selector */}
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="glass-panel p-1 border border-[#287A43]/20 bg-white flex items-center gap-1 rounded-lg">
                      <button
                        onClick={() => {
                          setPrimaryTab("residential");
                          setSubTab("general");
                        }}
                        className={`px-3.5 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer rounded-md ${
                          primaryTab === "residential"
                            ? "bg-[#287A43] text-white shadow-md"
                            : "text-[#2D312F]/60 hover:text-[#287A43]"
                        }`}
                      >
                        {t.residential}
                      </button>
                      <button
                        onClick={() => {
                          setPrimaryTab("commercial");
                          setSubTab("general");
                        }}
                        className={`px-3.5 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition cursor-pointer rounded-md ${
                          primaryTab === "commercial"
                            ? "bg-[#287A43] text-white shadow-md"
                            : "text-[#2D312F]/60 hover:text-[#287A43]"
                        }`}
                      >
                        {t.commercial}
                      </button>
                    </div>

                    <div className="glass-panel p-1 border border-[#287A43]/20 bg-white flex items-center gap-1 rounded-lg">
                      <button
                        onClick={() => setSubTab("general")}
                        className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition cursor-pointer rounded-md ${
                          subTab === "general"
                            ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                            : "text-[#2D312F]/60 hover:text-[#287A43]"
                        }`}
                      >
                        {t.generalIndex}
                      </button>

                      {primaryTab === "residential" ? (
                        <>
                          <button
                            onClick={() => setSubTab("flats")}
                            className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition cursor-pointer rounded-md ${
                              subTab === "flats"
                                ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                                : "text-[#2D312F]/60 hover:text-[#287A43]"
                            }`}
                          >
                            {t.flats}
                          </button>
                          <button
                            onClick={() => setSubTab("villas")}
                            className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition cursor-pointer rounded-md ${
                              subTab === "villas"
                                ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                                : "text-[#2D312F]/60 hover:text-[#287A43]"
                            }`}
                          >
                            {t.villas}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setSubTab("offices")}
                            className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition cursor-pointer rounded-md ${
                              subTab === "offices"
                                ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                                : "text-[#2D312F]/60 hover:text-[#287A43]"
                            }`}
                          >
                            {t.offices}
                          </button>
                          <button
                            onClick={() => setSubTab("retail")}
                            className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition cursor-pointer rounded-md ${
                              subTab === "retail"
                                ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                                : "text-[#2D312F]/60 hover:text-[#287A43]"
                            }`}
                          >
                            {t.retail}
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleReset}
                      className="p-2 bg-white border border-[#287A43]/20 hover:border-[#287A43] text-[#2D312F] rounded-lg transition cursor-pointer shadow-sm"
                      title={t.reset}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleExportCSV}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition shadow-md cursor-pointer"
                      title={t.exportCSV}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {/* Global Control Panel */}
                <ControlPanel
                  allPeriods={allPeriods}
                  startPeriod={startPeriod}
                  setStartPeriod={setStartPeriod}
                  endPeriod={endPeriod}
                  setEndPeriod={setEndPeriod}
                  comparisonMode={comparisonMode}
                  setComparisonMode={setComparisonMode}
                  showQoQ={showQoQ}
                  setShowQoQ={setShowQoQ}
                  showYoY={showYoY}
                  setShowYoY={setShowYoY}
                  showActual={showActual}
                  setShowActual={setShowActual}
                  onApplyPreset={handleApplyPreset}
                  lang={lang}
                />

                {/* KPI Summary Cards */}
                <KPISummary
                  latestData={latestData}
                  baselineData={baselineData}
                  subTabLabel={subTab}
                  lang={lang}
                />

                {/* Dynamic Interactive Charts Grid */}
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                  onMouseLeave={() => setHoveredChartIdx(null)}
                >
                  <motion.div
                    onMouseEnter={() => setHoveredChartIdx(0)}
                    animate={{
                      scale: hoveredChartIdx === 0 ? 1.06 : hoveredChartIdx === 1 ? 0.92 : 1,
                      y: hoveredChartIdx === 0 ? -8 : hoveredChartIdx === 1 ? 4 : 0,
                      opacity: hoveredChartIdx === 1 ? 0.5 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`relative ${hoveredChartIdx === 0 ? "z-30" : "z-1"}`}
                  >
                    <QuarterlyChart
                      data={filteredQuarterlyData}
                      title={`${primaryTab.toUpperCase()} - ${subTab.toUpperCase()}`}
                      showQoQ={comparisonMode === "yoy" ? false : showQoQ}
                      showYoY={comparisonMode === "qoq" ? false : showYoY}
                      showActual={showActual}
                    />
                  </motion.div>

                  <motion.div
                    onMouseEnter={() => setHoveredChartIdx(1)}
                    animate={{
                      scale: hoveredChartIdx === 1 ? 1.06 : hoveredChartIdx === 0 ? 0.92 : 1,
                      y: hoveredChartIdx === 1 ? -8 : hoveredChartIdx === 0 ? 4 : 0,
                      opacity: hoveredChartIdx === 0 ? 0.5 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`relative ${hoveredChartIdx === 1 ? "z-30" : "z-1"}`}
                  >
                    <AnnualChart
                      data={filteredAnnualData}
                      title={`${primaryTab.toUpperCase()} - ${subTab.toUpperCase()}`}
                      showYoY={comparisonMode === "qoq" ? false : showYoY}
                      showActual={showActual}
                    />
                  </motion.div>
                </div>

                {/* Audited Dataset Table */}
                <DataTable
                  data={filteredQuarterlyData}
                  title={`${primaryTab.toUpperCase()} - ${subTab.toUpperCase()}`}
                  onExportCSV={handleExportCSV}
                  lang={lang}
                />

                {/* Footer */}
                <footer className="pt-6 pb-4 border-t border-[#2D312F]/15 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-[#2D312F]/70 uppercase">
                  <span>DUBAI LAND DEPARTMENT &bull; {t.officialPipeline}</span>
                  <span className="text-[#287A43] font-bold">
                    DGEP ASSESSMENT CYCLE 2026
                  </span>
                </footer>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
