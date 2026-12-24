import { products, showStock } from "@/config/products";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import { fmt } from "@/lib/format";

export const dynamic = "force-static";

/**
 * A plain-text summary of the business for AI assistants (llms.txt convention).
 * Built from the same config and dictionaries as the pages, so it never states
 * anything the site itself does not.
 */
export async function GET() {
  const t = await getMessages("en");
  const { contact, location } = siteConfig;

  const productLines = products.map((product) => {
    const item = t.products.items[product.id];
    const origins = product.batches
      .map((batch) => t.countries[batch.origin])
      .join(" and ");
    const separate = product.batches.length > 1 ? " (separate batches)" : "";
    const price = product.pricePerKg
      ? `${product.pricePerKg.amount} ${product.pricePerKg.currency} per kg`
      : "on request";
    return [
      `### ${item.name}`,
      "",
      item.description,
      "",
      showStock && product.stockKg != null
        ? `- In stock: ${product.stockKg.toLocaleString("en-US")} kg`
        : "- Quantity: on request",
      `- Country of origin: ${origins}${separate}`,
      ...(product.packagingKg
        ? [
            `- Packaging: carton boxes, ${product.packagingKg.min}–${product.packagingKg.max} kg`,
          ]
        : []),
      `- Delivery: within ${location.city}`,
      `- Wholesale price: ${price}`,
    ].join("\n");
  });

  const contactLines = [
    contact.phone && `- Phone: ${contact.phone}`,
    contact.whatsapp && `- WhatsApp: ${contact.whatsapp}`,
    contact.telegram && `- Telegram: https://t.me/${contact.telegram}`,
    contact.email && `- Email: ${contact.email}`,
    `- Inquiry form: ${siteConfig.url}/en#contact`,
  ].filter(Boolean);

  const body = [
    `# ${siteConfig.fullName}`,
    "",
    `> ${fmt(t.meta.description, { fullName: siteConfig.fullName })}`,
    "",
    `${siteConfig.fullName} (also written "${siteConfig.name}") is a B2B wholesale supplier, not a retail shop. Buyers are sausage and meat-processing plants, semi-finished food manufacturers, distributors and HoReCa suppliers.`,
    "",
    "## Products",
    "",
    productLines.join("\n\n"),
    "",
    "## Documents",
    "",
    t.documents.lead,
    "",
    "## Contact",
    "",
    contactLines.join("\n"),
    `- Location: ${location.city}, Uzbekistan`,
    "",
    "## Pages",
    "",
    ...locales.map(
      (locale) => `- [${t.languages[locale]}](${siteConfig.url}/${locale})`,
    ),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
