export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { categories, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  const latest = articles[0]?.updated ?? articles[0]?.date;
  return [
    { url: `${site.url}/`, lastModified: latest },
    ...categories.map((c) => ({ url: `${site.url}/category/${c.slug}` })),
    { url: `${site.url}/about` },
    ...articles.map((a) => ({ url: `${site.url}/news/${a.id}`, lastModified: a.updated ?? a.date })),
  ];
}
