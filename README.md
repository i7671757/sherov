# Sherov — wholesale frozen poultry website

A B2B lead-generation landing site for a frozen poultry wholesale supplier in Tashkent. Three languages (Uzbek Latin by default, Russian, English), three products, and an inquiry form that opens WhatsApp or Telegram with the request prefilled.

The business name is "Sherov". Change it in `src/config/site.ts` and it changes everywhere.

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui on Base UI, Lucide icons, React Hook Form + Zod. Translations are plain JSON dictionaries loaded per language, following the Next.js internationalization guide; there is no separate i18n library.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root address redirects to `/ru`, `/uz` or `/en`.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm run lint` | ESLint |

## Before launch: information to fill in

Nothing below is invented on the site. Each item is hidden or shown as a placeholder until you provide it.

| What | Where |
|---|---|
| WhatsApp number (the form does not work without this or a Telegram username) | `.env.local` or `src/config/site.ts` |
| Telegram username, phone, email | `.env.local` or `src/config/site.ts` |
| Production domain, for canonical URLs, sitemap and Open Graph | `NEXT_PUBLIC_SITE_URL` |
| Street address | `src/config/site.ts` → `location.streetAddress` |
| Social links | `src/config/site.ts` → `social` |
| Final business name | `src/config/site.ts` → `name` |
| Quantity per origin batch (Turkey, Belarus) | `src/config/products.ts` → `batches[].stockKg` |
| Technical specifications: manufacturer, production date, shelf life, storage temperature, glazing, fat content, grade | `src/config/products.ts` → `specs` |
| Wholesale price, if you decide to publish it | `src/config/products.ts` → `pricePerKg` |
| Real product photographs (see Photographs below) | `public/images` and `src/config/products.ts` → `image` |
| PDF documents | `public/documents` and `src/config/documents.ts` |
| Confirmation of the "Industries We Serve" wording | `src/i18n/messages/*.json` → `industries` |

Copy `.env.example` to `.env.local` to set the contact values without editing code.

## Updating content

- **Stock, origins, packaging, price, specifications:** `src/config/products.ts`. A specification row appears on the site only when its value is filled in.
- **Contacts and business details:** `src/config/site.ts`.
- **Documents:** put the PDF in `public/documents`, then set `file` for that category in `src/config/documents.ts`. The row changes from "on request" to a download link.
- **Text:** `src/i18n/messages/ru.json`, `uz.json`, `en.json`. The three files must keep the same keys; Russian is the source.
- **Delivery outside Tashkent:** set `delivery.nationwide` to `true` in `src/config/site.ts` only if it is really offered.

## How the inquiry form sends

The form picks a channel from the configuration, in this order:

1. `NEXT_PUBLIC_INQUIRY_ENDPOINT`, if set: the inquiry is sent there as a JSON POST. The site has its own receiver at `/api/inquiry` (`src/app/api/inquiry/route.ts`) that forwards the inquiry to a Telegram chat through a bot; it needs `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
2. WhatsApp, if a number is set: opens `wa.me` with the inquiry text.
3. Telegram, if a username or phone number is set: opens `t.me` with the inquiry text.
4. Nothing set: the form shows a notice and the send button is disabled.

Spam protection is a hidden honeypot field. The place to verify a captcha token is marked in `src/components/forms/inquiry-form.tsx`.

## Photographs

- `public/images/hero-warehouse.jpg` — warehouse racking, a free stock image from Unsplash (photo by Arum Visuals), used as a stand-in.
- `public/images/chicken-breast-fillet-frozen.jpg` and `chicken-breast-fillet-detail.jpg` — frozen breast fillets, supplied by the owner on 2026-12-24. The main picture is the original rotated 90° and cropped to 4:3.
- `public/images/chicken-skin.jpg` and `chicken-skin-detail.jpg` — frozen chicken skin block, supplied by the owner on 2026-12-24.
- `public/images/chicken-mince.jpg` and `chicken-mince-detail.jpg` — frozen block of Gedik minced chicken, supplied by the owner on 2026-12-24.

Each product has a main picture and an optional close-up (`detail` in `src/config/products.ts`), shown as an inset. The "Illustrative photo" caption is off for all three products (`illustrative: false`, owner's decision on 2026-12-24); set it to `true` to bring the caption back for a stand-in picture.

## Project structure

```
src/
  app/
    [locale]/        layout, page, not-found
    globals.css      design tokens and base styles
    sitemap.ts, robots.ts, icon.png, apple-icon.png
  components/
    layout/          header, footer, language switcher, mobile menu
    sections/        hero, products, about, industries, documents, delivery, contact
    products/        product card
    forms/           inquiry form
    ui/              shadcn/ui primitives
  config/            site, products, documents
  i18n/              language config and message files
  lib/               formatting, inquiry text and links, validation
  types/
  proxy.ts           language redirect for paths without a prefix
```

## Deploy

**Vercel:** import the repository, add the environment variables from `.env.example`, deploy. No other settings are needed.

**Any Node.js host:** set the environment variables, then run `npm ci`, `npm run build` and `npm run start`. The `NEXT_PUBLIC_*` values are read at build time, so rebuild after changing them.

The language redirect in `src/proxy.ts` needs a Node.js or edge runtime, so the site cannot be exported as plain static files without replacing it.

## Checks done

Production build, TypeScript and ESLint pass (ESLint reports two warnings, no errors). Lighthouse on mobile scored 100 for accessibility, best practices and SEO. Loading speed has not been measured.
