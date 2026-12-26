import Image from "next/image";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { showStock, specOrder } from "@/config/products";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt, formatNumber, localized } from "@/lib/format";
import { productPath } from "@/lib/routes";
import type { Product, ProductSpecs } from "@/types";

type Props = {
  product: Product;
  locale: Locale;
  t: Messages;
  /** Puts the picture on the right on wide screens. */
  reversed?: boolean;
  /**
   * "page" is the product's own page: its name is the page heading and there
   * is no link to itself. "card" (default) is one of several on the home page.
   */
  variant?: "card" | "page";
};

/** Only confirmed (filled-in) specifications make it to the page. */
function confirmedSpecs(specs: ProductSpecs, locale: Locale, t: Messages) {
  return specOrder.flatMap((key) => {
    const value = specs[key];
    return value
      ? [{ key, label: t.products.specs[key], value: localized(value, locale) }]
      : [];
  });
}

export function ProductCard({
  product,
  locale,
  t,
  reversed,
  variant = "card",
}: Props) {
  const isPage = variant === "page";
  const Title = isPage ? "h1" : "h3";
  const Subtitle = isPage ? "h2" : "h4";
  const item = t.products.items[product.id];
  const titleId = `${product.id}-title`;
  const origins = product.batches.map((batch) => t.countries[batch.origin]);

  const facts = [
    ...(showStock
      ? [
          {
            label: t.products.labels.available,
            value:
              product.stockKg != null
                ? `${formatNumber(product.stockKg, locale)} ${t.units.kg}`
                : t.products.values.stockOnRequest,
            strong: product.stockKg != null,
          },
        ]
      : []),
    {
      label: t.products.labels.origin,
      value:
        origins.length > 1
          ? `${origins.join(" / ")} — ${t.products.values.separateBatches}`
          : origins.join(" / "),
    },
    ...(product.packagingKg
      ? [
          {
            label: t.products.labels.packaging,
            value: fmt(t.products.values.cartons, product.packagingKg),
          },
        ]
      : []),
    {
      label: t.products.labels.delivery,
      value: t.products.values.deliveryTashkent,
    },
    {
      label: t.products.labels.price,
      value: product.pricePerKg
        ? fmt(t.products.values.pricePerKg, {
            amount: formatNumber(product.pricePerKg.amount, locale),
            currency: product.pricePerKg.currency,
          })
        : t.products.values.priceOnRequest,
    },
  ];

  const sharedSpecs = confirmedSpecs(product.specs, locale, t);
  const batches = product.batches.map((batch) => ({
    origin: batch.origin,
    rows: [
      ...(showStock && batch.stockKg
        ? [
            {
              key: "quantity",
              label: t.products.specs.quantity,
              value: `${formatNumber(batch.stockKg, locale)} ${t.units.kg}`,
            },
          ]
        : []),
      ...confirmedSpecs(batch.specs, locale, t),
    ],
  }));
  const hasAnySpec =
    sharedSpecs.length > 0 || batches.some((batch) => batch.rows.length > 0);

  return (
    <article
      id={product.id}
      aria-labelledby={titleId}
      className={cn(
        "grid gap-x-12 gap-y-8 lg:grid-cols-12",
        isPage ? "pb-12 lg:pb-16" : "border-t border-navy-900/15 py-12 lg:py-16",
      )}
    >
      <div className={cn("lg:col-span-6", reversed && "lg:order-last")}>
        {product.image ? (
          <figure className="relative overflow-hidden rounded-lg bg-muted">
            <Image
              src={product.image.src}
              alt={item.imageAlt}
              width={product.image.width}
              height={product.image.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading={isPage ? "eager" : undefined}
              className="aspect-4/3 w-full object-cover"
            />
            {product.image.detail && (
              <Image
                src={product.image.detail.src}
                alt=""
                width={product.image.detail.width}
                height={product.image.detail.height}
                sizes="(min-width: 1024px) 14vw, 30vw"
                className="absolute right-3 bottom-3 aspect-square w-[30%] rounded-md object-cover shadow-lg ring-2 ring-white"
              />
            )}
            {product.image.illustrative && (
              <figcaption className="absolute bottom-3 left-3 rounded-sm bg-navy-950/85 px-2.5 py-1 text-sm text-on-navy">
                {t.products.illustrative}
              </figcaption>
            )}
          </figure>
        ) : (
          /* No photograph yet: a carton face carrying only confirmed facts. */
          <div className="flex aspect-4/3 flex-col justify-between rounded-lg bg-navy-900 p-6 text-on-navy sm:p-8 lg:p-10">
            <div>
              <p className="h-display text-[clamp(2.25rem,1.4rem+3.4vw,3.5rem)] uppercase">
                {item.short}
              </p>
              <p className="mt-3 text-lg text-ice">
                {origins.join(" / ")}
                {product.packagingKg &&
                  ` · ${product.packagingKg.min}–${product.packagingKg.max} ${t.units.kg}`}
              </p>
            </div>
            <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line-navy pt-4 text-[0.9375rem] text-on-navy-muted">
              <span>{t.products.noPhoto}</span>
              <span>{siteConfig.name}</span>
            </p>
          </div>
        )}
      </div>

      <div className="lg:col-span-6">
        <Title
          id={titleId}
          className={cn(
            "leading-tight font-bold",
            isPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          )}
        >
          {isPage ? (
            item.name
          ) : (
            <a
              href={productPath(locale, product.id)}
              className="underline-offset-4 hover:text-cyan-ink hover:underline"
            >
              {item.name}
            </a>
          )}
        </Title>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">
          {item.description}
        </p>

        <dl className="mt-7 border-t border-border">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid gap-x-6 border-b border-border py-3 sm:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd
                className={cn(
                  "font-medium",
                  "strong" in fact && fact.strong && "figure text-2xl text-navy-900",
                )}
              >
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        {hasAnySpec ? (
        <section aria-labelledby={`${product.id}-batches`} className="mt-8">
          <Subtitle
            id={`${product.id}-batches`}
            className="font-heading text-xl font-bold"
          >
            {t.products.batchesTitle}
          </Subtitle>

          {sharedSpecs.length > 0 && (
            <SpecList title={t.products.allBatches} rows={sharedSpecs} />
          )}

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {batches
              .filter((batch) => batch.rows.length > 0)
              .map((batch) => (
              <div
                key={batch.origin}
                className="rounded-md border border-border bg-surface px-4 py-3"
              >
                <p className="font-semibold">
                  {fmt(t.products.batch, {
                    country: t.countries[batch.origin],
                  })}
                </p>
                <dl className="mt-2 text-[0.9375rem]">
                    {batch.rows.map((row) => (
                      <div
                        key={row.key}
                        className="flex justify-between gap-4 border-t border-border py-1.5"
                      >
                        <dt className="text-muted-foreground">{row.label}</dt>
                        <dd className="text-right font-medium">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
              </div>
            ))}
          </div>

        </section>
        ) : (
          /* Nothing confirmed yet: say so in one line instead of empty boxes. */
          <p className="mt-6 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
            {t.products.specsOnRequest}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#contact"
            data-inquiry-product={product.id}
            className={cn(buttonVariants(), "w-full sm:w-auto")}
          >
            {t.cta.requestDetails}
          </a>
          {!isPage && (
            <a
              href={productPath(locale, product.id)}
              className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}
            >
              {t.products.more}
              <span className="sr-only">: {item.short}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SpecList({
  title,
  rows,
}: {
  title: string;
  rows: { key: string; label: string; value: string }[];
}) {
  return (
    <div className="mt-3">
      <p className="font-semibold">{title}</p>
      <dl className="mt-1 text-[0.9375rem]">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex justify-between gap-4 border-t border-border py-1.5"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
