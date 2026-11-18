import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Work & Engineering Portfolio — Software & Web Projects",
  description:
    "Explore live production websites, custom software, and AI systems shipped by Ganesh NexGen Solutions: Magical Noodles, bespoke web apps, WhatsApp automation bots, and fast commercial storefronts.",
  keywords: [
    "Ganesh NexGen portfolio",
    "web development portfolio India",
    "Next.js live projects",
    "custom software showcase",
    "production case studies",
    "Magical Noodles web app",
  ],
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Selected Work & Engineering Portfolio | Ganesh NexGen Solutions",
    description: "Real production software, websites, and AI systems built for ambitious businesses.",
    url: "https://ganeshnexgen.website/work",
    type: "website",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        alt: "Ganesh NexGen Solutions Portfolio & Engineering Work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work & Engineering Portfolio | Ganesh NexGen Solutions",
    description: "Real production software, websites, and AI systems built for ambitious businesses.",
    images: ["/brand/logo.png"],
  },
};

const workJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://ganeshnexgen.website/work#webpage",
  url: "https://ganeshnexgen.website/work",
  name: "Selected Work & Production Portfolio — Ganesh NexGen Solutions",
  description: "Live production software, websites, and automated AI systems built by Ganesh NexGen Solutions.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Magical Noodles",
        url: "https://magicalnoodles.vercel.app",
        description: "Modern fast-casual dining experience with interactive digital menu, sub-second speed, and fast mobile ordering.",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Peakoo Creative Studio",
        description: "High-converting creative agency portfolio with fluid Next.js motion and sub-second inbound lead capture.",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Bezawada Fleet Mobility",
        description: "Instant 1-tap WhatsApp booking portal for 24/7 self-drive and chauffeur fleet reservations.",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Dial-A-Septic 24/7 Emergency Dispatch",
        description: "Hyper-fast emergency dispatch portal dominating local search with 1-tap WhatsApp location sharing.",
      },
    ],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      {children}
    </>
  );
}
