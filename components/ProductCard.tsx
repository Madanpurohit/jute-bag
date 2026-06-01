"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { productImage } from "@/lib/products";
import { ArrowIcon } from "@/components/icons";

/**
 * Catalog card: image, name, one-liner, and an Enquire action.
 * No prices, per brand rules. The whole card links to the detail page;
 * the Enquire button deep-links to the contact form pre-filled with the
 * product name.
 */
export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <motion.article
      whileHover="hover"
      className="group flex flex-col"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden rounded-soft bg-sand shadow-soft transition-shadow duration-500 group-hover:shadow-lift"
      >
        <div className="aspect-[4/5] w-full">
          <motion.div
            variants={{ hover: { scale: 1.04 } }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <Image
              src={productImage(product.slug)}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              priority={priority}
            />
          </motion.div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-snug text-ink">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
          {product.oneLiner}
        </p>
        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-ink transition-colors hover:text-clay"
        >
          Enquire
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 ease-gentle group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
