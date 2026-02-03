export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  tier: "budget" | "hybrid" | "custom";
  boothSize: "10x10" | "20x20";
  msrp: number;
  setupTimeMinutes: number;
  imageUrl: string;
  features: string[];
  category: string;
}

export interface TierConfig {
  tier: "budget" | "hybrid" | "custom";
  label: string;
  tagline: string;
  color: string;
  icon: string;
}

export const TIER_CONFIGS: TierConfig[] = [
  {
    tier: "budget",
    label: "Economy",
    tagline: "Portable & Modular",
    color: "tier-budget",
    icon: "💼",
  },
  {
    tier: "hybrid",
    label: "Hybrid",
    tagline: "Vector Frame & Hybrid Pro",
    color: "tier-hybrid",
    icon: "⚡",
  },
  {
    tier: "custom",
    label: "Premium",
    tagline: "MODify & Custom Carpentry",
    color: "tier-custom",
    icon: "✨",
  },
];

// Orbus Catalog SKU Database — MVP (~50 products)
// Images use placeholder paths; replace with actual Orbus renders before Tampa demo.
export const PRODUCTS: Product[] = [
  // ── 10x10 BUDGET (Portable/Modular) ───────────────────────────────
  {
    id: "b-10-001",
    sku: "ORB-POP-1010-A",
    name: "Coyote 10ft Straight Pop-Up",
    description: "Full-height straight pop-up display with vibrant dye-sub fabric graphic. Includes carry bag and setup tools.",
    tier: "budget",
    boothSize: "10x10",
    msrp: 1895,
    setupTimeMinutes: 15,
    imageUrl: "/renders/budget-10x10-popup.jpg",
    features: ["Dye-sub fabric graphic", "Aluminum frame", "Carry bag included", "No tools required"],
    category: "Pop-Up Display",
  },
  {
    id: "b-10-002",
    sku: "ORB-HOP-1010-A",
    name: "HopUp 10ft Straight",
    description: "Lightweight, collapsible frame with pillowcase fabric graphic for easy setup and transport.",
    tier: "budget",
    boothSize: "10x10",
    msrp: 1295,
    setupTimeMinutes: 10,
    imageUrl: "/renders/budget-10x10-hopup.jpg",
    features: ["Pillowcase graphic", "Collapsible frame", "Under 20 lbs", "5 min setup"],
    category: "Fabric Display",
  },
  {
    id: "b-10-003",
    sku: "ORB-BNR-1010-KIT",
    name: "Banner Stand Booth Kit (10ft)",
    description: "Complete 10x10 booth solution using retractable banner stands with coordinated graphics.",
    tier: "budget",
    boothSize: "10x10",
    msrp: 995,
    setupTimeMinutes: 10,
    imageUrl: "/renders/budget-10x10-banner-kit.jpg",
    features: ["3x retractable banners", "Coordinated graphics", "Carry cases", "Most portable option"],
    category: "Banner Stand Kit",
  },
  {
    id: "b-10-004",
    sku: "ORB-TBL-1010-KIT",
    name: "Portable Tabletop Kit",
    description: "Tabletop display with banner stands and branded table cover. Perfect for smaller events.",
    tier: "budget",
    boothSize: "10x10",
    msrp: 749,
    setupTimeMinutes: 5,
    imageUrl: "/renders/budget-10x10-tabletop.jpg",
    features: ["Tabletop display", "Branded table cover", "Banner stand", "Counter included"],
    category: "Tabletop Kit",
  },
  {
    id: "b-10-005",
    sku: "ORB-WVLN-1010",
    name: "WaveLight LED Backlit 10ft",
    description: "SEG fabric display with integrated LED backlight for vibrant, eye-catching presence.",
    tier: "budget",
    boothSize: "10x10",
    msrp: 2495,
    setupTimeMinutes: 20,
    imageUrl: "/renders/budget-10x10-wavelight.jpg",
    features: ["LED backlit", "SEG fabric", "Aluminum frame", "High visibility"],
    category: "Backlit Display",
  },

  // ── 10x10 HYBRID (Vector Frame / Hybrid Pro) ─────────────────────
  {
    id: "h-10-001",
    sku: "ORB-VF-1010-A",
    name: "Vector Frame 10ft Master Kit",
    description: "Modular extrusion-based display with SEG fabric graphics. Includes shelving and monitor mount.",
    tier: "hybrid",
    boothSize: "10x10",
    msrp: 4995,
    setupTimeMinutes: 45,
    imageUrl: "/renders/hybrid-10x10-vector.jpg",
    features: ["SEG fabric graphics", "Monitor mount ready", "Shelving included", "Modular reconfigurable"],
    category: "Vector Frame",
  },
  {
    id: "h-10-002",
    sku: "ORB-HP-1010-A",
    name: "Hybrid Pro 10ft Inline",
    description: "Combines modular extrusion with fabric and rigid panel elements for a premium look.",
    tier: "hybrid",
    boothSize: "10x10",
    msrp: 5495,
    setupTimeMinutes: 60,
    imageUrl: "/renders/hybrid-10x10-hybridpro.jpg",
    features: ["Extrusion + fabric panels", "Backlit header", "Storage closet", "Reconfigurable"],
    category: "Hybrid Pro",
  },
  {
    id: "h-10-003",
    sku: "ORB-VF-1010-LED",
    name: "Vector Frame LED Lightbox 10ft",
    description: "Full LED lightbox display using Vector Frame extrusion. Maximum visual impact.",
    tier: "hybrid",
    boothSize: "10x10",
    msrp: 6295,
    setupTimeMinutes: 60,
    imageUrl: "/renders/hybrid-10x10-lightbox.jpg",
    features: ["Full LED lightbox", "SEG graphics", "Edge-lit technology", "Stunning visuals"],
    category: "Vector Frame LED",
  },
  {
    id: "h-10-004",
    sku: "ORB-VF-1010-CTR",
    name: "Vector Frame Counter + Backwall",
    description: "Complete booth package with branded counter and Vector Frame backwall display.",
    tier: "hybrid",
    boothSize: "10x10",
    msrp: 5795,
    setupTimeMinutes: 50,
    imageUrl: "/renders/hybrid-10x10-counter.jpg",
    features: ["Branded counter", "Backwall display", "Internal shelving", "Professional look"],
    category: "Vector Frame Kit",
  },
  {
    id: "h-10-005",
    sku: "ORB-HP-1010-ARCH",
    name: "Hybrid Pro Arch Kit",
    description: "Distinctive arch-shaped header with hybrid construction and fabric graphics.",
    tier: "hybrid",
    boothSize: "10x10",
    msrp: 6995,
    setupTimeMinutes: 75,
    imageUrl: "/renders/hybrid-10x10-arch.jpg",
    features: ["Arch header design", "Hybrid construction", "Monitor integration", "Premium presence"],
    category: "Hybrid Pro",
  },

  // ── 10x10 CUSTOM (MODify / Carpentry) ─────────────────────────────
  {
    id: "c-10-001",
    sku: "ORB-MOD-1010-A",
    name: "MODify Inline 10ft",
    description: "Fully custom modular exhibit with MODify system. Includes design consultation and white-glove setup.",
    tier: "custom",
    boothSize: "10x10",
    msrp: 12500,
    setupTimeMinutes: 120,
    imageUrl: "/renders/custom-10x10-modify.jpg",
    features: ["Full custom design", "MODify modular system", "White-glove I&D", "Design consultation"],
    category: "MODify",
  },
  {
    id: "c-10-002",
    sku: "ORB-CARP-1010-A",
    name: "Custom Carpentry Inline",
    description: "Bespoke hardwall exhibit built to your exact specifications. Premium materials and finishes.",
    tier: "custom",
    boothSize: "10x10",
    msrp: 18500,
    setupTimeMinutes: 180,
    imageUrl: "/renders/custom-10x10-carpentry.jpg",
    features: ["Bespoke design", "Premium finishes", "Hardwall construction", "Full I&D service"],
    category: "Custom Carpentry",
  },
  {
    id: "c-10-003",
    sku: "ORB-MOD-1010-LED",
    name: "MODify LED Feature Wall",
    description: "MODify system with integrated LED panels and dynamic content capability.",
    tier: "custom",
    boothSize: "10x10",
    msrp: 15750,
    setupTimeMinutes: 150,
    imageUrl: "/renders/custom-10x10-modify-led.jpg",
    features: ["LED video panels", "Dynamic content", "MODify modular", "Full service"],
    category: "MODify LED",
  },
  {
    id: "c-10-004",
    sku: "ORB-MOD-1010-MTG",
    name: "MODify Meeting Room 10ft",
    description: "Semi-enclosed meeting space with MODify walls, door, and integrated AV.",
    tier: "custom",
    boothSize: "10x10",
    msrp: 22000,
    setupTimeMinutes: 240,
    imageUrl: "/renders/custom-10x10-meeting.jpg",
    features: ["Semi-enclosed room", "Integrated AV", "Privacy walls", "Meeting table"],
    category: "MODify Meeting",
  },
  {
    id: "c-10-005",
    sku: "ORB-CARP-1010-PREM",
    name: "Premium Branded Environment",
    description: "Full branded environment with custom carpentry, lighting design, and immersive elements.",
    tier: "custom",
    boothSize: "10x10",
    msrp: 28000,
    setupTimeMinutes: 300,
    imageUrl: "/renders/custom-10x10-premium.jpg",
    features: ["Immersive environment", "Custom lighting", "Premium materials", "Full brand experience"],
    category: "Premium Carpentry",
  },

  // ── 20x20 BUDGET (Portable/Modular) ───────────────────────────────
  {
    id: "b-20-001",
    sku: "ORB-POP-2020-A",
    name: "Coyote 20ft Serpentine Pop-Up",
    description: "Large format serpentine pop-up display providing full 20ft backwall coverage.",
    tier: "budget",
    boothSize: "20x20",
    msrp: 3895,
    setupTimeMinutes: 25,
    imageUrl: "/renders/budget-20x20-popup.jpg",
    features: ["20ft serpentine shape", "Dye-sub fabric", "Carry bags included", "High impact"],
    category: "Pop-Up Display",
  },
  {
    id: "b-20-002",
    sku: "ORB-HOP-2020-A",
    name: "HopUp 20ft Curved Kit",
    description: "Dual HopUp frames creating a full 20ft curved backwall with coordinated graphics.",
    tier: "budget",
    boothSize: "20x20",
    msrp: 2995,
    setupTimeMinutes: 20,
    imageUrl: "/renders/budget-20x20-hopup.jpg",
    features: ["Curved configuration", "Dual frame system", "Lightweight", "Quick setup"],
    category: "Fabric Display",
  },
  {
    id: "b-20-003",
    sku: "ORB-BNR-2020-KIT",
    name: "Banner Stand Island Kit (20ft)",
    description: "Complete island booth solution using coordinated retractable banner stands.",
    tier: "budget",
    boothSize: "20x20",
    msrp: 2495,
    setupTimeMinutes: 15,
    imageUrl: "/renders/budget-20x20-banner-kit.jpg",
    features: ["6x retractable banners", "Island configuration", "All carry cases", "Max portability"],
    category: "Banner Stand Kit",
  },
  {
    id: "b-20-004",
    sku: "ORB-WVLN-2020",
    name: "WaveLight LED Island 20ft",
    description: "Large-format LED backlit displays arranged in island configuration for 360° visibility.",
    tier: "budget",
    boothSize: "20x20",
    msrp: 5995,
    setupTimeMinutes: 40,
    imageUrl: "/renders/budget-20x20-wavelight.jpg",
    features: ["360° LED backlit", "Island layout", "SEG fabric", "Maximum visibility"],
    category: "Backlit Display",
  },
  {
    id: "b-20-005",
    sku: "ORB-POP-2020-KIT",
    name: "Complete Portable Island Kit",
    description: "Full 20x20 island booth using pop-up displays, counters, and banner stands.",
    tier: "budget",
    boothSize: "20x20",
    msrp: 4495,
    setupTimeMinutes: 30,
    imageUrl: "/renders/budget-20x20-complete.jpg",
    features: ["Full island solution", "Pop-up + counters", "Banner accents", "All-in-one kit"],
    category: "Complete Kit",
  },

  // ── 20x20 HYBRID (Vector Frame / Hybrid Pro) ─────────────────────
  {
    id: "h-20-001",
    sku: "ORB-VF-2020-A",
    name: "Vector Frame 20ft Island",
    description: "Large-scale Vector Frame island exhibit with multiple display zones and meeting area.",
    tier: "hybrid",
    boothSize: "20x20",
    msrp: 14995,
    setupTimeMinutes: 120,
    imageUrl: "/renders/hybrid-20x20-vector.jpg",
    features: ["Multi-zone layout", "Meeting area", "Multiple monitors", "Modular island"],
    category: "Vector Frame",
  },
  {
    id: "h-20-002",
    sku: "ORB-HP-2020-A",
    name: "Hybrid Pro 20ft Island Kit",
    description: "Premium hybrid island with combination of extrusion, fabric, and rigid elements.",
    tier: "hybrid",
    boothSize: "20x20",
    msrp: 16500,
    setupTimeMinutes: 150,
    imageUrl: "/renders/hybrid-20x20-hybridpro.jpg",
    features: ["Island configuration", "Mixed media walls", "Storage rooms", "Tower element"],
    category: "Hybrid Pro",
  },
  {
    id: "h-20-003",
    sku: "ORB-VF-2020-LED",
    name: "Vector Frame LED Island",
    description: "Stunning island exhibit with LED lightbox walls on all sides. Maximum trade show presence.",
    tier: "hybrid",
    boothSize: "20x20",
    msrp: 19500,
    setupTimeMinutes: 180,
    imageUrl: "/renders/hybrid-20x20-lightbox.jpg",
    features: ["360° LED lightbox", "Island design", "Massive visual impact", "Reconfigurable"],
    category: "Vector Frame LED",
  },
  {
    id: "h-20-004",
    sku: "ORB-HP-2020-TWR",
    name: "Hybrid Pro Tower Island",
    description: "Hybrid Pro island with signature tower element for visibility across the show floor.",
    tier: "hybrid",
    boothSize: "20x20",
    msrp: 21000,
    setupTimeMinutes: 180,
    imageUrl: "/renders/hybrid-20x20-tower.jpg",
    features: ["16ft tower element", "Hanging sign ready", "Full island", "Maximum visibility"],
    category: "Hybrid Pro Tower",
  },
  {
    id: "h-20-005",
    sku: "ORB-VF-2020-EXEC",
    name: "Vector Frame Executive Island",
    description: "Executive-level island with private meeting room, product displays, and demo stations.",
    tier: "hybrid",
    boothSize: "20x20",
    msrp: 24500,
    setupTimeMinutes: 210,
    imageUrl: "/renders/hybrid-20x20-executive.jpg",
    features: ["Private meeting room", "Demo stations", "Product displays", "Executive finish"],
    category: "Vector Frame Executive",
  },

  // ── 20x20 CUSTOM (MODify / Carpentry) ─────────────────────────────
  {
    id: "c-20-001",
    sku: "ORB-MOD-2020-A",
    name: "MODify Island 20ft",
    description: "Full-scale MODify island exhibit with custom layout, meeting rooms, and product displays.",
    tier: "custom",
    boothSize: "20x20",
    msrp: 45000,
    setupTimeMinutes: 480,
    imageUrl: "/renders/custom-20x20-modify.jpg",
    features: ["Custom island layout", "Meeting rooms", "Product galleries", "Full I&D service"],
    category: "MODify",
  },
  {
    id: "c-20-002",
    sku: "ORB-CARP-2020-A",
    name: "Custom Carpentry Island",
    description: "Bespoke hardwall island exhibit. Unlimited design possibilities with premium carpentry.",
    tier: "custom",
    boothSize: "20x20",
    msrp: 65000,
    setupTimeMinutes: 600,
    imageUrl: "/renders/custom-20x20-carpentry.jpg",
    features: ["Unlimited custom design", "Premium hardwall", "Full brand immersion", "Turn-key service"],
    category: "Custom Carpentry",
  },
  {
    id: "c-20-003",
    sku: "ORB-MOD-2020-LED",
    name: "MODify LED Showcase Island",
    description: "MODify island with integrated LED video walls and dynamic content management.",
    tier: "custom",
    boothSize: "20x20",
    msrp: 55000,
    setupTimeMinutes: 540,
    imageUrl: "/renders/custom-20x20-modify-led.jpg",
    features: ["LED video walls", "Content management", "MODify modular", "Spectacular visuals"],
    category: "MODify LED",
  },
  {
    id: "c-20-004",
    sku: "ORB-MOD-2020-EXEC",
    name: "MODify Executive Suite",
    description: "Executive island with enclosed conference room, lounge, and multi-zone product experience.",
    tier: "custom",
    boothSize: "20x20",
    msrp: 72000,
    setupTimeMinutes: 600,
    imageUrl: "/renders/custom-20x20-executive.jpg",
    features: ["Conference room", "Lounge area", "Multi-zone experience", "Executive finishes"],
    category: "MODify Executive",
  },
  {
    id: "c-20-005",
    sku: "ORB-CARP-2020-PREM",
    name: "Signature Brand Pavilion",
    description: "The ultimate trade show presence. Fully custom pavilion with architectural elements and immersive brand storytelling.",
    tier: "custom",
    boothSize: "20x20",
    msrp: 95000,
    setupTimeMinutes: 720,
    imageUrl: "/renders/custom-20x20-pavilion.jpg",
    features: ["Architectural design", "Brand storytelling", "Immersive experience", "Signature presence"],
    category: "Signature Pavilion",
  },
];

export function getProductsByTierAndSize(
  tier: Product["tier"],
  boothSize: Product["boothSize"]
): Product[] {
  return PRODUCTS.filter((p) => p.tier === tier && p.boothSize === boothSize);
}

export function getFeaturedProductByTierAndSize(
  tier: Product["tier"],
  boothSize: Product["boothSize"]
): Product | undefined {
  const products = getProductsByTierAndSize(tier, boothSize);
  // Return the mid-priced option as the "featured" pick
  if (products.length === 0) return undefined;
  const sorted = [...products].sort((a, b) => a.msrp - b.msrp);
  return sorted[Math.floor(sorted.length / 2)];
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents);
}

export function formatSetupTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (remaining === 0) return `${hours}h`;
  return `${hours}h ${remaining}m`;
}
