/**
 * Single source of truth for the product catalog.
 * Copy is lifted verbatim from the brand skill. No prices anywhere —
 * this is a leads-only catalog.
 *
 * Image convention: every product expects a photo at
 *   /public/products/[slug].jpg
 * Drop a real photo in with the matching slug and it appears automatically.
 */

export type Tier = "Premium" | "Signature Print" | "Everyday";

export interface Product {
  slug: string;
  name: string;
  /** Internal ordering hint only — never rendered on the site. */
  tier: Tier;
  oneLiner: string;
  description: string;
  /** Short materials / specs, split on the brand skill's middot. */
  specs: string[];
}

export const products: Product[] = [
  {
    slug: "heritage-bloom-tote",
    name: "Heritage Bloom Tote",
    tier: "Premium",
    oneLiner:
      "Indigo-and-red block-print florals across structured jute — our most intricate design.",
    description:
      "A dense, hand-feel floral motif in deep indigo and red, printed on premium structured jute. Spacious, beautifully finished, and made to be gifted or carried daily.",
    specs: [
      "Premium natural jute",
      "Matching jute handle",
      "All-over block-print motif",
      "Spacious, structured body",
    ],
  },
  {
    slug: "elephant-heritage-tote",
    name: "Elephant Heritage Tote",
    tier: "Premium",
    oneLiner:
      "Ethnic elephant motif in charcoal and magenta on premium jute, with a pink cotton handle.",
    description:
      "An ethnic elephant motif with a modern touch, printed on premium natural jute and finished with a vivid pink cotton handle. Eco-conscious living meets timeless design — ideal for everyday use and gifting.",
    specs: [
      "100% natural jute",
      "Pink cotton handle",
      "Approx. 30 (W) × 35 (H) × 12 (D) cm",
      "Ethnic elephant print",
    ],
  },
  {
    slug: "pomegranate-tote",
    name: "Pomegranate Tote",
    tier: "Signature Print",
    oneLiner:
      "Hand-drawn pomegranate print on natural jute, finished with a bold black cotton handle.",
    description:
      "A botanical sketch of pomegranates and leaves, screen-printed across woven jute. The black rope handle grounds the natural canvas for an everyday bag with quiet character.",
    specs: [
      "100% natural jute",
      "Cotton handle",
      "Printed one side",
      "Spacious everyday size",
    ],
  },
  {
    slug: "sienna-stripe-tote",
    name: "Sienna Stripe Tote",
    tier: "Signature Print",
    oneLiner:
      "Warm terracotta stripes woven through soft natural fibre, with a contrast front pocket.",
    description:
      "Texture and stripe in warm sienna and cream, with a bright orange handle and a handy front pocket. A refined, tactile bag that complements any outfit.",
    specs: [
      "Woven jute-cotton blend",
      "Orange cotton handle",
      "Front pocket",
      "Lightweight and durable",
    ],
  },
  {
    slug: "bloom-tote",
    name: "Bloom Tote",
    tier: "Signature Print",
    oneLiner: "Fresh orange-and-green floral on premium cream canvas.",
    description:
      "A bright, painterly floral on a clean cream canvas body with natural jute trim and soft rope handles. Fresh pattern, everyday style.",
    specs: [
      "Premium canvas with jute trim",
      "Padded cotton handles",
      "Printed one side",
      "Lightweight everyday size",
    ],
  },
  {
    slug: "mini-tote-moustache",
    name: "Mini Tote (Moustache)",
    tier: "Everyday",
    oneLiner:
      "Small size, big style — a playful moustache print on eco-friendly jute.",
    description:
      "Chic, compact and consciously crafted. A graphic black moustache pattern on natural jute with a black handle — your go-to for café days, gifting, and everyday essentials.",
    specs: [
      "Eco-friendly jute fabric",
      "Cotton handle",
      "Compact size",
      "Light and durable",
    ],
  },
  {
    slug: "naturals-jute-tote",
    name: "Naturals Jute Tote",
    tier: "Everyday",
    oneLiner: "Pure, plain jute with cream cotton handles — minimal by design.",
    description:
      "Crafted from eco-friendly jute with durable cotton handles and a clean two-tone body. The minimal look that never goes out of style — perfect for grocery runs, work, and everyday essentials.",
    specs: [
      "100% natural jute fibres",
      "Cotton handles",
      "Two-tone natural body",
      "Strong build for daily use",
    ],
  },
];

/** Internal tier ordering for the collection grid (never shown to visitors). */
const tierOrder: Record<Tier, number> = {
  Premium: 0,
  "Signature Print": 1,
  Everyday: 2,
};

/** Products sorted by tier: Premium → Signature Print → Everyday. */
export const productsByTier: Product[] = [...products].sort(
  (a, b) => tierOrder[a.tier] - tierOrder[b.tier]
);

/** Home-page featured selection, in the brand skill's chosen order. */
export const featuredSlugs = [
  "heritage-bloom-tote",
  "pomegranate-tote",
  "bloom-tote",
] as const;

export const featuredProducts: Product[] = featuredSlugs
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is Product => Boolean(p));

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const productImage = (slug: string) => `/products/${slug}.jpg`;
