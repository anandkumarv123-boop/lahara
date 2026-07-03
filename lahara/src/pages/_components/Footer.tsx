import { Twitter, Send, MessageCircle, Mail } from "lucide-react";

const footerLinks = {
  product: [
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Tokenomics", href: "#tokenomics" },
    { name: "Roadmap", href: "#roadmap" },
    { name: "Ecosystem", href: "#ecosystem" },
  ],
  resources: [
    { name: "Whitepaper", href: "#" },
    { name: "Company Registration", href: "#" },
    // { name: "Brand Assets", href: "#" },
    { name: "Blocksafe Certificate", href: "#" },
    // { name: "FAQ", href: "#faq" },
  ],
  community: [
    { name: "Twitter", href: "https://x.com/Laharatoken" },
    { name: "Telegram", href: "https://t.me/Laharattoken" },
    { name: "Discord", href: "https://www.discord.gg/VE5w9xg2" },
    // { name: "Medium", href: "#" },
    { name: "Reddit", href: "https://www.reddit.com/r/Lahara" },
  ],
  legal: [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    // { name: "Cookie Policy", href: "#" },
    // { name: "Disclaimer", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "https://x.com/Laharatoken", label: "Twitter" },
  { icon: Send, href: "https://t.me/Laharattoken", label: "Telegram" },
  { icon: MessageCircle, href: "https://discord.com/invite/VE5w9xg2", label: "Discord" },
  { icon: Mail, href: "info@lahara.io", label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8" 
                alt="Lahara Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">
                LAHARA
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              A transformative BEP-20 token revolutionizing finance, hospitality, 
              and clean energy through blockchain technology.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-muted/50 hover:bg-[#FF6B00]/20 flex items-center justify-center transition-colors group"
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-[#FF6B00] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#FF6B00] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#FF6B00] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Community</h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#FF6B00] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#FF6B00] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Lahara. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground">
              Built on{" "}
              <span className="text-[#FF6B00] font-medium">Binance Smart Chain</span>
            </span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-xl bg-muted/30 border border-border">
          {/* <p className="text-xs text-muted-foreground text-center leading-relaxed">
            <strong className="text-foreground">Disclaimer:</strong> Cryptocurrency investments 
            carry risk. Please do your own research before investing. LAA tokens are utility tokens 
            and should not be considered as securities or investment contracts. This website does 
            not constitute financial advice.
          </p> */}
        </div>
      </div>
    </footer>
  );
}
