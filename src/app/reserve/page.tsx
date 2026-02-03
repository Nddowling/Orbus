"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSession, DealerSession } from "@/lib/auth";
import { getStoredQuote, QuoteResult, TierQuote } from "@/lib/quote";
import { Product, formatPrice, formatSetupTime, TIER_CONFIGS } from "@/data/products";

function ReserveContent() {
  const router = useRouter();
  const params = useSearchParams();
  const [session, setSession] = useState<DealerSession | null>(null);
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const [tier, setTier] = useState<TierQuote | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/login");
      return;
    }
    setSession(s);

    const stored = getStoredQuote();
    if (!stored) {
      router.replace("/quote");
      return;
    }
    setQuote(stored);

    const tierParam = params.get("tier");
    const productParam = params.get("product");

    const foundTier = stored.tiers.find((t) => t.tier === tierParam);
    if (foundTier) {
      setTier(foundTier);
      const foundProduct =
        foundTier.featured.id === productParam
          ? foundTier.featured
          : foundTier.alternatives.find((a) => a.id === productParam);
      if (foundProduct) setProduct(foundProduct);
    }
  }, [router, params]);

  async function handleReserve() {
    if (!session || !quote || !tier || !product) return;
    setSubmitting(true);

    try {
      await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quoteId: quote.id,
          dealerEmail: session.email,
          dealerName: session.name,
          company: session.company,
          boothSize: quote.input.boothSize,
          showDate: quote.input.showDate,
          tier: tier.tier,
          tierLabel: tier.label,
          productId: product.id,
          productSku: product.sku,
          productName: product.name,
          msrp: product.msrp,
          notes,
          reservedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // For MVP, still show success even if API fails
    }

    setSubmitted(true);
    setSubmitting(false);
  }

  if (!session || !quote || !tier || !product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orbus-blue border-t-transparent" />
      </div>
    );
  }

  const config = TIER_CONFIGS.find((c) => c.tier === tier.tier)!;

  if (submitted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 page-transition">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
            &#10003;
          </div>
          <h1 className="mb-2 text-2xl font-bold text-orbus-dark">Booth Reserved!</h1>
          <p className="mb-1 text-gray-500">
            Your reservation request has been sent to the Xhibitly admin team.
          </p>
          <p className="mb-8 text-sm text-gray-400">
            Quote {quote.id} &middot; {product.name}
          </p>

          <div className="mb-6 rounded-xl bg-white p-5 text-left shadow">
            <h3 className="mb-3 text-sm font-semibold text-gray-400">RESERVATION SUMMARY</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Booth Size</span>
                <span className="font-medium">{quote.input.boothSize === "10x10" ? "10' x 10'" : "20' x 20'"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Show Date</span>
                <span className="font-medium">
                  {new Date(quote.input.showDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tier</span>
                <span className="font-medium">
                  {config.icon} {tier.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Product</span>
                <span className="font-medium">{product.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SKU</span>
                <span className="font-medium">{product.sku}</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-500">MSRP</span>
                <span className="text-lg font-bold text-orbus-blue">{formatPrice(product.msrp)}</span>
              </div>
            </div>
          </div>

          <p className="mb-6 text-xs text-gray-400">
            A team member will contact you within 24 hours to finalize your order.
          </p>

          <button
            onClick={() => router.push("/quote")}
            className="w-full rounded-xl bg-orbus-blue px-6 py-3.5 font-semibold text-white shadow transition-all hover:bg-orbus-blue/90"
          >
            Start New Quote
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-8 page-transition">
      <div className="w-full max-w-md">
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm text-gray-400 hover:text-orbus-blue"
        >
          &larr; Back to options
        </button>

        <h1 className="mb-1 text-2xl font-bold text-orbus-dark">Reserve This Booth</h1>
        <p className="mb-6 text-sm text-gray-500">
          Confirm your selection to send a reservation request.
        </p>

        {/* Selected Product Card */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-lg">{config.icon}</span>
            <span className="font-semibold text-orbus-dark">{tier.label} Tier</span>
          </div>

          <h3 className="text-lg font-bold text-orbus-dark">{product.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{product.description}</p>

          <div className="mt-4 flex items-end justify-between border-t border-gray-100 pt-4">
            <div>
              <div className="text-xs text-gray-400">MSRP</div>
              <div className="text-xl font-bold text-orbus-blue">{formatPrice(product.msrp)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Setup</div>
              <div className="font-semibold text-orbus-dark">
                {formatSetupTime(product.setupTimeMinutes)}
              </div>
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-300">SKU: {product.sku}</div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label htmlFor="notes" className="mb-1 block text-sm font-medium text-gray-700">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Any special requirements or questions..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-orbus-dark outline-none transition-colors focus:border-orbus-blue focus:ring-2 focus:ring-orbus-blue/20"
          />
        </div>

        {/* Reserve CTA */}
        <button
          onClick={handleReserve}
          disabled={submitting}
          className="w-full rounded-xl bg-orbus-gold px-6 py-4 text-lg font-bold text-orbus-dark shadow-lg transition-all hover:bg-orbus-gold/90 active:scale-[0.98] disabled:opacity-60"
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-orbus-dark border-t-transparent" />
              Sending...
            </span>
          ) : (
            "Confirm Reservation"
          )}
        </button>

        <p className="mt-3 text-center text-xs text-gray-400">
          This sends a reservation request. No payment required.
        </p>
      </div>
    </main>
  );
}

export default function ReservePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-orbus-blue border-t-transparent" />
        </div>
      }
    >
      <ReserveContent />
    </Suspense>
  );
}
