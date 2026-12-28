import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { dictionaries, isLocale, locales, type Locale } from "@/i18n/config";
import { getNewsDemoImage } from "@/lib/demo-images";
import { getPosts } from "@/lib/posts";
import type { Collection } from "@/lib/posts-api";
import { SiteFrame } from "./site-frame";
import { StitchPublicFrame } from "./stitch-public-frame";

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

async function NewsListStitch({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const text = dict.news;
  const pageText = dict.newsPage;
  const state = dict.dataSource;
  const [result, activitiesResult] = await Promise.all([
    getPosts(locale, "news"),
    getPosts(locale, "activities"),
  ]);
  const featured = result.posts[0];
  const rest = result.posts.slice(1);
  const popular = result.posts.slice(0, 3);
  const agenda = activitiesResult.posts.slice(0, 3);

  return (
    <StitchPublicFrame locale={locale} active="news" sectionPath="/berita">
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">
                {dict.home}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span className="font-body text-body-sm text-accent-gold">{dict.newsLabel}</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              {text.heading}
            </h1>
            <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
              {result.source === "demo" ? text.intro : state.listIntro}
            </p>
          </div>
        </section>

        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-md">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-light-on-surface-variant" role={result.source === "error" ? "alert" : undefined}>
              {result.source === "error" ? state.error : result.source === "supabase" ? state.databaseNotice : state.demoNotice}
            </p>
            <span className="font-label text-label-md text-light-primary tabular-nums">
              {pageText.countPrefix} {result.posts.length} {pageText.countSuffix}
            </span>
          </div>
        </section>

        <section className="py-gutter-xl bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin space-y-gutter-xl">
            {result.source !== "error" && result.posts.length === 0 && (
              <p className="content-card">{state.empty}</p>
            )}

            {featured && (() => {
              const img = getNewsDemoImage(locale, featured.slug);
              return (
                <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid lg:grid-cols-12 shadow-sm">
                  <div className="relative min-h-64 lg:col-span-6 bg-light-surface-container-low">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1280}
                      height={720}
                      priority
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg lg:p-gutter-xl lg:col-span-6 flex flex-col justify-between gap-gutter-md">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-accent-gold/20 text-primary-deep font-label text-label-sm uppercase">
                          {pageText.featuredBadge} · {text.demoLabel}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {formatPostDate(locale, featured.publishedAt, text.datePlaceholder)}
                        </span>
                      </div>
                      <h2 className="mt-gutter-md font-headline text-headline-sm text-light-on-surface">
                        {featured.title}
                      </h2>
                      <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant leading-relaxed">
                        {featured.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {dict.images.demoCaption}
                      </span>
                      <Link
                        href={`/${locale}/berita/${featured.slug}`}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
                      >
                        {text.readMore}
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })()}

            <div className="grid gap-gutter-xl lg:grid-cols-12 items-start">
              <div className="lg:col-span-8 grid gap-gutter-lg md:grid-cols-2">
                {rest.map((post) => {
                  const img = getNewsDemoImage(locale, post.slug);
                  return (
                    <article key={post.slug} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                      <div className="relative border-b border-light-outline-variant bg-light-surface-container-low">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={1280}
                          height={720}
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="aspect-video w-full object-cover"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-1 flex-col">
                        <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                          <span className="px-gutter-sm py-0.5 rounded-sm bg-light-secondary-container/60 text-light-primary font-label text-label-sm uppercase">
                            {text.demoLabel}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {formatPostDate(locale, post.publishedAt, text.datePlaceholder)}
                          </span>
                        </div>
                        <h2 className="mt-gutter-sm font-title text-title-lg text-light-on-surface">
                          {post.title}
                        </h2>
                        <p className="mt-gutter-xs flex-1 font-body text-body-md text-light-on-surface-variant">
                          {post.summary}
                        </p>
                        <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                          <Link
                            href={`/${locale}/berita/${post.slug}`}
                            className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
                          >
                            {text.readMore}
                            <span className="sr-only">: {post.title}</span>
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-4 space-y-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
                  <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-light-primary" aria-hidden="true">trending_up</span>
                    {pageText.popularTitle}
                  </h2>
                  <ol className="mt-gutter-md divide-y divide-light-outline-variant">
                    {popular.map((item, idx) => (
                      <li key={item.slug} className="py-gutter-sm first:pt-0 last:pb-0">
                        <p className="font-label text-label-sm text-light-primary tabular-nums">
                          {String(idx + 1).padStart(2, "0")} · {formatPostDate(locale, item.publishedAt, text.datePlaceholder)}
                        </p>
                        <Link href={`/${locale}/berita/${item.slug}`} className="mt-1 block font-body text-body-md font-medium text-light-on-surface hover:text-light-primary hover:underline">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
                  <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-light-primary" aria-hidden="true">calendar_month</span>
                    {pageText.agendaTitle}
                  </h2>
                  <ul className="mt-gutter-md divide-y divide-light-outline-variant">
                    {agenda.map((item) => (
                      <li key={item.slug} className="py-gutter-sm first:pt-0 last:pb-0">
                        <p className="font-label text-label-sm text-light-primary">
                          {formatPostDate(locale, item.publishedAt, dict.activities.datePlaceholder)}
                        </p>
                        <Link href={`/${locale}/kegiatan/${item.slug}`} className="mt-1 block font-body text-body-md font-medium text-light-on-surface hover:text-light-primary hover:underline">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${locale}/kegiatan`}
                    className="mt-gutter-md inline-flex w-full items-center justify-center rounded-sm border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface hover:border-light-primary"
                  >
                    {pageText.allActivities}
                  </Link>
                </section>

                <section className="bg-primary-deep text-light-on-primary rounded-md p-gutter-lg border-t-4 border-accent-gold">
                  <h2 className="font-title text-title-md text-light-on-primary flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-accent-gold" aria-hidden="true">campaign</span>
                    {pageText.announcementsBoxTitle}
                  </h2>
                  <p className="mt-gutter-sm font-body text-body-sm text-light-secondary-container">
                    {pageText.announcementsBoxDesc}
                  </p>
                  <Link
                    href={`/${locale}/pengumuman`}
                    className="mt-gutter-md inline-flex w-full items-center justify-center gap-gutter-xs rounded-sm bg-accent-gold px-gutter-md py-gutter-sm font-label text-label-md text-primary-deep hover:opacity-90"
                  >
                    {pageText.announcementsBoxCta}
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                </section>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}

async function List({ locale, collection }: { locale: Locale; collection: Collection }) {
  if (collection === "news") {
    return <NewsListStitch locale={locale} />;
  }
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
        {result.posts.map((post) => (
          <article key={post.slug} className={`content-card flex flex-col items-start ${accentBorders[collection]}`}>
            <div className="flex flex-1 flex-col items-start">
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
        ))}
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
