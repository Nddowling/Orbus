// Simple client-side auth for MVP prototype.
// Replace with a real auth provider (e.g. NextAuth, Clerk) before production.

const AUTH_KEY = "orbus_dealer_session";

export interface DealerSession {
  email: string;
  name: string;
  company: string;
  loggedInAt: string;
}

// Demo dealer accounts for the Tampa prototype
const DEMO_DEALERS: Record<string, { password: string; name: string; company: string }> = {
  "demo@orbus.com": { password: "orbus2026", name: "Demo Dealer", company: "Orbus Demo" },
  "dealer@xhibitly.com": { password: "xhibitly2026", name: "Xhibitly Dealer", company: "Xhibitly" },
  "ozy@inova.com": { password: "inova2026", name: "Ozy Sanchez", company: "iNOVA" },
};

export function login(email: string, password: string): DealerSession | null {
  const normalizedEmail = email.toLowerCase().trim();
  const dealer = DEMO_DEALERS[normalizedEmail];

  if (!dealer || dealer.password !== password) {
    return null;
  }

  const session: DealerSession = {
    email: normalizedEmail,
    name: dealer.name,
    company: dealer.company,
    loggedInAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
  }

  return session;
}

export function getSession(): DealerSession | null {
  if (typeof window === "undefined") return null;

  const stored = sessionStorage.getItem(AUTH_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as DealerSession;
  } catch {
    return null;
  }
}

export function logout(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(AUTH_KEY);
  }
}
