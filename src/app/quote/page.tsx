"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSession, logout, DealerSession } from "@/lib/auth";
import { generateQuote, storeQuote, QuoteInput } from "@/lib/quote";

const BOOTH_SIZES = [
  { value: "10x10" as const, label: "10' x 10'", desc: "Inline / Standard" },
  { value: "20x20" as const, label: "20' x 20'", desc: "Island / Large" },
];

export default function QuotePage() {
  const router = useRouter();
  const [session, setSession] = useState<DealerSession | null>(null);
  const [boothSize, setBoothSize] = useState<"10x10" | "20x20" | null>(null);
  const [showDate, setShowDate] = useState("");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/login");
    } else {
      setSession(s);
    }
  }, [router]);

  async function handleGenerate() {
    if (!boothSize || !showDate || !session) return;

    setGenerating(true);

    const input: QuoteInput = {
      boothSize,
      showDate,
      dealerEmail: session.email,
    };

    // Simulate "AI generation" delay for UX
    await new Promise((r) => setTimeout(r, 1500));

    const quote = generateQuote(input);
    storeQuote(quote);
    router.push("/results");
  }

  function handleLogout() {
    logout();
    router.replace("/");
  }

  // Minimum date is tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  if (!session) return null;

  return (
    <main className="flex min-h-screen flex-col px-6 py-8 page-transition">
      <div className="mx-auto w-full max-w-lg">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-orbus-dark">New Quote</h1>
            <p className="text-sm text-gray-500">
              Hi, {session.name} &middot;{" "}
              <button onClick={handleLogout} className="text-orbus-blue underline">
                Sign out
              </button>
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orbus-blue text-sm font-bold text-white">
            {session.name.charAt(0)}
          </div>
        </div>

        {/* Step 1: Booth Size */}
        <section className="mb-8">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-gray-400">
            Step 1
          </h2>
          <p className="mb-4 text-lg font-semibold text-orbus-dark">
            Select your booth size
          </p>

          <div className="grid grid-cols-2 gap-4">
            {BOOTH_SIZES.map((size) => (
              <button
                key={size.value}
                onClick={() => setBoothSize(size.value)}
                className={`rounded-xl border-2 p-5 text-left transition-all ${
                  boothSize === size.value
                    ? "border-orbus-blue bg-orbus-blue/5 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-2xl font-bold text-orbus-dark">{size.label}</div>
                <div className="mt-1 text-sm text-gray-500">{size.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Show Date */}
        <section className="mb-8">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-gray-400">
            Step 2
          </h2>
          <p className="mb-4 text-lg font-semibold text-orbus-dark">
            When is your show?
          </p>

          <input
            type="date"
            value={showDate}
            min={minDate}
            onChange={(e) => setShowDate(e.target.value)}
            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3.5 text-orbus-dark outline-none transition-colors focus:border-orbus-blue focus:ring-2 focus:ring-orbus-blue/20"
          />

          {showDate && (
            <p className="mt-2 text-sm text-gray-500">
              {Math.ceil(
                (new Date(showDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
              )}{" "}
              days until your show
            </p>
          )}
        </section>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!boothSize || !showDate || generating}
          className="w-full rounded-xl bg-orbus-gold px-6 py-4 text-lg font-bold text-orbus-dark shadow-lg transition-all hover:bg-orbus-gold/90 hover:shadow-xl active:scale-[0.98] disabled:opacity-40 disabled:hover:shadow-lg"
        >
          {generating ? (
            <span className="flex items-center justify-center gap-3">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-orbus-dark border-t-transparent" />
              Generating your options...
            </span>
          ) : (
            "Get Instant Quote"
          )}
        </button>

        {!boothSize || !showDate ? (
          <p className="mt-3 text-center text-sm text-gray-400">
            Select booth size and show date to continue
          </p>
        ) : null}
      </div>
    </main>
  );
}
