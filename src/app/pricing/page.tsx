import type { Metadata } from "next/types";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Faq } from "@/components/home/faq";
import { Pricing } from "@/components/home/pricing";
import { isSaleActive, lowestPrice, TIERS } from "@/lib/pricing";

const minPrice = lowestPrice();
const maxPrice = Math.max(...TIERS.map((t) => t.price));
const tierList = TIERS.map((t) => `${t.name} $${t.price}`).join(", ");
const title = `FocusMode Pricing: Free Plan & One-Time Pro ($${minPrice}–$${maxPrice})`;
const description = `Start free with 1 focus group, schedules, limits, and strict mode. Upgrade once for lifetime Pro: ${tierList}. No subscription.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    url: "./",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd />
      <main id="main">
        <Pricing initialSale={isSaleActive()} heading="h1" />
        <p className="container -mt-12 pb-16 text-sm text-muted-foreground lg:-mt-20 lg:pb-20">
          Coming from focusmode 2?{" "}
          <Link href="/whats-new/?pro=1" className="font-semibold text-foreground underline underline-offset-4">
            See what changed in v3
          </Link>
        </p>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
