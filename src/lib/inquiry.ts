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
  const username = siteConfig.contact.telegram?.replace(/^@/, "");
  if (!username) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://t.me/${username}${query}`;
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
    `${labels.company}: ${input.company}`,
    `${labels.name}: ${input.name}`,
    `${labels.phone}: ${input.phone}`,
  ];
  if (input.telegram) lines.push(`${labels.telegram}: ${input.telegram}`);
  if (input.message) lines.push("", `${labels.message}: ${input.message}`);
  return lines.join("\n");
}

/** Browser event that lets any "request price" link preselect a product in the form. */
export const inquiryProductEvent = "inquiry:product";
