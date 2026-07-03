import { motion } from "motion/react";
import Navbar from "./_components/Navbar.tsx";
import HeroSection from "./_components/HeroSection.tsx";
import CryptoPriceTicker from "./_components/CryptoPriceTicker.tsx";
import AnimatedBackground from "./_components/AnimatedBackground.tsx";
import AboutSection from "./_components/AboutSection.tsx";
import FeaturesSection from "./_components/FeaturesSection.tsx";
import TokenomicsSection from "./_components/TokenomicsSection.tsx";
import RoadmapSection from "./_components/RoadmapSection.tsx";
import EcosystemSection from "./_components/EcosystemSection.tsx";
import FAQSection from "./_components/FAQSection.tsx";
import Footer from "./_components/Footer.tsx";
import AIChatButton from "@/components/ui/ai-chat-button.tsx";
import TeamSection from "./_components/TeamSection.tsx";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <CryptoPriceTicker />
        </motion.div>
        <AboutSection />
        <FeaturesSection />
        <TokenomicsSection />
        <RoadmapSection />
        <EcosystemSection />
        <TeamSection />
        <FAQSection />
        <Footer />
      </div>
      <AIChatButton />
    </div>
  );
}
