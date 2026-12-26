import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";
import { homeSection } from "@/lib/routes";

import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";

/**
 * Sections of the home page. The links carry the page path, so they also work
 * from a product page; on the home page itself they just scroll. The inquiry
 * form is on every page, so "contact" stays a jump within the current one.
 */
export function navLinks(locale: Locale, t: Messages) {
  return [
    { href: homeSection(locale, "top"), label: t.nav.home },
    { href: homeSection(locale, "products"), label: t.nav.products },
    { href: homeSection(locale, "about"), label: t.nav.about },
    { href: homeSection(locale, "documents"), label: t.nav.documents },
    { href: "#contact", label: t.nav.contact },
  ];
}

export function SiteHeader({ locale, t }: { locale: Locale; t: Messages }) {
  const links = navLinks(locale, t);
  const cta = { href: "#contact", label: t.cta.requestPrice };

  return (
    <header className="on-navy sticky top-0 z-40 border-b border-line-navy bg-navy-950 text-on-navy">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-4 lg:h-20">
        <Wordmark href={homeSection(locale, "top")} label={t.a11y.homeLink} />

        <nav aria-label={t.a11y.mainNav} className="ml-auto hidden xl:block">
          <ul className="flex items-center">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-md px-3.5 text-base font-medium text-on-navy-muted transition-colors duration-150 hover:text-on-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher
          current={locale}
          label={t.a11y.language}
          names={t.languages}
          className="ml-auto xl:ml-3"
        />

        <a
          href={cta.href}
          className={cn(
            buttonVariants({ variant: "brand", size: "sm" }),
            "hidden md:inline-flex",
          )}
        >
          {cta.label}
        </a>

        <MobileNav
          links={links}
          cta={cta}
          labels={{
            open: t.a11y.openMenu,
            close: t.a11y.closeMenu,
            title: t.a11y.menuTitle,
            nav: t.a11y.mainNav,
          }}
          className="-mr-2 xl:hidden"
        />
      </div>
    </header>
  );
}
