import { motion } from "motion/react";
import { Button } from "@/components/ui/button.tsx";
import { ArrowRight, FileText, Shield, Cpu, Globe } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
              </span>
              <span className="text-xs sm:text-sm text-[#FF6B00] font-medium">
                BEP-20 Token on Binance Smart Chain
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-balance">Building the</span>
              <br />
              <span className="bg-gradient-to-r from-[#FF6B00] via-[#FF9A3C] to-[#FF6B00] bg-clip-text text-transparent">
                Future
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8"
            >
              A transformative BEP-20 token revolutionizing finance, hospitality, 
              and clean energy through blockchain technology. Secure, compliant, 
              and community-driven.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              {/* PRESALE BUTTON */}
<a
  href="https://presale.lahara.io/"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full sm:w-auto"
>
  <Button
    size="lg"
    className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] hover:opacity-90 text-black font-semibold shadow-xl shadow-[#FF6B00]/30 px-6 sm:px-8 group w-full sm:w-auto"
  >
    <img
      src="https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8"
      alt="Lahara"
      className="w-5 h-5 sm:w-6 sm:h-6 mr-2 object-contain"
    />
    Join the presale
    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>

{/* WHITEPAPER BUTTON */}
<a
  href="/laa-whitepaper.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full sm:w-auto"
>
  <Button
    size="lg"
    variant="secondary"
    className="backdrop-blur-sm border-border/50 px-6 sm:px-8 w-full sm:w-auto"
  >
    <FileText className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
    Whitepaper
  </Button>
</a>

            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-wrap gap-6 sm:gap-8 justify-center lg:justify-start mt-12"
            >
              {[
                { value: "DAO", label: "Governance" },
                { value: "Multi-Chain", label: "Compatibility" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Mobile Logo - Visible only on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative flex justify-center lg:hidden"
          >
            <div className="relative w-64 h-64">
              {/* Single Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-[#FF6B00]/20"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FF6B00] shadow-lg shadow-[#FF6B00]/50" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-[#FF9A3C] shadow-lg shadow-[#FF9A3C]/50" />
              </motion.div>

              {/* Center Logo */}
              <div className="absolute inset-12 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative"
                >
                  <img 
                    src="https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8" 
                    alt="Lahara Logo" 
                    className="w-32 h-32 object-contain drop-shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-[#FF6B00] rounded-full blur-3xl opacity-30" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Desktop Animated Logo - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-[#FF6B00]/20"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#FF6B00] shadow-lg shadow-[#FF6B00]/50" />
              </motion.div>

              {/* Middle Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-[#FF9A3C]/30"
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-[#FF9A3C] shadow-lg shadow-[#FF9A3C]/50" />
              </motion.div>

              {/* Inner Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-16 rounded-full border border-[#FF6B00]/40"
              >
                <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF6B00] shadow-lg shadow-[#FF6B00]/50" />
              </motion.div>

              {/* Center Logo */}
              <div className="absolute inset-20 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative"
                >
                  <img 
                    src="https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8" 
                    alt="Lahara Logo" 
                    className="w-40 h-40 object-contain drop-shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-[#FF6B00] rounded-full blur-3xl opacity-30" />
                </motion.div>
              </div>

              {/* Floating Icons */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-12 right-8 p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-[#FF6B00]/30 shadow-xl"
              >
                <Shield className="w-6 h-6 text-[#FF6B00]" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-20 left-4 p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-[#FF6B00]/30 shadow-xl"
              >
                <Cpu className="w-6 h-6 text-[#FF9A3C]" />
              </motion.div>

              <motion.div
                animate={{ y: [-5, 15, -5] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute top-1/3 left-0 p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-[#FF6B00]/30 shadow-xl"
              >
                <Globe className="w-6 h-6 text-[#FF6B00]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
