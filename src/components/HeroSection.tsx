"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Language, TRANSLATIONS } from "@/data/translations";
import { HeroSplineBackground } from "@/components/HeroSplineBackground";

interface HeroSectionProps {
  onNavigateToStrategy: () => void;
  lang?: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateToStrategy,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];
  const [showButton, setShowButton] = useState(false);

  // Show Start button 7 seconds after initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full h-full min-h-screen overflow-hidden bg-[#FFFFFF]">
      {/* 3D Spline Interactive Canvas Background Layer */}
      <HeroSplineBackground />

      {/* Ambient backlight glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B8E0BE]/25 rounded-full blur-[180px] pointer-events-none z-10" />

      {/* START Button Container - Appears 7 Seconds After Load */}
      <div className="absolute bottom-12 left-6 md:left-12 lg:left-16 z-20 pointer-events-auto">
        <AnimatePresence>
          {showButton && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 1.0, ease: [0.33, 1, 0.68, 1] }}
            >
              <button
                onClick={onNavigateToStrategy}
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-[#287A43] hover:bg-[#5B9D62] text-white font-mono text-sm font-bold tracking-[0.25em] uppercase transition-all shadow-[0_4px_25px_rgba(40,122,67,0.35)] hover:shadow-[0_6px_35px_rgba(40,122,67,0.55)] cursor-pointer rounded-lg backdrop-blur-md"
              >
                <span>{t.proceedCta}</span>
                <ChevronRight
                  className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${
                    lang === "ar" ? "rotate-180 group-hover:-translate-x-1" : ""
                  }`}
                />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
