import tet from "./tet.json";
import pt from "./pt.json";

export const locales = ["tet", "pt"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const dictionaries = { tet, pt };
