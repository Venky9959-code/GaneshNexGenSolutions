import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies & Client ROI — Measurable Engineering Impact",
  description:
    "Real data and technical case studies: See how Ganesh NexGen Solutions increased direct mobile orders by +45%, automated 70%+ WhatsApp bookings, and replaced manual operations.",
  keywords: [
    "Ganesh NexGen case studies",
    "software engineering ROI",
    "web development conversion results",
    "WhatsApp booking automation case study",
    "Next.js performance results",
  ],
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies & Measurable Impact | Ganesh NexGen Solutions",
    description: "Real data, architecture breakdowns, and client conversion results.",
    url: "https://ganeshnexgen.website/case-studies",
    type: "website",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        alt: "Ganesh NexGen Solutions Case Studies and ROI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Measurable Impact | Ganesh NexGen Solutions",
    description: "Real data, architecture breakdowns, and client conversion results.",
    images: ["/brand/logo.png"],
  },
};

const caseStudiesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://ganeshnexgen.website/case-studies#webpage",
  url: "https://ganeshnexgen.website/case-studies",
  name: "Client Case Studies & Engineering Impact — Ganesh NexGen Solutions",
  description: "Real data, architecture breakdowns, and conversion results delivered by Ganesh NexGen Solutions.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "Article",
        position: 1,
        headline: "Interactive digital dining menu saving 28% in aggregator commissions",
        description: "Built a vibrant visual ordering web app with interactive food cards, real-time kitchen availability, and direct UPI checkout.",
        author: {
          "@type": "Organization",
          name: "Ganesh NexGen Solutions",
        },
      },
    ],
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesJsonLd) }}
      />
      {children}
    </>
  );
}
