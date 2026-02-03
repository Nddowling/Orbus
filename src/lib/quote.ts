// Quote generation engine.
// For the MVP this pulls from the static product database.
// Post-MVP this would call Orbus inventory APIs.

import {
  Product,
  getProductsByTierAndSize,
  getFeaturedProductByTierAndSize,
  TIER_CONFIGS,
} from "@/data/products";

export interface QuoteInput {
  boothSize: "10x10" | "20x20";
  showDate: string; // ISO date string
  dealerEmail: string;
}

export interface TierQuote {
  tier: Product["tier"];
  label: string;
  tagline: string;
  featured: Product;
  alternatives: Product[];
  estimatedDeliveryDays: number;
  rushAvailable: boolean;
}

export interface QuoteResult {
  id: string;
  input: QuoteInput;
  tiers: TierQuote[];
  generatedAt: string;
}

function calculateDeliveryDays(showDate: string, tier: Product["tier"]): number {
  const now = new Date();
  const show = new Date(showDate);
  const daysUntilShow = Math.ceil((show.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  // Base production lead times by tier
  const baseLead: Record<Product["tier"], number> = {
    budget: 5,
    hybrid: 10,
    custom: 21,
  };

  return Math.min(baseLead[tier], Math.max(daysUntilShow - 3, baseLead[tier]));
}

function isRushAvailable(showDate: string, tier: Product["tier"]): boolean {
  const now = new Date();
  const show = new Date(showDate);
  const daysUntilShow = Math.ceil((show.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  const rushMinDays: Record<Product["tier"], number> = {
    budget: 3,
    hybrid: 7,
    custom: 14,
  };

  return daysUntilShow >= rushMinDays[tier];
}

export function generateQuote(input: QuoteInput): QuoteResult {
  const tiers: TierQuote[] = TIER_CONFIGS.map((config) => {
    const featured = getFeaturedProductByTierAndSize(config.tier, input.boothSize);
    const allProducts = getProductsByTierAndSize(config.tier, input.boothSize);
    const alternatives = allProducts.filter((p) => p.id !== featured?.id);

    return {
      tier: config.tier,
      label: config.label,
      tagline: config.tagline,
      featured: featured!,
      alternatives,
      estimatedDeliveryDays: calculateDeliveryDays(input.showDate, config.tier),
      rushAvailable: isRushAvailable(input.showDate, config.tier),
    };
  });

  return {
    id: `Q-${Date.now().toString(36).toUpperCase()}`,
    input,
    tiers,
    generatedAt: new Date().toISOString(),
  };
}

const QUOTE_STORAGE_KEY = "orbus_current_quote";

export function storeQuote(quote: QuoteResult): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quote));
  }
}

export function getStoredQuote(): QuoteResult | null {
  if (typeof window === "undefined") return null;
  const stored = sessionStorage.getItem(QUOTE_STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as QuoteResult;
  } catch {
    return null;
  }
}
