import { browsersLabel, CHROME_STORE_URL, isSaleActive, priceOf, SALE, TIERS } from "@/lib/pricing";
import { FAQS } from "@/components/home/faq";

const ORG = "https://focusmode.app/#organization";

export function JsonLd({ faq = false }: { faq?: boolean }) {
  const sale = isSaleActive();
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORG,
      name: "FocusMode",
      alternateName: "focusmode",
      url: "https://focusmode.app/",
      logo: "https://focusmode.app/focusmode-logo.png",
      email: "hey@focusmode.app",
      sameAs: [
        CHROME_STORE_URL,
        "https://alternativeto.net/software/focusmode/about/",
        "https://www.saashub.com/focusmode",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://focusmode.app/#website",
      name: "FocusMode - Mindful Website Blocker for Chrome",
      alternateName: "FocusMode",
      url: "https://focusmode.app/",
      publisher: { "@id": ORG },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": "https://focusmode.app/#software",
      name: "FocusMode - Mindful Website Blocker for Chrome",
      alternateName: ["FocusMode", "focusmode"],
      description:
        "FocusMode is a local-first mindful website blocker for Chrome, Edge, Brave, and Arc that replaces hard blocks with 7 calming interventions, path-level URL rules, per-group schedules, daily time limits, counted breaks, and strict mode.",
      url: "https://focusmode.app/",
      applicationCategory: "BrowserApplication",
      operatingSystem: "Chrome, Edge, Brave, Arc",
      softwareVersion: "3.1.3",
      installUrl: CHROME_STORE_URL,
      author: { "@id": ORG },
      featureList: [
        "7 mindful friction interventions (Shader Light, Texture Field, Breathing Exercise, Hold to Continue, Slide to Continue, Pixel Animation, Instant Block)",
        "Path-level URL rules and ! exceptions (e.g. youtube.com/shorts/*, instagram.com/reels/*)",
        "Site groups with schedules, daily time limits, and allow-only mode",
        "Counted daily breaks with optional escalation and streaks",
        "Strict mode (1 to 15 minutes)",
        "Local-first privacy with zero tracking and no account required",
      ],
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        ...TIERS.map((t) => ({
          "@type": "Offer",
          name: `Pro ${t.name} (${browsersLabel(t)})`,
          price: String(priceOf(t, sale)),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://focusmode.app/pricing/",
          ...(sale && SALE.end && { priceValidUntil: SALE.end.toISOString().slice(0, 10) }),
        })),
      ],
    },
    ...(faq
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]
      : []),
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}

export function PageJsonLd({
  parent,
  name,
  faqs,
}: {
  parent: { name: string; path: string };
  name: string;
  faqs: { q: string; a: string }[];
}) {
  const crumbs = [{ name: "Home", path: "/" }, parent];
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `https://focusmode.app${c.path}`,
        })),
        { "@type": "ListItem", position: crumbs.length + 1, name },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
