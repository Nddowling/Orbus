"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Brief delay to simulate auth call
    await new Promise((r) => setTimeout(r, 400));

    const session = login(email, password);
    if (session) {
      router.push("/quote");
    } else {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 page-transition">
      <div className="w-full max-w-sm">
        {/* Header */}
        <button
          onClick={() => router.push("/")}
          className="mb-8 text-sm text-gray-400 hover:text-orbus-blue"
        >
          &larr; Back
        </button>

        <h1 className="mb-1 text-2xl font-bold text-orbus-dark">Dealer Login</h1>
        <p className="mb-8 text-sm text-gray-500">
          Sign in to access instant booth quotes.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="dealer@company.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-orbus-dark outline-none transition-colors focus:border-orbus-blue focus:ring-2 focus:ring-orbus-blue/20"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-orbus-dark outline-none transition-colors focus:border-orbus-blue focus:ring-2 focus:ring-orbus-blue/20"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orbus-blue px-6 py-3.5 font-semibold text-white shadow transition-all hover:bg-orbus-blue/90 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div className="mt-8 rounded-lg bg-gray-100 p-4 text-xs text-gray-500">
          <p className="mb-1 font-semibold text-gray-600">Demo Credentials</p>
          <p>Email: demo@orbus.com</p>
          <p>Password: orbus2026</p>
        </div>
      </div>
    </main>
  );
}
