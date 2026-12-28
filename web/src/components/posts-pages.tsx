import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { dictionaries, isLocale, locales, type Locale } from "@/i18n/config";
import { getNewsDemoImage } from "@/lib/demo-images";
import { getPosts } from "@/lib/posts";
import type { Collection } from "@/lib/posts-api";
import { SiteFrame } from "./site-frame";

const paths = { news: "berita", announcements: "pengumuman", activities: "kegiatan" } as const;
const accentBorders: Record<Collection, string> = {
  news: "border-t-4 border-t-[#0f2f44]",
  announcements: "border-t-4 border-t-[#eab308]",
  activities: "border-t-4 border-t-[#1b4f72]",
};
export type ContentParams = { params: Promise<{ locale: string; slug?: string }> };

function formatPostDate(locale: Locale, publishedAt: string | null, fallback: string) {
  if (!publishedAt) return fallback;
  return new Intl.DateTimeFormat(locale === "tet" ? "pt-TL" : "pt-PT", {
    dateStyle: "long",
    timeZone: "Asia/Dili",
  }).format(new Date(publishedAt));
}

function Notice({ locale, source }: { locale: Locale; source: "demo" | "supabase" | "error" }) {
  const text = dictionaries[locale].dataSource;
  return (
    <p className="archive-notice mt-6" role={source === "error" ? "alert" : undefined}>
      {source === "error" ? text.error : source === "supabase" ? text.databaseNotice : text.demoNotice}
    </p>
  );
}

async function List({ locale, collection }: { locale: Locale; collection: Collection }) {
  const text = dictionaries[locale][collection];
  const state = dictionaries[locale].dataSource;
  const result = await getPosts(locale, collection);
  return (
    <SiteFrame locale={locale} section={paths[collection]}>
      <header className={`content-card ${accentBorders[collection]}`}>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1b4f72]">
          {dictionaries[locale].homeContent.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{text.heading}</h1>
        <p className="mt-2 leading-7 text-slate-600">{result.source === "demo" ? text.intro : state.listIntro}</p>
      </header>
      <Notice locale={locale} source={result.source} />
      {result.source !== "error" && result.posts.length === 0 && <p className="content-card mt-6">{state.empty}</p>}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {result.posts.map((post) => {
          const newsImage = collection === "news" ? getNewsDemoImage(locale, post.slug) : null;
          return (
            <article key={post.slug} className={`content-card flex flex-col overflow-hidden ${accentBorders[collection]} ${newsImage ? "!p-0" : "items-start"}`}>
              {newsImage && (
                <figure className="w-full border-b border-slate-200 bg-slate-100">
                  <Image
                    src={newsImage.src}
                    alt={newsImage.alt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="aspect-video w-full object-cover"
                  />
                  <figcaption className="bg-slate-50 px-5 py-1.5 text-xs text-slate-500">
                    {dictionaries[locale].images.demoCaption}
                  </figcaption>
                </figure>
              )}
              <div className={newsImage ? "flex flex-1 flex-col items-start p-6" : "flex flex-1 flex-col items-start"}>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-950">{text.demoLabel}</span>
                  <span className="text-slate-500">
                    {formatPostDate(locale, post.publishedAt, text.datePlaceholder)}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900">{post.title}</h2>
                <p className="mt-3 flex-1 leading-7 text-slate-600">{post.summary}</p>
                <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/${paths[collection]}/${post.slug}`}>
                  {text.readMore}<span className="sr-only">: {post.title}</span><span aria-hidden="true"> →</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      {result.source === "supabase" && result.posts.length > 0 && <p className="mt-6 text-sm text-slate-600">{state.listLimit}</p>}
    </SiteFrame>
  );
}

async function Detail({ locale, collection, slug }: { locale: Locale; collection: Collection; slug: string }) {
  const text = dictionaries[locale][collection];
  const result = await getPosts(locale, collection, slug);
  if (result.source === "error") {
    return (
      <SiteFrame locale={locale} section={paths[collection]}>
        <h1 className="text-3xl font-bold">{text.heading}</h1>
        <Notice locale={locale} source="error" />
        <Link className="inline-link mt-5 inline-flex min-h-11 items-center" href={`/${locale}/${paths[collection]}`}>{text.back}</Link>
      </SiteFrame>
    );
  }
  const post = result.posts[0];
  if (!post) notFound();
  const translated = await Promise.all(locales.map(async (language) => {
    const other = await getPosts(language, collection, slug);
    return other.posts.length ? language : null;
  }));
  const date = formatPostDate(locale, post.publishedAt, text.datePlaceholder);
  const detailImage = collection === "news" ? getNewsDemoImage(locale, post.slug) : null;
  return (
    <SiteFrame locale={locale} section={paths[collection]} detailSlug={post.slug}
      detailLocales={translated.filter((language): language is Locale => language !== null)}>
      <Link className="inline-link inline-flex min-h-11 items-center font-semibold" href={`/${locale}/${paths[collection]}`}>
        <span aria-hidden="true">← </span>{text.back}
      </Link>
      <article className={`content-card mt-5 max-w-3xl overflow-hidden ${accentBorders[collection]} ${detailImage ? "!p-0" : ""}`}>
        {detailImage && (
          <figure className="border-b border-slate-200 bg-slate-100">
            <Image
              src={detailImage.src}
              alt={detailImage.alt}
              width={1280}
              height={720}
              sizes="(max-width: 768px) 100vw, 768px"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="bg-slate-50 px-6 py-2 text-xs text-slate-500">
              {dictionaries[locale].images.demoCaption}
            </figcaption>
          </figure>
        )}
        <div className={detailImage ? "p-6 sm:p-8" : ""}>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-950">{text.demoLabel}</span>
            <span className="text-slate-600">
              {text.dateLabel}: {post.publishedAt ? <time dateTime={post.publishedAt}>{date}</time> : date}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{post.title}</h1>
          <Notice locale={locale} source={result.source} />
          {collection === "activities" && (
            <dl className="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
              {[dictionaries[locale].activities.eventDateLabel, dictionaries[locale].activities.locationLabel, dictionaries[locale].activities.organizerLabel].map((label) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
                  <dd className="mt-1 font-medium text-slate-900">{text.datePlaceholder}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-6 border-b border-slate-200 pb-6 text-lg font-medium leading-8 text-slate-800">{post.summary}</p>
          <div className="mt-6 space-y-5 leading-8 text-slate-700">
            {post.body.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-wrap">{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </SiteFrame>
  );
}

export async function PostsPage({ params, collection, detail = false }: ContentParams & { collection: Collection; detail?: boolean }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || (detail && !slug)) notFound();
  return (
    <Suspense fallback={<SiteFrame locale={locale} section={paths[collection]}>
      <p role="status">{dictionaries[locale].dataSource.loading}</p>
    </SiteFrame>}>
      {detail ? <Detail locale={locale} collection={collection} slug={slug!} /> : <List locale={locale} collection={collection} />}
    </Suspense>
  );
}
