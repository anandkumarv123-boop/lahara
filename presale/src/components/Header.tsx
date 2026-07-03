"use client";

import React, { useState, useEffect } from "react";
import { Wallet, LogOut, Menu, X } from "lucide-react";

interface HeaderProps {
  isConnected: boolean;
  walletAddress?: string;
  onConnectClick: () => void;
  onDisconnectClick: () => void;
}

export default function Header({
  isConnected,
  walletAddress,
  onConnectClick,
  onDisconnectClick,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-hairline py-3 shadow-xs"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Logo Brand Mark */}
        <a 
          href="#"
          onClick={(e) => handleScrollTo(e, "hero")}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <img 
            src="/images/laharalogo.png" 
            alt="Lahara Logo" 
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-105" 
          />
          <span className="font-display font-black text-xl tracking-widest text-black">
            LAHARA
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-bold text-neutral-700">
          {[
            { id: "hero", label: "Presale" },
            { id: "security", label: "Security" },
            { id: "tokenomics", label: "Tokenomics" },
            { id: "roadmap", label: "Roadmap" },
            { id: "faq", label: "FAQ" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleScrollTo(e, item.id)}
              className="hover:text-quantum-fire transition-colors cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/images/LAHARA-WHITEPAPER.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-quantum-fire transition-colors flex items-center gap-1 cursor-pointer"
          >
            Whitepaper
          </a>
        </nav>

        {/* Action Button (Wallet Connection) */}
        <div className="hidden md:block">
          {!isConnected ? (
            <button
              onClick={onConnectClick}
              className="bg-black hover:bg-quantum-fire text-white px-4 py-2 text-xs uppercase tracking-widest font-bold font-mono transition-all flex items-center gap-2 cursor-pointer border border-transparent hover:border-quantum-fire"
            >
              <Wallet size={12} className="text-quantum-fire" />
              Connect
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-body-text bg-warm-card border border-hairline px-3 py-2 font-bold">
                {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : ""}
              </span>
              <button
                onClick={onDisconnectClick}
                className="bg-forge/10 border border-forge/20 hover:border-quantum-fire p-2.5 hover:bg-forge/20 text-quantum-fire transition-all cursor-pointer"
                title="Disconnect Wallet"
              >
                <LogOut size={12} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu toggle button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-neutral-700 hover:text-quantum-fire cursor-pointer"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-hairline px-6 py-8 space-y-6 flex flex-col items-center text-center shadow-forge-glow z-50">
          <div className="flex flex-col gap-5 uppercase tracking-widest text-sm font-bold w-full">
            {[
              { id: "hero", label: "Presale" },
              { id: "security", label: "Security" },
              { id: "tokenomics", label: "Tokenomics" },
              { id: "roadmap", label: "Roadmap" },
              { id: "faq", label: "FAQ" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollTo(e, item.id)}
                className="text-neutral-700 hover:text-quantum-fire py-3 border-b border-hairline/20 transition-colors cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/images/LAHARA-WHITEPAPER.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-700 hover:text-quantum-fire py-3 border-b border-hairline/20 transition-colors cursor-pointer"
            >
              Whitepaper (PDF)
            </a>
          </div>

          <div className="pt-4 w-full flex justify-center">
            {!isConnected ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onConnectClick();
                }}
                className="bg-gradient-to-r from-forge to-quantum-fire py-3 px-8 text-xs font-bold uppercase tracking-widest text-white w-full flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
              >
                <Wallet size={14} />
                Connect Wallet
              </button>
            ) : (
              <div className="flex flex-col gap-2 w-full">
                <span className="font-mono text-xs text-body-text bg-warm-card border border-hairline py-3 font-bold">
                  {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : ""}
                </span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onDisconnectClick();
                  }}
                  className="bg-forge/10 border border-forge/20 py-3 text-xs font-bold uppercase tracking-widest text-quantum-fire w-full flex items-center justify-center gap-1.5 cursor-pointer hover:bg-forge/20 transition-colors"
                >
                  <LogOut size={12} />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
