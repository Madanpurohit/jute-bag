# heritage register

A catalog & lead-generation website for **heritage register** — handcrafted
jute and canvas totes, made in India for conscious buyers worldwide.

Editorial, natural, premium. Built as a considered brand site, not a generic
e-commerce template. No prices, no cart, no payments — just a beautiful catalog
and an enquiry form.

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Motion:** Framer Motion (subtle scroll & hover)
- **Deploy target:** Vercel (zero config)

---

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # lint
```

---

## Adding your product images

Product photos live in **`public/products/`** and are referenced by **slug**.
Each product expects a single file:

```
public/products/[slug].jpg
```

The seven slugs are:

| Product                | File to drop in                          |
| ---------------------- | ---------------------------------------- |
| Heritage Bloom Tote    | `public/products/heritage-bloom-tote.jpg`    |
| Elephant Heritage Tote | `public/products/elephant-heritage-tote.jpg` |
| Pomegranate Tote       | `public/products/pomegranate-tote.jpg`       |
| Sienna Stripe Tote     | `public/products/sienna-stripe-tote.jpg`     |
| Bloom Tote             | `public/products/bloom-tote.jpg`             |
| Mini Tote (Moustache)  | `public/products/mini-tote-moustache.jpg`    |
| Naturals Jute Tote     | `public/products/naturals-jute-tote.jpg`     |

**To swap in your real photos:** replace the file of the same name. No code
changes needed.

Tips for best results:

- Use a **portrait 4:5** crop (e.g. 1200 × 1500 px). Cards and detail images
  use that aspect ratio.
- Keep files reasonably sized (JPEGs under ~500 KB each is ideal); Next.js
  optimises them automatically at request time.
- The filename **must** match the slug exactly, lowercase, with hyphens.

### Adding, removing, or editing products

All product copy and the catalog list live in one file:
**`lib/products.ts`**. Edit names, descriptions, specs, or add a new product
object there (give it a unique `slug` and drop a matching image in
`public/products/`). The home featured selection and tier ordering are defined
in the same file.

---

## Wiring up the enquiry form

The form currently calls a **placeholder handler** that simulates a successful
submit and logs the payload to the console. Connect it to a real backend by
editing **`lib/submitEnquiry.ts`**:

**Option A — Formspree (no server code):**

```ts
export async function submitEnquiry(data: EnquiryData): Promise<void> {
  const res = await fetch("https://formspree.io/f/your-form-id", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Submission failed");
}
```

**Option B — your own email service:** create a Next.js Route Handler (e.g.
`app/api/enquiry/route.ts`) that forwards `data` to Resend, SendGrid, or
Nodemailer, then `fetch("/api/enquiry", …)` from `submitEnquiry`.

The form only needs the function to **resolve** on success and **throw** on
failure — the success and error states are handled for you.

---

## Deploying to Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and **import** the repo.
3. Vercel auto-detects Next.js — no configuration is required. Click **Deploy**.

That's it. Every push to your main branch redeploys automatically.

> No environment variables are needed for the default build. If you wire the
> form to a service that uses a secret key, add it under
> **Project → Settings → Environment Variables** and read it inside your Route
> Handler.

---

## Project structure

```
app/
  layout.tsx              Root layout — fonts, header, footer, metadata
  page.tsx                Home (hero, featured, values, CTA)
  globals.css             Tailwind layers + design tokens
  collection/page.tsx     Product grid (sorted by internal tier order)
  products/[slug]/page.tsx  Product detail (static-generated per product)
  about/page.tsx          Brand story
  contact/page.tsx        Enquiry form (pre-fills ?product=)
  not-found.tsx           404
  icon.svg                Favicon
components/
  SiteHeader.tsx          Sticky nav with mobile menu
  SiteFooter.tsx
  Hero.tsx                Animated full-bleed hero
  ValuesStrip.tsx         Eco/values section with line icons
  ProductCard.tsx         Reusable catalog card
  EnquiryForm.tsx         Form with success / error states
  Reveal.tsx              Scroll fade-up wrapper (respects reduced-motion)
  icons.tsx               Hand-tuned line icons
lib/
  products.ts             Single source of truth for catalog + copy
  submitEnquiry.ts        Placeholder form handler — connect your backend here
public/products/          Your product images (by slug)
```

---

## Design system

- **Colours:** warm cream base, sand panels, natural jute tan & clay, deep
  charcoal text, with terracotta / indigo accents used sparingly. Defined in
  `tailwind.config.ts`.
- **Type:** _Fraunces_ (display serif) + _Hanken Grotesk_ (body sans), loaded
  via `next/font`.
- **Feel:** generous whitespace, soft layered shadows, rounded corners, a
  subtle film-grain texture, and calm staggered motion. No hard borders.

All animation respects `prefers-reduced-motion`.
