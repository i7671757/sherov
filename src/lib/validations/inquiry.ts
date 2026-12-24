import { z } from "zod";

/**
 * Error messages are translation keys (see `contact.form.errors` in the
 * message files), so the same schema serves every language.
 */
export const inquiryProducts = [
  "chicken-breast-fillet",
  "chicken-skin",
  "chicken-mince",
  "both",
] as const;

/** Accepts "3000", "3 000", "1500,5" and "1500.5". */
export function parseQuantity(value: string): number {
  return Number(value.replace(/[\s ]/g, "").replace(",", "."));
}

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(80, "tooLong"),
  company: z.string().trim().min(2, "companyRequired").max(120, "tooLong"),
  phone: z
    .string()
    .trim()
    .max(32, "phoneInvalid")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return (
        /^\+?[\d\s()-]+$/.test(value) && digits.length >= 9 && digits.length <= 15
      );
    }, "phoneInvalid"),
  telegram: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(value),
      "telegramInvalid",
    ),
  product: z
    .string()
    .refine(
      (value) => (inquiryProducts as readonly string[]).includes(value),
      "productRequired",
    ),
  quantityKg: z
    .string()
    .trim()
    .refine((value) => {
      if (!/^\d[\d\s ]*([.,]\d+)?$/.test(value)) return false;
      const quantity = parseQuantity(value);
      return Number.isFinite(quantity) && quantity > 0 && quantity <= 1_000_000;
    }, "quantityInvalid"),
  message: z.string().trim().max(1000, "tooLong"),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(0),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

/** The quick form under the hero: product, quantity and a phone to call back. */
export const quickInquirySchema = inquirySchema.pick({
  product: true,
  quantityKg: true,
  phone: true,
  website: true,
});

export type QuickInquiryValues = z.infer<typeof quickInquirySchema>;

export type InquiryErrorKey =
  | "nameRequired"
  | "companyRequired"
  | "phoneInvalid"
  | "telegramInvalid"
  | "productRequired"
  | "quantityInvalid"
  | "tooLong";
