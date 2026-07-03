import { motion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";

const cryptoData = [
  { 
    symbol: "LAA", 
    name: "Lahara", 
    price: "$0.077", 
    change: "+18.52%", 
    isUp: true,
    logo: "https://cdn.hercules.app/file_31gi3A7KA3pMU4AQODkl9zO8",
    gradient: "from-[#FF6B00] to-[#FF9A3C]",
    isPresale: true
  },
  { 
    symbol: "BNB", 
    name: "BNB", 
    price: "$812.40", 
    change: "+0.97%", 
    isUp: true,
    icon: "BNB",
    gradient: "from-yellow-400 to-yellow-600"
  },
  { 
    symbol: "SOL", 
    name: "Solana", 
    price: "$198.32", 
    change: "-0.94%", 
    isUp: false,
    icon: "◎",
    gradient: "from-purple-400 to-purple-600"
  },
  { 
    symbol: "BTC", 
    name: "Bitcoin", 
    price: "$97,842.50", 
    change: "+2.48%", 
    isUp: true,
    icon: "₿",
    gradient: "from-orange-400 to-orange-600"
  },
  { 
    symbol: "ETH", 
    name: "Ethereum", 
    price: "$3,421.80", 
    change: "+1.92%", 
    isUp: true,
    icon: "Ξ",
    gradient: "from-blue-400 to-blue-600"
  },
];

export default function CryptoPriceTicker() {
  // Duplicate the array for seamless infinite scroll
  const duplicatedData = [...cryptoData, ...cryptoData, ...cryptoData];

  return (
    <section className="py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative backdrop-blur-xl bg-gradient-to-r from-card/80 via-card/60 to-card/80 border border-[#FF6B00]/20 rounded-2xl p-6 overflow-hidden shadow-lg shadow-[#FF6B00]/10">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FF6B00]/10 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#FF9A3C]/10 to-transparent rounded-tr-full" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] bg-clip-text text-transparent">Live Prices</span>
            </div>
            
            <div className="relative overflow-hidden rounded-xl">
              <motion.div
                animate={{ x: [0, -1280] }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex gap-4"
              >
                {duplicatedData.map((crypto, index) => (
                  <div
                    key={`${crypto.symbol}-${index}`}
                    className={`relative flex-shrink-0 min-w-[220px] p-5 rounded-xl backdrop-blur-md border transition-all group ${
                      crypto.isPresale 
                        ? "bg-gradient-to-br from-[#FF6B00]/20 to-[#FF9A3C]/20 border-[#FF6B00] shadow-lg shadow-[#FF6B00]/20" 
                        : "bg-card/50 border-border/50 hover:border-[#FF6B00]/40"
                    }`}
                  >
                    {crypto.isPresale && (
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-[#FF6B00] to-[#FF9A3C] text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                        PRESALE
                      </div>
                    )}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br ${crypto.gradient} shadow-lg group-hover:scale-110 transition-transform`}
                        >
                          {crypto.logo ? (
                            <img 
                              src={crypto.logo} 
                              alt={crypto.name} 
                              className="w-7 h-7 object-contain"
                            />
                          ) : (
                            <span className="text-lg">{crypto.icon}</span>
                          )}
                        </div>
                        <div>
                          <div className={`font-bold ${crypto.isPresale ? "text-[#FF6B00]" : "text-foreground"}`}>
                            {crypto.symbol}
                          </div>
                          <div className="text-xs text-muted-foreground">{crypto.name}</div>
                        </div>
                      </div>
                      {crypto.isUp ? (
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-end justify-between mt-4">
                      <span className={`text-xl font-bold ${crypto.isPresale ? "text-[#FF6B00]" : "text-foreground"}`}>
                        {crypto.price}
                      </span>
                      <span
                        className={`text-sm font-semibold px-2 py-1 rounded-lg ${
                          crypto.isUp 
                            ? "text-green-500 bg-green-500/10" 
                            : "text-red-500 bg-red-500/10"
                        }`}
                      >
                        {crypto.change}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
