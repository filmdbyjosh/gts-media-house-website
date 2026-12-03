import type { MetadataRoute } from "next";
import { seoPages } from "@/lib/seo-pages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: site.url, lastModified },
    ...seoPages.map((page) => ({
      url: `${site.url}/${page.slug}`,
      lastModified,
    })),
  ];
}
