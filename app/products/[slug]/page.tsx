import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { ArrowIcon } from "@/components/icons";
import {
  products,
  getProduct,
  productImage,
  productsByTier,
} from "@/lib/products";

// Pre-render every product page at build time (zero-config static export).
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.oneLiner,
    openGraph: {
      title: product.name,
      description: product.oneLiner,
      images: [productImage(product.slug)],
    },
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  // A couple of other pieces to round out the page.
  const related = productsByTier
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="container-edge py-section">
      {/* Breadcrumb */}
      <nav className="mb-10 text-sm text-ink-soft">
        <Link href="/collection" className="hover:text-ink">
          Collection
        </Link>
        <span className="mx-2 text-ink/25">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-soft bg-sand shadow-lift">
            <Image
              src={productImage(product.slug)}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Details */}
        <Reveal delay={0.1}>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">heritage register</p>
            <h1 className="mt-4 text-h2 text-ink">{product.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              {product.description}
            </p>

            {/* Materials / specs */}
            <div className="mt-9">
              <p className="eyebrow text-clay">Materials & details</p>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-jute" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                className="btn-primary w-full sm:w-auto"
              >
                Enquire about this product
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-sm text-ink-soft">
                Available made-to-order. Tell us quantities or customisation and
                we will follow up by email.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Related */}
      <section className="mt-section">
        <Reveal>
          <h2 className="text-h2 text-ink">You might also like</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
