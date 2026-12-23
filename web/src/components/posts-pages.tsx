import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { dictionaries, isLocale, locales, type Locale } from "@/i18n/config";
import { getPosts } from "@/lib/posts";
import type { Collection } from "@/lib/posts-api";
import { SiteFrame } from "./site-frame";

const paths = { news: "berita", announcements: "pengumuman", activities: "kegiatan" } as const;
export type ContentParams = { params: Promise<{ locale: string; slug?: string }> };

function Notice({ locale, source }: { locale: Locale; source: "demo" | "supabase" | "error" }) {
  const text = dictionaries[locale].dataSource;
  return <p className="archive-notice mt-6" role={source === "error" ? "alert" : undefined}>
    {source === "error" ? text.error : source === "supabase" ? text.databaseNotice : text.demoNotice}
  </p>;
}

async function List({ locale, collection }: { locale: Locale; collection: Collection }) {
  const text = dictionaries[locale][collection];
  const state = dictionaries[locale].dataSource;
  const result = await getPosts(locale, collection);
  return <SiteFrame locale={locale} section={paths[collection]}>
    <h1 className="text-3xl font-semibold">{text.heading}</h1>
    <p className="mt-3 leading-7">{result.source === "demo" ? text.intro : state.listIntro}</p>
    <Notice locale={locale} source={result.source} />
    {result.source !== "error" && result.posts.length === 0 && <p className="content-card mt-6">{state.empty}</p>}
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {result.posts.map((post) => <article key={post.slug} className="content-card flex flex-col items-start">
        <span className="rounded bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-950">{text.demoLabel}</span>
        <h2 className="mt-4 text-xl font-semibold">{post.title}</h2>
        <p className="mt-3 flex-1 leading-7 text-slate-700">{post.summary}</p>
        <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/${paths[collection]}/${post.slug}`}>
          {text.readMore}<span className="sr-only">: {post.title}</span><span aria-hidden="true"> →</span>
        </Link>
      </article>)}
    </div>
    {result.source === "supabase" && result.posts.length > 0 && <p className="mt-6 text-sm">{state.listLimit}</p>}
  </SiteFrame>;
}

async function Detail({ locale, collection, slug }: { locale: Locale; collection: Collection; slug: string }) {
  const text = dictionaries[locale][collection];
  const result = await getPosts(locale, collection, slug);
  if (result.source === "error") return <SiteFrame locale={locale} section={paths[collection]}>
    <h1 className="text-3xl font-semibold">{text.heading}</h1><Notice locale={locale} source="error" />
    <Link className="inline-link mt-5 inline-flex min-h-11 items-center" href={`/${locale}/${paths[collection]}`}>{text.back}</Link>
  </SiteFrame>;
  const post = result.posts[0];
  if (!post) notFound();
  const translated = await Promise.all(locales.map(async (language) => {
    const other = await getPosts(language, collection, slug);
    return other.posts.length ? language : null;
  }));
  const date = post.publishedAt ? new Intl.DateTimeFormat(locale === "tet" ? "pt-TL" : "pt-PT", {
    dateStyle: "long", timeZone: "Asia/Dili",
  }).format(new Date(post.publishedAt)) : text.datePlaceholder;
  return <SiteFrame locale={locale} section={paths[collection]} detailSlug={post.slug}
    detailLocales={translated.filter((language): language is Locale => language !== null)}>
    <Link className="inline-link inline-flex min-h-11 items-center font-semibold" href={`/${locale}/${paths[collection]}`}>{text.back}</Link>
    <article className="content-card mt-5 max-w-3xl">
      <p className="text-sm font-semibold">{text.demoLabel}</p>
      <h1 className="mt-4 text-3xl font-semibold leading-tight">{post.title}</h1>
      <p className="mt-3 text-sm text-slate-700">{text.dateLabel}: {post.publishedAt ? <time dateTime={post.publishedAt}>{date}</time> : date}</p>
      <Notice locale={locale} source={result.source} />
      {collection === "activities" && <dl className="mt-6 grid gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-3">
        {[dictionaries[locale].activities.eventDateLabel, dictionaries[locale].activities.locationLabel, dictionaries[locale].activities.organizerLabel].map((label) =>
          <div key={label}><dt className="text-sm font-semibold">{label}</dt><dd className="mt-1">{text.datePlaceholder}</dd></div>)}
      </dl>}
      <p className="mt-6 text-lg leading-8">{post.summary}</p>
      {post.body.map((paragraph, index) => <p key={index} className="mt-5 whitespace-pre-wrap leading-8">{paragraph}</p>)}
    </article>
  </SiteFrame>;
}

export async function PostsPage({ params, collection, detail = false }: ContentParams & { collection: Collection; detail?: boolean }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || (detail && !slug)) notFound();
  return <Suspense fallback={<SiteFrame locale={locale} section={paths[collection]}>
    <p role="status">{dictionaries[locale].dataSource.loading}</p>
  </SiteFrame>}>
    {detail ? <Detail locale={locale} collection={collection} slug={slug!} /> : <List locale={locale} collection={collection} />}
  </Suspense>;
}
