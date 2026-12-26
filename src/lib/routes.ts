import { siteConfig } from "@/config/site";
import { defaultLocale, locales, localeTags, type Locale } from "@/i18n/config";
import type { ProductId } from "@/types";

/** Path of a product's own page, e.g. "/ru/products/chicken-skin". */
export function productPath(locale: Locale, product: ProductId): string {
  return `/${locale}/products/${product}`;
}

/** A section of the home page, reachable from any page: "/ru#contact". */
export function homeSection(locale: Locale, section: string): string {
  return `/${locale}#${section}`;
}

/**
 * The same page in every language, keyed by hreflang tag, for `alternates`
 * metadata and the sitemap. `path` is what follows the language: "" for the
 * home page, "/products/chicken-skin" for a product. `base` is prepended, so
 * pass `siteConfig.url` where absolute addresses are needed.
 */
export function languageAlternates(path: string, base = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [localeTags[locale], `${base}/${locale}${path}`]),
    ),
    "x-default": `${base}/${defaultLocale}${path}`,
  };
}

/** Link to the warehouse on Yandex Maps. */
export function mapUrl(): string {
  const { latitude, longitude } = siteConfig.location.geo;
  return `https://yandex.uz/maps/?pt=${longitude},${latitude}&z=16&l=map`;
}
