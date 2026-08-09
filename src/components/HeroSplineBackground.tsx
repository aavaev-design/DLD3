"use client";

import React from "react";

export const HeroSplineBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none bg-[#FFFFFF]">
      <iframe
        src="https://my.spline.design/interactive3dparallaxscene-siLect7Vs3P3eCMTPaSQ2Qpk/"
        frameBorder="0"
        className="w-full h-full border-none pointer-events-auto scale-105"
        style={{ width: "100%", height: "100%" }}
        title="Spline 3D Section 1 Parallax Scene Background"
      />
      {/* Subtle ambient light overlay to enhance white glass aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/50 pointer-events-none z-10" />
    </div>
  );
};
