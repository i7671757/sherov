import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/get-messages";

import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";

export function navLinks(t: Messages) {
  return [
    { href: "#top", label: t.nav.home },
    { href: "#products", label: t.nav.products },
    { href: "#about", label: t.nav.about },
    { href: "#documents", label: t.nav.documents },
    { href: "#contact", label: t.nav.contact },
  ];
}

export function SiteHeader({ locale, t }: { locale: Locale; t: Messages }) {
  const links = navLinks(t);
  const cta = { href: "#contact", label: t.cta.requestPrice };

  return (
    <header className="on-navy sticky top-0 z-40 border-b border-line-navy bg-navy-950 text-on-navy">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-4 lg:h-20">
        <Wordmark href="#top" label={t.a11y.homeLink} />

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
