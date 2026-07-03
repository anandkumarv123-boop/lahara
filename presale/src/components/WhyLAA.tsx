"use client";

import React, { useEffect, useRef, useState } from "react";

export default function WhyLAA() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bandRef.current) return;
      const rect = bandRef.current.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      const visibleStart = Math.max(0, rect.top);
      const visibleEnd = Math.min(viewHeight, rect.bottom);
      
      if (visibleStart < viewHeight && visibleEnd > 0) {
        const totalDist = viewHeight + rect.height;
        const currentDist = viewHeight - rect.top;
        const progress = Math.min(1, Math.max(0, currentDist / totalDist));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cards = [
    {
      title: "Post-Quantum Security",
      description: "Built on NIST post-quantum standards — ML-DSA, ML-KEM-1024 and Falcon-1024 — keeping the ledger secure against future quantum decryption threats.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-quantum-fire stroke-current fill-none stroke-[1.5] transition-all duration-300 group-hover:text-forge group-hover:scale-110 group-hover:filter group-hover:drop-shadow-[0_0_4px_rgba(255,69,0,0.3)]">
          <circle cx="6" cy="6" r="1.5" className="fill-current" />
          <circle cx="18" cy="6" r="1.5" className="fill-current" />
          <circle cx="12" cy="12" r="1.5" className="fill-current" />
          <circle cx="6" cy="18" r="1.5" className="fill-current" />
          <circle cx="18" cy="18" r="1.5" className="fill-current" />
          <line x1="6" y1="6" x2="12" y2="12" />
          <line x1="18" y1="6" x2="12" y2="12" />
          <line x1="6" y1="18" x2="12" y2="12" />
          <line x1="18" y1="18" x2="12" y2="12" />
          <line x1="6" y1="6" x2="6" y2="18" />
          <line x1="18" y1="6" x2="18" y2="18" />
        </svg>
      )
    },
    {
      title: "Lattice Consensus",
      description: "Our Layer 1 lattice block consensus verifies algebraic block proofs in parallel, yielding extremely high throughput with minimum node overhead.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-quantum-fire stroke-current fill-none stroke-[1.5] transition-all duration-300 group-hover:text-forge group-hover:scale-110 group-hover:filter group-hover:drop-shadow-[0_0_4px_rgba(255,69,0,0.3)]">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <line x1="8" y1="8" x2="16" y2="16" />
          <line x1="16" y1="8" x2="8" y2="16" />
          <line x1="12" y1="5" x2="12" y2="19" strokeDasharray="1.5 1.5" />
        </svg>
      )
    },
    {
      title: "Hardened Signal Fields",
      description: "Integrates advanced algebraic signal routing to protect network validator communication pathways against distributed routing-level exploits.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-quantum-fire stroke-current fill-none stroke-[1.5] transition-all duration-300 group-hover:text-forge group-hover:scale-110 group-hover:filter group-hover:drop-shadow-[0_0_4px_rgba(255,69,0,0.3)]">
          <path d="M2 10s3-3 6-3 6 6 10 6 4-3 4-3" />
          <path d="M2 14s3 3 6 3 6-6 10-6 4 3 4 3" />
          <line x1="12" y1="4" x2="12" y2="20" strokeDasharray="2 2" />
        </svg>
      )
    },
    {
      title: "Dynamic Reward Halving",
      description: "Distributes LAA validator incentives under a strict math-modeled decay cycle, aligning block rewards with lattice computation progress.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-quantum-fire stroke-current fill-none stroke-[1.5] transition-all duration-300 group-hover:text-forge group-hover:scale-110 group-hover:filter group-hover:drop-shadow-[0_0_4px_rgba(255,69,0,0.3)]">
          <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <circle cx="12" cy="12" r="2.5" />
          <line x1="4" y1="4" x2="7" y2="7" />
          <line x1="20" y1="4" x2="17" y2="7" />
          <line x1="4" y1="20" x2="7" y2="17" />
          <line x1="20" y1="20" x2="17" y2="17" />
        </svg>
      )
    }
  ];

  // A sine wave path that bends based on scrollProgress
  const amplitude = 5 + scrollProgress * 15;
  const wavePath = `M 0 20 
                    Q 125 ${20 - amplitude} 250 20 
                    T 500 20 
                    T 750 20 
                    T 1000 20`;

  return (
    <section id="why-laa" className="py-20 border-b border-hairline relative scroll-mt-20 bg-white">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-quantum-fire/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-display font-black text-quantum-fire text-lg tracking-widest">02 //</span>
            <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
              WHY LAA LEDGER
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider">
            Ledger Core Differentiators
          </h2>
        </div>

        {/* 4-card feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className="border border-hairline bg-white p-6 relative group transition-all duration-300 hover:border-quantum-fire/40 hover:shadow-quantum-glow flex flex-col justify-between min-h-[220px]"
            >
              {/* Glowing top highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-quantum-fire/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Header: Icon & Title */}
              <div className="space-y-4">
                <div className="h-10 flex items-center">
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-base text-black uppercase tracking-wider">
                  {card.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-700 leading-relaxed mt-4 font-medium">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-width scroll-responsive signal line band */}
      <div 
        ref={bandRef} 
        className="w-full h-12 bg-warm-band border-t border-b border-hairline mt-16 relative overflow-hidden flex items-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-quantum-fire/3 to-transparent pointer-events-none" />
        <svg 
          className="w-full h-10 text-quantum-fire/80 stroke-current fill-none stroke-[1.5]" 
          preserveAspectRatio="none" 
          viewBox="0 0 1000 40"
        >
          <path d={wavePath} className="transition-all duration-100" />
        </svg>
      </div>

    </section>
  );
}
