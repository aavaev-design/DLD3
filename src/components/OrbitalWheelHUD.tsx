"use client";

import React from "react";
import { motion } from "framer-motion";
import { Language } from "@/data/translations";

interface OrbitalWheelHUDProps {
  activeSection: number;
  goToSection: (index: number) => void;
  lang: Language;
  items: { idx: number; label: string }[];
}

export const OrbitalWheelHUD: React.FC<OrbitalWheelHUDProps> = ({
  activeSection,
  goToSection,
  lang,
  items,
}) => {
  const isRtl = lang === "ar";

  return (
    <div
      className={`fixed top-1/2 -translate-y-1/2 z-50 flex flex-col items-center select-none pointer-events-auto ${
        isRtl ? "left-8" : "right-8"
      }`}
    >
      <div className="relative flex flex-col items-center gap-7">
        {items.map((item) => {
          const isActive = activeSection === item.idx;
          const diff = item.idx - activeSection;

          // Orbital Arc Curvature Offset (Apex bulges outward at active item)
          // Active item (diff 0) has peak bulge; items above and below curve inwards
          const curveX = isRtl
            ? Math.cos(diff * 0.45) * 20 - 20
            : -(Math.cos(diff * 0.45) * 20 - 20);

          return (
            <motion.div
              key={item.idx}
              animate={{
                x: curveX,
                scale: isActive ? 1.15 : 0.9,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 26,
              }}
              className="relative flex items-center justify-end group cursor-pointer"
              onClick={() => goToSection(item.idx)}
            >
              {/* Active Section Label (Displayed beside the active glowing node) */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  x: isActive ? (isRtl ? 16 : -16) : (isRtl ? 8 : -8),
                  scale: isActive ? 1 : 0.9,
                }}
                transition={{ duration: 0.3 }}
                className={`absolute whitespace-nowrap pointer-events-none ${
                  isRtl ? "left-full" : "right-full"
                }`}
              >
                <span
                  className={`font-serif text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-[#287A43] drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)] ${
                    isRtl ? "font-arabic tracking-normal" : ""
                  }`}
                >
                  {item.label}
                </span>
              </motion.div>

              {/* Inactive Hover Label Tooltip */}
              {!isActive && (
                <div
                  className={`absolute whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none text-[11px] font-mono tracking-widest text-[#2D312F]/70 ${
                    isRtl ? "left-full pl-3" : "right-full pr-3"
                  }`}
                >
                  {item.label}
                </div>
              )}

              {/* Orbital Wheel Node */}
              {isActive ? (
                /* Glowing Active Disc */
                <motion.div
                  layoutId="activeOrbitalNode"
                  className="relative flex items-center justify-center"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                >
                  {/* Soft Background Radial Aura Glow */}
                  <div className="absolute w-10 h-10 rounded-full bg-[#5B9D62]/30 blur-md animate-pulse" />
                  <div className="absolute w-8 h-8 rounded-full bg-[#B8E0BE]/60 blur-sm" />
                  {/* Solid Deep Green Filled Disc */}
                  <div className="w-5 h-5 rounded-full bg-[#287A43] shadow-[0_0_20px_rgba(40,122,67,0.6)] border-2 border-white" />
                </motion.div>
              ) : (
                /* Hollow Stroke Ring for Inactive Nodes */
                <div className="w-4 h-4 rounded-full border-2 border-[#287A43]/40 bg-white group-hover:border-[#287A43] group-hover:scale-110 transition-all duration-300 shadow-sm" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
