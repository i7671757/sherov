import { notFound } from "next/navigation";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Delivery } from "@/components/sections/delivery";
import { Documents } from "@/components/sections/documents";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Products } from "@/components/sections/products";
import { products, showStock } from "@/config/products";
import { siteConfig } from "@/config/site";
import { isLocale, locales, localeTags, type Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";

/**
 * Structured data for search engines and AI assistants: the business, the
 * website and what is offered. Only confirmed facts go in: no street address,
 * phone, email or price until they are filled in `siteConfig` / `products`.
 */
function structuredData(locale: Locale, t: Messages) {
  const { contact, location, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);
  const organizationId = `${siteConfig.url}/#organization`;
  const pageUrl = `${siteConfig.url}/${locale}`;

  const offers = products.map((product) => {
    const item = t.products.items[product.id];
    return {
      "@type": "Offer",
      url: `${pageUrl}#${product.id}`,
      availability: "https://schema.org/InStock",
      areaServed: { "@type": "City", name: location.city },
      eligibleCustomerType: "https://schema.org/Business",
      ...(product.pricePerKg && {
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: product.pricePerKg.amount,
          priceCurrency: product.pricePerKg.currency,
          unitCode: "KGM",
        },
      }),
      itemOffered: {
        "@type": "Product",
        name: item.name,
        description: item.description,
        // A stock photo is not a picture of the product, so it is left out.
        ...(product.image &&
          !product.image.illustrative && {
            image: `${siteConfig.url}${product.image.src}`,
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
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        url: pageUrl,
        logo: `${siteConfig.url}/images/sherov-logo.png`,
        image: `${siteConfig.url}/images/og-sherov.jpg`,
        description: t.footer.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: location.city,
          addressCountry: location.countryCode,
          ...(location.streetAddress && {
            streetAddress: location.streetAddress,
          }),
        },
        areaServed: { "@type": "City", name: location.city },
        knowsLanguage: locales.map((item) => localeTags[item]),
        ...(contact.phone && { telephone: contact.phone }),
        ...(contact.email && { email: contact.email }),
        ...(sameAs.length > 0 && { sameAs }),
        makesOffer: offers,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        inLanguage: localeTags[locale],
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getMessages(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(locale, t)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <Hero locale={locale} t={t} />
      <Products locale={locale} t={t} />
      <About t={t} />
      <Industries t={t} />
      <Documents t={t} />
      <Delivery t={t} />
      <Contact locale={locale} t={t} />
    </>
  );
}
