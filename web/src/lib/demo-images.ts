import { dictionaries, type Locale } from "@/i18n/config";

export function getNewsDemoImage(locale: Locale, slug: string) {
  const text = dictionaries[locale].images;
  const pool = [
    { src: "/images/campus-hero.jpg", alt: text.campusAlt },
    { src: "/images/education-faculty.jpg", alt: text.educationAlt },
    { src: "/images/health-faculty.jpg", alt: text.healthAlt },
  ] as const;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash + slug.charCodeAt(i)) % pool.length;
  }
  return pool[hash];
}
