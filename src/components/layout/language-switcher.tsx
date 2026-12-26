"use client";

import { usePathname } from "next/navigation";
import { cn } from "cn";

import {
  localeCookie,
  locales,
  localeTags,
  type Locale,
} from "@/i18n/config";

type Props = {
  current: Locale;
  label: string;
  names: Record<Locale, string>;
  className?: string;
};

/**
 * RU / UZ / EN links. Each one is a real link to the same page in that
 * language; the click also remembers the choice and keeps the visitor on the
 * same section.
 */
export function LanguageSwitcher({ current, label, names, className }: Props) {
  // "/ru/products/chicken-skin" -> "/products/chicken-skin"; "" on the home page.
  const rest = usePathname().replace(/^\/[^/]+/, "");

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <a
                href={`/${locale}${rest}`}
                hrefLang={localeTags[locale]}
                lang={localeTags[locale]}
                aria-current={active ? "page" : undefined}
                onClick={(event) => {
                  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
                  if (window.location.hash) {
                    event.preventDefault();
                    window.location.assign(`/${locale}${rest}${window.location.hash}`);
                  }
                }}
                className={cn(
                  "inline-flex h-11 min-w-9 items-center justify-center rounded-md px-1.5 font-heading text-base font-semibold tracking-[0.04em] transition-colors duration-150",
                  active
                    ? "text-ice underline decoration-2 underline-offset-[0.35em]"
                    : "text-on-navy-muted hover:text-on-navy",
                )}
              >
                {locale.toUpperCase()}
                <span className="sr-only"> — {names[locale]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
