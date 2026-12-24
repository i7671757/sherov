import type { Product, SpecKey } from "@/types";

/**
 * Product data. Update stock, origins, prices and specifications here.
 *
 * Specifications: leave a value as `null` (or leave the key out) until it is
 * confirmed. Only filled-in values appear on the site.
 * Example: `storageTemperature: "-18 °C"` or, per language,
 * `grade: { ru: "…", uz: "…", en: "…" }`.
 */
/**
 * Whether stock quantities are shown to visitors (product cards, the inquiry
 * form hint, structured data, llms.txt). The numbers below stay as a record.
 */
export const showStock = false;

export const products: Product[] = [
  {
    id: "chicken-breast-fillet",
    stockKg: 3000,
    packagingKg: { min: 10, max: 20 },
    pricePerKg: null,
    image: {
      src: "/images/chicken-breast-fillet-frozen.jpg",
      width: 1024,
      height: 768,
      // Not a photo of our own batch. Set to false once a real batch photo replaces it.
      illustrative: true,
      detail: {
        src: "/images/chicken-breast-fillet-detail.jpg",
        width: 640,
        height: 640,
      },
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
      { origin: "IR", stockKg: null, specs: {} },
    ],
  },
  {
    id: "chicken-skin",
    stockKg: 11200,
    packagingKg: { min: 10, max: 20 },
    pricePerKg: null,
    image: {
      src: "/images/chicken-skin.jpg",
      width: 920,
      height: 690,
      // Not a photo of our own batch. Set to false once a real batch photo replaces it.
      illustrative: true,
      detail: {
        src: "/images/chicken-skin-detail.jpg",
        width: 640,
        height: 640,
      },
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
    },
    batches: [
      { origin: "TR", stockKg: null, specs: {} },
      { origin: "BY", stockKg: null, specs: {} },
      { origin: "IR", stockKg: null, specs: {} },
    ],
  },
  {
    id: "chicken-mince",
    // Quantity and carton weight are not confirmed yet: fill both in.
    stockKg: null,
    packagingKg: null,
    pricePerKg: null,
    image: {
      src: "/images/chicken-mince.jpg",
      width: 900,
      height: 675,
      // Not a photo of our own batch. Set to false once a real batch photo replaces it.
      illustrative: true,
      detail: {
        src: "/images/chicken-mince-detail.jpg",
        width: 640,
        height: 640,
      },
    },
    specs: {
      manufacturer: "Gedik",
      productionDate: null,
      shelfLife: null,
      storageTemperature: null,
      glazing: null,
      fatContent: null,
      grade: null,
      freezingMethod: null,
    },
    batches: [{ origin: "TR", stockKg: null, specs: {} }],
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
