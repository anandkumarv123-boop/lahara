import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Check, Clock, ArrowRight } from "lucide-react";

const roadmapPhases = [
  {
    phase: "Phase 1",
    title: "Foundation",
    period: "2025–2026",
    status: "in-progress",
    milestones: [
      "Blockchain 2.0 architecture",
      "PQC integration",
      "DAO framework launch",
      "DePIN pilot nodes",
      "AI core development",
    ],
  },
  {
    phase: "Phase 2",
    title: "Infrastructure",
    period: "2026–2028",
    status: "upcoming",
    milestones: [
      "DePIN global expansion",
      "AI marketplace launch",
      "Smart energy & data nodes",
      "Luxury hotel construction phase",
    ],
  },
  {
    phase: "Phase 3",
    title: "Real-World Activation",
    period: "2029",
    status: "upcoming",
    milestones: [
      "Luxury hotel operational launch",
      "Tokenised real estate revenue live",
      "Offline AI device deployment",
    ],
  },
  {
    phase: "Phase 4",
    title: "Global Network",
    period: "2030+",
    status: "upcoming",
    milestones: [
      "Multi-country infrastructure network",
      "Cross-chain AI services",
      "Intelligent decentralised economy at scale",
    ],
  },
];

export default function RoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="roadmap" className="py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            Development Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            LAHARA{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              Roadmap
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A strategic path from 2025 to 2030 and beyond, building the 
            infrastructure for an intelligent decentralised economy.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6B00] via-[#FF6B00]/50 to-transparent" />

          {/* Timeline Items */}
          <div className="space-y-8 lg:space-y-0">
            {roadmapPhases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative lg:flex lg:items-start ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className={`lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"}`}>
                  <div
                    className={`p-6 rounded-2xl bg-card/60 backdrop-blur-sm border transition-all duration-300 ${
                      phase.status === "completed"
                        ? "border-[#FF6B00]/50"
                        : phase.status === "in-progress"
                        ? "border-[#FF6B00] shadow-lg shadow-[#FF6B00]/10"
                        : "border-border hover:border-[#FF6B00]/30"
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-[#FF6B00] text-sm font-medium">{phase.phase}</span>
                        <h3 className="text-xl font-bold text-foreground">{phase.title}</h3>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
                          phase.status === "completed"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : phase.status === "in-progress"
                            ? "bg-[#FF6B00]/20 text-[#FF6B00]"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {phase.status === "completed" ? (
                          <Check className="w-3 h-3" />
                        ) : phase.status === "in-progress" ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <Clock className="w-3 h-3" />
                          </motion.div>
                        ) : (
                          <ArrowRight className="w-3 h-3" />
                        )}
                        {phase.status === "completed"
                          ? "Completed"
                          : phase.status === "in-progress"
                          ? "In Progress"
                          : "Upcoming"}
                      </div>
                    </div>

                    {/* Period */}
                    <div className="text-sm text-muted-foreground mb-4">{phase.period}</div>

                    {/* Milestones */}
                    <ul className="space-y-2">
                      {phase.milestones.map((milestone, mIndex) => (
                        <li key={mIndex} className="flex items-start gap-2 text-sm">
                          <div
                            className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                              phase.status === "completed"
                                ? "bg-emerald-400"
                                : phase.status === "in-progress"
                                ? "bg-[#FF6B00]"
                                : "bg-muted-foreground/50"
                            }`}
                          />
                          <span
                            className={
                              phase.status === "upcoming"
                                ? "text-muted-foreground"
                                : "text-foreground/90"
                            }
                          >
                            {milestone}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Node - Desktop */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                      phase.status === "completed"
                        ? "bg-emerald-500 border-emerald-400/30"
                        : phase.status === "in-progress"
                        ? "bg-[#FF6B00] border-[#FF6B00]/30"
                        : "bg-muted border-border"
                    }`}
                  >
                    {phase.status === "completed" ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : phase.status === "in-progress" ? (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-white"
                      />
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-muted-foreground/50" />
                    )}
                  </motion.div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Want to stay updated on our progress?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] text-black font-semibold hover:opacity-90 transition-opacity"
            >
              Join Community
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/laa-whitepaper.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-muted border border-border text-foreground font-medium hover:border-[#FF6B00]/30 transition-colors"
            >
              Read Whitepaper
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
