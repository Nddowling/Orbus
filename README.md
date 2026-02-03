# Orbus Instant Quote

**Trade Show Booth Quote Tool — "Uber-like" Sales Accelerator**

Get three distinct booth solutions (Economy, Hybrid, Premium) with pricing and delivery estimates in 30 seconds.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

| Email | Password |
|---|---|
| demo@orbus.com | orbus2026 |
| dealer@xhibitly.com | xhibitly2026 |
| ozy@inova.com | inova2026 |

## User Flow

1. **Login** — Dealer signs in with email/password
2. **Input** — Select booth size (10x10 or 20x20) and show date
3. **Results** — View 3 tiered options with MSRP pricing and setup time
4. **Reserve** — Send reservation request to Xhibitly admin team

## Architecture

```
src/
├── app/
│   ├── page.tsx          # Landing / splash
│   ├── login/page.tsx    # Dealer authentication
│   ├── quote/page.tsx    # Booth size + date input wizard
│   ├── results/page.tsx  # 3-tier quote display
│   ├── reserve/page.tsx  # Reservation confirmation
│   └── api/reserve/      # Reservation API endpoint
├── data/
│   └── products.ts       # SKU database (~30 products, 3 tiers, 2 sizes)
├── lib/
│   ├── auth.ts           # Session management
│   └── quote.ts          # Quote generation engine
└── components/           # Shared UI components
```

## Tier System

| Tier | Products | 10x10 Range | 20x20 Range |
|---|---|---|---|
| Economy | Pop-ups, HopUps, Banner Kits | $749 – $2,495 | $2,495 – $5,995 |
| Hybrid | Vector Frame, Hybrid Pro | $4,995 – $6,995 | $14,995 – $24,500 |
| Premium | MODify, Custom Carpentry | $12,500 – $28,000 | $45,000 – $95,000 |

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Platform**: PWA-ready (tablet-first)

## MVP Scope (Phase 1)

- Simple dealer login (session-based)
- Pre-set SKU database (~30 Orbus catalog products)
- 3-tier quote generation from booth size + date
- Static render placeholders (swap with real Orbus images)
- Reservation request (logs to console; no payment gateway)
- Inventory assumed in-stock for demo

## Adding Product Images

Replace placeholder renders in `public/renders/` with actual Orbus product images. File names are referenced in `src/data/products.ts`.
