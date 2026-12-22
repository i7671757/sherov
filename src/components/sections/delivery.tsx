import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Messages } from "@/i18n/get-messages";

export function Delivery({ t }: { t: Messages }) {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-title"
      className="on-navy bg-navy-900 py-20 text-on-navy lg:py-28"
    >
      <div className="container-page">
        <h2 id="delivery-title" className="h-section max-w-[20ch]">
          {t.delivery.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg text-on-navy-muted">
          {t.delivery.lead}
        </p>

        <dl className="mt-12 grid border-t border-line-navy sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {t.delivery.items.map((item) => (
            <div
              key={item.title}
              className="border-b border-line-navy py-6 sm:pr-8 lg:border-b-0 lg:pt-7"
            >
              <dt className="font-heading text-2xl leading-tight font-bold text-ice">
                {item.title}
              </dt>
              <dd className="mt-2 text-on-navy-muted">{item.text}</dd>
            </div>
          ))}
        </dl>

        {siteConfig.delivery.nationwide && (
          <p className="mt-8 text-on-navy-muted">{t.delivery.nationwide}</p>
        )}

        <a
          href="#contact"
          className={`${buttonVariants({ variant: "brand" })} mt-10 w-full sm:w-auto`}
        >
          {t.cta.requestPrice}
        </a>
      </div>
    </section>
  );
}
