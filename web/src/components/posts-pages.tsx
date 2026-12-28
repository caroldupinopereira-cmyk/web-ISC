import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { dictionaries, isLocale, locales, type Locale } from "@/i18n/config";
import { getNewsDemoImage } from "@/lib/demo-images";
import { getPosts } from "@/lib/posts";
import type { Collection } from "@/lib/posts-api";
import { NewsBrowser, type NewsCardItem, type NewsCategory } from "./news-browser";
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

function inferNewsCategory(slug: string, title: string): NewsCategory {
  const source = `${slug} ${title}`.toLowerCase();
  if (/(prestas|juara|mérito|merit|prémio|premio)/.test(source)) return "achievement";
  if (/(riset|peskiza|inova|simpos|investig)/.test(source)) return "research";
  if (/(kerjasama|kooperasaun|cooper|mitra|parcer)/.test(source)) return "cooperation";
  return "campus";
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
  const popular = result.posts.slice(0, 3);
  const agenda = activitiesResult.posts.slice(0, 3);
  const noticeText = result.source === "error" ? state.error : result.source === "supabase" ? state.databaseNotice : state.demoNotice;

  const cards: NewsCardItem[] = result.posts.map((post) => {
    const img = getNewsDemoImage(locale, post.slug);
    return {
      slug: post.slug,
      title: post.title,
      summary: post.summary,
      dateText: formatPostDate(locale, post.publishedAt, text.datePlaceholder),
      imageSrc: img.src,
      imageAlt: img.alt,
      category: inferNewsCategory(post.slug, post.title),
    };
  });

  const sidebar = (
    <>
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
    </>
  );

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

        <NewsBrowser
          locale={locale}
          posts={cards}
          noticeText={noticeText}
          isError={result.source === "error"}
          emptyText={state.empty}
          demoCaption={dict.images.demoCaption}
          labels={{
            featuredBadge: pageText.featuredBadge,
            demoLabel: text.demoLabel,
            readMore: text.readMore,
            countPrefix: pageText.countPrefix,
            countSuffix: pageText.countSuffix,
            filterAll: pageText.filterAll,
            filterAchievement: pageText.filterAchievement,
            filterResearch: pageText.filterResearch,
            filterCampus: pageText.filterCampus,
            filterCooperation: pageText.filterCooperation,
            emptyFilter: pageText.emptyFilter,
          }}
          sidebar={sidebar}
        />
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

async function NewsDetailStitch({ locale, slug }: { locale: Locale; slug: string }) {
  const dict = dictionaries[locale];
  const text = dict.news;
  const result = await getPosts(locale, "news", slug);
  if (result.source === "error") {
    return (
      <StitchPublicFrame locale={locale} active="news" sectionPath={`/berita/${slug}`}>
        <main id="main-content" tabIndex={-1} className="flex-1 py-gutter-xl">
          <div className="max-w-4xl mx-auto px-page-margin">
            <h1 className="font-headline text-headline-md text-light-on-surface">{text.heading}</h1>
            <Notice locale={locale} source="error" />
            <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/berita`}>{text.back}</Link>
          </div>
        </main>
      </StitchPublicFrame>
    );
  }
  const post = result.posts[0];
  if (!post) notFound();
  const date = formatPostDate(locale, post.publishedAt, text.datePlaceholder);
  const detailImage = getNewsDemoImage(locale, post.slug);

  return (
    <StitchPublicFrame locale={locale} active="news" sectionPath={`/berita/${post.slug}`}>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">{dict.home}</Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <Link href={`/${locale}/berita`} className="font-body text-body-sm hover:text-accent-gold">{dict.newsLabel}</Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span className="font-body text-body-sm text-accent-gold truncate max-w-xs sm:max-w-md">{post.title}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3 text-xs pt-2">
              <span className="rounded-sm bg-accent-gold px-2.5 py-0.5 font-label text-label-sm uppercase text-primary-deep">
                {text.demoLabel}
              </span>
              <span className="font-body text-body-sm text-light-secondary-container">
                {text.dateLabel}: {post.publishedAt ? <time dateTime={post.publishedAt}>{date}</time> : date}
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-primary">
              {post.title}
            </h1>
          </div>
        </section>

        <section className="py-gutter-xl bg-light-surface">
          <div className="max-w-4xl mx-auto px-page-margin">
            <Link className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline mb-gutter-lg" href={`/${locale}/berita`}>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_back</span>
              {text.back}
            </Link>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
              <figure className="border-b border-light-outline-variant bg-light-surface-container-low">
                <Image
                  src={detailImage.src}
                  alt={detailImage.alt}
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="px-gutter-lg py-gutter-xs font-body text-body-sm text-light-on-surface-variant bg-light-surface-container-low">
                  {dict.images.demoCaption}
                </figcaption>
              </figure>
              <div className="p-gutter-lg sm:p-gutter-xl">
                <Notice locale={locale} source={result.source} />
                <p className="mt-gutter-lg border-b border-light-outline-variant pb-gutter-lg font-title text-title-lg text-light-on-surface">
                  {post.summary}
                </p>
                <div className="mt-gutter-lg space-y-gutter-md font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                  {post.body.map((paragraph, index) => (
                    <p key={index} className="whitespace-pre-wrap">{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}

async function Detail({ locale, collection, slug }: { locale: Locale; collection: Collection; slug: string }) {
  if (collection === "news") {
    return <NewsDetailStitch locale={locale} slug={slug} />;
  }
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
  return (
    <SiteFrame locale={locale} section={paths[collection]} detailSlug={post.slug}
      detailLocales={translated.filter((language): language is Locale => language !== null)}>
      <Link className="inline-link inline-flex min-h-11 items-center font-semibold" href={`/${locale}/${paths[collection]}`}>
        <span aria-hidden="true">← </span>{text.back}
      </Link>
      <article className={`content-card mt-5 max-w-3xl overflow-hidden ${accentBorders[collection]}`}>
        <div>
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
