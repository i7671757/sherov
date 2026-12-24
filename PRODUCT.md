# Product

<!-- impeccable:product-schema 1 -->

Every fact below comes from the owner's written brief (December 2026). Nothing was confirmed in an interview; items marked "undecided" are open.

## Platform

web

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Lucide icons, React Hook Form + Zod. Specified by the owner's brief.

## Users

Procurement and production managers at sausage and meat-processing factories, frozen and semi-finished food manufacturers, wholesale distributors, HoReCa suppliers and large retailers in Uzbekistan. They are checking whether a supplier has the volume they need, where it comes from, how it is packed, and how to get a price.

## Product Purpose

A B2B lead-generation website for a frozen poultry wholesale supplier in Tashkent. It is not an online store. Success is a wholesale inquiry that names a product and a quantity.

## Positioning

Stock on hand in Tashkent, stated in kilograms, with Turkish and Belarusian origin kept as separate batches.

## Operating Context

Buyers compare suppliers by availability, origin, packaging, documents and delivery terms, then negotiate price directly by phone, WhatsApp or Telegram. Prices are not published.

## Capabilities and Constraints

- Stock quantities are not shown on the site since 2026-12-24 (owner's decision; `showStock` in `src/config/products.ts`).
- Frozen chicken breast fillet: 3,000 kg available. Origin Turkey, Belarus and Iran, separate batches. Carton boxes, 10–20 kg. Delivery within Tashkent. Price on request.
- Frozen chicken skin: 11,200 kg available. Same origins, packaging, delivery and pricing terms.
- Frozen minced chicken, manufacturer Gedik (Turkey), in blocks. Added 2026-12-24; quantity and carton weight not yet confirmed, shown as "on request".
- Three languages: Uzbek Latin (default since 2026-12-24, regardless of browser language), Russian, English.
- Never invent specifications, certifications, manufacturers, production or expiry dates, fat or glazing percentages, storage temperatures, years of experience, client counts, or company history.
- Unknown product characteristics are configurable and shown only once confirmed.
- No nationwide delivery promise unless configured.
- No authentication, admin dashboard, payments or checkout.
- Undecided: phone, WhatsApp number, Telegram username, email, social links, production domain, per-batch quantities, all technical specifications, which documents exist for each batch.

## Brand Commitments

Working name "Poultry Trade", to be easy to change. The brief asks for a premium international B2B food-supplier look: dark navy primary, white and light gray grounds, subtle cyan or blue accents, large product photography, restrained motion, few rounded cards, no fake statistics or customer logos.

## Evidence on Hand

Stock quantities, origins, packaging and delivery area listed above. No product photographs, documents, certificates, testimonials or client names have been supplied; none may be fabricated.

## Product Principles

- State only what is verified; leave the rest out until it is confirmed.
- Availability is the offer: show what is in stock before anything else.
- One action everywhere: request a wholesale price.
- Business facts live in configuration, not in page code.

## Accessibility & Inclusion

WCAG 2.2 AA as the working target: keyboard access, visible focus, 4.5:1 text contrast, reduced-motion support.
