"use client";

import React from "react";

interface SplineBackgroundProps {
  activeSection: number;
}

export const SplineBackground: React.FC<SplineBackgroundProps> = ({ activeSection }) => {
  if (activeSection === 0) return null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden select-none bg-[#FFFFFF]">
      {/* SECTION 02 (Strategy): Spline background is embedded directly inside StrategySection */}

      {/* SECTION 03 (Dubai Indexes): Embedded Interactive Spline 3D Stream Background */}
      {activeSection === 2 && (
        <div className="absolute inset-0 w-full h-full">
          <iframe
            src="https://my.spline.design/vdvstream-rK7fjusrkdPMLkp1YziuaQw1/"
            frameBorder="0"
            className="w-full h-full border-none pointer-events-none scale-105"
            style={{ width: "100%", height: "100%" }}
            title="Spline 3D Section 3 Stream Background"
          />
          {/* Subtle light ambient gradient overlay to maintain ultra-readable glass panel UI */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/10 to-white/50 pointer-events-none z-10 backdrop-blur-[1px]" />
        </div>
      )}
    </div>
  );
};
