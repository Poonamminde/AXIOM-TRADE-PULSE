import type { Token, SocialMediaLinks, FollowingFollowers } from "@/types/token";

/**
 * Generate mock token data for development
 */
export function generateMockTokens(): Token[] {
  const categories: Array<"new-pairs" | "final-stretch" | "migrated"> = [
    "new-pairs",
    "final-stretch",
    "migrated",
  ];

  const symbols = [
    "BTC", "ETH", "SOL", "BNB", "ADA", "XRP", "DOGE", "MATIC",
    "DOT", "AVAX", "LINK", "UNI", "ATOM", "ETC", "XLM", "ALGO",
    "VET", "FIL", "TRX", "EOS", "AAVE", "MKR", "COMP", "SUSHI",
  ];

  const names = [
    "Bitcoin", "Ethereum", "Solana", "Binance Coin", "Cardano", "Ripple",
    "Dogecoin", "Polygon", "Polkadot", "Avalanche", "Chainlink", "Uniswap",
    "Cosmos", "Ethereum Classic", "Stellar", "Algorand", "VeChain", "Filecoin",
    "Tron", "EOS", "Aave", "Maker", "Compound", "SushiSwap",
  ];

  // Available protocols for random assignment
  const availableProtocols = [
    "Pump",
    "Mayhem",
    "Bonk",
    "Bags",
    "Moonshot",
    "Heaven",
    "Daos.fun",
    "Candle",
    "Sugar",
    "Believe",
    "Jupiter Studio",
    "Moonit",
    "Boop",
    "LaunchLab",
    "Dynamic BC",
  ];

  // Map popular tokens to CoinGecko image URLs
  const tokenImageMap: Record<string, string> = {
    BTC: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
    ETH: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    SOL: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
    BNB: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
    ADA: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
    XRP: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
    DOGE: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
    MATIC: "https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png",
    DOT: "https://assets.coingecko.com/coins/images/12171/large/polkadot.png",
    AVAX: "https://assets.coingecko.com/coins/images/12559/large/avalanche-avax-logo.png",
    LINK: "https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png",
    UNI: "https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png",
    ATOM: "https://assets.coingecko.com/coins/images/1481/large/cosmos_hub.png",
    ETC: "https://assets.coingecko.com/coins/images/453/large/ethereum-classic-logo.png",
    XLM: "https://assets.coingecko.com/coins/images/100/large/Stellar_symbol_black_RGB.png",
    ALGO: "https://assets.coingecko.com/coins/images/4380/large/download.png",
    VET: "https://assets.coingecko.com/coins/images/1167/large/VET_Token_Icon.png",
    FIL: "https://assets.coingecko.com/coins/images/12817/large/filecoin.png",
    TRX: "https://assets.coingecko.com/coins/images/1094/large/tron-logo.png",
    EOS: "https://assets.coingecko.com/coins/images/738/large/eos-eos-logo.png",
    AAVE: "https://assets.coingecko.com/coins/images/12645/large/AAVE.png",
    MKR: "https://assets.coingecko.com/coins/images/1364/large/Mark_Maker.png",
    COMP: "https://assets.coingecko.com/coins/images/10775/large/COMP.png",
    SUSHI: "https://assets.coingecko.com/coins/images/12271/large/512x512_Logo_no_chop.png",
  };

  const now = Date.now();
  const oneDayAgo = now - 24 * 60 * 60 * 1000;

  return Array.from({ length: 50 }, (_, i) => {
    const category = categories[i % categories.length];
    const basePrice = 0.1 + Math.random() * 1000;
    const priceChange = (Math.random() - 0.5) * 40; // -20% to +20%
    const baseSymbol = symbols[i % symbols.length];
    const symbol = baseSymbol + (i > symbols.length ? `-${Math.floor(i / symbols.length)}` : "");

    const holdersCount = Math.floor(Math.random() * 100000);
    const transactionsCount = Math.floor(Math.random() * 50000) + 1000;
    
    // Generate social media links
    const socialMediaLinks: SocialMediaLinks = {
      twitter: `https://twitter.com/${symbol.toLowerCase()}`,
      telegram: `https://t.me/${symbol.toLowerCase()}`,
      discord: `https://discord.gg/${symbol.toLowerCase()}`,
      website: `https://${symbol.toLowerCase()}.io`,
      github: Math.random() > 0.5 ? `https://github.com/${symbol.toLowerCase()}` : undefined,
    };

    const followingFollowers: FollowingFollowers = {
      following: Math.floor(Math.random() * 5000),
      followers: Math.floor(Math.random() * 50000) + 1000,
    };

    // Randomly assign a protocol to each token
    const protocol = availableProtocols[Math.floor(Math.random() * availableProtocols.length)];

    const token: Token = {
      id: `token-${i + 1}`,
      symbol,
      name: names[i % names.length] + (i > names.length ? ` ${Math.floor(i / names.length)}` : ""),
      price: basePrice,
      priceChange24h: priceChange,
      volume24h: Math.random() * 10000000,
      marketCap: basePrice * (1000000 + Math.random() * 9000000),
      liquidity: Math.random() * 5000000,
      holders: holdersCount,
      transactions: transactionsCount,
      globalFeesPaid: Math.random() * 500000,
      virtualCurve: Math.random() * 100,
      ...socialMediaLinks,
      snipersHolding: Math.floor(holdersCount * (0.05 + Math.random() * 0.15)), // 5-20% of holders
      insiderHolding: Math.floor(holdersCount * (0.1 + Math.random() * 0.3)), // 10-40% of holders
      proTraders: Math.floor(Math.random() * 1000) + 50,
      kols: Math.floor(Math.random() * 100) + 5,
      followingFollowers,
      category,
      protocol, // Assign protocol to token
      logoUrl: tokenImageMap[baseSymbol] || `https://ui-avatars.com/api/?name=${encodeURIComponent(baseSymbol)}&background=random&size=128`,
      address: `0x${Math.random().toString(16).substring(2, 42)}`,
      chain: i % 3 === 0 ? "Ethereum" : i % 3 === 1 ? "BSC" : "Solana",
      lastUpdated: now,
    };

    if (category === "new-pairs") {
      token.launchDate = new Date(
        now - Math.random() * 7 * 24 * 60 * 60 * 1000
      ).toISOString();
    } else if (category === "final-stretch") {
      token.finalStretchEndDate = new Date(
        now + Math.random() * 30 * 24 * 60 * 60 * 1000
      ).toISOString();
    } else if (category === "migrated") {
      token.migrationDate = new Date(
        now - Math.random() * 90 * 24 * 60 * 60 * 1000
      ).toISOString();
    }

    return token;
  });
}

