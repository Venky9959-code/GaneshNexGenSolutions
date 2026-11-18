import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ganeshnexgen.website";

  const routes: {
    path: string;
    priority: number;
    changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
    images?: string[];
  }[] = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "daily",
      images: [
        `${baseUrl}/brand/logo.png`,
        `${baseUrl}/projects/magicalnoodles.png`,
        `${baseUrl}/projects/peakoo.png`,
        `${baseUrl}/projects/bezawada.png`,
        `${baseUrl}/projects/dialaseptic.png`,
      ],
    },
    {
      path: "/work",
      priority: 0.95,
      changeFrequency: "daily",
      images: [
        `${baseUrl}/projects/magicalnoodles.png`,
        `${baseUrl}/projects/peakoo.png`,
        `${baseUrl}/projects/bezawada.png`,
        `${baseUrl}/projects/dialaseptic.png`,
      ],
    },
    {
      path: "/case-studies",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [
        `${baseUrl}/projects/magicalnoodles.png`,
        `${baseUrl}/projects/peakoo.png`,
        `${baseUrl}/projects/bezawada.png`,
        `${baseUrl}/projects/dialaseptic.png`,
      ],
    },
    {
      path: "/about",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [`${baseUrl}/brand/logo.png`],
    },
    {
      path: "/why-us",
      priority: 0.85,
      changeFrequency: "weekly",
      images: [`${baseUrl}/brand/logo.png`],
    },
    {
      path: "/contact",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [`${baseUrl}/brand/logo.png`],
    },
    {
      path: "/privacy",
      priority: 0.5,
      changeFrequency: "monthly",
    },
    {
      path: "/terms",
      priority: 0.5,
      changeFrequency: "monthly",
    },
  ];

  return routes.map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
    ...(item.images ? { images: item.images } : {}),
  }));
}
