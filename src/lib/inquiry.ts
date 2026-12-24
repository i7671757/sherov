import { siteConfig } from "@/config/site";

export type InquiryChannel = "endpoint" | "whatsapp" | "telegram" | "none";

/** Where a submitted inquiry goes, based on what is filled in `siteConfig`. */
export function getInquiryChannel(): InquiryChannel {
  if (siteConfig.inquiry.endpoint) return "endpoint";
  if (siteConfig.contact.whatsapp) return "whatsapp";
  if (siteConfig.contact.telegram) return "telegram";
  return "none";
}

export function whatsappUrl(text?: string): string | null {
  const number = siteConfig.contact.whatsapp?.replace(/\D/g, "");
  if (!number) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${number}${query}`;
}

export function telegramUrl(text?: string): string | null {
  const value = siteConfig.contact.telegram?.replace(/^@/, "");
  if (!value) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  // A phone number opens the chat with that account: t.me/+998901234567
  const isPhone = /^\+?[\d\s()-]+$/.test(value);
  const target = isPhone ? `+${value.replace(/\D/g, "")}` : value;
  return `https://t.me/${target}${query}`;
}

export function phoneUrl(): string | null {
  const phone = siteConfig.contact.phone?.replace(/[^\d+]/g, "");
  return phone ? `tel:${phone}` : null;
}

export type InquiryTextLabels = {
  greeting: string;
  product: string;
  quantity: string;
  company: string;
  name: string;
  phone: string;
  telegram: string;
  message: string;
};

export type InquiryTextInput = {
  productName: string;
  quantity: string;
  company: string;
  name: string;
  phone: string;
  telegram: string;
  message: string;
};

/** The prefilled messenger text: product and quantity first, then who is asking. */
export function buildInquiryText(
  labels: InquiryTextLabels,
  input: InquiryTextInput,
): string {
  const lines = [
    labels.greeting,
    "",
    `${labels.product}: ${input.productName}`,
    `${labels.quantity}: ${input.quantity}`,
  ];
  // The quick form asks for neither, so these lines appear only when filled in.
  if (input.company) lines.push(`${labels.company}: ${input.company}`);
  if (input.name) lines.push(`${labels.name}: ${input.name}`);
  lines.push(`${labels.phone}: ${input.phone}`);
  if (input.telegram) lines.push(`${labels.telegram}: ${input.telegram}`);
  if (input.message) lines.push("", `${labels.message}: ${input.message}`);
  return lines.join("\n");
}

/** Browser event that lets any "request price" link preselect a product in the form. */
export const inquiryProductEvent = "inquiry:product";

/** Detail of the event the quick form uses to hand its values to the full form. */
export type InquiryPrefill = { product: string; quantityKg: string; phone: string };

/** Browser event that fills the full form with what was typed into the quick one. */
export const inquiryPrefillEvent = "inquiry:prefill";

export type InquiryResult =
  | { ok: true; channel: Exclude<InquiryChannel, "none">; url?: string }
  | { ok: false; reason: "notConfigured" | "network" };

/**
 * Delivers an inquiry: POSTs `payload` to the endpoint when one is configured,
 * otherwise opens WhatsApp (or Telegram) with `text` prefilled.
 */
export async function sendInquiry(
  text: string,
  payload: Record<string, unknown>,
): Promise<InquiryResult> {
  const channel = getInquiryChannel();

  // SPAM PROTECTION PLACEHOLDER: both forms carry a hidden "website" honeypot
  // field. When a backend endpoint is connected, verify a captcha token
  // (e.g. Cloudflare Turnstile) here and on the server before accepting.

  if (channel === "endpoint") {
    try {
      const response = await fetch(siteConfig.inquiry.endpoint!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, text }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return { ok: true, channel };
    } catch {
      return { ok: false, reason: "network" };
    }
  }

  const url =
    channel === "whatsapp"
      ? whatsappUrl(text)
      : channel === "telegram"
        ? telegramUrl(text)
        : null;
  if (!url || channel === "none") return { ok: false, reason: "notConfigured" };

  window.open(url, "_blank", "noopener,noreferrer");
  return { ok: true, channel, url };
}
