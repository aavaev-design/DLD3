"use client";

import React from "react";
import { RotateCcw, Download, Sparkles, Languages } from "lucide-react";
import { PrimaryTab, SubTab } from "@/data/dldIndexData";
import { Language, TRANSLATIONS } from "@/data/translations";

interface HeaderProps {
  primaryTab: PrimaryTab;
  setPrimaryTab: (tab: PrimaryTab) => void;
  subTab: SubTab;
  setSubTab: (tab: SubTab) => void;
  onReset: () => void;
  onExportCSV: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  activeSection: number;
  goToSection: (idx: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  primaryTab,
  setPrimaryTab,
  subTab,
  setSubTab,
  onReset,
  onExportCSV,
  lang,
  setLang,
  activeSection,
  goToSection,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-[#287A43]/15 px-6 md:px-12 lg:px-16 py-3.5 transition-all text-[#2D312F]">
      <div className="w-full max-w-none flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Brand Header */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-start">
          <div
            className="flex items-center gap-3.5 cursor-pointer group"
            onClick={() => goToSection(0)}
          >
            <img
              src="/Logo.png"
              alt="Dubai Land Department Logo"
              className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="h-7 w-[1px] bg-[#2D312F]/20 hidden sm:block" />
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-[#287A43] uppercase font-bold">
                <Sparkles className="w-3 h-3 text-[#287A43]" />
                <span>{t.dubaiIndexes}</span>
              </div>
              <h1 className="font-serif text-base sm:text-lg font-semibold text-[#2D312F] tracking-wider uppercase">
                {t.deptName}
              </h1>
            </div>
          </div>

          {/* Controls Right (Mobile & Quick Actions) */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#B8E0BE]/30 hover:bg-[#B8E0BE]/60 border border-[#5B9D62]/30 text-[#287A43] text-xs font-mono font-bold uppercase transition rounded-lg cursor-pointer"
              title="Toggle Language"
            >
              <Languages className="w-3.5 h-3.5 text-[#287A43]" />
              <span>{lang === "en" ? "عربي" : "EN"}</span>
            </button>

            {/* Mobile Actions */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                onClick={onReset}
                className="p-2 bg-white border border-[#287A43]/20 hover:border-[#287A43] text-[#2D312F] rounded-lg transition cursor-pointer shadow-sm"
                title={t.reset}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={onExportCSV}
                className="p-2 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono font-bold rounded-lg transition shadow-md cursor-pointer"
                title={t.exportCSV}
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Section 03 Category & Sub-Tab Controls */}
        {activeSection === 2 && (
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto animate-fadeIn">
            {/* Primary Category Selector */}
            <div className="glass-panel p-1 border border-[#287A43]/20 bg-white/90 backdrop-blur-md flex items-center gap-1 w-full sm:w-auto justify-center rounded-lg">
              <button
                onClick={() => {
                  setPrimaryTab("residential");
                  setSubTab("general");
                }}
                className={`px-4 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer rounded-md ${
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
                className={`px-4 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer rounded-md ${
                  primaryTab === "commercial"
                    ? "bg-[#287A43] text-white shadow-md"
                    : "text-[#2D312F]/60 hover:text-[#287A43]"
                }`}
              >
                {t.commercial}
              </button>
            </div>

            {/* Secondary Sub-Tabs Selector */}
            <div className="glass-panel p-1 border border-[#287A43]/20 bg-white/90 backdrop-blur-md flex items-center gap-1 w-full sm:w-auto justify-center rounded-lg">
              <button
                onClick={() => setSubTab("general")}
                className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer rounded-md ${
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
                    className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer rounded-md ${
                      subTab === "flats"
                        ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                        : "text-[#2D312F]/60 hover:text-[#287A43]"
                    }`}
                  >
                    {t.flats}
                  </button>
                  <button
                    onClick={() => setSubTab("villas")}
                    className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer rounded-md ${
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
                    className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer rounded-md ${
                      subTab === "offices"
                        ? "bg-[#5B9D62] text-white font-bold shadow-sm"
                        : "text-[#2D312F]/60 hover:text-[#287A43]"
                    }`}
                  >
                    {t.offices}
                  </button>
                  <button
                    onClick={() => setSubTab("retail")}
                    className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase transition-all cursor-pointer rounded-md ${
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
        )}

        {/* Section Navigation Quick Pills */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => goToSection(0)}
            className={`px-3 py-1.5 uppercase transition tracking-widest cursor-pointer ${
              activeSection === 0
                ? "text-[#287A43] font-bold border-b-2 border-[#287A43]"
                : "text-[#2D312F]/60 hover:text-[#287A43]"
            }`}
          >
            {t.heroNav}
          </button>
          <button
            onClick={() => goToSection(1)}
            className={`px-3 py-1.5 uppercase transition tracking-widest cursor-pointer ${
              activeSection === 1
                ? "text-[#287A43] font-bold border-b-2 border-[#287A43]"
                : "text-[#2D312F]/60 hover:text-[#287A43]"
            }`}
          >
            {t.strategyNav}
          </button>
          <button
            onClick={() => goToSection(2)}
            className={`px-3 py-1.5 uppercase transition tracking-widest cursor-pointer ${
              activeSection === 2
                ? "text-[#287A43] font-bold border-b-2 border-[#287A43]"
                : "text-[#2D312F]/60 hover:text-[#287A43]"
            }`}
          >
            {t.indexesNav}
          </button>
        </div>

        {/* Desktop Quick Action Buttons for Reset & Export */}
        {activeSection === 2 && (
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#287A43]/20 hover:border-[#287A43] text-[#2D312F] font-mono text-xs uppercase tracking-wider transition cursor-pointer rounded-lg shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset}</span>
            </button>
            <button
              onClick={onExportCSV}
              className="flex items-center gap-2 px-4 py-1.5 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono text-xs font-bold uppercase tracking-wider transition shadow-md cursor-pointer rounded-lg"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.exportCSV}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
