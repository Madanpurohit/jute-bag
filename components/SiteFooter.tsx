import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-section overflow-hidden bg-ink text-cream">
      <div className="container-edge grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-display text-2xl">
            heritage<span className="text-jute">.</span>register
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Handcrafted jute and canvas totes, made in India for conscious
            buyers worldwide. Simple. Stylish. Sustainable.
          </p>
        </div>

        <div>
          <p className="eyebrow text-jute">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            <li>
              <Link href="/collection" className="hover:text-cream">
                Collection
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-cream">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cream">
                Enquire
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-jute">Get in touch</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            <li>
              <a href="mailto:hello@heritageregister.com" className="hover:text-cream">
                hello@heritageregister.com
              </a>
            </li>
            <li className="text-cream/60">Made in India · Shipped worldwide</li>
          </ul>
        </div>
      </div>

      <div className="container-edge flex flex-col gap-2 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} heritage register. All rights reserved.</p>
        <p>Natural. Timeless. Yours.</p>
      </div>
    </footer>
  );
}
