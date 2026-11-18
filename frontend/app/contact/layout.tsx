import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a Project — Contact Software & Web Engineering",
  description:
    "Direct contact with Ganesh NexGen Solutions lead engineers. Reach us at contact@ganeshnexgen.website or initiate a quick inquiry to discuss your custom software, Next.js website, or AI automation project. Response within 24 hours.",
  keywords: [
    "contact Ganesh NexGen Solutions",
    "hire Next.js developer India",
    "custom software quote Hyderabad",
    "AI WhatsApp bot pricing",
    "start a web project India",
    "software engineering inquiry",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Start a Project | Ganesh NexGen Solutions",
    description: "Tell us your vision. We engineer the software. Response within 24 hours.",
    url: "https://ganeshnexgen.website/contact",
    type: "website",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        alt: "Contact Ganesh NexGen Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Start a Project | Ganesh NexGen Solutions",
    description: "Tell us your vision. We engineer the software. Response within 24 hours.",
    images: ["/brand/logo.png"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://ganeshnexgen.website/contact#webpage",
  url: "https://ganeshnexgen.website/contact",
  name: "Contact Ganesh NexGen Solutions — Start a Project",
  description: "Direct contact with Ganesh NexGen Solutions lead engineers. Response within 24 hours.",
  mainEntity: {
    "@type": "Organization",
    name: "Ganesh NexGen Solutions",
    telephone: "+91 9390564946",
    email: "contact@ganeshnexgen.website",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91 9390564946",
      contactType: "sales and customer service",
      email: "contact@ganeshnexgen.website",
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
