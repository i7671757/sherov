import Image from "next/image";
import { cn } from "cn";

import { QuickInquiry } from "@/components/forms/quick-inquiry";
import { buttonVariants } from "@/components/ui/button";
import { products } from "@/config/products";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";
import type { ProductId } from "@/types";

export function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  const productNames = Object.fromEntries(
    products.map((product) => [product.id, t.products.items[product.id].short]),
  ) as Record<ProductId, string>;

  // Confirmed terms across all products, read from the product config.
  const origins = [
    ...new Set(products.flatMap((product) => product.batches.map((batch) => batch.origin))),
  ];
  const cartons = products.flatMap((product) => product.packagingKg ?? []);
  const facts = fmt(t.quick.facts, {
    origins: origins.map((origin) => t.countries[origin]).join(" / "),
    min: Math.min(...cartons.map((carton) => carton.min)),
    max: Math.max(...cartons.map((carton) => carton.max)),
  });

  return (
    <div id="top" tabIndex={-1} className="outline-none">
      <section
        aria-labelledby="hero-title"
        className="on-navy relative isolate overflow-hidden bg-navy-900 text-on-navy"
      >
        {/* Atmosphere only: the photograph is tinted into the navy field. */}
        <Image
          src="/images/hero-warehouse.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="enter-settle -z-20 object-cover object-[70%_center] opacity-45 mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy-950/80 sm:bg-transparent sm:bg-linear-to-r sm:from-navy-950 sm:via-navy-950/80 sm:to-navy-950/25"
        />

        <div className="container-page pt-8 pb-40 sm:pt-14 lg:pt-14 lg:pb-44">
          <h1
            id="hero-title"
            className="enter-rise h-display max-w-[24ch] text-[clamp(2.125rem,1.25rem+3.6vw,4.25rem)]"
          >
            {t.hero.title}
          </h1>
          <p
            style={{ "--step": 1 } as React.CSSProperties}
            className="enter-rise mt-4 max-w-[52ch] text-on-navy-muted sm:mt-5 sm:text-xl"
          >
            {t.hero.subtitle}
          </p>
          <div
            style={{ "--step": 2 } as React.CSSProperties}
            className="enter-rise mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3"
          >
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: "brand" }), "sm:h-14 sm:px-7 sm:text-lg")}
            >
              {t.cta.requestPrice}
            </a>
            <a
              href="#products"
              className={cn(
                buttonVariants({ variant: "outline-on-navy" }),
                "sm:h-14 sm:px-7 sm:text-lg",
              )}
            >
              {t.cta.viewProducts}
            </a>
          </div>
        </div>
      </section>

      {/* The quick price request straddles the hero's lower edge. */}
      <div className="container-page relative z-10 -mt-32 lg:-mt-34">
        <QuickInquiry
          locale={locale}
          labels={t.quick}
          formLabels={t.contact.form}
          messageLabels={t.inquiryMessage}
          productNames={productNames}
          facts={facts}
          unit={t.units.kg}
        />
      </div>
    </div>
  );
}
