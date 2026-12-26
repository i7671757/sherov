import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, SendIcon } from "lucide-react";
import { cn } from "cn";

import { InquiryForm } from "@/components/forms/inquiry-form";
import { buttonVariants } from "@/components/ui/button";
import { products, showStock } from "@/config/products";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";
import { phoneUrl, telegramUrl, whatsappUrl } from "@/lib/inquiry";
import { mapUrl } from "@/lib/routes";
import type { ProductId } from "@/types";

type Props = {
  locale: Locale;
  t: Messages;
  /** Product the form starts with, on that product's own page. */
  defaultProduct?: ProductId;
};

export function Contact({ locale, t, defaultProduct }: Props) {
  const { contact } = siteConfig;
  const quickText = t.inquiryMessage.quick;
  const whatsapp = whatsappUrl(quickText);
  const telegram = telegramUrl(quickText);
  const phone = phoneUrl();

  const productNames = Object.fromEntries(
    products.map((product) => [product.id, t.products.items[product.id].short]),
  ) as Record<ProductId, string>;
  const stockKg = Object.fromEntries(
    products.map((product) => [product.id, showStock ? product.stockKg : null]),
  ) as Record<ProductId, number | null>;

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="py-20 outline-none lg:py-28"
    >
      <div className="container-page grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="h-section">
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-muted-foreground">
            {t.contact.lead}
          </p>

          {(whatsapp || telegram) && (
            <div className="mt-8">
              <h3 className="font-heading text-xl font-bold">
                {t.contact.directTitle}
              </h3>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    {t.contact.whatsapp}
                  </a>
                )}
                {telegram && (
                  <a
                    href={telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    <SendIcon aria-hidden="true" />
                    {t.contact.telegram}
                  </a>
                )}
              </div>
            </div>
          )}

          <ul className="mt-8 space-y-1">
            {phone && (
              <li>
                <a
                  href={phone}
                  className="inline-flex min-h-11 items-center gap-3 font-medium hover:text-cyan-ink"
                >
                  <PhoneIcon aria-hidden="true" className="size-5 text-navy-700" />
                  <span className="sr-only">{t.contact.phone}: </span>
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-3 font-medium hover:text-cyan-ink"
                >
                  <MailIcon aria-hidden="true" className="size-5 text-navy-700" />
                  <span className="sr-only">{t.contact.email}: </span>
                  {contact.email}
                </a>
              </li>
            )}
            <li className="flex min-h-11 items-center gap-3 text-muted-foreground">
              <ClockIcon aria-hidden="true" className="size-5 shrink-0 text-navy-700" />
              {fmt(t.contact.hours, siteConfig.hours)}
            </li>
            <li className="flex gap-3 py-2.5 text-muted-foreground">
              <MapPinIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-navy-700" />
              <address className="not-italic">
                {t.contact.location}
                <a
                  href={mapUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-medium text-foreground underline underline-offset-4 hover:text-cyan-ink"
                >
                  {t.contact.openMap}
                </a>
              </address>
            </li>
          </ul>
        </div>

        <div className="rounded-lg bg-surface p-5 shadow-sheet sm:p-8 lg:col-span-7 lg:p-10">
          <InquiryForm
            locale={locale}
            labels={t.contact.form}
            messageLabels={t.inquiryMessage}
            productNames={productNames}
            stockKg={stockKg}
            unit={t.units.kg}
            defaultProduct={defaultProduct}
          />
        </div>
      </div>
    </section>
  );
}
