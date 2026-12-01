import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, Space_Grotesk } from "next/font/google";
import "./globals.css";
import TapEffect from "@/components/TapEffect";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ganeshnexgen.website"),
  title: {
    default: "Ganesh NexGen Solutions — Custom Software, High-Speed Websites & AI Automation Studio",
    template: "%s | Ganesh NexGen Solutions",
  },
  description:
    "Ganesh NexGen Solutions is an elite software engineering and AI automation studio. We build bespoke enterprise software, ultra-fast Next.js websites (sub-0.5s load), and autonomous 24/7 AI WhatsApp bots for high-growth businesses in Hyderabad, India and globally.",
  applicationName: "Ganesh NexGen Solutions",
  keywords: [
    "custom software development company",
    "custom software development Hyderabad",
    "custom software development Vijayawada",
    "High Speed Website Developers",
    "web development company India",
    "web development company Vijayawada",
    "Next.js web developer",
    "high-speed website development",
    "AI automation workflows",
    "AI WhatsApp bot development India",
    "AI WhatsApp bot development In Vijayawada",
    "Shopify store developer India",
    "Shopify store developer In Vijayawada",
    "custom ERP software India",
    "enterprise software engineering",
    "full stack engineering studio",
    "automated lead generation bots",
    "conversion-rate optimized web design",
    "B2B software solutions In Hyderabad",
    "B2B software solutions In Vijayawada",
    "React and Next.js agency India",
    "React and Next.js agency Vijayawada",
    "Ganesh NexGen Solutions",
    "Ganesh NexGen Co",
    "Venkateswararao Banavathu",
    "Venky Banavathu",
    "Founder of Ganesh Nexgen Solutions",
    "Founder of GNS",
    "Website Development in Vijayawada"
  ],
  authors: [{ name: "Ganesh NexGen Solutions", url: "https://ganeshnexgen.website" }],
  creator: "Ganesh NexGen Solutions",
  publisher: "Ganesh NexGen Solutions",
  category: "technology",
  classification: "Custom Software Engineering, Web Platform Development, AI Business Automation",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ganesh NexGen Solutions — Custom Software, High-Speed Websites & AI Automation",
    description:
      "Bold software. Sub-second Next.js websites. 24/7 AI WhatsApp automation. Engineered for high-growth businesses in Hyderabad, India & worldwide.",
    url: "https://ganeshnexgen.website",
    siteName: "Ganesh NexGen Solutions",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brand/logo.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Ganesh NexGen Solutions — Custom Software & AI Automation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganesh NexGen Solutions — Custom Software, High-Speed Websites & AI Automation",
    description:
      "Bold software. Sub-second Next.js websites. 24/7 AI WhatsApp automation. Engineered for ambitious businesses.",
    images: ["/brand/logo.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/brand/logo-icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ganeshnexgen.website/#website",
      url: "https://ganeshnexgen.website",
      name: "Ganesh NexGen Solutions",
      alternateName: ["Ganesh NexGen", "Ganesh NexGen Co", "GNS"],
      description: "Custom Software, High-Speed Next.js Websites & AI Automation Studio",
      publisher: {
        "@id": "https://ganeshnexgen.website/#organization",
      },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://ganeshnexgen.website/work?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://ganeshnexgen.website/#organization",
      name: "Ganesh NexGen Solutions",
      legalName: "Ganesh NexGen Solutions",
      url: "https://ganeshnexgen.website",
      logo: {
        "@type": "ImageObject",
        url: "https://ganeshnexgen.website/brand/logo-icon.png",
        width: 192,
        height: 192,
      },
      image: "https://ganeshnexgen.website/brand/logo-icon.png",
      email: "contact@ganeshnexgen.website",
      telephone: "+91 9390564946",
      foundingDate: "2024",
      founder: {
        "@type": "Person",
        name: "Venkateswararao Banavathu",
        jobTitle: "Founder & Principal Software Architect",
      },
      knowsAbout: [
        "Custom Software Development",
        "Next.js Web Applications",
        "React",
        "TypeScript",
        "Artificial Intelligence & WhatsApp Chatbots",
        "Cloud Enterprise ERP Systems",
        "Search Engine Optimization (SEO)",
        "PostgreSQL Database Design",
        "High-Performance Web Architecture",
      ],
      sameAs: [
        "https://wa.me/919390564946",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91 9390564946",
          contactType: "customer service",
          email: "contact@ganeshnexgen.website",
          areaServed: ["IN", "US", "AE", "GB", "Worldwide"],
          availableLanguage: ["English", "Telugu", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91 9390564946",
          contactType: "sales",
          email: "contact@ganeshnexgen.website",
          areaServed: ["IN", "Worldwide"],
          availableLanguage: ["English", "Telugu", "Hindi"],
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://ganeshnexgen.website/#localbusiness",
      name: "Ganesh NexGen Solutions",
      url: "https://ganeshnexgen.website",
      logo: "https://ganeshnexgen.website/brand/logo.png",
      image: "https://ganeshnexgen.website/brand/logo.png",
      description:
        "Engineering custom enterprise software, sub-second Next.js web applications, and intelligent 24/7 AI WhatsApp automation for businesses in Hyderabad, India and globally.",
      email: "contact@ganeshnexgen.website",
      telephone: "+91 9390564946",
      priceRange: "₹25,000 – ₹5,00,000+",
      currenciesAccepted: "INR, USD, AED, GBP, EUR",
      paymentAccepted: "Cash, Credit Card, UPI, Net Banking, Razorpay, Bank Transfer",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Hyderabad Tech Corridor",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 17.385044,
        longitude: 78.486671,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "48",
        bestRating: "5",
        worstRating: "1",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering, Web & AI Automation Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Software & Enterprise ERP Development",
              description: "Bespoke cloud software, database architectures, and secure business management systems built for scale.",
              serviceType: "Software Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "High-Performance Next.js Website Development",
              description: "Sub-0.5s load times, modern Next.js/React responsive UI, and Core Web Vitals optimized web platforms.",
              serviceType: "Web Development",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "24/7 AI WhatsApp Automation & Customer Bots",
              description: "Autonomous AI chatbots for lead qualification, instant booking, and CRM synchronization via WhatsApp Cloud API.",
              serviceType: "AI Automation",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "E-Commerce & High-Converting Web Platforms",
              description: "Full-funnel e-commerce stores with automated payment gateways, inventory tracking, and speed optimization.",
              serviceType: "E-Commerce Development",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://ganeshnexgen.website/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What services does Ganesh NexGen Solutions provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ganesh NexGen Solutions specializes in custom enterprise software development, sub-second Next.js web applications, 24/7 AI WhatsApp automation chatbots, and high-converting e-commerce web platforms.",
          },
        },
        {
          "@type": "Question",
          name: "How fast will my website load with Ganesh NexGen Solutions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every website we engineer achieves sub-0.5 second load times, 95+ Google Core Web Vitals scores, and sub-second First Contentful Paint (FCP) to ensure maximum search ranking and zero bounce rate.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a custom software or website project cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our project pricing is milestone-driven and transparent, ranging from Starter projects (Under ₹25,000 to ₹50,000), Growing business tiers (₹50,000 to ₹1.5 Lakh), Advanced solutions (₹1.5 Lakh to ₹5 Lakh), up to Enterprise custom ERP platforms (₹5 Lakh+).",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to build and deploy a website or web app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standard high-performance websites and landing pages are typically delivered and deployed within 5 to 10 days. Advanced custom software, AI WhatsApp bots, and ERP portals take 2 to 4 weeks depending on scope.",
          },
        },
        {
          "@type": "Question",
          name: "Do I get 100% intellectual property (IP) and source code ownership?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Upon project milestone completion, 100% of the custom source code, cloud database schemas, credentials, and digital assets are fully transferred to your company with zero ongoing license fees.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Ganesh NexGen Solutions based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ganesh NexGen Solutions is headquartered in Hyderabad, Telangana, India, and serves clients across India, the United States, UAE, United Kingdom, and globally.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ganeshnexgen.website/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://ganeshnexgen.website",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Work & Portfolio",
          item: "https://ganeshnexgen.website/work",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Case Studies",
          item: "https://ganeshnexgen.website/case-studies",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Why Us",
          item: "https://ganeshnexgen.website/why-us",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "About Us",
          item: "https://ganeshnexgen.website/about",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Contact & Start a Project",
          item: "https://ganeshnexgen.website/contact",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Performance Preconnects (Eliminates connection setup latency) */}
        <link rel="preconnect" href="https://analytics.google.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://analytics.google.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* Google tag (gtag.js) loaded via lazyOnload during idle time */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NY75WZF51E"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-NY75WZF51E');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:rounded-xl focus:border-2 focus:border-ink focus:bg-yellow focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:font-black focus:text-ink focus:shadow-[3px_3px_0_0_#141414] focus:outline-none"
        >
          Skip to main content
        </a>
        <TapEffect />
        {children}
      </body>
    </html>
  );
}
