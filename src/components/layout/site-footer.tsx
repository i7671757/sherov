import Image from "next/image";

import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";
import { phoneUrl, telegramUrl, whatsappUrl } from "@/lib/inquiry";
import { homeSection, productPath } from "@/lib/routes";

import { CurrentYear } from "./current-year";
import { navLinks } from "./site-header";

const linkClass =
  "inline-flex min-h-11 items-center text-on-navy-muted md:min-h-9 transition-colors duration-150 hover:text-on-navy";

export function SiteFooter({ locale, t }: { locale: Locale; t: Messages }) {
  const { contact, social } = siteConfig;

  const contactLinks = [
    contact.phone && { href: phoneUrl()!, label: contact.phone },
    contact.whatsapp && { href: whatsappUrl()!, label: "WhatsApp" },
    contact.telegram && { href: telegramUrl()!, label: "Telegram" },
    contact.email && { href: `mailto:${contact.email}`, label: contact.email },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  const socialLinks = [
    social.telegramChannel && { href: social.telegramChannel, label: "Telegram" },
    social.instagram && { href: social.instagram, label: "Instagram" },
    social.facebook && { href: social.facebook, label: "Facebook" },
    social.linkedin && { href: social.linkedin, label: "LinkedIn" },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  const [rightsBefore, rightsAfter] = fmt(t.footer.rights, {
    brand: siteConfig.name,
  }).split("{year}");

  return (
    <footer className="on-navy bg-navy-950 text-on-navy">
      <div className="container-page grid gap-x-10 gap-y-12 py-16 md:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] lg:py-20">
        <div className="max-w-sm">
          <a
            href={homeSection(locale, "top")}
            className="inline-block rounded-xl bg-white p-2"
          >
            <Image
              src="/images/sherov-logo.png"
              alt={fmt(t.a11y.homeLink, { brand: siteConfig.name })}
              width={1400}
              height={583}
              sizes="240px"
              className="h-auto w-60"
            />
          </a>
          <p className="mt-5 text-on-navy-muted">{t.footer.description}</p>
        </div>

        <nav aria-label={t.a11y.footerNav}>
          <h2 className="text-lg font-semibold">{t.footer.navTitle}</h2>
          <ul className="mt-3">
            {navLinks(locale, t).map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold">{t.footer.productsTitle}</h2>
          <ul className="mt-3">
            {products.map((product) => (
              <li key={product.id}>
                <a href={productPath(locale, product.id)} className={linkClass}>
                  {t.products.items[product.id].short}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">{t.footer.contactTitle}</h2>
          <ul className="mt-3">
            <li className="py-2 text-on-navy-muted">
              <address className="not-italic">{t.contact.location}</address>
            </li>
            <li className="flex min-h-11 items-center text-on-navy-muted md:min-h-9">
              {fmt(t.contact.hours, siteConfig.hours)}
            </li>
            {contactLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className={linkClass}>
                {t.footer.viaForm}
              </a>
            </li>
          </ul>

          {socialLinks.length > 0 && (
            <>
              <h2 className="mt-8 text-lg font-semibold">
                {t.footer.socialTitle}
              </h2>
              <ul className="mt-3">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="border-t border-line-navy">
        <p className="container-page py-6 text-[0.9375rem] text-on-navy-muted">
          {/* The year sits between the two halves of the translated sentence. */}
          {rightsBefore}
          <CurrentYear />
          {rightsAfter}
        </p>
      </div>
    </footer>
  );
}
