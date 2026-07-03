"use client";

import React, { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "0x74C68B4f21650B08E1584D878051E8388Fa4F65E";

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-warm-band border-t border-hairline py-16 relative overflow-hidden shadow-[0_-4px_24px_rgba(139,0,0,0.06)]">
      
      {/* Deep decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-forge/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-hairline">
          
          {/* Left: Brand Mark */}
          <div className="md:col-span-4 space-y-3">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="flex items-center gap-2.5 font-display font-black text-xl tracking-widest text-black hover:text-quantum-fire transition-colors focus:outline-none group"
            >
              <img 
                src="/images/laharalogo.png" 
                alt="Lahara Logo" 
                className="w-6 h-6 object-contain transition-transform duration-300 group-hover:scale-105" 
              />
              <span>LAHARA</span>
            </a>
            <p className="text-xs text-neutral-700 font-medium leading-relaxed max-w-sm">
              [ Cryptographic post-quantum Layer 1 ledger network built on module-learning lattice mathematics. ]
            </p>
          </div>

          {/* Center: Compact Nav Repeat */}
          <div className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {[
              { label: "PRESALE", href: "#hero" },
              { label: "SECURITY", href: "#security" },
              { label: "TOKENOMICS", href: "#tokenomics" },
              { label: "ROADMAP", href: "#roadmap" },
              { label: "FAQ", href: "#faq" }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-mono font-bold text-neutral-700 hover:text-quantum-fire transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Social SVG Links */}
          <div className="md:col-span-3 flex gap-4 md:justify-end">
            {[
              {
                name: "Twitter",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                )
              },
              {
                name: "Discord",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
                  </svg>
                )
              },
              {
                name: "GitHub",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                )
              }
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={social.name}
                className="w-10 h-10 border border-hairline hover:border-quantum-fire/40 rounded-sm flex items-center justify-center text-neutral-700 hover:text-quantum-fire transition-all bg-white hover:shadow-xs min-h-[44px]"
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Contract Address Pill & Legal Row */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          {/* Left: Contract Pill */}
          <div className="flex items-center gap-2 bg-white border border-hairline px-3 py-1.5 rounded-sm font-mono text-[11px] text-neutral-700">
            <span className="text-neutral-500 uppercase text-[9px] tracking-wider font-semibold">Contract:</span>
            <span className="text-black font-bold select-all">{contractAddress.slice(0, 6)}...{contractAddress.slice(-4)}</span>
            <button 
              onClick={handleCopy}
              className="text-neutral-500 hover:text-quantum-fire transition-colors ml-1.5 focus:outline-none min-h-[44px] flex items-center"
              title="Copy Contract Address"
            >
              {copied ? (
                <span className="text-[9px] text-quantum-fire font-bold font-mono">COPIED</span>
              ) : (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.5]">
                  <rect x="9" y="9" width="13" height="13" rx="1" ry="1" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
            </button>
          </div>

          {/* Right: Fine Print & Risk Notices */}
          <div className="max-w-2xl text-[10px] font-mono text-neutral-600 leading-normal space-y-2 text-left lg:text-right">
            <p>
              [ Presale token secure lock contracts are audited and verified. All ledger transactions operate under sandboxed parameters. ]
            </p>
            <p className="text-[9px]">
              &copy; {new Date().getFullYear()} Lahara Ledger. Designed strictly for post-quantum consensus verification.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
