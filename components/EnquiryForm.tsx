"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { submitEnquiry, type EnquiryData } from "@/lib/submitEnquiry";
import { products } from "@/lib/products";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "w-full rounded-xl bg-cream px-4 py-3.5 text-ink placeholder:text-ink-soft/50 " +
  "shadow-[inset_0_0_0_1px_rgba(42,37,32,0.08)] outline-none transition-shadow duration-300 " +
  "focus:shadow-[inset_0_0_0_1.5px_rgba(168,133,93,0.7)]";

const labelBase = "mb-1.5 block text-sm font-medium text-ink";

/**
 * Enquiry form. `initialProduct` pre-fills the product of interest when a
 * visitor arrives from a product page (?product=...).
 */
export function EnquiryForm({ initialProduct = "" }: { initialProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<EnquiryData>({
    name: "",
    email: "",
    country: "",
    product: initialProduct,
    message: "",
  });

  const update =
    (field: keyof EnquiryData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitEnquiry(form);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative rounded-soft bg-sand p-6 shadow-soft sm:p-10">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center py-12 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-clay/15 text-clay">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <h3 className="mt-6 font-display text-3xl text-ink">Thank you</h3>
            <p className="mt-3 max-w-sm text-ink-soft">
              Your enquiry is on its way. We read every message with care and
              will be in touch soon — keep an eye on your inbox.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm({
                  name: "",
                  email: "",
                  country: "",
                  product: initialProduct,
                  message: "",
                });
                setStatus("idle");
              }}
              className="btn-ghost mt-8"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelBase}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  className={inputBase}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className={labelBase}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  className={inputBase}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="country" className={labelBase}>
                  Country
                </label>
                <input
                  id="country"
                  type="text"
                  required
                  autoComplete="country-name"
                  value={form.country}
                  onChange={update("country")}
                  className={inputBase}
                  placeholder="Where you're writing from"
                />
              </div>
              <div>
                <label htmlFor="product" className={labelBase}>
                  Product of interest{" "}
                  <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <select
                  id="product"
                  value={form.product}
                  onChange={update("product")}
                  className={`${inputBase} appearance-none bg-[length:20px] bg-[right_1rem_center] bg-no-repeat`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%235C544A' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                  }}
                >
                  <option value="">No particular product</option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelBase}>
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className={`${inputBase} resize-none`}
                placeholder="Tell us what you have in mind — quantities, customisation, timelines, or anything else."
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-terracotta">
                Something went wrong sending your enquiry. Please try again, or
                email us directly at hello@heritageregister.com.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary w-full sm:w-auto disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send enquiry"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
