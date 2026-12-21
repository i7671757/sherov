import { ArrowRightIcon } from "lucide-react";
import { cn } from "cn";

import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt, formatDate, formatNumber } from "@/lib/format";

/** Shared column template, so the header and every row line up. */
const columns =
  "lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.05fr)_minmax(0,1.15fr)_13rem_11rem] lg:items-center lg:gap-x-8";

/**
 * The availability sheet: what is in stock, from where, in which cartons.
 * A ruled table on wide screens. On phones each product is one compact row,
 * name and kilograms on the first line, so both figures fit the first screen.
 */
export function StockSheet({ locale, t }: { locale: Locale; t: Messages }) {
  const headers = [
    t.stock.product,
    t.stock.origin,
    t.stock.packaging,
    t.stock.available,
  ];

  return (
    <section
      aria-labelledby="stock-title"
      className="rounded-lg bg-surface text-foreground shadow-sheet"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border px-5 py-3 sm:px-8 lg:py-3.5">
        <h2 id="stock-title" className="text-xl font-bold sm:text-2xl">
          {t.stock.caption}
        </h2>
        {siteConfig.stockUpdatedAt && (
          <p className="text-[0.9375rem] text-muted-foreground">
            {fmt(t.stock.updated, {
              date: formatDate(siteConfig.stockUpdatedAt, locale),
            })}
          </p>
        )}
      </div>

      <div
        aria-hidden="true"
        className={cn(
          columns,
          "hidden border-b border-border px-8 py-2.5 text-[0.9375rem] font-medium text-muted-foreground",
        )}
      >
        {headers.map((header, index) => (
          <span key={header} className={index === 3 ? "text-right" : undefined}>
            {header}
          </span>
        ))}
      </div>

      <ul>
        {products.map((product, index) => {
          const item = t.products.items[product.id];
          const origins = product.batches
            .map((batch) => t.countries[batch.origin])
            .join(" / ");
          const cartons = fmt(t.stock.cartons, product.packagingKg);

          return (
            <li
              key={product.id}
              style={{ "--step": index } as React.CSSProperties}
              className={cn(
                columns,
                "enter-uncover grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-b border-border px-5 py-4 sm:px-8 lg:py-5",
              )}
            >
              <h3 className="text-xl leading-tight font-bold sm:text-2xl lg:text-[1.625rem]">
                {/* Short name on phones keeps the name and the figure on one line. */}
                <span className="sm:hidden">{item.short}</span>
                <span className="hidden sm:inline">{item.name}</span>
              </h3>

              <dl className="contents">
                <div className="col-span-2 row-start-2 flex flex-wrap gap-x-2 text-[0.9375rem] text-muted-foreground lg:contents lg:text-[1.0625rem] lg:text-foreground">
                  <dt className="sr-only">{t.stock.origin}</dt>
                  <dd>
                    {origins}
                    <span className="hidden text-[0.9375rem] text-muted-foreground lg:block">
                      {t.stock.separateBatches}
                    </span>
                    <span aria-hidden="true" className="lg:hidden">
                      {" "}
                      ·
                    </span>
                  </dd>
                  <dt className="sr-only">{t.stock.packaging}</dt>
                  <dd>{cartons}</dd>
                </div>
                <div className="col-start-2 row-start-1 lg:contents">
                  <dt className="sr-only">{t.stock.available}</dt>
                  <dd className="figure text-right text-[2rem] whitespace-nowrap text-navy-900 sm:text-5xl lg:text-[3.25rem]">
                    {formatNumber(product.stockKg, locale)}
                    <span className="ml-1.5 text-base font-semibold text-muted-foreground sm:text-xl">
                      {t.units.kg}
                    </span>
                  </dd>
                </div>
              </dl>

              <a
                href="#contact"
                data-inquiry-product={product.id}
                className="group/link col-span-2 hidden min-h-11 items-center gap-2 font-heading text-lg font-semibold text-cyan-ink transition-colors duration-150 hover:text-navy-900 sm:inline-flex lg:col-span-1 lg:justify-self-end"
              >
                {t.stock.requestPrice}
                <span className="sr-only"> — {item.short}</span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 transition-transform duration-200 ease-out group-hover/link:translate-x-1"
                />
              </a>
            </li>
          );
        })}
      </ul>

      <p className="px-5 py-3 text-[0.9375rem] text-muted-foreground sm:px-8">
        {t.stock.footnote}
      </p>
    </section>
  );
}
