import type { DocumentEntry } from "@/types";

/**
 * Document categories shown in the Documents section.
 *
 * To publish a real document, put the PDF in /public/documents and set `file`,
 * e.g. `file: "/documents/veterinary-certificate.pdf"`. While `file` is `null`
 * the row reads "on request" and no download is offered.
 */
export const documents: DocumentEntry[] = [
  { id: "veterinary", file: null },
  { id: "customs", file: null },
  { id: "origin", file: null },
  { id: "quality", file: null },
  { id: "labeling", file: null },
];
