"use client";

import React, { useState, useEffect } from "react";

import { FAQ_ITEMS } from "../lib/mock";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animFrame = requestAnimationFrame(() => {
      setPrefersReducedMotion(mediaQuery.matches);
    });
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => {
      cancelAnimationFrame(animFrame);
      mediaQuery.removeEventListener("change", listener);
    };
  }, []);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 border-b border-hairline relative scroll-mt-20 bg-white">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-forge/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="mb-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <span className="font-display font-black text-quantum-fire text-lg tracking-widest">05 //</span>
            <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
              FAQ CORE
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider">
            Ledger Query Directory
          </h2>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-white border transition-all shadow-xs ${
                  isOpen 
                    ? "border-quantum-fire shadow-quantum-glow" 
                    : "border-hairline hover:border-quantum-fire/30"
                }`}
                style={{ transitionDuration: prefersReducedMotion ? "0s" : "300ms" }}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => handleToggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer focus:outline-none min-h-[44px]"
                >
                  <span className="text-xs sm:text-sm font-bold text-black uppercase tracking-wide pr-6">
                    {faq.question}
                  </span>
                  
                  {/* Custom plus/minus indicator morph */}
                  <span className="relative w-4 h-4 flex items-center justify-center font-mono text-quantum-fire shrink-0 select-none">
                    {/* Horizontal line */}
                    <span className="absolute w-3.5 h-[1.5px] bg-current" />
                    {/* Vertical line that rotates and fades to create minus symbol */}
                    <span 
                      className="absolute w-[1.5px] h-3.5 bg-current transition-all"
                      style={{
                        transform: isOpen ? "rotate(90deg) scaleY(0)" : "rotate(0deg) scaleY(1)",
                        opacity: isOpen ? 0 : 1,
                        transitionDuration: prefersReducedMotion ? "0s" : "300ms"
                      }}
                    />
                  </span>
                </button>

                {/* Content Panel (Modern CSS Grid slide transition) */}
                <div
                  className="grid overflow-hidden transition-all ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                    transitionDuration: prefersReducedMotion ? "0s" : "300ms"
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="p-5 text-xs sm:text-sm text-neutral-700 leading-relaxed border-t border-hairline font-medium">
                      {faq.answer}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
