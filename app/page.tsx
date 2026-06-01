import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ValuesStrip } from "@/components/ValuesStrip";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import { featuredProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Featured products */}
      <section className="container-edge py-section">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected pieces</p>
              <h2 className="mt-4 text-h2 text-ink">Three to begin with.</h2>
            </div>
            <Link
              href="/collection"
              className="group inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-ink hover:text-clay"
            >
              View full collection
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 ease-gentle group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.08}>
              <ProductCard product={product} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <ValuesStrip />

      {/* Closing call-to-action */}
      <section className="container-edge py-section">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-soft bg-sand px-6 py-20 text-center shadow-soft sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-jute/30 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow">Made to order, made with care</p>
              <h2 className="mt-5 text-h2 text-ink">
                Carry something with a conscience.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
                Wholesale, gifting, or a single piece you love — tell us what
                you have in mind and we will take it from there.
              </p>
              <Link href="/contact" className="btn-primary mt-9">
                Start an enquiry
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
