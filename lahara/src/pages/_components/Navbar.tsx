import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button.tsx";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "Tokenomics", href: "#tokenomics" },
  { name: "Roadmap", href: "#roadmap" },
  { name: "Ecosystem", href: "#ecosystem" },
  { name: "Team", href: "#team" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="backdrop-blur-xl bg-card/80 border border-border rounded-2xl px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src="https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8" 
                  alt="Lahara Logo" 
                  className="w-10 h-10 object-contain"
                />
                <div className="absolute inset-0 bg-[#FF6B00] rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent tracking-wider">
                LAHARA
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
<a
  href="/laa-whitepaper.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button variant="ghost" size="sm" className="text-muted-foreground">
    Whitepaper
  </Button>
</a>
<a
  href="https://presale.lahara.io/"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="sm"
    className="bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] hover:opacity-90 text-black font-semibold shadow-lg shadow-[#FF6B00]/25"
  >
    Join the presale
  </Button>
</a>

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-foreground"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pt-4 border-t border-border"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="ghost" className="w-full justify-start">
                    Whitepaper
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] text-black font-semibold">
                    Join the presale
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
