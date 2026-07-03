import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Layers,
  Cpu,
  Radio,
  Building,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const ecosystemComponents = [
  {
    icon: Layers,
    title: "Blockchain 2.0",
    description: "Security & truth layer",
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Cpu,
    title: "AI Layer",
    description: "Intelligence & prediction",
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Radio,
    title: "DePIN",
    description: "Physical infrastructure backbone",
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
  {
    icon: Building,
    title: "Luxury Hotels",
    description: "Real-world economic engine",
    color: "from-[#FF6B00] to-[#FF9A3C]",
  },
];

const circularValueSteps = [
  "User books a hotel using LAA",
  "Transaction recorded on blockchain",
  "Energy & data tracked via DePIN",
  "AI optimises operations",
  "DAO votes on improvements",
];

const partners = [
  {
    name: "blocksafu",
    type: "Security Audit",
    description: "Smart contract security verification",
    logo: "https://blocksafu.com/images/logo.png",
  },
  {
    name: "BitBond",
    type: "DeFi Partner",
    description: "Decentralized finance infrastructure",
    logo: "https://bitbond.com/wp-content/uploads/2022/05/bitbond-logo.svg",
  },
  {
    name: "BSC Network",
    type: "Blockchain",
    description: "Binance Smart Chain infrastructure",
    logo: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
  },
  {
    name: "Trust Wallet",
    type: "Wallet Partner",
    description: "Secure multi-chain crypto wallet",
    logo: "https://trustwallet.com/assets/images/media/assets/TWT.png",
  },
  {
    name: "MetaMask",
    type: "Wallet Partner",
    description: "Leading Web3 wallet and gateway",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg",
  },
  {
    name: "CoinGecko",
    type: "Data Partner",
    description: "Market data and analytics",
    logo: "https://static.coingecko.com/s/coingecko-logo-8903d34ce19ca4be1c81f0db30e924154750d208683fad7ae6f2ce06c76d0a56.png",
  },
  {
    name: "DappRadar",
    type: "Analytics",
    description: "DApp tracking and metrics",
    logo: "https://cdn.brandfetch.io/idR_dZZaH2/w/472/h/472/idDQP_LpQ9.png?c=1bxid64Mup7aczewSAYMX&t=1768222455585",
  },
  {
    name: "BINANCE",
    type: "Exchange Listing",
    description: "Major exchange listing partner",
    logo: "https://cryptologos.cc/logos/binance-coin-bnb-logo.png",
  },
];

const ecosystemStats = [
  { label: "Ecosystem Components", value: "4", suffix: "" },
  { label: "Partner Networks", value: "15", suffix: "+" },
  { label: "Countries Targeted", value: "50", suffix: "+" },
  { label: "Community Members", value: "50K", suffix: "+" },
];

export default function EcosystemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ecosystem" className="py-24 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            The LAHARA{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            LAHARA operates as a living system built on a continuous loop:
          </p>
          <div className="inline-flex items-center gap-3 text-xl lg:text-2xl font-bold">
            <span className="text-[#FF6B00]">Data</span>
            <ArrowRight className="w-6 h-6 text-muted-foreground" />
            <span className="text-[#FF6B00]">Value</span>
            <ArrowRight className="w-6 h-6 text-muted-foreground" />
            <span className="text-[#FF6B00]">Governance</span>
          </div>
        </motion.div>

        {/* Ecosystem Components */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-10">Ecosystem Components</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemComponents.map((component, index) => (
              <motion.div
                key={component.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-[#FF6B00]/30 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${component.color} flex items-center justify-center mb-4 shadow-lg shadow-[#FF6B00]/20`}
                >
                  <component.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{component.title}</h4>
                <p className="text-sm text-muted-foreground">{component.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Circular Value Example */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/5 via-transparent to-[#FF6B00]/5 rounded-3xl" />
          <div className="relative p-8 lg:p-12 rounded-3xl bg-card/40 backdrop-blur-sm border border-border">
            <h3 className="text-2xl font-bold text-center mb-8">Circular Value Example</h3>
            <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
              This loop creates a self-improving decentralised economy where every transaction 
              adds value back into the system.
            </p>
            <div className="grid md:grid-cols-5 gap-4">
              {circularValueSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="relative"
                >
                  <div className="p-4 rounded-xl bg-card border border-border text-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF9A3C] flex items-center justify-center mx-auto mb-3 text-black font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm text-foreground">{step}</p>
                  </div>
                  {index < circularValueSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C]" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Ecosystem Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {ecosystemStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border text-center"
            >
              <div className="text-3xl lg:text-4xl font-bold text-[#FF6B00] mb-1">
                {stat.value}
                <span className="text-xl">{stat.suffix}</span>
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Strategic <span className="text-[#FF6B00]">Partners</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Backed by industry-leading partners in security, infrastructure, and blockchain technology.
            </p>
          </div>

          {/* Horizontal Scrolling Partners */}
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {partners.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="group flex-shrink-0 w-[320px]"
                >
                  <div className="p-5 rounded-xl bg-card/60 backdrop-blur-sm border border-border hover:border-[#FF6B00]/30 transition-all duration-300 h-full">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF9A3C]/20 flex items-center justify-center shrink-0 overflow-hidden p-1.5 group-hover:from-[#FF6B00]/30 group-hover:to-[#FF9A3C]/30 transition-colors">
                        <img 
                          src={partner.logo} 
                          alt={`${partner.name} logo`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = '<span class="text-xs font-bold text-[#FF6B00]">LOGO</span>';
                            }
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{partner.name}</h4>
                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-xs text-[#FF6B00] font-medium">{partner.type}</span>
                        <p className="text-sm text-muted-foreground mt-1">{partner.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Scroll indicator gradient */}
            <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-[#FF6B00]/10 to-transparent border border-[#FF6B00]/20">
            <div className="text-left">
              <h4 className="font-semibold text-foreground mb-1">Become a Partner</h4>
              <p className="text-sm text-muted-foreground">
                Join our growing network of partners and collaborators.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] text-black font-semibold hover:shadow-lg hover:shadow-[#FF6B00]/20 transition-all duration-300 group shrink-0"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
