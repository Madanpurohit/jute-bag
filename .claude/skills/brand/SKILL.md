# Brand & Product Catalog Skill

Use this skill whenever building pages, writing copy, naming files, or making
content decisions for the jute bag catalog website. It is the single source of
truth for brand voice and the product range. The frontend-design skill governs
*how things look*; this skill governs *what they say and which products exist*.

---

## Brand

- **Name:** heritage register
- **Tagline options:** "Natural. Timeless. Yours." / "Simple. Stylish. Sustainable."
- **What we make:** Handcrafted jute and canvas tote bags — some plain, some
  printed, some block-printed with intricate motifs. Made in India, sold to
  conscious buyers worldwide.
- **Positioning:** Premium-sustainable, not bargain eco. Editorial and
  considered, closer to a design studio than a marketplace.

### Voice
- Warm, natural, unhurried. Speaks to people who care about craft and the planet.
- Never salesy, never use exclamation marks in body copy, never use words like
  "buy now," "cheap," or "deal."
- Favor short, confident sentences. Sensory and tactile language is good
  ("woven," "earthy," "soft cotton grip").
- British/neutral English spelling is fine for an international audience.

### Aesthetic cues (for reference; defer to frontend-design skill for specifics)
- Earthy neutrals: warm beige, soft cream, natural jute tan, deep charcoal text.
- Accent colours pulled sparingly from the products (terracotta orange, deep
  red, indigo blue, magenta).
- Generous whitespace, large serif display headlines, clean sans body.

---

## Catalog Rules

- **No prices anywhere on the public site.** This is a leads-only catalog.
- Every product card needs: name, hero image, one-line description, and an
  **"Enquire"** button.
- Every product detail page needs: large image, 2–3 sentence description,
  a short materials/specs block, and an **"Enquire about this product"** button
  that opens the contact form pre-filled with the product name.
- Image files live at `/public/products/[slug].jpg`. Use the exact slugs below.
- Group the collection page by tier order: Premium first, then Signature Print,
  then Everyday — but do not print the word "tier" or any pricing language on
  the site. Tiers are an internal ordering hint only.

---

## Products

### 1. Pomegranate Tote
- **slug:** `pomegranate-tote`
- **tier (internal):** Signature Print
- **one-liner:** Hand-drawn pomegranate print on natural jute, finished with a
  bold black cotton handle.
- **description:** A botanical sketch of pomegranates and leaves, screen-printed
  across woven jute. The black rope handle grounds the natural canvas for an
  everyday bag with quiet character.
- **specs:** 100% natural jute · cotton handle · printed one side · spacious
  everyday size.

### 2. Sienna Stripe Tote
- **slug:** `sienna-stripe-tote`
- **tier (internal):** Signature Print
- **one-liner:** Warm terracotta stripes woven through soft natural fibre, with
  a contrast front pocket.
- **description:** Texture and stripe in warm sienna and cream, with a bright
  orange handle and a handy front pocket. A refined, tactile bag that
  complements any outfit.
- **specs:** Woven jute-cotton blend · orange cotton handle · front pocket ·
  lightweight and durable.

### 3. Heritage Bloom Tote
- **slug:** `heritage-bloom-tote`
- **tier (internal):** Premium
- **one-liner:** Indigo-and-red block-print florals across structured jute — our
  most intricate design.
- **description:** A dense, hand-feel floral motif in deep indigo and red,
  printed on premium structured jute. Spacious, beautifully finished, and made
  to be gifted or carried daily.
- **specs:** Premium natural jute · matching jute handle · all-over block-print
  motif · spacious, structured body.

### 4. Mini Tote (Moustache)
- **slug:** `mini-tote-moustache`
- **tier (internal):** Everyday
- **one-liner:** Small size, big style — a playful moustache print on
  eco-friendly jute.
- **description:** Chic, compact and consciously crafted. A graphic black
  moustache pattern on natural jute with a black handle — your go-to for café
  days, gifting, and everyday essentials.
- **specs:** Eco-friendly jute fabric · cotton handle · compact size · light and
  durable.

### 5. Bloom Tote
- **slug:** `bloom-tote`
- **tier (internal):** Signature Print
- **one-liner:** Fresh orange-and-green floral on premium cream canvas.
- **description:** A bright, painterly floral on a clean cream canvas body with
  natural jute trim and soft rope handles. Fresh pattern, everyday style.
- **specs:** Premium canvas with jute trim · padded cotton handles · printed one
  side · lightweight everyday size.

### 6. Naturals Jute Tote
- **slug:** `naturals-jute-tote`
- **tier (internal):** Everyday
- **one-liner:** Pure, plain jute with cream cotton handles — minimal by design.
- **description:** Crafted from eco-friendly jute with durable cotton handles
  and a clean two-tone body. The minimal look that never goes out of style —
  perfect for grocery runs, work, and everyday essentials.
- **specs:** 100% natural jute fibres · cotton handles · two-tone natural body ·
  strong build for daily use.

### 7. Elephant Heritage Tote
- **slug:** `elephant-heritage-tote`
- **tier (internal):** Premium
- **one-liner:** Ethnic elephant motif in charcoal and magenta on premium jute,
  with a pink cotton handle.
- **description:** An ethnic elephant motif with a modern touch, printed on
  premium natural jute and finished with a vivid pink cotton handle. Eco-conscious
  living meets timeless design — ideal for everyday use and gifting.
- **specs:** 100% natural jute · pink cotton handle · approx. 30 (W) × 35 (H) ×
  12 (D) cm · ethnic elephant print.

---

## Featured selection (for the home page)
Show these three as featured, in this order:
1. Heritage Bloom Tote (premium hero)
2. Pomegranate Tote (signature character)
3. Bloom Tote (bright, approachable)

## Values strip (home page icons)
Eco-Friendly · Durable · Handcrafted · Conscious Choice

## About-page themes
Sustainability of jute (biodegradable, carbon-neutral fibre); Indian
craftsmanship; the idea that a beautiful everyday object can also be a
responsible one. Keep it to ~150 words, warm and unhurried.

## Contact / enquiry form fields
Name · Email · Country · Product of interest (optional, pre-filled from product
pages) · Message. Show a friendly success state on submit.
