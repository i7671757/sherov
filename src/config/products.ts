import type { Product, SpecKey } from "@/types";

/**
 * Product data. Update stock, origins, prices and specifications here.
 *
 * Specifications: leave a value as `null` (or leave the key out) until it is
 * confirmed. Only filled-in values appear on the site.
 * Example: `storageTemperature: "-18 °C"` or, per language,
 * `grade: { ru: "…", uz: "…", en: "…" }`.
 */
export const products: Product[] = [
  {
    id: "chicken-breast-fillet",
    stockKg: 3000,
    packagingKg: { min: 10, max: 20 },
    pricePerKg: null,
    image: {
      src: "/images/chicken-breast-fillet.jpg",
      width: 1600,
      height: 1200,
      // Stock photo. Replace with a photo of the real product and set this to false.
      illustrative: true,
    },
    specs: {
      manufacturer: null,
      productionDate: null,
      shelfLife: null,
      storageTemperature: null,
      glazing: null,
      fatContent: null,
      grade: null,
      freezingMethod: null,
      pieceWeight: null,
    },
    batches: [
      { origin: "TR", stockKg: null, specs: {} },
      { origin: "BY", stockKg: null, specs: {} },
    ],
  },
  {
    id: "chicken-skin",
    stockKg: 11200,
    packagingKg: { min: 10, max: 20 },
    pricePerKg: null,
    // No photo yet. Add one to /public/images and describe it like the fillet above.
    image: null,
    specs: {
      manufacturer: null,
      productionDate: null,
      shelfLife: null,
      storageTemperature: null,
      glazing: null,
      fatContent: null,
      grade: null,
      freezingMethod: null,
    },
    batches: [
      { origin: "TR", stockKg: null, specs: {} },
      { origin: "BY", stockKg: null, specs: {} },
    ],
  },
];

/** Order in which specification rows are listed. */
export const specOrder: SpecKey[] = [
  "manufacturer",
  "grade",
  "pieceWeight",
  "freezingMethod",
  "glazing",
  "fatContent",
  "storageTemperature",
  "productionDate",
  "shelfLife",
];
