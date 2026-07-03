"use client";

import React, { useState, useEffect } from "react";
import { PRESALE_CONFIG } from "../lib/mock";

export interface WalletState {
  address: string;
  bnbBalance: number;
  usdtBalance: number;
  usdcBalance: number;
  allocatedLaa: number;
}

interface PresaleWidgetProps {
  isConnected: boolean;
  wallet: WalletState | null;
  setIsConnected: (connected: boolean) => void;
  setWallet: (wallet: WalletState | null) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export default function PresaleWidget({
  isConnected,
  wallet,
  setIsConnected,
  setWallet,
  isModalOpen,
  setIsModalOpen,
}: PresaleWidgetProps) {
  // --- States ---
  const [isConnecting, setIsConnecting] = useState(false);
  const [payToken, setPayToken] = useState<"BNB" | "USDT" | "USDC">("BNB");
  const [payAmount, setPayAmount] = useState<string>("");
  const [isBuying, setIsBuying] = useState(false);
  const [txSuccess, setTxSuccess] = useState<string | null>(null);
  const [refCopied, setRefCopied] = useState(false);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // --- Countdown Math ---
  useEffect(() => {
    const target = new Date(PRESALE_CONFIG.stageEndTimestamp).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days: d.toString().padStart(2, "0"),
        hours: h.toString().padStart(2, "0"),
        minutes: m.toString().padStart(2, "0"),
        seconds: s.toString().padStart(2, "0"),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- Dynamic Swap Calculation & Validation (Render Phase) ---
  const paymentNum = Number(payAmount) || 0;
  const rate = PRESALE_CONFIG.exchangeRates[payToken];
  const amountInUsd = paymentNum * rate;

  const validationError = (() => {
    if (!payAmount) return null;
    if (isNaN(Number(payAmount))) return "Invalid amount";
    if (amountInUsd < PRESALE_CONFIG.minPurchaseUsd) {
      return `Min purchase is $${PRESALE_CONFIG.minPurchaseUsd} USD (~${(PRESALE_CONFIG.minPurchaseUsd / rate).toFixed(4)} ${payToken})`;
    }
    if (amountInUsd > PRESALE_CONFIG.maxPurchaseUsd) {
      return `Max purchase is $${PRESALE_CONFIG.maxPurchaseUsd} USD (~${(PRESALE_CONFIG.maxPurchaseUsd / rate).toFixed(2)} ${payToken})`;
    }
    
    // Remaining allocation check
    const remainingUsd = PRESALE_CONFIG.hardCapUsd - PRESALE_CONFIG.raisedUsd;
    if (amountInUsd > remainingUsd) {
      return `Purchase exceeds remaining allocation of $${remainingUsd.toLocaleString("en-US", { maximumFractionDigits: 2 })} USD (~${(remainingUsd / rate).toFixed(4)} ${payToken})`;
    }
    
    // Balance check
    if (wallet) {
      let balance = 0;
      if (payToken === "BNB") balance = wallet.bnbBalance;
      else if (payToken === "USDT") balance = wallet.usdtBalance;
      else if (payToken === "USDC") balance = wallet.usdcBalance;
      
      if (paymentNum > balance) {
        return `Insufficient ${payToken} balance.`;
      }
    }
    return null;
  })();

  const receiveAmount = (() => {
    if (!payAmount || isNaN(Number(payAmount)) || validationError) return "0";
    const laaEarned = amountInUsd / PRESALE_CONFIG.laaPriceUsd;
    return laaEarned.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  })();

  // --- Wallet simulation handlers ---
  const handleConnectWallet = () => {
    setIsModalOpen(true);
  };

  const handleSelectWalletProvider = () => {
    setIsConnecting(true);
    
    // Simulate connection lag
    setTimeout(() => {
      setIsConnecting(false);
      setIsModalOpen(false);
      setIsConnected(true);
      setWallet({
        address: "0x74C68B4f21650B08E1584D878051E8388Fa4F65E",
        bnbBalance: 12.85,
        usdtBalance: 2500.0,
        usdcBalance: 1280.5,
        allocatedLaa: 0,
      });
    }, 1200);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWallet(null);
    setPayAmount("");
    setTxSuccess(null);
  };

  // --- Buy Token Simulation ---
  const handleBuyTokens = () => {
    if (!payAmount || validationError || !wallet) return;

    setIsBuying(true);
    setTxSuccess(null);

    // Simulate smart contract wait time
    setTimeout(() => {
      setIsBuying(false);
      
      const laaAllocated = amountInUsd / PRESALE_CONFIG.laaPriceUsd;

      // Update mock wallet state
      if (wallet) {
        setWallet({
          ...wallet,
          bnbBalance: payToken === "BNB" ? wallet.bnbBalance - paymentNum : wallet.bnbBalance,
          usdtBalance: payToken === "USDT" ? wallet.usdtBalance - paymentNum : wallet.usdtBalance,
          usdcBalance: payToken === "USDC" ? wallet.usdcBalance - paymentNum : wallet.usdcBalance,
          allocatedLaa: wallet.allocatedLaa + laaAllocated,
        });
      }

      setTxSuccess(
        `Successfully secured ${laaAllocated.toLocaleString("en-US", { maximumFractionDigits: 0 })} LAA. Ledger index update completed.`
      );
      setPayAmount("");
    }, 2000);
  };

  const handleCopyReferral = () => {
    if (!wallet) return;
    navigator.clipboard.writeText(`https://lahara.network/join?ref=${wallet.address}`);
    setRefCopied(true);
    setTimeout(() => setRefCopied(false), 2000);
  };

  // Raised progress ratio
  const progressPercent = Math.min(100, (PRESALE_CONFIG.raisedUsd / PRESALE_CONFIG.hardCapUsd) * 100);

  return (
    <div className="relative w-full max-w-lg bg-white border border-quantum-fire p-6 shadow-forge-glow z-10 flex flex-col justify-between">
      
      {/* Header section (Live indicators) */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-hairline">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-quantum-fire rounded-full animate-ping" />
          <span className="text-[10px] font-mono text-quantum-fire uppercase tracking-widest font-semibold">
            PRESALE SECURED
          </span>
        </div>
        <div className="text-[10px] font-mono text-neutral-500 font-bold uppercase">
          STAGE 2 OF 4
        </div>
      </div>

      {/* Raised Stats Block */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">
          Lahara Presale Allocation
        </span>
        <div 
          className="font-mono text-3xl sm:text-4xl font-extrabold text-black tracking-tight leading-none"
          suppressHydrationWarning
        >
          ${PRESALE_CONFIG.raisedUsd.toLocaleString("en-US")}
        </div>
        
        {/* Progress bar */}
        <div className="mt-3">
          <div className="w-full h-1.5 bg-neutral-100 border border-hairline p-[1px] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber via-quantum-fire to-forge rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-1 text-[10px] font-mono text-neutral-500">
            <span className="font-bold text-quantum-fire" suppressHydrationWarning>
              {progressPercent.toFixed(2)}% of hardcap
            </span>
            <span suppressHydrationWarning>
              Cap: ${PRESALE_CONFIG.hardCapUsd.toLocaleString("en-US")}
            </span>
          </div>
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="mb-5">
        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
          Lattice Heat Decay (Stage Countdown)
        </span>
        <div className="grid grid-cols-4 gap-2 text-center">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="bg-warm-card border border-hairline py-2 px-1">
              <span className="block font-mono text-lg font-bold text-black tracking-wider">
                {value}
              </span>
              <span className="block text-[7px] uppercase tracking-wider text-neutral-500 font-bold mt-0.5">
                {unit}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Exchange Conversion Card */}
      <div className="space-y-4 mb-5">
        {/* Token selection grid */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
              SELECT PAYMENT METHOD
            </span>
            {wallet && (
              <span className="text-[9px] font-mono text-neutral-500">
                Bal:{" "}
                <span className="text-quantum-fire font-bold">
                  {payToken === "BNB" ? `${wallet.bnbBalance.toFixed(3)} BNB` : ""}
                  {payToken === "USDT" ? `${wallet.usdtBalance.toFixed(1)} USDT` : ""}
                  {payToken === "USDC" ? `${wallet.usdcBalance.toFixed(1)} USDC` : ""}
                </span>
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-2 bg-neutral-50 p-1 border border-hairline rounded-sm">
            {(["BNB", "USDT", "USDC"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setPayToken(t)}
                className={`py-2 px-3 font-mono text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  payToken === t
                    ? "bg-white text-black shadow-sm border border-hairline font-bold"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {/* Custom Inline SVG icons for each token */}
                {t === "BNB" && (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-amber">
                    <path d="M16.62 10.42L12 5.8l-4.62 4.62L5.8 8.8 12 2.6l6.2 6.2-1.58 1.62zm-4.62 3.16L16.62 9v1.42l-4.62 4.62-4.62-4.62V9l4.62 4.58zm0 2.58l4.62-4.62 1.58 1.58L12 21.4l-6.2-6.2 1.58-1.58 4.62 4.62z" />
                  </svg>
                )}
                {t === "USDT" && (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.8] text-forge">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M7.5 8.5h9M12 8.5v8.5M8.5 17h7" />
                  </svg>
                )}
                {t === "USDC" && (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.8] text-quantum-fire">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5.5" strokeDasharray="2.5 1.5" />
                    <path d="M12 8.5v7M10 10.5h4" />
                  </svg>
                )}
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Swap inputs */}
        <div className="bg-neutral-50 border border-hairline p-4 space-y-3">
          {/* Pay Input */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <label htmlFor="pay-input" className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                You Pay
              </label>
              <input
                id="pay-input"
                type="number"
                placeholder="0.00"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="bg-transparent text-black font-mono text-xl font-bold focus:outline-none w-full mt-1 border-b border-transparent focus:border-b-quantum-fire/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
            <div className="text-right">
              <span className="font-mono text-sm text-black px-2 py-1 bg-white border border-hairline font-bold">
                {payToken}
              </span>
            </div>
          </div>

          {/* Central Arrow Divider */}
          <div className="flex justify-center py-0.5">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-quantum-fire stroke-current fill-none stroke-[2] rotate-90">
              <path d="M17 3L21 7L17 11" />
              <path d="M3 7H21" />
            </svg>
          </div>

          {/* Receive Input */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                You Receive (Allocated)
              </span>
              <span className="font-mono text-xl font-extrabold text-black tracking-wide mt-1 block">
                {receiveAmount}
              </span>
            </div>
            <div className="text-right">
              <span className="font-mono text-sm text-quantum-fire px-2 py-1 bg-white border border-quantum-fire font-bold">
                {PRESALE_CONFIG.tokenSymbol}
              </span>
            </div>
          </div>
        </div>

        {/* Token price indicator */}
        <div className="flex justify-between items-center text-xs font-mono text-neutral-500 border-t border-b border-hairline/60 py-2">
          <span>LAA price (Stage 2)</span>
          <span className="text-black font-bold">${PRESALE_CONFIG.laaPriceUsd.toFixed(2)} USD</span>
        </div>

        {/* Dynamic validation error alerts */}
        {validationError && (
          <div className="flex items-start gap-2 bg-forge/5 border border-forge/20 p-3 text-[11px] text-quantum-fire font-mono leading-relaxed">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-quantum-fire stroke-current fill-none stroke-[2] shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{validationError}</span>
          </div>
        )}

        {/* Claimable allocation row (Connected State Only) */}
        {wallet && (
          <div className="flex items-center justify-between bg-warm-card border border-hairline p-3 text-xs font-mono">
            <span className="text-neutral-600 flex items-center gap-1.5 font-bold uppercase">
              Claimable Allocation:
            </span>
            <div className="flex items-center gap-2">
              <span className="text-black font-extrabold" suppressHydrationWarning>
                {wallet.allocatedLaa.toLocaleString("en-US", { maximumFractionDigits: 0 })} LAA
              </span>
              <button 
                disabled 
                className="px-2 py-1 bg-neutral-200 text-neutral-500 border border-transparent font-mono text-[9px] font-bold uppercase tracking-wider cursor-not-allowed min-h-[24px]"
              >
                Claim
              </button>
            </div>
          </div>
        )}

        {/* Copyable referral link (Connected State Only) */}
        {wallet && (
          <div className="space-y-1.5 pt-1">
            <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block font-bold">
              Share Referral Link (Earn 10% Bonus)
            </label>
            <div className="flex items-center gap-2 bg-neutral-50 border border-hairline p-2 rounded-sm text-[11px] font-mono">
              <span className="text-neutral-600 truncate select-all">
                https://lahara.network/join?ref={wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
              </span>
              <button 
                onClick={handleCopyReferral}
                className="text-neutral-500 hover:text-quantum-fire transition-colors ml-auto flex-shrink-0 cursor-pointer min-h-[28px] flex items-center px-2 font-bold"
                title="Copy referral link"
              >
                {refCopied ? (
                  <span className="text-quantum-fire">✓</span>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-[1.5]">
                    <rect x="9" y="9" width="13" height="13" rx="1" ry="1" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Transaction status notifications */}
      {txSuccess && (
        <div className="mb-4 bg-quantum-fire/5 border border-quantum-fire/20 p-3 text-xs font-mono text-forge flex items-start gap-2 relative">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-quantum-fire stroke-current fill-none stroke-[2] shrink-0 mt-0.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <div className="space-y-1">
            <p className="font-bold uppercase tracking-wider text-[9px]">TRANSACTION EXECUTED</p>
            <p className="text-black/80 text-[11px] leading-relaxed">{txSuccess}</p>
          </div>
          <button 
            onClick={() => setTxSuccess(null)}
            className="absolute top-2 right-2 text-neutral-400 hover:text-black cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-3 h-3 stroke-current fill-none stroke-[2]">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* Unified CTA Button stub */}
      {!isConnected ? (
        <button
          onClick={handleConnectWallet}
          className="w-full bg-gradient-to-r from-amber via-quantum-fire to-forge py-3.5 px-4 font-mono text-sm font-bold uppercase tracking-widest text-white hover:opacity-95 hover:-translate-y-[1px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2 shadow-quantum-glow cursor-pointer min-h-[44px]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-[1.8]">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M16 10a2 2 0 0 0 0 4h6v-4h-6z" />
          </svg>
          Connect Wallet to Secure LAA
        </button>
      ) : (
        <div className="space-y-2">
          <button
            onClick={handleBuyTokens}
            disabled={isBuying || !!validationError || !payAmount}
            className={`w-full py-3.5 px-4 font-mono text-sm font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px] ${
              isBuying || !!validationError || !payAmount
                ? "bg-neutral-200 text-neutral-400 border border-hairline opacity-65 cursor-not-allowed"
                : "bg-gradient-to-r from-amber via-quantum-fire to-forge hover:opacity-95 hover:-translate-y-[1px] active:translate-y-[1px] shadow-quantum-glow"
            }`}
          >
            {isBuying ? (
              <>
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-[2] animate-spin">
                  <line x1="12" y1="2" x2="12" y2="6" />
                  <line x1="12" y1="18" x2="12" y2="22" />
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                  <line x1="2" y1="12" x2="6" y2="12" />
                  <line x1="18" y1="12" x2="22" y2="12" />
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
                  <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
                </svg>
                Securing Ledger...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-[1.8]">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v10M9 12h6" />
                </svg>
                Buy LAA
              </>
            )}
          </button>
          
          <button
            onClick={handleDisconnect}
            className="w-full text-neutral-500 hover:text-black py-2.5 px-4 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer min-h-[44px] block text-center"
          >
            Disconnect Wallet ({wallet?.address.slice(0, 6)}...{wallet?.address.slice(-4)})
          </button>
        </div>
      )}

      {/* --- MOCK PROVIDERS MODAL DIALOG --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border border-hairline w-full max-w-sm p-6 shadow-forge-glow relative rounded-sm">
            
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-16 h-[1px] bg-gradient-to-r from-transparent to-quantum-fire" />
            <div className="absolute top-0 right-0 w-[1px] h-16 bg-gradient-to-b from-quantum-fire to-transparent" />

            <div className="flex justify-between items-center mb-6 pb-2 border-b border-hairline">
              <h3 className="font-display font-semibold text-lg text-black uppercase tracking-wider">
                Link Crypto Core
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-black transition-colors cursor-pointer min-h-[44px] px-2 flex items-center"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none stroke-[2]">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {isConnecting ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-quantum-fire stroke-current fill-none stroke-[2] animate-spin">
                  <line x1="12" y1="2" x2="12" y2="6" />
                  <line x1="12" y1="18" x2="12" y2="22" />
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                </svg>
                <div>
                  <p className="font-mono text-sm text-black font-bold">Scribing Handshake Protocol...</p>
                  <p className="font-mono text-[9px] text-neutral-500 mt-1">Generating quantum-hardened entropy key</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { name: "MetaMask", label: "Browser Extension", icon: "🦊" },
                  { name: "WalletConnect", label: "Mobile / QR Connect", icon: "🌐" },
                  { name: "Coinbase Wallet", label: "Self-Custody App", icon: "🔵" },
                ].map((provider) => (
                  <button
                    key={provider.name}
                    onClick={() => handleSelectWalletProvider()}
                    className="w-full bg-neutral-50 border border-hairline p-3.5 text-left hover:border-quantum-fire hover:bg-warm-card transition-all flex items-center justify-between group cursor-pointer min-h-[44px]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{provider.icon}</span>
                      <div>
                        <span className="block font-mono text-xs text-black group-hover:text-quantum-fire font-bold transition-colors">
                          {provider.name}
                        </span>
                        <span className="block text-[8px] text-neutral-500 font-mono">
                          {provider.label}
                        </span>
                      </div>
                    </div>
                    <span className="text-[9px] text-neutral-500 group-hover:text-quantum-fire transition-colors font-mono font-bold">
                      CONNECT &gt;
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 text-[9px] font-mono text-neutral-500 leading-normal text-center">
              By connecting your key provider, you accept Lahara Network terms of cryptographic ledger participation.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
