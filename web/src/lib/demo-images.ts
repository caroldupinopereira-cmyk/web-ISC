import { dictionaries, type Locale } from "@/i18n/config";

export function getNewsDemoImage(locale: Locale, slug: string) {
  const text = dictionaries[locale].images;
  const pool = [
    { src: "/images/timor-dili.jpg", alt: text.diliAlt },
    { src: "/images/timor-cristo-rei.jpg", alt: text.cristoReiAlt },
    { src: "/images/timor-coast.jpg", alt: text.coastAlt },
    { src: "/images/timor-monument.jpg", alt: text.monumentAlt },
    { src: "/images/timor-heritage.jpg", alt: text.heritageAlt },
  ] as const;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash + slug.charCodeAt(i)) % pool.length;
  }
  return pool[hash];
}
