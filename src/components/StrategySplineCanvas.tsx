"use client";

import React, { useEffect, useRef, useState } from "react";
import { Application } from "@splinetool/runtime";

export const StrategySplineCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let app: Application | null = new Application(canvas);

    app
      .load("/reactive_background.splinecode")
      .then(() => {
        setIsLoaded(true);
      })
      .catch((err) => {
        console.warn("Local reactive_background.splinecode failed to load, trying raw path:", err);
        if (app) {
          app
            .load("/reactive_background.spline")
            .then(() => setIsLoaded(true))
            .catch(() => setHasError(true));
        }
      });

    return () => {
      if (app) {
        app.dispose();
        app = null;
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-auto rounded-lg bg-white/40">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-6 h-6 border-2 border-[#5B9D62]/40 border-t-[#287A43] rounded-full animate-spin" />
        </div>
      )}

      {/* Interactive 3D Reactive Spline Canvas inside Card */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full object-cover transition-opacity duration-700 pointer-events-auto cursor-grab active:cursor-grabbing ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};
