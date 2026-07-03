"use client";

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import LatticeField from "../components/LatticeField";
import PresaleWidget, { WalletState } from "../components/PresaleWidget";
import FeatureGrid from "../components/FeatureGrid";
import Tokenomics from "../components/Tokenomics";
import Roadmap from "../components/Roadmap";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import MetricsStrip from "../components/MetricsStrip";
import WhyLAA from "../components/WhyLAA";
import HowToBuy from "../components/HowToBuy";
import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIgniting, setIsIgniting] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      setIsIgniting(false);
    }, prefersReduced ? 0 : 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleConnectClick = () => {
    setIsModalOpen(true);
  };

  const handleDisconnectClick = () => {
    setIsConnected(false);
    setWallet(null);
  };

  return (
    <>
      {/* Page Load: Core Ignite Sequence */}
      {isIgniting && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center space-y-4">
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Custom spinning/glowing lattice logo */}
            <img 
              src="/images/laharalogo.png" 
              alt="Lahara Logo" 
              className="w-16 h-16 object-contain animate-pulse" 
            />
            <div className="absolute inset-0 border border-quantum-fire/20 rounded-full animate-ping" />
          </div>
          <span className="font-mono text-[9px] tracking-widest text-quantum-fire uppercase animate-pulse font-bold">
            SYNTHESIZING LATTICE FIELD...
          </span>
        </div>
      )}

      {/* 1. Global Navigation Header */}
      <Header
        isConnected={isConnected}
        walletAddress={wallet?.address}
        onConnectClick={handleConnectClick}
        onDisconnectClick={handleDisconnectClick}
      />

      {/* 2. Page Sections */}
      <main className="flex-grow">
        
        {/* HERO SECTION WITH SIGNATURE LATTICE FIELD */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden border-b border-hairline"
        >
          {/* Animated 3D Lattice Background */}
          <LatticeField />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Brand Pitch */}
              <div className="lg:col-span-7 space-y-6 text-left">
                
                {/* Upper label eyebrow */}
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-quantum-fire/20 bg-quantum-fire/5 text-xs font-mono text-quantum-fire uppercase tracking-widest font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-quantum-fire animate-ping"></span>
                  L1 QUANTUM CONSENSUS SECURED
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-black leading-tight uppercase tracking-wide">
                  Lahara LQ1: <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-forge to-quantum-fire">
                    The Quantum One
                  </span> <br />
                  Layer 1 Core
                </h1>

                <p className="text-sm sm:text-base text-neutral-700 font-medium leading-relaxed max-w-xl">
                  Lahara is the first decentralized layer 1 network built from the ground up on module-learning lattice math. Secure your LAA allocation today and participate in the genesis of a hardened ledger.
                </p>

                {/* Info Badges */}
                <div className="grid grid-cols-2 gap-4 max-w-md pt-2 border-t border-hairline">
                  <div>
                    <span className="block text-[10px] font-mono text-neutral-600 uppercase tracking-widest font-bold">
                      Ledger Architecture
                    </span>
                    <strong className="block text-sm text-black font-semibold font-mono">
                      Falcon-1024 / ML-KEM Cryptography
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-neutral-600 uppercase tracking-widest font-bold">
                      Validator Synthesis
                    </span>
                    <strong className="block text-sm text-black font-semibold font-mono">
                      Hardened Signal Fields
                    </strong>
                  </div>
                </div>

                {/* Hero Actions */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="/images/LAHARA-WHITEPAPER.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-black hover:border-quantum-fire font-mono text-xs font-bold uppercase tracking-widest text-black hover:bg-quantum-fire hover:text-white transition-all cursor-pointer"
                  >
                    Download Whitepaper
                  </a>
                  <a
                    href="#security"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("security")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3 text-neutral-700 hover:text-quantum-fire font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Explore Security Features &rarr;
                  </a>
                </div>
              </div>

              {/* Right Column: Presale Swapping Widget */}
              <div className="lg:col-span-5 flex justify-center w-full">
                <PresaleWidget
                  isConnected={isConnected}
                  wallet={wallet}
                  setIsConnected={setIsConnected}
                  setWallet={setWallet}
                  isModalOpen={isModalOpen}
                  setIsModalOpen={setIsModalOpen}
                />
              </div>

            </div>
          </div>
        </section>

        {/* METRICS STRIP */}
        <MetricsStrip />

        {/* SECURITY FEATURES GRID */}
        <ScrollReveal>
          <FeatureGrid />
        </ScrollReveal>

        {/* TOKEN ALLOCATION & TOKENOMICS */}
        <ScrollReveal>
          <Tokenomics />
        </ScrollReveal>

        {/* WHY LAA FEATURE SECTION */}
        <ScrollReveal>
          <WhyLAA />
        </ScrollReveal>

        {/* HOW TO BUY STEPPER */}
        <ScrollReveal>
          <HowToBuy />
        </ScrollReveal>

        {/* ROADMAP TIMELINE */}
        <ScrollReveal>
          <Roadmap />
        </ScrollReveal>

        {/* FAQ ACCORDION */}
        <ScrollReveal>
          <FAQ />
        </ScrollReveal>

      </main>

      {/* 3. Global Footer */}
      <Footer />
    </>
  );
}
