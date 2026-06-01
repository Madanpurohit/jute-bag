import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Distinctive display serif with optical sizing for soft, editorial headlines.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

// Clean humanist sans for body and UI — not Inter/Roboto.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://heritage-register.vercel.app"),
  title: {
    default: "heritage register — Natural. Timeless. Yours.",
    template: "%s · heritage register",
  },
  description:
    "Handcrafted jute and canvas totes, made in India for conscious buyers worldwide. A considered catalog of natural, durable, beautifully printed bags.",
  keywords: [
    "jute bags",
    "canvas totes",
    "sustainable bags",
    "handcrafted totes",
    "eco-friendly",
  ],
  openGraph: {
    title: "heritage register — Natural. Timeless. Yours.",
    description:
      "Handcrafted jute and canvas totes, made in India for conscious buyers worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
