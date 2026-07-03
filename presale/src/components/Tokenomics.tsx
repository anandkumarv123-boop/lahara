"use client";

import React from "react";
import { TOKENOMICS_DATA } from "../lib/mock";

export default function Tokenomics() {
  const getBgColorClass = (hex: string) => {
    switch (hex.toUpperCase()) {
      case "#FF6B00": return "bg-quantum-fire";
      case "#FF8C1A": return "bg-ember";
      case "#CC4E00": return "bg-forge";
      case "#FF9A3C": return "bg-neutral-700"; // Replaced amber on white for high contrast compliance
      default: return "bg-neutral-400";
    }
  };

  return (
    <section id="tokenomics" className="py-20 border-b border-hairline relative scroll-mt-20 bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-forge/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-display font-black text-quantum-fire text-lg tracking-widest">01 //</span>
            <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
              TOKEN ARCHITECTURE
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider">
            Ledger Supply & Allocation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Horizontal Allocation Bars */}
          <div className="lg:col-span-7 space-y-6 bg-white border border-hairline p-8 relative shadow-xs">
            <div className="absolute inset-0 border border-hairline/5 m-4 pointer-events-none" />
            <h3 className="font-display font-semibold text-sm text-black uppercase tracking-wider border-b border-hairline pb-2 mb-6">
              [ DISTRIBUTION PROFILE ]
            </h3>
            
            <div className="space-y-5">
              {TOKENOMICS_DATA.map((alloc, idx) => (
                <div key={idx} className="space-y-2 relative">
                  <div className="flex justify-between items-baseline text-xs font-mono">
                    <span className="text-neutral-700 font-bold uppercase tracking-wider">{alloc.label}</span>
                    <span className="text-black font-bold">{alloc.percentage}%</span>
                  </div>
                  
                  {/* Track and bar */}
                  <div className="w-full h-3 bg-neutral-100 border border-hairline p-[1px] overflow-hidden">
                    <div 
                      className={`h-full ${getBgColorClass(alloc.color)} transition-all duration-500`}
                      style={{ width: `${alloc.percentage}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono flex justify-between">
                    <span>{alloc.description}</span>
                    <span className="font-bold text-neutral-700">{alloc.tokens.toLocaleString("en-US")} LAA</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-[9px] font-mono text-neutral-600 uppercase tracking-wider text-center font-bold">
              [ Distribution Visual Rendered with Native Lattice Color Space ]
            </div>
          </div>

          {/* Right: Small Token Facts Table */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-hairline p-6 relative shadow-xs">
              <div className="absolute top-0 right-0 w-16 h-[1px] bg-gradient-to-r from-transparent to-quantum-fire" />
              <div className="absolute top-0 right-0 w-[1px] h-16 bg-gradient-to-b from-quantum-fire to-transparent" />
              
              <h3 className="font-display font-semibold text-sm text-black uppercase tracking-wider border-b border-hairline pb-2 mb-4">
                [ TOKEN SPECIFICATIONS ]
              </h3>
              
              <div className="divide-y divide-hairline font-mono text-xs">
                <div className="flex justify-between py-3.5">
                  <span className="text-neutral-600 font-bold">TOKEN NAME</span>
                  <span className="text-black text-right font-bold">Lahara Genesis Ledger Token</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-neutral-600 font-bold">TOKEN SYMBOL</span>
                  <span className="text-forge text-right font-bold">LAA</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-neutral-600 font-bold">GENESIS NETWORK</span>
                  <span className="text-black text-right font-bold">Lahara Chain (Layer 1 PQC)</span>
                </div>
                <div className="flex justify-between py-3.5">
                  <span className="text-neutral-600 font-bold">TOTAL FIXED SUPPLY</span>
                  <span className="text-quantum-fire text-right font-bold">1,000,000,000 LAA</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
