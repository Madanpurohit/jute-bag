/**
 * Placeholder enquiry handler.
 *
 * Replace the body of this function to connect a real backend. Two common
 * options:
 *
 *  1. Formspree (no server code) — set the action on the form instead, or:
 *       const res = await fetch("https://formspree.io/f/your-id", {
 *         method: "POST",
 *         headers: { "Content-Type": "application/json", Accept: "application/json" },
 *         body: JSON.stringify(data),
 *       });
 *       if (!res.ok) throw new Error("Submission failed");
 *
 *  2. Your own email/API route — POST `data` to a Next.js Route Handler that
 *     forwards to Resend, SendGrid, Nodemailer, etc.
 *
 * The form only needs this to (a) resolve on success and (b) throw on failure.
 */

export interface EnquiryData {
  name: string;
  email: string;
  country: string;
  product?: string;
  message: string;
}

export async function submitEnquiry(data: EnquiryData): Promise<void> {
  // --- Placeholder: simulates a network round-trip and logs the payload. ---
  // Swap everything below for a real fetch() when you wire up a provider.
  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.info("[enquiry] would submit:", data);
  }

  await new Promise((resolve) => setTimeout(resolve, 900));

  // To test the error state, throw here instead of returning.
  return;
}
