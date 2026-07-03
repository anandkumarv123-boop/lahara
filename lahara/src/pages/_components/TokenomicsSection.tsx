import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Coins, Lock, Users, Rocket, Building2, Zap, Landmark, Handshake, TrendingUp } from "lucide-react";

const tokenDistribution = [
  { name: "Ecosystem & Infrastructure", value: 30, color: "#FF6B00" },
  { name: "Public Sale & Community", value: 20, color: "#FF9A3C" },
  { name: "Staking & DePIN Incentives", value: 18, color: "#CC4E00" },
  { name: "Team & Contributors", value: 12, color: "#8b6914" },
  { name: "Treasury & DAO", value: 10, color: "#E06000" },
  { name: "Strategic Partners", value: 5, color: "#FF9A3C" },
  { name: "Liquidity & Stability", value: 5, color: "#9a7520" },
];

const tokenStats = [
  { label: "Total Supply", value: "3B", suffix: "LAA (Fixed)" },
  { label: "Initial Price", value: "$0.1", suffix: "USD" },
  { label: "Network", value: "BSC", suffix: "BEP-20" },
  { label: "Supply Model", value: "Deflationary", suffix: "Burn Mechanism" },
];

const allocationDetails = [
  {
    icon: Building2,
    title: "Ecosystem & Infrastructure Growth",
    percentage: "30%",
    tokens: "900M",
    description: "DePIN expansion, AI marketplace development, offline AI devices, and real-world infrastructure scaling",
    vesting: "Locked & released based on milestones",
  },
  {
    icon: Rocket,
    title: "Public Sale & Community",
    percentage: "20%",
    tokens: "600M",
    description: "Seed, private & public sale, community initiatives, and early adopters. Ensures fair distribution.",
    vesting: "Fair distribution to prevent centralization",
  },
  {
    icon: Zap,
    title: "Staking, Rewards & DePIN Incentives",
    percentage: "18%",
    tokens: "540M",
    description: "Proof-of-Contribution rewards, node operators, long-term staking incentives. Rewards real work, not speculation.",
    vesting: "Released through staking & node rewards",
  },
  {
    icon: Users,
    title: "Team & Core Contributors",
    percentage: "12%",
    tokens: "360M",
    description: "Founders, developers, AI engineers, advisors & researchers",
    vesting: "36-48 months (No sudden unlock risk)",
  },
  {
    icon: Landmark,
    title: "Treasury & DAO Governance",
    percentage: "10%",
    tokens: "300M",
    description: "Controlled fully by DAO. Grants, audits, ecosystem funding, and emergency reserves.",
    vesting: "Community-governed only",
  },
  {
    icon: Handshake,
    title: "Strategic Partners & Institutions",
    percentage: "5%",
    tokens: "150M",
    description: "Government, ESG, infrastructure partners. Long-term alignment only.",
    vesting: "Vesting + lock-ups applied",
  },
  {
    icon: Lock,
    title: "Liquidity & Market Stability",
    percentage: "5%",
    tokens: "150M",
    description: "Exchange liquidity, price stability mechanisms, buyback & burn support",
    vesting: "Deployed for market stability",
  },
];

export default function TokenomicsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tokenomics" className="py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            Token Economics
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Futuristic{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              Tokenomics
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            3 Billion fixed supply with deflationary burn mechanisms. No inflation. No hidden minting. 
            Long-term value protected through real-world revenue, staking locks, and token burns.
          </p>
        </motion.div>

        {/* Stats Row - Futuristic Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {tokenStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/20 to-[#FF9A3C]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-[#FF6B00]/30 text-center overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#FF6B00]/10 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-[#FF9A3C]/10 to-transparent rounded-tr-full" />
                <div className="relative z-10">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#FF6B00] via-[#FF9A3C] to-[#FF6B00] bg-clip-text text-transparent animate-shimmer">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#FF6B00] font-semibold mt-2">{stat.suffix}</div>
                  <div className="text-sm text-foreground/80 mt-3 font-medium">{stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Chart and Distribution - Futuristic Design */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Pie Chart - Enhanced */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/10 via-transparent to-[#FF9A3C]/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-xl border border-[#FF6B00]/30 overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#FF6B00]/20 to-transparent rounded-br-full" />
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#FF9A3C]/20 to-transparent rounded-tl-full" />
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                  <h3 className="text-xl font-bold text-center bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
                    Token Distribution
                  </h3>
                  <div className="w-2 h-2 rounded-full bg-[#FF9A3C] animate-pulse" />
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={tokenDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={120}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {tokenDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(18, 18, 28, 0.95)",
                          border: "1px solid rgba(212, 166, 54, 0.5)",
                          borderRadius: "16px",
                          padding: "16px",
                          boxShadow: "0 8px 32px rgba(212, 166, 54, 0.2)",
                        }}
                        itemStyle={{ color: "#FF9A3C", fontWeight: "600" }}
                        formatter={(value: number) => [`${value}%`, "Allocation"]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Legend - Enhanced */}
                <div className="grid grid-cols-1 gap-2 mt-6">
                  {tokenDistribution.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + idx * 0.05 }}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-[#FF6B00]/5 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-md shadow-lg"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-foreground/90 font-medium">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#FF6B00]">{item.value}%</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Allocation Details - Futuristic Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {allocationDetails.slice(0, 4).map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/0 via-[#FF6B00]/10 to-[#FF9A3C]/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-5 rounded-xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-[#FF6B00]/20 group-hover:border-[#FF6B00]/50 transition-all overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#FF6B00]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FF6B00]/30 group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-black" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-foreground group-hover:text-[#FF6B00] transition-colors">{item.title}</h4>
                        <div className="text-right">
                          <div className="text-[#FF6B00] font-bold text-lg">{item.percentage}</div>
                          <div className="text-xs text-muted-foreground font-semibold">{item.tokens}</div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.description}</p>
                      <div className="inline-flex items-center gap-2 text-xs text-[#FF6B00] bg-gradient-to-r from-[#FF6B00]/10 to-[#FF9A3C]/10 px-3 py-1.5 rounded-full border border-[#FF6B00]/20">
                        <Lock className="w-3 h-3" />
                        {item.vesting}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Remaining Allocations - Futuristic Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-4"
        >
          {allocationDetails.slice(4).map((item, index) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/10 to-[#FF9A3C]/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-5 rounded-xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-[#FF6B00]/20 group-hover:border-[#FF6B00]/50 transition-all overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#FF6B00]/10 to-transparent rounded-bl-full" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center shadow-lg shadow-[#FF6B00]/30">
                      <item.icon className="w-6 h-6 text-black" />
                    </div>
                    <div className="text-right">
                      <div className="text-[#FF6B00] font-bold text-xl">{item.percentage}</div>
                      <div className="text-xs text-muted-foreground font-semibold">{item.tokens}</div>
                    </div>
                  </div>
                  <h4 className="font-bold text-foreground mb-2 group-hover:text-[#FF6B00] transition-colors">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.description}</p>
                  <div className="inline-flex items-center gap-2 text-xs text-[#FF6B00] bg-gradient-to-r from-[#FF6B00]/10 to-[#FF9A3C]/10 px-3 py-1.5 rounded-full border border-[#FF6B00]/20">
                    <Lock className="w-3 h-3" />
                    {item.vesting}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Deflationary Mechanisms & Utility - Futuristic Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          {/* Deflationary Mechanisms */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/20 to-[#FF9A3C]/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-xl border border-[#FF6B00]/40 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#FF6B00]/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-[#FF9A3C]/20 to-transparent rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center shadow-lg shadow-[#FF6B00]/40">
                    <TrendingUp className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
                    Deflationary Mechanisms
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Token burns from ecosystem revenue",
                    "Hotel revenue buybacks",
                    "AI & data marketplace fee burns",
                    "Long-term staking locks",
                    "Supply pressure reduction over time",
                    "Automatic gas-fee burns from core protocol",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 1 + index * 0.1 }}
                      className="flex items-start gap-3 text-sm group/item"
                    >
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#FF6B00]/20 to-[#FF9A3C]/20 border border-[#FF6B00]/30 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                        <div className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                      </div>
                      <span className="text-foreground/90 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                {/* <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#FF6B00]/10 to-[#FF9A3C]/10 border border-[#FF6B00]/20">
                  <p className="text-sm text-[#FF6B00] font-semibold italic">
                    As ecosystem usage grows, circulating supply decreases.
                  </p>
                </div> */}
              </div>
            </div>
          </motion.div>

          {/* LAA Utility */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF9A3C]/20 to-[#FF6B00]/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-xl border border-[#FF9A3C]/40 overflow-hidden">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-[#FF9A3C]/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tr from-[#FF6B00]/20 to-transparent rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF9A3C] to-[#FF6B00] flex items-center justify-center shadow-lg shadow-[#FF9A3C]/40">
                    <Coins className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-[#FF9A3C] to-[#FF6B00] bg-clip-text text-transparent">
                    LAA Utility
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Governance voting (DAO)",
                    "DePIN node rewards",
                    "AI services & data marketplace",
                    "Luxury hotel bookings & ownership",
                    "Cross-chain transactions",
                    "Sustainability & carbon credits",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 1 + index * 0.1 }}
                      className="flex items-start gap-3 text-sm group/item"
                    >
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#FF9A3C]/20 to-[#FF6B00]/20 border border-[#FF9A3C]/30 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                        <div className="w-2 h-2 rounded-full bg-[#FF9A3C]" />
                      </div>
                      <span className="text-foreground/90 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
