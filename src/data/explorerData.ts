/**
 * Explorer Data Structure
 *
 * Home Page Structure:
 * - appList: Categories with routes
 * - trendingTopics: Featured topics/tokens
 *
 * Category Pages Structure:
 * - All Apps: Categorized by topics (DeFi, GameFi, etc.)
 * - Specific Pages (GameFi, Betting, etc.): Simple app lists
 * - Trending Tokens: Token listings
 */

export interface App {
  imageURL: string;
  name: string;
  url: string;
  description: string;
}

export interface TrendingTopic {
  imageURL: string;
  topicName: string;
  description: string;
}

export interface CategoryLink {
  name: string;
  route: string;
}

export interface HomePageData {
  appList: CategoryLink[];
  trendingTopics: TrendingTopic[];
}

export interface AllAppsData {
  [category: string]: App[];
}

export interface CategoryPageData {
  appList: App[];
}

// ============================================
// DEMO DATA FOR TESTING
// ============================================

// Home Page Data
export const homePageData: HomePageData = {
  appList: [
    { name: "All Apps", route: "/all" },
    { name: "DeFi", route: "/defi" },
    { name: "GameFi", route: "/gamefi" },
    { name: "Betting", route: "/betting" },
    { name: "Trending Tokens", route: "/trending" },
    { name: "Add New", route: "/addnew" },
  ],
  trendingTopics: [
    {
      imageURL: "https://via.placeholder.com/80/4A90E2/FFFFFF?text=MNT",
      topicName: "Mantle Network",
      description: "High-performance Ethereum L2 scaling solution",
    },
    {
      imageURL: "https://via.placeholder.com/80/50E3C2/FFFFFF?text=LEND",
      topicName: "Lendle Finance",
      description: "Decentralized lending protocol on Mantle",
    },
    {
      imageURL: "https://via.placeholder.com/80/F5A623/FFFFFF?text=WMNT",
      topicName: "Wrapped MNT",
      description: "Wrapped version of Mantle token for DeFi",
    },
  ],
};

// All Apps Data (Categorized)
export const allAppsData: AllAppsData = {
  "Trading Must Haves": [
    {
      imageURL: "https://via.placeholder.com/60/7B61FF/FFFFFF?text=1inch",
      name: "1inch",
      url: "https://app.1inch.io",
      description: "DEX aggregator for best swap rates",
    },
    {
      imageURL: "https://via.placeholder.com/60/E91E63/FFFFFF?text=Sushi",
      name: "SushiSwap",
      url: "https://www.sushi.com",
      description: "Community-driven DEX platform",
    },
    {
      imageURL: "https://via.placeholder.com/60/FF6482/FFFFFF?text=Uni",
      name: "Uniswap",
      url: "https://app.uniswap.org",
      description: "Leading decentralized exchange",
    },
  ],
  "Games for Fun": [
    {
      imageURL: "https://via.placeholder.com/60/9C27B0/FFFFFF?text=Axie",
      name: "Axie Infinity",
      url: "https://axieinfinity.com",
      description: "Play-to-earn monster battling game",
    },
    {
      imageURL: "https://via.placeholder.com/60/3F51B5/FFFFFF?text=Gods",
      name: "Gods Unchained",
      url: "https://godsunchained.com",
      description: "Free-to-play tactical card game",
    },
    {
      imageURL: "https://via.placeholder.com/60/00BCD4/FFFFFF?text=Sand",
      name: "The Sandbox",
      url: "https://www.sandbox.game",
      description: "Metaverse gaming platform",
    },
  ],
  "Sports Bet": [
    {
      imageURL: "https://via.placeholder.com/60/FF5722/FFFFFF?text=Poly",
      name: "Polymarket",
      url: "https://polymarket.com",
      description: "Decentralized prediction markets",
    },
    {
      imageURL: "https://via.placeholder.com/60/795548/FFFFFF?text=Aug",
      name: "Augur",
      url: "https://augur.net",
      description: "Prediction market protocol",
    },
  ],
};

// DeFi Apps Data
export const defiAppsData: CategoryPageData = {
  appList: [
    {
      imageURL: "https://via.placeholder.com/60/00C853/FFFFFF?text=Aave",
      name: "Aave",
      url: "https://app.aave.com",
      description: "Leading decentralized lending protocol",
    },
    {
      imageURL: "https://via.placeholder.com/60/2979FF/FFFFFF?text=Comp",
      name: "Compound",
      url: "https://app.compound.finance",
      description: "Autonomous interest rate protocol",
    },
    {
      imageURL: "https://via.placeholder.com/60/00E676/FFFFFF?text=Curve",
      name: "Curve Finance",
      url: "https://curve.fi",
      description: "Stablecoin-focused DEX",
    },
    {
      imageURL: "https://via.placeholder.com/60/651FFF/FFFFFF?text=Lido",
      name: "Lido",
      url: "https://lido.fi",
      description: "Liquid staking solution",
    },
    {
      imageURL: "https://via.placeholder.com/60/FF1744/FFFFFF?text=MKR",
      name: "MakerDAO",
      url: "https://makerdao.com",
      description: "Decentralized stablecoin protocol",
    },
    {
      imageURL: "https://via.placeholder.com/60/FF9100/FFFFFF?text=Bal",
      name: "Balancer",
      url: "https://app.balancer.fi",
      description: "Automated portfolio manager",
    },
  ],
};

// GameFi Apps Data
export const gameFiAppsData: CategoryPageData = {
  appList: [
    {
      imageURL: "https://via.placeholder.com/60/9C27B0/FFFFFF?text=Axie",
      name: "Axie Infinity",
      url: "https://axieinfinity.com",
      description: "Play-to-earn monster battling game",
    },
    {
      imageURL: "https://via.placeholder.com/60/3F51B5/FFFFFF?text=Gods",
      name: "Gods Unchained",
      url: "https://godsunchained.com",
      description: "Free-to-play tactical card game",
    },
    {
      imageURL: "https://via.placeholder.com/60/00BCD4/FFFFFF?text=Sand",
      name: "The Sandbox",
      url: "https://www.sandbox.game",
      description: "Metaverse gaming platform",
    },
    {
      imageURL: "https://via.placeholder.com/60/E91E63/FFFFFF?text=Mana",
      name: "Decentraland",
      url: "https://decentraland.org",
      description: "Virtual reality platform",
    },
    {
      imageURL: "https://via.placeholder.com/60/FF6F00/FFFFFF?text=Gala",
      name: "Gala Games",
      url: "https://gala.games",
      description: "Blockchain gaming ecosystem",
    },
    {
      imageURL: "https://via.placeholder.com/60/D500F9/FFFFFF?text=Illuv",
      name: "Illuvium",
      url: "https://illuvium.io",
      description: "Open-world RPG adventure",
    },
  ],
};

// Betting Apps Data
export const bettingAppsData: CategoryPageData = {
  appList: [
    {
      imageURL: "https://via.placeholder.com/60/FF5722/FFFFFF?text=Poly",
      name: "Polymarket",
      url: "https://polymarket.com",
      description: "Decentralized prediction markets",
    },
    {
      imageURL: "https://via.placeholder.com/60/795548/FFFFFF?text=Aug",
      name: "Augur",
      url: "https://augur.net",
      description: "Prediction market protocol",
    },
    {
      imageURL: "https://via.placeholder.com/60/607D8B/FFFFFF?text=Azuro",
      name: "Azuro",
      url: "https://azuro.org",
      description: "Decentralized betting protocol",
    },
    {
      imageURL: "https://via.placeholder.com/60/F44336/FFFFFF?text=BetSwirl",
      name: "BetSwirl",
      url: "https://betswirl.com",
      description: "On-chain casino games",
    },
    {
      imageURL: "https://via.placeholder.com/60/009688/FFFFFF?text=Thales",
      name: "Thales",
      url: "https://thalesmarket.io",
      description: "Binary options trading platform",
    },
  ],
};

// Trending Tokens Data
export const trendingTokensData: CategoryPageData = {
  appList: [
    {
      imageURL: "https://via.placeholder.com/60/4A90E2/FFFFFF?text=MNT",
      name: "Mantle",
      url: "https://www.mantle.xyz",
      description: "Native token of Mantle Network L2",
    },
    {
      imageURL: "https://via.placeholder.com/60/50E3C2/FFFFFF?text=LEND",
      name: "Lendle",
      url: "https://lendle.xyz",
      description: "Governance token for Lendle Finance",
    },
    {
      imageURL: "https://via.placeholder.com/60/F5A623/FFFFFF?text=WMNT",
      name: "Wrapped MNT",
      url: "https://www.mantle.xyz",
      description: "Wrapped version of MNT for DeFi",
    },
    {
      imageURL: "https://via.placeholder.com/60/7B61FF/FFFFFF?text=mETH",
      name: "Mantle ETH",
      url: "https://www.mantle.xyz",
      description: "Liquid staking token on Mantle",
    },
    {
      imageURL: "https://via.placeholder.com/60/E91E63/FFFFFF?text=FusionX",
      name: "FusionX",
      url: "https://fusionx.finance",
      description: "Native DEX token on Mantle",
    },
    {
      imageURL: "https://via.placeholder.com/60/9C27B0/FFFFFF?text=Agni",
      name: "Agni Finance",
      url: "https://agni.finance",
      description: "Concentrated liquidity DEX",
    },
  ],
};
