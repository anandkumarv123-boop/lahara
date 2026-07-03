import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is LAHARA just another crypto project?",
    answer: "No. LAHARA is infrastructure — combining blockchain, AI, real assets, and energy systems. We're building the foundation for a new decentralised economy that connects digital and physical worlds through DePIN networks, luxury hotels, AI services, and quantum-resistant blockchain technology.",
  },
  {
    question: "Why Post-Quantum Cryptography?",
    answer: "Quantum computers will break today's cryptography within the next decade. LAHARA is built with Post-Quantum Cryptography (PQC) from the ground up, ensuring our blockchain remains secure before quantum threats become reality. We're future-proofing the infrastructure, not retrofitting it later.",
  },
  {
    question: "How does LAHARA generate real value?",
    answer: "LAHARA generates value through multiple revenue streams: operational income from luxury hotels and real estate, infrastructure rewards from DePIN nodes, AI marketplace services, data monetisation, and sustainable energy systems. Every transaction feeds back into the ecosystem, creating compound value for token holders.",
  },
  {
    question: "Can normal users participate?",
    answer: "Yes. Anyone can hold LAA tokens, run DePIN nodes to earn infrastructure rewards, vote in DAO governance on ecosystem decisions, or use LAHARA services like booking hotels, accessing AI tools, and participating in the decentralised economy — no technical expertise required.",
  },
  {
    question: "Is LAHARA environmentally sustainable?",
    answer: "Yes. Sustainability is built into the protocol from day one, not added as an afterthought. Our infrastructure includes clean energy nodes, carbon credit integration, sustainable hotel operations, and energy-efficient blockchain architecture designed to minimise environmental impact while maximising real-world utility.",
  },
];

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about Lahara (LAA) and our ecosystem.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-[#FF6B00]/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF6B00] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-muted-foreground mt-4 leading-relaxed">{faq.answer}</p>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-br from-[#FF6B00]/10 to-transparent border border-[#FF6B00]/20"
        >
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Join our community or reach out to our team for more information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] text-black font-semibold hover:opacity-90 transition-opacity"
            >
              Join Community
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-muted border border-border text-foreground font-medium hover:border-[#FF6B00]/30 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
