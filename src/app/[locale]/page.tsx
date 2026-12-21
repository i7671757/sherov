import { notFound } from "next/navigation";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Delivery } from "@/components/sections/delivery";
import { Documents } from "@/components/sections/documents";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Products } from "@/components/sections/products";
import { siteConfig } from "@/config/site";
import { isLocale, localeTags, type Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/get-messages";

/**
 * Structured data for the business. Only confirmed facts go in: no street
 * address, phone or email until they are filled in `siteConfig`.
 */
function organizationJsonLd(locale: Locale, t: Messages) {
  const { contact, location, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: `${siteConfig.url}/${locale}`,
    description: t.footer.description,
    inLanguage: localeTags[locale],
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressCountry: location.countryCode,
      ...(location.streetAddress && { streetAddress: location.streetAddress }),
    },
    areaServed: { "@type": "City", name: location.city },
    ...(contact.phone && { telephone: contact.phone }),
    ...(contact.email && { email: contact.email }),
    ...(sameAs.length > 0 && { sameAs }),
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
          __html: JSON.stringify(organizationJsonLd(locale, t)).replace(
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
