/**
 * LAHARA - LAA TOKEN PRESALE MOCK DATA LAYER
 * 
 * DESIGN ONLY: All dynamic counters, states, and figures flow from this file.
 * To integrate with real blockchain networks (e.g., Ethereum / EVM), replace these constants
 * and add actual hooks using wagmi/viem or Web3 providers.
 */

// --- 1. PRESALE LIVE STATS ---

// TODO: Wire real token contract info / blockchain queries here
export const PRESALE_CONFIG = {
  stageName: "Stage 3: Validator Synthesis",
  tokenSymbol: "LAA",
  
  // Prices in USD
  laaPriceUsd: 0.10,
  nextStagePriceUsd: 0.13,
  
  // Progress metrics (tabular monospaced display)
  raisedUsd: 324800,
  hardCapUsd: 500000,
  holders: 1842,
  tokensSold: 3248000,
  
  // Purchase boundaries
  minPurchaseUsd: 100,
  maxPurchaseUsd: 5000,
  
  // Exchange rates for mock calculations (mocked to current market rates)
  // TODO: Wire actual price feed oracle (e.g., Chainlink) here
  exchangeRates: {
    BNB: 580.45,
    USDT: 1.0,
    USDC: 1.0,
  },
  
  // Target time (dynamically set to 6 days, 4 hours, 12 minutes in future)
  // TODO: Wire actual smart contract event timestamp here
  stageEndTimestamp: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000 + 12 * 60 * 1000).toISOString(),
};


// --- 2. NETWORK & SECURITY STATISTICS ---

// Note: Values kept as neutral indicators per copy rules.
// TODO: Replace with real network benchmarks or nodes queries
export const NETWORK_STATS = [
  {
    label: "Signature & KEM Suite",
    value: "Falcon-1024 / ML-KEM-1024",
    description: "NIST post-quantum suite: ML-DSA and Falcon-1024 signatures with ML-KEM-1024 key encapsulation.",
  },
  {
    label: "Target Block Synthesis Time",
    value: "0.8 Seconds",
    description: "Ultra-fast consensus utilizing lattice-hardened validators.",
  },
  {
    label: "Average Network Fee",
    value: "< $0.0001",
    description: "Engineered for high-throughput, low-overhead contract executions.",
  },
  {
    label: "Quantum Resistance Level",
    value: "Category 5 NIST",
    description: "Highest tier security profile defined by National Institute of Standards.",
  },
];


// --- 3. TOKEN ALLOCATION & TOKENOMICS ---

export interface TokenomicsAllocation {
  label: string;
  percentage: number;
  tokens: number;
  description: string;
  color: string; // Tailored HSL/Hex accents matching color palette
}

// TODO: Replace with exact tokenomics distribution numbers from the official whitepaper
export const TOKENOMICS_DATA: TokenomicsAllocation[] = [
  {
    label: "Public Presale",
    percentage: 35,
    tokens: 350000000,
    description: "Allocated across public sale stages to bootstrap native L1 liquidity.",
    color: "#FF6B00", // quantum-fire
  },
  {
    label: "Consensus & Validator Rewards",
    percentage: 30,
    tokens: 300000000,
    description: "Reserved for node operators securing the lattice consensus over 10 years.",
    color: "#FF8C1A", // ember
  },
  {
    label: "Core Development Core",
    percentage: 15,
    tokens: 150000000,
    description: "Locked in a multi-sig smart contract vesting over 48 months for core team.",
    color: "#CC4E00", // core red
  },
  {
    label: "Ecosystem & Research Grants",
    percentage: 10,
    tokens: 100000000,
    description: "Incentives for building post-quantum dApps, libraries, and compiler tooling.",
    color: "#FF9A3C", // amber
  },
  {
    label: "Liquidity Pools & Market Making",
    percentage: 10,
    tokens: 100000000,
    description: "Allocated for DEX and CEX automated market maker pairings upon mainnet launch.",
    color: "#EDE7E0", // Text-neutral / white
  },
];


// --- 4. THE CORE STAGES / ROADMAP ---

export interface RoadmapMilestone {
  stageNumber: string;
  title: string;
  status: "completed" | "active" | "upcoming" | "locked";
  description: string;
  details: string[];
}

// TODO: Wire actual project release dates and specifications
export const ROADMAP_STAGES: RoadmapMilestone[] = [
  {
    stageNumber: "01",
    title: "Lattice Conception & Math Proofs",
    status: "completed",
    description: "Mathematical formulation of the Lahara post-quantum network model.",
    details: [
      "Peer-reviewed proofs published for ML-DSA / ML-KEM / Falcon-1024 security profiles",
      "Drafting of the LAA ledger yellowpaper",
      "Internal simulation of consensus mechanics under 51% quantum attack vectors",
    ],
  },
  {
    stageNumber: "02",
    title: "Presale & Core Setup",
    status: "completed",
    description: "Lahara presale initialization and smart contract deployment.",
    details: [
      "Global LAA token design and presale launch",
      "Auditing of presale token lock contracts by top-tier security firms",
      "Release of the developer sandbox environment for private testing",
    ],
  },
  {
    stageNumber: "03",
    title: "Testnet Core Phase",
    status: "active",
    description: "Open validator recruitment and sandboxed consensus execution.",
    details: [
      "Lahara testnet launch with mock validator stakes",
      "Implementation of quantum-resistant signature libraries in Rust",
      "Developer grants program deployment",
    ],
  },
  {
    stageNumber: "04",
    title: "Quantum Mainnet Synthesis",
    status: "upcoming",
    description: "Network migration, token distribution, and public consensus validation.",
    details: [
      "Native genesis block generation",
      "LAA token bridge and distribution of mainnet assets",
      "Decentralization of validators and activation of lattice-based governance",
    ],
  },
];


// --- 5. FAQ ---

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// TODO: Update with real questions frequently asked by community
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is a post-quantum Layer 1 blockchain?",
    answer: "Traditional blockchains rely on cryptographic systems like RSA or ECDSA, which are theoretically vulnerable to Shor's algorithm executed on quantum computers. Lahara is built on NIST post-quantum standards — ML-DSA, ML-KEM-1024, and Falcon-1024 — which remain mathematically hardened even against future quantum systems.",
  },
  {
    id: "faq-2",
    question: "How do I participate in the LAA token presale?",
    answer: "You can buy LAA tokens using BNB, USDT, or USDC. Connect your wallet using the interface above, select your payment token, enter the amount, and confirm the transaction. The presale smart contracts automatically allocate your LAA, which will be claimable upon mainnet genesis.",
  },
  {
    id: "faq-3",
    question: "When and how will I receive my LAA tokens?",
    answer: "All purchased LAA tokens are locked in secure, audited smart contracts. Upon the synthesis of the Lahara Mainnet (Stage 4), a genesis claim page will go live. You will connect the same wallet used during this presale to claim your native LAA tokens.",
  },
  {
    id: "faq-4",
    question: "Has the Lahara presale codebase been audited?",
    answer: "Yes, the smart contracts governing the presale purchase and token lock schedules have been fully audited. You can read and inspect the security audits and cryptographic specs linked in the resource section at the bottom of the page.",
  },
  {
    id: "faq-5",
    question: "What utility does the LAA token have?",
    answer: "LAA is the native utility asset of the Lahara ecosystem. It is used to pay for transaction gas fees, execute smart contracts, stake in validator nodes to secure the lattice network, and participate in lattice-based consensus voting.",
  },
];
