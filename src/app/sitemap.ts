import type { MetadataRoute } from "next";

import { publications } from "@/content/publications";
import { site } from "@/content/site";
import { works } from "@/content/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "monthly", priority: 1, lastModified },
    {
      url: `${site.url}/works`,
      changeFrequency: "monthly",
      priority: 0.9,
      lastModified,
    },
    {
      url: `${site.url}/biography`,
      changeFrequency: "yearly",
      priority: 0.8,
      lastModified,
    },
    {
      url: `${site.url}/publications`,
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified,
    },
  ];

  const workRoutes: MetadataRoute.Sitemap = works.map((work) => ({
    url: `${site.url}/works/${work.slug}`,
    changeFrequency: "yearly",
    priority: 0.7,
    lastModified,
  }));

  const publicationRoutes: MetadataRoute.Sitemap = publications.map((p) => ({
    url: `${site.url}/publications/${p.slug}`,
    changeFrequency: "yearly",
    priority: 0.6,
    lastModified,
  }));

  return [...staticRoutes, ...workRoutes, ...publicationRoutes];
}
