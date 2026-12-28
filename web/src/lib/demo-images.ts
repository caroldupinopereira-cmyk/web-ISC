import { dictionaries, type Locale } from "@/i18n/config";

export function getNewsDemoImage(locale: Locale, slug: string) {
  const text = dictionaries[locale].images;
  const pool = [
    { src: "/images/stitch/news-1.jpg", alt: text.diliAlt },
    { src: "/images/stitch/news-2.jpg", alt: text.cristoReiAlt },
    { src: "/images/stitch/news-3.jpg", alt: text.coastAlt },
    { src: "/images/stitch/news-4.jpg", alt: text.monumentAlt },
    { src: "/images/stitch/news-5.jpg", alt: text.heritageAlt },
    { src: "/images/stitch/news-6.jpg", alt: text.diliAlt },
  ] as const;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash + slug.charCodeAt(i)) % pool.length;
  }
  return pool[hash];
}
