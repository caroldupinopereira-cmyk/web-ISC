import { dictionaries, type Locale } from "@/i18n/config";

export type ProgramItem = {
  slug: string;
  name: string;
  faculty: "education" | "health" | "masters";
  degree: string;
  overview: string;
  focusAreas: readonly string[];
};

export function getPrograms(locale: Locale): readonly ProgramItem[] {
  return dictionaries[locale].programItems as readonly ProgramItem[];
}

export function getProgramBySlug(locale: Locale, slug: string): ProgramItem | undefined {
  return getPrograms(locale).find((item) => item.slug === slug);
}

export function getAllProgramSlugs(): string[] {
  return dictionaries.tet.programItems.map((item) => item.slug);
}
