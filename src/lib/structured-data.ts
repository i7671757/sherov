import { showStock } from "@/config/products";
import { siteConfig } from "@/config/site";
import { locales, localeTags, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";
import { mapUrl, productPath } from "@/lib/routes";
import type { Product } from "@/types";

/**
 * Structured data for search engines and AI assistants. Only confirmed facts
 * go in: no email, price or product characteristic until it is filled in
 * `siteConfig` / `products`.
 */

export const organizationId = `${siteConfig.url}/#organization`;

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** The business: name, address, map position, hours and contacts. */
export function organizationData(locale: Locale, t: Messages) {
  const { contact, location, social, hours } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);

  return {
    // A wholesale store is a local business, so maps and search can place it.
    "@type": "WholesaleStore",
    "@id": organizationId,
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    url: `${siteConfig.url}/${locale}`,
    logo: `${siteConfig.url}/images/sherov-logo.png`,
    image: `${siteConfig.url}/images/og-sherov.jpg`,
    description: t.footer.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address.street,
      addressLocality: location.address.locality,
      addressRegion: location.address.region,
      postalCode: location.address.postalCode,
      addressCountry: location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.geo.latitude,
      longitude: location.geo.longitude,
    },
    hasMap: mapUrl(),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens: hours.opens,
      closes: hours.closes,
    },
    areaServed: { "@type": "City", name: location.city },
    knowsLanguage: locales.map((item) => localeTags[item]),
    ...(contact.phone && { telephone: contact.phone }),
    ...(contact.email && { email: contact.email }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

/** One product with the terms it is offered on. */
export function productData(product: Product, locale: Locale, t: Messages) {
  const item = t.products.items[product.id];
  const url = `${siteConfig.url}${productPath(locale, product.id)}`;
  const images = product.image
    ? [product.image.src, ...(product.image.detail ? [product.image.detail.src] : [])]
    : [];

  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: item.name,
    description: item.description,
    url,
    category: t.hero.title,
    // A stock photo is not a picture of the product, so it is left out.
    ...(product.image &&
      !product.image.illustrative && {
        image: images.map((src) => `${siteConfig.url}${src}`),
      }),
    ...(typeof product.specs.manufacturer === "string" && {
      brand: { "@type": "Brand", name: product.specs.manufacturer },
    }),
    countryOfOrigin: product.batches.map((batch) => ({
      "@type": "Country",
      name: t.countries[batch.origin],
    })),
    additionalProperty: [
      ...(showStock && product.stockKg != null
        ? [
            {
              "@type": "PropertyValue",
              name: t.products.labels.available,
              value: product.stockKg,
              unitCode: "KGM",
            },
          ]
        : []),
      ...(product.packagingKg
        ? [
            {
              "@type": "PropertyValue",
              name: t.products.labels.packaging,
              value: fmt(t.products.values.cartons, product.packagingKg),
            },
          ]
        : []),
    ],
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      areaServed: { "@type": "City", name: siteConfig.location.city },
      eligibleCustomerType: "https://schema.org/Business",
      seller: { "@id": organizationId },
      ...(product.pricePerKg && {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: product.pricePerKg.amount,
          priceCurrency: product.pricePerKg.currency,
          unitCode: "KGM",
        },
      }),
    },
  };
}

/** Serialised for a `<script type="application/ld+json">` tag. */
export function jsonLd(graph: object[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
    /</g,
    "\\u003c",
  );
}
