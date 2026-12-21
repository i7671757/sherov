import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { defaultLocale, locales, localeTags } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      locales.map((locale) => [
        localeTags[locale],
        `${siteConfig.url}/${locale}`,
      ]),
    ),
    "x-default": `${siteConfig.url}/${defaultLocale}`,
  };

  return locales.map((locale) => ({
    url: `${siteConfig.url}/${locale}`,
    changeFrequency: "weekly",
    priority: locale === defaultLocale ? 1 : 0.9,
    alternates: { languages },
  }));
}
