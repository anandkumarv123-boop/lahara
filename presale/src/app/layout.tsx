import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Lahara — LAA Token Presale",
  description: "Secure your allocation in the post-quantum Layer 1 blockchain. Experience cryptographic lattices engineered for next-generation security.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-body-text flex flex-col font-body selection:bg-quantum-fire selection:text-white">
        {/* Fixed Film-Grain Overlay */}
        <div className="fixed inset-0 bg-grain pointer-events-none opacity-[0.015] z-50" />

        {/* Fixed Bottom-Center Forge-Glow */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[600px] h-[300px] rounded-full bg-radial from-forge/10 via-quantum-fire/2 to-transparent blur-3xl pointer-events-none -z-20 animate-forge-pulse" />

        {children}
      </body>
    </html>
  );
}
