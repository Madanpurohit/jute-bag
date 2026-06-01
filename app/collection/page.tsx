import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { productsByTier } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "The full collection of handcrafted jute and canvas totes — printed, woven, and plain. Each made to be carried for years.",
};

export default function CollectionPage() {
  return (
    <div className="container-edge py-section">
      <Reveal>
        <header className="max-w-2xl">
          <p className="eyebrow">The collection</p>
          <h1 className="mt-4 text-h2 text-ink">
            Seven totes. One honest fibre.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            From intricate block-prints to the plainest natural weave — browse
            the range and enquire about anything that catches your eye.
          </p>
        </header>
      </Reveal>

      {/* Tier order is an internal hint; products arrive pre-sorted. */}
      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {productsByTier.map((product, i) => (
          <Reveal key={product.slug} delay={(i % 3) * 0.08}>
            <ProductCard product={product} priority={i < 3} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
