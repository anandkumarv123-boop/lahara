"use client";

import React, { useEffect, useRef, useState } from "react";

interface Milestone {
  phase: string;
  title: string;
  status: "past" | "current" | "future";
  description: string;
  details: string[];
}

import { ROADMAP_STAGES } from "../lib/mock";

export default function Roadmap() {
  const [isVisible, setIsVisible] = useState(false);
  const [lineWidth, setLineWidth] = useState(0);
  const [nodesVisible, setNodesVisible] = useState<boolean[]>([false, false, false, false]);
  const containerRef = useRef<HTMLDivElement>(null);

  const stages: Milestone[] = ROADMAP_STAGES.map((s) => ({
    phase: `PHASE ${s.stageNumber}`,
    title: s.title,
    status: s.status === "completed" ? "past" : s.status === "active" ? "current" : "future",
    description: s.description,
    details: s.details,
  }));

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

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const animFrame = requestAnimationFrame(() => {
        setLineWidth(100);
        setNodesVisible([true, true, true, true]);
      });
      return () => cancelAnimationFrame(animFrame);
    }

    // Trigger line draw
    const lineTimer = setTimeout(() => {
      setLineWidth(100);
    }, 100);

    // Stagger node visibility based on line progress
    const timers = [
      setTimeout(() => setNodesVisible(p => [true, p[1], p[2], p[3]]), 300),
      setTimeout(() => setNodesVisible(p => [p[0], true, p[2], p[3]]), 600),
      setTimeout(() => setNodesVisible(p => [p[0], p[1], true, p[3]]), 900),
      setTimeout(() => setNodesVisible(p => [p[0], p[1], p[2], true]), 1200),
    ];

    return () => {
      clearTimeout(lineTimer);
      timers.forEach(clearTimeout);
    };
  }, [isVisible]);

  const getNodeColor = (status: Milestone["status"], isNodeVisible: boolean) => {
    if (!isNodeVisible) return "bg-neutral-100 border-hairline opacity-0 scale-75";
    switch (status) {
      case "past":
        return "bg-quantum-fire border-quantum-fire text-white shadow-quantum-glow scale-100 opacity-100";
      case "current":
        return "bg-amber border-amber text-black shadow-forge-glow scale-110 opacity-100 animate-pulse";
      case "future":
        return "bg-white border-forge/30 text-forge/50 scale-100 opacity-70";
    }
  };

  return (
    <section 
      ref={containerRef}
      id="roadmap" 
      className="py-20 border-b border-hairline relative scroll-mt-20 overflow-hidden bg-white"
    >
      
      {/* Background visual highlight */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-forge/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-display font-black text-quantum-fire text-lg tracking-widest">04 //</span>
            <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
              SYNTHESIS ROADMAP
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider">
            Chronology & Milestones
          </h2>
        </div>

        {/* --- DESKTOP HORIZONTAL LAYOUT --- */}
        <div className="hidden md:block relative mb-12">
          
          {/* Horizontal connecting line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-[1px] bg-neutral-200 z-0">
            <div 
              className="h-full bg-gradient-to-r from-quantum-fire via-amber to-forge/20 transition-all duration-1000 ease-out"
              style={{ width: `${lineWidth}%` }}
            />
          </div>

          {/* Timeline Nodes */}
          <div className="flex justify-between w-full relative z-10 px-[12.5%]">
            {stages.map((stage, idx) => (
              <div 
                key={idx}
                className="flex flex-col items-center"
              >
                {/* Visual node representation */}
                <div 
                  className={`w-16 h-16 border rounded-sm flex flex-col items-center justify-center font-display font-bold text-xs transition-all duration-500 z-10 ${getNodeColor(
                    stage.status,
                    nodesVisible[idx]
                  )}`}
                >
                  <span className="text-[10px] uppercase font-semibold">P0{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Cards Grid beneath the timeline */}
          <div className="grid grid-cols-4 gap-6 mt-12">
            {stages.map((stage, idx) => {
              const isNodeVisible = nodesVisible[idx];
              const isCurrent = stage.status === "current";

              return (
                <div 
                  key={idx}
                  className={`border p-5 bg-white border-hairline relative transition-all duration-500 shadow-xs ${
                    !isNodeVisible ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  } ${
                    isCurrent ? "border-quantum-fire/40 shadow-forge-glow bg-white" : "hover:border-neutral-300"
                  }`}
                >
                  {isCurrent && (
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-amber text-black font-mono text-[8px] font-bold uppercase tracking-wider">
                      CURRENT PHASE
                    </div>
                  )}

                  <div className="mb-3">
                    <span className="block font-mono text-[10px] text-neutral-600 uppercase tracking-widest mb-1 font-bold">
                      {stage.phase}
                    </span>
                    <h3 className="font-display font-bold text-sm text-black uppercase tracking-wider">
                      {stage.title}
                    </h3>
                  </div>

                  <p className="text-[11px] text-neutral-700 leading-relaxed mb-4 font-medium">
                    {stage.description}
                  </p>

                  <div className="border-t border-hairline pt-3 space-y-2">
                    {stage.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[10px] text-neutral-700 leading-normal font-medium">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${
                          stage.status === "past" ? "bg-quantum-fire" : stage.status === "current" ? "bg-amber" : "bg-forge/40"
                        }`} />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* --- MOBILE VERTICAL LAYOUT --- */}
        <div className="md:hidden relative pl-12 space-y-8">
          
          {/* Vertical connecting line */}
          <div className="absolute left-[28px] top-4 bottom-4 w-[1px] bg-neutral-200 z-0">
            <div 
              className="w-full bg-gradient-to-b from-quantum-fire via-amber to-forge/20 transition-all duration-1000 ease-out"
              style={{ height: `${lineWidth}%` }}
            />
          </div>

          {stages.map((stage, idx) => {
            const isNodeVisible = nodesVisible[idx];
            const isCurrent = stage.status === "current";

            return (
              <div 
                key={idx}
                className={`relative transition-all duration-500 ${
                  !isNodeVisible ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
                }`}
              >
                
                {/* Node dot absolute position */}
                <div 
                  className={`absolute left-[-28px] top-2 w-14 h-14 -translate-x-1/2 border rounded-sm flex flex-col items-center justify-center font-display font-bold text-[10px] transition-all duration-500 z-10 ${getNodeColor(
                    stage.status,
                    isNodeVisible
                  )}`}
                >
                  <span>P0{idx + 1}</span>
                </div>

                {/* Card Container */}
                <div 
                  className={`border p-5 bg-white border-hairline relative shadow-xs ${
                    isCurrent ? "border-quantum-fire/40 shadow-forge-glow bg-white" : ""
                  }`}
                >
                  {isCurrent && (
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-amber text-black font-mono text-[8px] font-bold uppercase tracking-wider">
                      CURRENT
                    </div>
                  )}

                  <div className="mb-3">
                    <span className="block font-mono text-[9px] text-neutral-600 uppercase tracking-widest mb-1 font-bold">
                      {stage.phase}
                    </span>
                    <h3 className="font-display font-bold text-sm text-black uppercase tracking-wider">
                      {stage.title}
                    </h3>
                  </div>

                  <p className="text-[11px] text-neutral-700 leading-relaxed mb-4 font-medium">
                    {stage.description}
                  </p>

                  <div className="border-t border-hairline pt-3 space-y-2">
                    {stage.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[10px] text-neutral-700 leading-normal font-medium">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1 shrink-0 ${
                          stage.status === "past" ? "bg-quantum-fire" : stage.status === "current" ? "bg-amber" : "bg-forge/40"
                        }`} />
                        <span>{detail}</span>
                      </div>
                    ))}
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
