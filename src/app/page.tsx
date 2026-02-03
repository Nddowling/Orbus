"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSession } from "@/lib/auth";

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (session) {
      router.replace("/quote");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orbus-blue border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 page-transition">
      <div className="w-full max-w-md text-center">
        {/* Logo area */}
        <div className="mb-8">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-orbus-blue text-3xl font-bold text-white shadow-lg">
            O
          </div>
          <h1 className="text-3xl font-bold text-orbus-dark">
            Orbus <span className="text-orbus-gold">Instant Quote</span>
          </h1>
          <p className="mt-2 text-gray-500">
            Get your trade show booth quote in 30 seconds.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => router.push("/login")}
          className="w-full rounded-xl bg-orbus-blue px-6 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-orbus-blue/90 hover:shadow-xl active:scale-[0.98]"
        >
          Dealer Sign In
        </button>

        <p className="mt-6 text-xs text-gray-400">
          Powered by Xhibitly &middot; iNOVA
        </p>
      </div>
    </main>
  );
}
