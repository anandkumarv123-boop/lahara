import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { 
  Shield, 
  Cpu, 
  Activity, 
  Building,
  CheckCircle2
} from "lucide-react";

const coreFeatures = [
  {
    icon: Shield,
    title: "Blockchain 2.0",
    description: "A future-proof blockchain secured with lattice-based cryptography, designed to resist attacks from quantum computers.",
    highlights: [
      "Future-ready Layer-1 blockchain secured with post-quantum cryptography (PQC)",
      "Hybrid architecture combining PoS + Proof of Contribution (PoC)",
      "Modular and upgradeable for long-term protocol evolution",
    ],
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Cpu,
    title: "AI-Integrated Protocol",
    description: "On-chain governance aided by AI agents to optimise proposals, predict economic outcomes, and scale decision-making efficiency.",
    highlights: [
      "AI provides proposal analysisSupports governance participants with data-driven decision intelligence",
      "AI has no voting power; final authority remains with token holders",
      "Improves efficiency, transparency, and governance participation",
    ],
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Activity,
    title: "DePIN",
    description: "User-owned energy, data, and communication nodes. Earn LAA for real-world contributions with carbon tracking and ESG alignment.",
    highlights: [
      "User-owned infrastructure for energy, compute, data, and connectivity",
      "Earn LAA for contributionsParticipants operate nodes and earn LAA token rewards",
      "Enables real-world data validation, carbon tracking, and ESG alignment",
    ],
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Building,
    title: "LU1 Shambala",
    description: "Fractional ownership of LU1-shambala, a premium luxury hospital asset enabling investors to gain exposure to high-value real estate through compliant, on-chain",
    highlights: [
      "Fractional ownership of a premium luxury hospitality asset",
      "On-chain compliant real-estate tokenization model",
      "Bridges traditional real estate with blockchain-based ownership",
    ],
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            Core Technology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              Revolutionary
            </span>{" "}
            Technology Pillars
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Four groundbreaking innovations converging to create the most advanced 
            sustainable blockchain ecosystem in the world.
          </p>
        </motion.div>

        {/* Features Single Line - Horizontal Scroll */}
        <div className="relative">
          {/* Scroll Hint - Mobile Only */}
          <div className="flex items-center justify-center gap-2 mb-4 lg:hidden">
            <div className="w-8 h-1 rounded-full bg-[#FF6B00]/30" />
            <span className="text-xs text-muted-foreground">Swipe to explore</span>
            <div className="w-8 h-1 rounded-full bg-[#FF6B00]/30" />
          </div>

          <div className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory touch-pan-x">
            {coreFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-72 sm:w-80 snap-center"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-full p-6 sm:p-8 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-[#FF6B00]/30 transition-all duration-300 flex flex-col touch-manipulation">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 sm:mb-6 shadow-lg shadow-[#FF6B00]/20 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-[#FF6B00] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 sm:mb-6 flex-grow">
                    {feature.description}
                  </p>
                  <div className="space-y-2 border-t border-border/50 pt-4">
                    {feature.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6B00] mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Scroll Indicator Dots - Mobile Only */}
          <div className="flex justify-center gap-2 mt-4 lg:hidden">
            {coreFeatures.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-[#FF6B00]/30"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
