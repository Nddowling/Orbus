"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getStoredQuote, QuoteResult } from "@/lib/quote";
import { formatPrice, formatSetupTime, TIER_CONFIGS } from "@/data/products";

const TIER_STYLES: Record<string, { border: string; bg: string; badge: string; accent: string }> = {
  budget: {
    border: "border-tier-budget",
    bg: "bg-tier-budget/5",
    badge: "bg-tier-budget",
    accent: "text-tier-budget",
  },
  hybrid: {
    border: "border-tier-hybrid",
    bg: "bg-tier-hybrid/5",
    badge: "bg-tier-hybrid",
    accent: "text-tier-hybrid",
  },
  custom: {
    border: "border-tier-custom",
    bg: "bg-tier-custom/5",
    badge: "bg-tier-custom",
    accent: "text-tier-custom",
  },
};

export default function ResultsPage() {
  const router = useRouter();
  const [quote, setQuote] = useState<QuoteResult | null>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
      return;
    }

    const stored = getStoredQuote();
    if (!stored) {
      router.replace("/quote");
      return;
    }

    setQuote(stored);
  }, [router]);

  function handleReserve(tierId: string, productId: string) {
    router.push(`/reserve?quote=${quote?.id}&tier=${tierId}&product=${productId}`);
  }

  if (!quote) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orbus-blue border-t-transparent" />
      </div>
    );
  }

  const sizeLabel = quote.input.boothSize === "10x10" ? "10' x 10'" : "20' x 20'";
  const dateLabel = new Date(quote.input.showDate).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="min-h-screen px-4 py-8 page-transition">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              onClick={() => router.push("/quote")}
              className="mb-2 text-sm text-gray-400 hover:text-orbus-blue"
            >
              &larr; New quote
            </button>
            <h1 className="text-2xl font-bold text-orbus-dark">Your Booth Options</h1>
            <p className="text-sm text-gray-500">
              {sizeLabel} booth &middot; {dateLabel} &middot; Quote {quote.id}
            </p>
          </div>
        </div>

        {/* Tier Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {quote.tiers.map((tier) => {
            const style = TIER_STYLES[tier.tier];
            const config = TIER_CONFIGS.find((c) => c.tier === tier.tier)!;
            const product = tier.featured;

            return (
              <div
                key={tier.tier}
                className={`tier-card rounded-2xl border-2 ${style.border} ${style.bg} overflow-hidden shadow-sm`}
              >
                {/* Tier Badge */}
                <div className={`${style.badge} px-5 py-3 text-white`}>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{config.icon}</span>
                    <span className="text-lg font-bold">{tier.label}</span>
                  </div>
                  <p className="text-sm opacity-90">{tier.tagline}</p>
                </div>

                {/* Product Image Placeholder */}
                <div className="relative aspect-[4/3] bg-gray-200">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                    <svg
                      className="mb-2 h-12 w-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                      />
                    </svg>
                    <span className="text-xs">Booth Render</span>
                    <span className="text-xs font-medium">{product.name}</span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-orbus-dark">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{product.description}</p>

                  {/* Features */}
                  <ul className="mt-3 space-y-1">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className={`${style.accent} text-xs`}>&#10003;</span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Pricing & Setup */}
                  <div className="mt-4 flex items-end justify-between border-t border-gray-200 pt-4">
                    <div>
                      <div className="text-sm text-gray-400">MSRP</div>
                      <div className={`text-2xl font-bold ${style.accent}`}>
                        {formatPrice(product.msrp)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Setup Time</div>
                      <div className="text-lg font-semibold text-orbus-dark">
                        {formatSetupTime(product.setupTimeMinutes)}
                      </div>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="mt-3 rounded-lg bg-white/60 px-3 py-2 text-xs text-gray-500">
                    Est. delivery: {tier.estimatedDeliveryDays} business days
                    {tier.rushAvailable && (
                      <span className="ml-2 rounded bg-orbus-gold/20 px-1.5 py-0.5 font-medium text-orbus-gold">
                        Rush available
                      </span>
                    )}
                  </div>

                  {/* Alternatives */}
                  {tier.alternatives.length > 0 && (
                    <div className="mt-3 text-xs text-gray-400">
                      +{tier.alternatives.length} more option{tier.alternatives.length > 1 ? "s" : ""}{" "}
                      in this tier
                    </div>
                  )}

                  {/* SKU */}
                  <div className="mt-2 text-xs text-gray-300">SKU: {product.sku}</div>

                  {/* Reserve Button */}
                  <button
                    onClick={() => handleReserve(tier.tier, product.id)}
                    className={`mt-4 w-full rounded-xl ${style.badge} px-4 py-3 font-semibold text-white shadow transition-all hover:opacity-90 active:scale-[0.98]`}
                  >
                    Reserve This Booth
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <p className="mt-8 text-center text-xs text-gray-400">
          Prices shown are MSRP. Contact your Orbus rep for dealer pricing.
          <br />
          All options assume standard production. Rush fees may apply.
        </p>
      </div>
    </main>
  );
}
