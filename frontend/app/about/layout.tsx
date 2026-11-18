import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Software Architects & AI Automation Engineers",
  description:
    "Meet the founders and software engineers behind Ganesh NexGen Solutions in Hyderabad, India. Dedicated to sub-second Next.js page speeds, clean software architecture, and automated AI workflows.",
  keywords: [
    "about Ganesh NexGen Solutions",
    "software engineers Hyderabad",
    "Venkateswararao Banavathu",
    "Next.js architects India",
    "AI automation specialists",
    "custom software founders",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Ganesh NexGen Solutions — Software Architects & AI Engineers",
    description: "Meet the engineering minds building next-gen software, websites, and AI automation.",
    url: "https://ganeshnexgen.website/about",
    type: "website",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        alt: "About Ganesh NexGen Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ganesh NexGen Solutions — Software Architects & AI Engineers",
    description: "Meet the engineering minds building next-gen software, websites, and AI automation.",
    images: ["/brand/logo.png"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://ganeshnexgen.website/about#webpage",
  url: "https://ganeshnexgen.website/about",
  name: "About Ganesh NexGen Solutions",
  description: "Meet the founders and software architects behind Ganesh NexGen Solutions.",
  mainEntity: {
    "@type": "Organization",
    name: "Ganesh NexGen Solutions",
    url: "https://ganeshnexgen.website",
    founder: [
      {
        "@type": "Person",
        name: "Venkateswararao Banavathu",
        jobTitle: "Founder — Strategy & Software Architecture",
        description: "Specialized in sub-second Next.js page speeds, clean software architecture, and custom cloud ERP systems.",
      },
      {
        "@type": "Person",
        name: "Ganesh",
        jobTitle: "Founder — Tech & AI Engineering",
        description: "Full-stack engineer specializing in autonomous 24/7 AI WhatsApp bots and high-throughput web systems.",
      },
    ],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
