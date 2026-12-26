import type { MetadataRoute } from "next";

import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { defaultLocale, locales } from "@/i18n/config";
import { languageAlternates } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  // "" is the home page; the rest are the product pages.
  const paths = ["", ...products.map((product) => `/products/${product.id}`)];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      changeFrequency: "weekly" as const,
      priority: (path === "" ? 1 : 0.8) - (locale === defaultLocale ? 0 : 0.1),
      alternates: { languages: languageAlternates(path, siteConfig.url) },
    })),
  );
}
