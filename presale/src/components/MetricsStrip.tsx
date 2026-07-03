"use client";

import React, { useEffect, useRef, useState } from "react";
import { PRESALE_CONFIG } from "../lib/mock";

function useCountUp(target: number, duration: number = 1500, isVisible: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const animFrame = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(animFrame);
    }

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = progress * (2 - progress);
      setCount(Math.floor(easedProgress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration, isVisible]);

  return count;
}

export default function MetricsStrip() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const raised = useCountUp(PRESALE_CONFIG.raisedUsd, 1500, isVisible);
  const holders = useCountUp(PRESALE_CONFIG.holders, 1500, isVisible);
  const tokensSold = useCountUp(PRESALE_CONFIG.tokensSold, 1500, isVisible);

  return (
    <div 
      ref={containerRef}
      className="w-full bg-warm-band border-t border-b border-hairline backdrop-blur-xs relative z-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
        
        {/* Cell 1: Total Raised */}
        <div className="p-6 flex flex-col justify-center text-center md:text-left border-r border-b md:border-b-0 border-hairline">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest block mb-1 font-bold">
            TOTAL USD RAISED
          </span>
          <span 
            className="font-mono text-xl sm:text-2xl font-bold text-black tracking-wide tabular-nums"
            suppressHydrationWarning
          >
            ${raised.toLocaleString("en-US")}
          </span>
        </div>

        {/* Cell 2: Holders */}
        <div className="p-6 flex flex-col justify-center text-center md:text-left border-b md:border-b-0 md:border-r border-hairline">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest block mb-1 font-bold">
            VALIDATOR HOLDERS
          </span>
          <span 
            className="font-mono text-xl sm:text-2xl font-bold text-black tracking-wide tabular-nums"
            suppressHydrationWarning
          >
            {holders.toLocaleString("en-US")}
          </span>
        </div>

        {/* Cell 3: Tokens Sold */}
        <div className="p-6 flex flex-col justify-center text-center md:text-left border-r border-hairline">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest block mb-1 font-bold">
            TOKENS SECURED
          </span>
          <span 
            className="font-mono text-xl sm:text-2xl font-bold text-forge tracking-wide tabular-nums"
            suppressHydrationWarning
          >
            {tokensSold.toLocaleString("en-US")} LAA
          </span>
        </div>

        {/* Cell 4: Current Stage */}
        <div className="p-6 flex flex-col justify-center text-center md:text-left">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest block mb-1 font-bold">
            CURRENT FORGING STAGE
          </span>
          <span className="font-mono text-xl sm:text-2xl font-bold text-quantum-fire tracking-wide uppercase">
            STAGE 02
          </span>
        </div>

      </div>
    </div>
  );
}
