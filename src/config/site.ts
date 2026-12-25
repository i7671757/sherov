/**
 * Business information in one place.
 *
 * Anything set to `null` is a placeholder: the site hides it until a real value
 * is filled in. Nothing here is invented, so fill these in before launch.
 * Contact values can also come from environment variables (see .env.example).
 */

function env(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export const siteConfig = {
  /** Business name. Change it here and it changes across the whole site. */
  name: "Sherov",

  /** Full name as written in the logo. Used in descriptions and structured data. */
  fullName: "Sherov Meat Product",

  /** Production address without a trailing slash. Used for canonical URLs, sitemap and Open Graph. */
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",

  location: {
    city: "Tashkent",
    countryCode: "UZ",
    /** Street address. Shown and added to structured data only when filled in. */
    streetAddress: null as string | null,
  },

  contact: {
    /** International format, e.g. "+998901234567". */
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    /** WhatsApp number in international format, e.g. "+998901234567". */
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    /** Telegram username without "@", e.g. "sherov", or the account's phone number, e.g. "+998901234567". */
    telegram: env(process.env.NEXT_PUBLIC_TELEGRAM_USERNAME),
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },

  /** Full profile URLs. */
  social: {
    telegramChannel: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    linkedin: null as string | null,
  },

  inquiry: {
    /**
     * Backend endpoint that accepts the inquiry as a JSON POST.
     * Set it to "/api/inquiry" to deliver inquiries to Telegram through a bot.
     * While it is `null` the form opens WhatsApp (or Telegram) with the inquiry text prefilled.
     */
    endpoint: env(process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT),
  },

  /** Codes that prove site ownership to search engines (the "HTML tag" method). */
  verification: {
    google: env(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
    yandex: env(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION),
  },

  delivery: {
    /** Set to true only if delivery outside Tashkent is really offered. */
    nationwide: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
