export type TierId = "personal" | "unlimited";

export type Tier = {
  id: TierId;
  name: string;
  browsers: number | null;
  price: number;
  blurb: string;
};

export const TIERS: Tier[] = [
  {
    id: "personal",
    name: "Personal",
    browsers: 1,
    price: 20,
    blurb: "One browser you live in.",
  },
  {
    id: "unlimited",
    name: "Unlimited",
    browsers: null,
    price: 45,
    blurb: "Work + Personal Chrome profiles, laptop, desktop — every browser forever.",
  },
];

const LEGACY_TIER_NAMES: Record<string, string> = { plus: "Plus" };
export const tierName = (id: string | null | undefined) =>
  TIERS.find((t) => t.id === id)?.name ?? (id ? LEGACY_TIER_NAMES[id] : undefined);

export const SALE: {
  name: string;
  code: string;
  percentOff: number;
  start: Date;
  end: Date | null;
  endLabel: string | null;
} = {
  name: "Special offer",
  code: "BRIGHTDAY",
  percentOff: 50,
  start: new Date("2026-12-31T00:00:00Z"),
  end: null,
  endLabel: null,
};

export const isSaleActive = (now = new Date()) =>
  now >= SALE.start && (SALE.end === null || now <= SALE.end);

export const priceOf = (tier: Tier, sale: boolean) =>
  sale ? (tier.price * (100 - SALE.percentOff)) / 100 : tier.price;

export const formatPrice = (n: number) =>
  Number.isInteger(n) ? String(n) : n.toFixed(2);

export const lowestPrice = () => Math.min(...TIERS.map((t) => t.price));

export const browsersLabel = (tier: Tier) =>
  tier.browsers === null
    ? "Unlimited browsers"
    : `${tier.browsers} browser${tier.browsers > 1 ? "s" : ""}`;

export const FREE_SHADER_FAMILIES = ["Dither"];

export const FREE_FEATURES = [
  "1 focus group",
  "6 of 7 interventions",
  `${FREE_SHADER_FAMILIES.join(" and ")} shaders`,
  "Schedules and daily time limits",
  "Block lists and allow-only groups",
  "Strict mode",
  "5-minute breaks and streaks",
  "Escalation when you overdo breaks",
];

export const PRO_FEATURES = [
  "Unlimited focus groups",
  "Breathing exercise intervention",
  "Full shader gallery, 23 scenes",
  "Longer, custom break lengths",
  "Usage analytics",
  "Every future update",
];

export const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/focus-mode-stay-focused-b/ollmdedpknmlcdmpehclmgbogpifahdc";

// Set once the Firefox Add-ons (AMO) listing is live; turns on Firefox copy site-wide.
export const FIREFOX_STORE_URL: string | null = null;
export const FIREFOX_LIVE = FIREFOX_STORE_URL !== null;

// Set once the Edge Add-ons listing is live. Edge copy stays on regardless (Edge installs from the Chrome Web Store); this only sends Edge visitors to Edge Add-ons.
export const EDGE_STORE_URL: string | null = null;

export const storeUrl = (placement: string, base = CHROME_STORE_URL) =>
  `${base}?utm_source=focusmode.app&utm_medium=${placement}&utm_campaign=v3`;
