import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Tell us what you have in mind — wholesale, gifting, customisation, or a single piece you love. We read every message with care.",
};

/**
 * The product of interest is pre-filled from the `?product=` query param,
 * which product cards and detail pages link to. Reading searchParams here
 * (server side) keeps the client form simple and avoids a Suspense boundary.
 */
export default function ContactPage({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  const initialProduct = searchParams.product ?? "";

  return (
    <div className="container-edge py-section">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Enquire</p>
            <h1 className="mt-4 text-h2 text-ink">Let&rsquo;s talk.</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              Whether it is a single tote, a wholesale order, or a custom print
              for an occasion, send a note and we will reply by email. No
              pressure, no spam — just a real conversation.
            </p>

            {initialProduct && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm text-ink shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                Enquiring about{" "}
                <span className="font-medium">{initialProduct}</span>
              </p>
            )}

            <dl className="mt-10 space-y-5 text-sm">
              <div>
                <dt className="eyebrow text-clay">Email</dt>
                <dd className="mt-1.5 text-ink">
                  <a
                    href="mailto:hello@heritageregister.com"
                    className="hover:text-clay"
                  >
                    hello@heritageregister.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-clay">Where we are</dt>
                <dd className="mt-1.5 text-ink-soft">
                  Made in India · Shipped worldwide
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <EnquiryForm initialProduct={initialProduct} />
        </Reveal>
      </div>
    </div>
  );
}
