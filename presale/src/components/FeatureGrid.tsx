"use client";

import React from "react";
import { ShieldCheck, Zap, Activity, Cpu } from "lucide-react";
import { NETWORK_STATS } from "../lib/mock";

export default function FeatureGrid() {
  const icons = [
    <ShieldCheck key="shield" className="text-quantum-fire" size={24} />,
    <Zap key="zap" className="text-forge" size={24} />,
    <Activity key="activity" className="text-quantum-fire" size={24} />,
    <Cpu key="cpu" className="text-black" size={24} />,
  ];

  return (
    <section id="security" className="py-20 border-b border-hairline relative scroll-mt-20 bg-warm-card">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="mb-12">
          <span className="text-xs font-mono text-quantum-fire uppercase tracking-widest block mb-2 font-bold">
            MATH SECURED LEDGER
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider max-w-xl">
              Hardened Against Quantum Threat Profiles
            </h2>
            <p className="text-sm text-neutral-700 max-w-sm font-medium leading-relaxed">
              Standard elliptic curve cryptography will fail in the computing era. Lahara implements cryptographic lattice protections today.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NETWORK_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white border border-hairline p-6 flex flex-col justify-between hover:border-quantum-fire/40 transition-all duration-300 relative group shadow-xs"
            >
              {/* Subtle top edge glow on card hover */}
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[1px] bg-gradient-to-r from-forge via-quantum-fire to-quantum-fire transition-all duration-300" />
              
              <div>
                <div className="w-12 h-12 bg-warm-band border border-hairline flex items-center justify-center mb-6">
                  {icons[index % icons.length]}
                </div>
                
                <h3 className="text-lg font-bold text-black uppercase tracking-wide mb-2">
                  {stat.label}
                </h3>
                
                <p className="text-xs text-neutral-700 font-medium leading-relaxed">
                  {stat.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-hairline flex justify-between items-baseline">
                <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest font-bold">
                  METRIC VALUE
                </span>
                <span className="font-mono text-base font-bold text-forge tracking-wide">
                  {stat.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Cryptographic breakdown details */}
        <div className="mt-12 bg-white border border-hairline p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-xs">
          
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest block font-bold">
              ALGORITHM STRUCTURE
            </span>
            <h4 className="text-sm font-bold text-black uppercase tracking-wider">
              Post-Quantum Cryptography (Falcon-1024 / ML-KEM)
            </h4>
            <p className="text-xs text-neutral-700 leading-relaxed font-medium">
              Built on NIST-standardized lattice schemes — ML-DSA, ML-KEM-1024 and Falcon-1024. Quantum computers lack algorithms to break these in polynomial time.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest block font-bold">
              MATH MATRIX
            </span>
            <h4 className="text-sm font-bold text-black uppercase tracking-wider">
              Signal &amp; Field Algebra
            </h4>
            <p className="text-xs text-neutral-700 leading-relaxed font-medium">
              Lahara consensus translates active signals across high-dimensional fields. Verified node operations execute algebraic proofs to synthesize next block hashes.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest block font-bold">
              LEDGER CONSENSUS
            </span>
            <h4 className="text-sm font-bold text-black uppercase tracking-wider">
              Hardened L1 Validator Ring
            </h4>
            <p className="text-xs text-neutral-700 leading-relaxed font-medium">
              Block proposals are compiled into quantum-resistant signatures. Validators sign validations without exposing private key coordinates.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
