import type { Locale } from "./config";
import type ru from "./messages/ru.json";

/** Russian is the source dictionary; the other languages must match its shape. */
export type Messages = typeof ru;

const loaders: Record<Locale, () => Promise<Messages>> = {
  ru: () => import("./messages/ru.json").then((m) => m.default),
  uz: () => import("./messages/uz.json").then((m) => m.default),
  en: () => import("./messages/en.json").then((m) => m.default),
};

export function getMessages(locale: Locale): Promise<Messages> {
  return loaders[locale]();
}
