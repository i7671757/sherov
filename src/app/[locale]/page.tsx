import { notFound } from "next/navigation";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Delivery } from "@/components/sections/delivery";
import { Documents } from "@/components/sections/documents";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Products } from "@/components/sections/products";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { isLocale, localeTags } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import {
  jsonLd,
  organizationData,
  organizationId,
  productData,
} from "@/lib/structured-data";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getMessages(locale);

  const structuredData = jsonLd([
    organizationData(locale, t),
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.fullName,
      alternateName: siteConfig.name,
      inLanguage: localeTags[locale],
      publisher: { "@id": organizationId },
    },
    ...products.map((product) => productData(product, locale, t)),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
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
