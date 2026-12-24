import type { Locale } from "@/i18n/config";

/** A value shown as-is, or a different string per language. */
export type LocalizedText = string | Record<Locale, string>;

export type CountryCode = "TR" | "BY" | "IR";

export type ProductId = "chicken-breast-fillet" | "chicken-skin" | "chicken-mince";

/**
 * Technical characteristics. Every key is optional on purpose:
 * a row appears on the site only when its value is filled in.
 */
export type SpecKey =
  | "manufacturer"
  | "productionDate"
  | "shelfLife"
  | "storageTemperature"
  | "glazing"
  | "fatContent"
  | "grade"
  | "freezingMethod"
  | "pieceWeight";

export type ProductSpecs = Partial<Record<SpecKey, LocalizedText | null>>;

export type ProductBatch = {
  origin: CountryCode;
  /** Quantity of this batch in kg, when known. */
  stockKg: number | null;
  specs: ProductSpecs;
};

export type ProductImage = {
  src: string;
  width: number;
  height: number;
  /** True while the picture is a stock photo, not a photo of the actual batch. */
  illustrative: boolean;
  /** Optional close-up, shown as a small inset over the main picture. */
  detail?: { src: string; width: number; height: number };
};

export type Product = {
  id: ProductId;
  /** Stock on hand in kg. `null` shows "on request". */
  stockKg: number | null;
  /** Carton weight range. `null` hides the packaging row until confirmed. */
  packagingKg: { min: number; max: number } | null;
  /** Wholesale price per kg. `null` shows "on request". */
  pricePerKg: { amount: number; currency: string } | null;
  image: ProductImage | null;
  /** Characteristics that apply to every batch of the product. */
  specs: ProductSpecs;
  batches: ProductBatch[];
};

export type DocumentId =
  | "veterinary"
  | "customs"
  | "origin"
  | "quality"
  | "labeling";

export type DocumentEntry = {
  id: DocumentId;
  /** Path under /public, e.g. "/documents/veterinary.pdf". `null` means "on request". */
  file: string | null;
};

export type InquiryProduct = ProductId | "both";
