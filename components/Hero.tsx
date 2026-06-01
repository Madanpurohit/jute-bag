"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { productImage } from "@/lib/products";
import { ArrowIcon } from "@/components/icons";

/**
 * Full-bleed editorial hero. A large serif headline reveals word-by-word
 * over a warm textured field, with the premium tote anchored to one side.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const words = ["Natural.", "Timeless.", "Yours."];

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  };
  const word = {
    hidden: reduce ? {} : { opacity: 0, y: "0.6em" },
    show: {
      opacity: 1,
      y: "0em",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="grain relative overflow-hidden bg-gradient-to-b from-sand to-cream">
      {/* Soft organic glow behind the type. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-jute/25 blur-3xl"
      />

      <div className="container-edge relative grid items-center gap-12 pb-section pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05, duration: 0.6 }}
            className="eyebrow"
          >
            Handcrafted jute & canvas totes
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-6 text-hero font-display text-ink"
          >
            {words.map((w) => (
              <span key={w} className="inline-block overflow-hidden pr-[0.18em]">
                <motion.span variants={word} className="inline-block">
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft"
          >
            Woven by hand in India and carried the world over. Bags made from an
            earthy, honest fibre — for people who care about craft and the
            planet in equal measure.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/collection" className="btn-primary">
              Explore the collection
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn-ghost">
              Our story
            </Link>
          </motion.div>
        </div>

        {/* Hero image — the premium block-print tote. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-soft shadow-lift">
            <Image
              src={productImage("heritage-bloom-tote")}
              alt="Heritage Bloom Tote — indigo and red block-print on structured jute"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          {/* Floating caption chip. */}
          <div className="absolute -bottom-5 left-6 rounded-full bg-cream/90 px-5 py-2.5 text-sm shadow-soft backdrop-blur-sm">
            <span className="text-clay">Featured</span>
            <span className="mx-2 text-ink/20">·</span>
            <span className="text-ink">Heritage Bloom Tote</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
