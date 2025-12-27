/**
 * Token category types
 */
export type TokenCategory = "new-pairs" | "final-stretch" | "migrated";

/**
 * Social media links
 */
export interface SocialMediaLinks {
  twitter?: string;
  telegram?: string;
  discord?: string;
  website?: string;
  github?: string;
}

/**
 * Following/Followers data
 */
export interface FollowingFollowers {
  following: number;
  followers: number;
}

/**
 * Token data structure
 */
export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holders?: number;
  transactions?: number;
  globalFeesPaid?: number;
  virtualCurve?: number;
  socialMediaLinks?: SocialMediaLinks;
  snipersHolding?: number;
  insiderHolding?: number;
  proTraders?: number;
  kols?: number;
  followingFollowers?: FollowingFollowers;
  category: TokenCategory;
  logoUrl?: string;
  address: string;
  chain: string;
  protocol?: string; // Protocol name (e.g., "Pump", "Mayhem", "Bonk", etc.)
  launchDate?: string;
  migrationDate?: string;
  finalStretchEndDate?: string;
  lastUpdated: number;
}

/**
 * Table sort configuration
 */
export type SortField =
  | "price"
  | "priceChange24h"
  | "volume24h"
  | "marketCap"
  | "liquidity"
  | "name";

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

/**
 * WebSocket price update
 */
export interface PriceUpdate {
  tokenId: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  timestamp: number;
}

