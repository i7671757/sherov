import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/products/product-card";
import { Contact } from "@/components/sections/contact";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { isLocale, locales, openGraphLocales, type Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";
import { homeSection, languageAlternates, productPath } from "@/lib/routes";
import { jsonLd, organizationData, productData } from "@/lib/structured-data";
import type { Product } from "@/types";

/** One page per product and language; any other address is a 404. */
export function generateStaticParams() {
  return products.map((product) => ({ product: product.id }));
}

function findProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

function pageTexts(product: Product, t: Messages) {
  const item = t.products.items[product.id];
  const origins = product.batches.map((batch) => t.countries[batch.origin]).join(", ");
  return {
    title: fmt(item.metaTitle, { brand: siteConfig.name }),
    description: fmt(t.products.metaDescription, {
      description: item.description,
      origins,
      fullName: siteConfig.fullName,
    }),
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products/[product]">): Promise<Metadata> {
  const { locale, product: productId } = await params;
  const product = findProduct(productId);
  if (!isLocale(locale) || !product) return {};

  const t = await getMessages(locale);
  const { title, description } = pageTexts(product, t);
  const path = productPath(locale, product.id);
  // The product's own photograph, unless it is only a stock picture.
  const image =
    product.image && !product.image.illustrative
      ? {
          url: product.image.src,
          width: product.image.width,
          height: product.image.height,
          alt: t.products.items[product.id].imageAlt,
        }
      : {
          url: "/images/og-sherov.jpg",
          width: 1200,
          height: 630,
          alt: siteConfig.fullName,
        };

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: languageAlternates(`/products/${product.id}`),
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      locale: openGraphLocales[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => openGraphLocales[item]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

function breadcrumbs(product: Product, locale: Locale, t: Messages) {
  return [
    { name: t.nav.home, path: `/${locale}` },
    { name: t.nav.products, path: homeSection(locale, "products") },
    { name: t.products.items[product.id].short, path: productPath(locale, product.id) },
  ];
}

export default async function ProductPage({
  params,
}: PageProps<"/[locale]/products/[product]">) {
  const { locale, product: productId } = await params;
  const product = findProduct(productId);
  if (!isLocale(locale) || !product) notFound();

  const t = await getMessages(locale);
  const item = t.products.items[product.id];
  const crumbs = breadcrumbs(product, locale, t);
  const others = products.filter((other) => other.id !== product.id);

  const structuredData = jsonLd([
    organizationData(locale, t),
    productData(product, locale, t),
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${siteConfig.url}${crumb.path}`,
      })),
    },
  ]);

  return (
    <div id="top" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />

      <div className="container-page pt-6 lg:pt-10">
        <nav aria-label={t.a11y.breadcrumbs}>
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-muted-foreground">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li key={crumb.path} className="flex min-h-11 items-center gap-x-2">
                  {last ? (
                    <span aria-current="page" className="font-medium text-foreground">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <a
                        href={crumb.path}
                        className="underline-offset-4 hover:text-cyan-ink hover:underline"
                      >
                        {crumb.name}
                      </a>
                      <span aria-hidden="true">/</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-4 lg:mt-6">
          <ProductCard product={product} locale={locale} t={t} variant="page" />
        </div>
      </div>

      <section
        aria-labelledby="uses-title"
        className="border-t border-navy-900/15 bg-surface py-14 lg:py-20"
      >
        <div className="container-page">
          <h2 id="uses-title" className="h-section">
            {t.products.usesTitle}
          </h2>
          <ul className="mt-8 max-w-[70ch] border-t border-border">
            {item.uses.map((use) => (
              <li key={use} className="border-b border-border py-4 text-lg">
                {use}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[70ch] text-[0.9375rem] text-muted-foreground">
            {t.industries.note}
          </p>
        </div>
      </section>

      <section aria-labelledby="other-title" className="py-14 lg:py-20">
        <div className="container-page">
          <h2 id="other-title" className="h-section">
            {t.products.otherTitle}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((other) => {
              const otherItem = t.products.items[other.id];
              return (
                <li key={other.id}>
                  <a
                    href={productPath(locale, other.id)}
                    className="group flex h-full items-center gap-5 rounded-lg border border-border bg-surface p-4 transition-colors duration-150 hover:border-navy-700"
                  >
                    {other.image && (
                      <Image
                        src={other.image.src}
                        alt=""
                        width={other.image.width}
                        height={other.image.height}
                        sizes="112px"
                        className="aspect-square w-24 shrink-0 rounded-md object-cover sm:w-28"
                      />
                    )}
                    <span>
                      <span className="block font-heading text-2xl leading-tight font-bold group-hover:text-cyan-ink">
                        {otherItem.name}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                        {otherItem.description}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="border-t border-navy-900/15">
        <Contact locale={locale} t={t} defaultProduct={product.id} />
      </div>
    </div>
  );
}
