import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import { productImage } from "@/lib/products";

export const metadata: Metadata = {
  title: "About",
  description:
    "Our story — the sustainability of jute, Indian craftsmanship, and the belief that a beautiful everyday object can also be a responsible one.",
};

export default function AboutPage() {
  return (
    <div className="py-section">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h1 className="mt-4 max-w-3xl text-h2 text-ink">
            A beautiful everyday object can also be a responsible one.
          </h1>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div className="max-w-prose space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Jute is one of the oldest fibres we know — soft to the hand,
                quietly strong, and entirely of the earth. It grows quickly with
                little water, returns to the soil when its long life is done,
                and draws down carbon as it grows. We chose it because it asks
                little and gives much.
              </p>
              <p>
                Every bag is made in India by people who have spent years with
                this material. The fibre is woven, the motifs are printed by
                hand, and each piece is cut and stitched with the kind of care
                that machines cannot fake. Some are plain, some are block-printed
                with intricate florals — all are built to be carried for years.
              </p>
              <p>
                We are not interested in the disposable. We make a small range,
                well, and we make it to last. That is the whole idea: simple,
                stylish, and sustainable, with nothing about it that you would
                want to throw away.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-soft shadow-lift">
              <Image
                src={productImage("naturals-jute-tote")}
                alt="Naturals Jute Tote — pure plain jute with cream cotton handles"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Inline CTA */}
      <div className="container-edge mt-section">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-soft bg-ink px-8 py-12 text-cream sm:flex-row sm:items-center sm:px-12">
            <div>
              <h2 className="font-display text-2xl">
                Bring a little of it home.
              </h2>
              <p className="mt-2 text-cream/70">
                Browse the collection or start an enquiry — we would love to
                hear from you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/collection"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-jute"
              >
                View collection
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-cream ring-1 ring-inset ring-cream/30 transition-colors hover:bg-cream/10"
              >
                Enquire
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
