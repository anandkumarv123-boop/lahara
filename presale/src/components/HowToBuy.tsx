"use client";

import React from "react";

export default function HowToBuy() {
  const steps = [
    {
      index: "01",
      title: "Connect Secure Wallet",
      description: "Connect your Web3 compatible browser wallet (like MetaMask or Trust Wallet) by clicking the connection button in the header.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-quantum-fire stroke-current fill-none stroke-[1.5]">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M16 10a2 2 0 0 0 0 4h6v-4h-6z" />
          <circle cx="18" cy="12" r="1" className="fill-current" />
        </svg>
      )
    },
    {
      index: "02",
      title: "Input Conversion Value",
      description: "Select your preferred network payment token (BNB, USDT, or USDC) and input the amount you want to swap for LAA.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-quantum-fire stroke-current fill-none stroke-[1.5]">
          <path d="M17 3L21 7L17 11" />
          <path d="M3 7H21" />
          <path d="M7 21L3 17L7 13" />
          <path d="M21 17H3" />
        </svg>
      )
    },
    {
      index: "03",
      title: "Confirm Allocation",
      description: "Authorize the transaction within your wallet popup to secure your cryptographically locked LAA allocation.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-quantum-fire stroke-current fill-none stroke-[1.5]">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="11" r="2" />
          <path d="M12 13v4" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-to-buy" className="py-20 border-b border-hairline relative scroll-mt-20 bg-white">
      
      {/* Background visual glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-forge/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section title */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-display font-black text-quantum-fire text-lg tracking-widest">03 //</span>
            <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
              ACQUISITION PROTOCOLS
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-black uppercase tracking-wider">
            Ledger Acquisition Procedure
          </h2>
        </div>

        {/* Stepper Container */}
        <div className="relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-10 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-forge to-quantum-fire -translate-y-1/2 z-0 hidden md:block" />

          {/* Connecting Line (Mobile) */}
          <div className="absolute left-[38px] top-12 bottom-12 w-[1px] bg-gradient-to-b from-forge to-quantum-fire z-0 md:hidden" />

          {/* Stepper Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-6 md:gap-4 group"
              >
                
                {/* Node wrapper with icon */}
                <div className="flex-shrink-0 w-16 h-16 bg-white border border-hairline rounded-sm flex items-center justify-center relative z-10 shadow-xs group-hover:border-quantum-fire/40 group-hover:shadow-quantum-glow transition-all duration-300">
                  {/* Glowing halo */}
                  <div className="absolute inset-0 border border-quantum-fire/5 scale-95 group-hover:scale-105 group-hover:border-quantum-fire/20 transition-all duration-300" />
                  {step.icon}
                </div>

                {/* Content block */}
                <div className="space-y-2 pt-1 md:pt-0">
                  <div className="flex items-baseline md:justify-center gap-2">
                    <span className="font-display font-black text-quantum-fire text-xs tracking-wider">
                      {step.index} /
                    </span>
                    <h3 className="font-display font-bold text-sm text-black uppercase tracking-wider">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="text-xs text-neutral-700 leading-relaxed max-w-xs md:mx-auto font-medium">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
