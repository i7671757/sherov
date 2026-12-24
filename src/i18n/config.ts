export const locales = ["ru", "uz", "en"] as const;

export type Locale = (typeof locales)[number];

/** The language a first-time visitor gets. */
export const defaultLocale: Locale = "uz";

/** Cookie that remembers the visitor's explicit language choice. */
export const localeCookie = "NEXT_LOCALE";

/** BCP 47 tags used for <html lang>, hreflang and number formatting. */
export const localeTags: Record<Locale, string> = {
  ru: "ru-RU",
  uz: "uz-Latn-UZ",
  en: "en-US",
};

export const openGraphLocales: Record<Locale, string> = {
  ru: "ru_RU",
  uz: "uz_UZ",
  en: "en_US",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return locales.includes(value as Locale);
}
