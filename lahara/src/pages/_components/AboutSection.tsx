import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Target, Compass, ShieldCheck, Sparkles, Zap, Users } from "lucide-react";

const whyPoints = [
  {
    icon: ShieldCheck,
    text: "Most current blockchains are not quantum-safe",
  },
  {
    icon: Sparkles,
    text: "Most crypto lacks real-world utility",
  },
  {
    icon: Zap,
    text: "Infrastructure is centralised and inefficient",
  },
  {
    icon: Users,
    text: "AI is powerful but not community-owned",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            About LAHARA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              LAHARA
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            LAHARA is a next-generation decentralised ecosystem designed to bridge blockchain, 
            artificial intelligence, decentralised physical infrastructure, and real-world assets 
            into one unified economy.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mt-4 leading-relaxed">
            Unlike traditional crypto projects focused on speculation, LAHARA is built as{" "}
            <span className="text-[#FF6B00] font-semibold">infrastructure</span> — powering 
            real hotels, energy systems, data networks, and AI-driven governance.
          </p>
        </motion.div>

        {/* Vision & Mission - Redesigned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/10 via-transparent to-[#FF6B00]/10 rounded-3xl blur-2xl" />
          <div className="relative p-10 lg:p-14 rounded-3xl bg-card/50 backdrop-blur-sm border border-[#FF6B00]/30">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Vision */}
              <div className="flex-1 flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center shadow-xl shadow-[#FF6B00]/30 shrink-0">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">Vision</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    To create a borderless, intelligent, and sustainable decentralised civilisation 
                    where people own infrastructure, data, and value — not corporations.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-px h-32 bg-gradient-to-b from-transparent via-[#FF6B00]/50 to-transparent" />

              {/* Mission */}
              <div className="flex-1 flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center shadow-xl shadow-[#FF6B00]/30 shrink-0">
                  <Compass className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">Mission</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    To build a post-quantum secure, AI-assisted decentralised economy that transforms 
                    how the physical and digital worlds interact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why LAHARA Exists */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/5 via-transparent to-[#FF6B00]/5 rounded-3xl" />
          <div className="relative p-8 lg:p-12 rounded-3xl bg-card/40 backdrop-blur-sm border border-border">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Why <span className="text-[#FF6B00]">LAHARA</span>
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {whyPoints.map((point, index) => (
                <motion.div
                  key={point.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-muted/30 border border-border hover:border-[#FF6B00]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center shrink-0">
                    <point.icon className="w-5 h-5 text-[#FF6B00]" />
                  </div>
                  <p className="text-foreground font-medium pt-1.5">{point.text}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-center"
            >
              <p className="text-xl font-bold text-foreground">
                LAHARA solves{" "}
                <span className="text-[#FF6B00]">all four</span> — together.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
