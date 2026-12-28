import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { dictionaries, isLocale, type Locale } from "@/i18n/config";
import { getNewsDemoImage } from "@/lib/demo-images";
import { getPosts } from "@/lib/posts";
import { selectPublicContent } from "@/lib/public-content";
import type { Collection } from "@/lib/posts-api";
import { ActivitiesBrowser, type ActivityCardItem, type ActivityCategory } from "./activities-browser";
import { AnnouncementsBrowser, type AnnouncementCardItem, type AnnouncementCategory } from "./announcements-browser";
import { NewsBrowser, type NewsCardItem, type NewsCategory } from "./news-browser";
import { StitchPublicFrame } from "./stitch-public-frame";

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
  const stitchCards: NewsCardItem[] = pageText.stitchItems.map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    dateText: item.dateText,
    imageSrc: item.imageSrc,
    imageAlt: dict.images.diliAlt,
    category: item.category as NewsCategory,
  }));

  const dbCards: NewsCardItem[] = result.posts.map((post) => {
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

  const cards = selectPublicContent(result.source, dbCards, stitchCards);
  const popular = cards.slice(0, 3);
  const agenda = selectPublicContent(activitiesResult.source,
    activitiesResult.posts.slice(0, 3).map((item) => ({
        slug: item.slug,
        dateText: formatPostDate(locale, item.publishedAt, dict.activities.datePlaceholder),
        title: item.title,
      })),
    pageText.stitchAgenda);
  const noticeText = result.source === "error" ? state.error : result.source === "supabase" ? state.databaseNotice : state.demoNotice;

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
                {String(idx + 1).padStart(2, "0")} · {item.dateText}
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
          {agenda.map((item, idx) => (
            <li key={`${item.slug}-${idx}`} className="py-gutter-sm first:pt-0 last:pb-0">
              <p className="font-label text-label-sm text-light-primary">
                {item.dateText}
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

function inferAnnouncementCategory(slug: string, title: string): AnnouncementCategory {
  const source = `${slug} ${title}`.toLowerCase();
  if (/(bolsa|beasiswa)/.test(source)) return "scholarship";
  if (/(admisaun|admiss|pendaftaran|inscrisaun|seleksi|selesaun)/.test(source)) return "admission";
  if (/(kalend|oráriu|horári|feriadu)/.test(source)) return "calendar";
  return "academic";
}

async function AnnouncementsListStitch({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const text = dict.announcements;
  const pageText = dict.announcementsPage;
  const state = dict.dataSource;
  const result = await getPosts(locale, "announcements");
  const noticeText = result.source === "error" ? state.error : result.source === "supabase" ? state.databaseNotice : state.demoNotice;

  const dbItems: AnnouncementCardItem[] = result.posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    dateText: formatPostDate(locale, post.publishedAt, text.datePlaceholder),
    refCode: text.demoLabel,
    category: inferAnnouncementCategory(post.slug, post.title),
  }));
  const stitchItems: AnnouncementCardItem[] = pageText.stitchItems.map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    dateText: item.dateText,
    refCode: item.refCode,
    category: item.category as AnnouncementCategory,
  }));
  const items = selectPublicContent(result.source, dbItems, stitchItems);

  return (
    <StitchPublicFrame locale={locale} active="announcements" sectionPath="/pengumuman">
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">
                {dict.home}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span className="font-body text-body-sm text-accent-gold">{dict.announcementsLabel}</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              {text.heading}
            </h1>
            <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
              {result.source === "demo" ? text.intro : state.listIntro}
            </p>
          </div>
        </section>

        <AnnouncementsBrowser
          locale={locale}
          items={items}
          noticeText={noticeText}
          isError={result.source === "error"}
          emptyText={state.empty}
          deadlines={pageText.deadlines}
          archiveRows={pageText.archiveRows}
          labels={{
            countPrefix: pageText.countPrefix,
            countSuffix: pageText.countSuffix,
            filterAll: pageText.filterAll,
            filterAcademic: pageText.filterAcademic,
            filterScholarship: pageText.filterScholarship,
            filterAdmission: pageText.filterAdmission,
            filterCalendar: pageText.filterCalendar,
            emptyFilter: pageText.emptyFilter,
            featuredTag: pageText.featuredTag,
            readMore: text.readMore,
            categoriesTitle: pageText.categoriesTitle,
            deadlinesTitle: pageText.deadlinesTitle,
            archiveTitle: pageText.archiveTitle,
          }}
        />
      </main>
    </StitchPublicFrame>
  );
}

function inferActivityCategory(slug: string, title: string): ActivityCategory {
  const source = `${slug} ${title}`.toLowerCase();
  if (/(semin|ofisina|klínika|clínica|diskusaun|debate)/.test(source)) return "seminar";
  if (/(serim|cerim|simu|abertura)/.test(source)) return "ceremony";
  if (/(komunid|sosial|social|saúde)/.test(source)) return "community";
  return "student";
}

async function ActivitiesListStitch({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const text = dict.activities;
  const pageText = dict.activitiesPage;
  const state = dict.dataSource;
  const result = await getPosts(locale, "activities");
  const noticeText = result.source === "error" ? state.error : result.source === "supabase" ? state.databaseNotice : state.demoNotice;

  const dbItems: ActivityCardItem[] = result.posts.map((post, idx) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    dateText: formatPostDate(locale, post.publishedAt, text.datePlaceholder),
    metaLine: `${text.locationLabel}: ${text.datePlaceholder}`,
    organizer: text.demoLabel,
    imageSrc: `/images/stitch/activity-${(idx % 5) + 1}.jpg`,
    imageAlt: dict.images.diliAlt,
    category: inferActivityCategory(post.slug, post.title),
  }));
  const stitchItems: ActivityCardItem[] = pageText.stitchItems.map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    dateText: item.dateText,
    metaLine: item.metaLine,
    organizer: item.organizer,
    imageSrc: item.imageSrc,
    imageAlt: dict.images.diliAlt,
    category: item.category as ActivityCategory,
  }));
  const items = selectPublicContent(result.source, dbItems, stitchItems);

  return (
    <StitchPublicFrame locale={locale} active="activities" sectionPath="/kegiatan">
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">
                {dict.home}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span className="font-body text-body-sm text-accent-gold">{dict.activitiesLabel}</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              {text.heading}
            </h1>
            <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
              {result.source === "demo" ? text.intro : state.listIntro}
            </p>
          </div>
        </section>

        <ActivitiesBrowser
          locale={locale}
          items={items}
          noticeText={noticeText}
          isError={result.source === "error"}
          emptyText={state.empty}
          units={pageText.units}
          labels={{
            countPrefix: pageText.countPrefix,
            countSuffix: pageText.countSuffix,
            filterAll: pageText.filterAll,
            filterSeminar: pageText.filterSeminar,
            filterStudent: pageText.filterStudent,
            filterCeremony: pageText.filterCeremony,
            filterCommunity: pageText.filterCommunity,
            emptyFilter: pageText.emptyFilter,
            readMore: text.readMore,
            categoriesTitle: pageText.categoriesTitle,
            unitsTitle: pageText.unitsTitle,
            submitBoxTitle: pageText.submitBoxTitle,
            submitBoxDesc: pageText.submitBoxDesc,
            submitBoxCta: pageText.submitBoxCta,
          }}
        />
      </main>
    </StitchPublicFrame>
  );
}

async function List({ locale, collection }: { locale: Locale; collection: Collection }) {
  if (collection === "news") {
    return <NewsListStitch locale={locale} />;
  }
  if (collection === "announcements") {
    return <AnnouncementsListStitch locale={locale} />;
  }
  return <ActivitiesListStitch locale={locale} />;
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
  const dbPost = result.source === "supabase" ? result.posts[0] : undefined;
  const stitchMatch = result.source === "demo" ? dict.newsPage.stitchItems.find((item) => item.slug === slug) : undefined;
  if (!dbPost && !stitchMatch) notFound();
  const post = dbPost ?? {
    slug: stitchMatch!.slug,
    title: stitchMatch!.title,
    summary: stitchMatch!.summary,
    body: stitchMatch!.body,
    publishedAt: null,
  };
  const date = dbPost ? formatPostDate(locale, dbPost.publishedAt, text.datePlaceholder) : stitchMatch!.dateText;
  const detailImage = stitchMatch
    ? { src: stitchMatch.imageSrc, alt: dict.images.diliAlt }
    : getNewsDemoImage(locale, post.slug);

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

async function AnnouncementsDetailStitch({ locale, slug }: { locale: Locale; slug: string }) {
  const dict = dictionaries[locale];
  const text = dict.announcements;
  const result = await getPosts(locale, "announcements", slug);
  if (result.source === "error") {
    return (
      <StitchPublicFrame locale={locale} active="announcements" sectionPath={`/pengumuman/${slug}`}>
        <main id="main-content" tabIndex={-1} className="flex-1 py-gutter-xl">
          <div className="max-w-4xl mx-auto px-page-margin">
            <h1 className="font-headline text-headline-md text-light-on-surface">{text.heading}</h1>
            <Notice locale={locale} source="error" />
            <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/pengumuman`}>{text.back}</Link>
          </div>
        </main>
      </StitchPublicFrame>
    );
  }
  const dbPost = result.source === "supabase" ? result.posts[0] : undefined;
  const stitchMatch = result.source === "demo" ? dict.announcementsPage.stitchItems.find((item) => item.slug === slug) : undefined;
  if (!dbPost && !stitchMatch) notFound();
  const post = dbPost ?? {
    slug: stitchMatch!.slug,
    title: stitchMatch!.title,
    summary: stitchMatch!.summary,
    body: stitchMatch!.body,
    publishedAt: null,
  };
  const date = dbPost ? formatPostDate(locale, dbPost.publishedAt, text.datePlaceholder) : stitchMatch!.dateText;

  return (
    <StitchPublicFrame locale={locale} active="announcements" sectionPath={`/pengumuman/${post.slug}`}>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">{dict.home}</Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <Link href={`/${locale}/pengumuman`} className="font-body text-body-sm hover:text-accent-gold">{dict.announcementsLabel}</Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <span className="font-body text-body-sm text-accent-gold truncate max-w-xs sm:max-w-md">{post.title}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3 text-xs pt-2">
              <span className="rounded-sm bg-accent-gold px-2.5 py-0.5 font-label text-label-sm uppercase text-primary-deep">
                {stitchMatch ? stitchMatch.refCode : text.demoLabel}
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
            <Link className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline mb-gutter-lg" href={`/${locale}/pengumuman`}>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_back</span>
              {text.back}
            </Link>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg sm:p-gutter-xl shadow-sm">
              <Notice locale={locale} source={result.source} />
              <p className="mt-gutter-lg border-b border-light-outline-variant pb-gutter-lg font-title text-title-lg text-light-on-surface">
                {post.summary}
              </p>
              <div className="mt-gutter-lg space-y-gutter-md font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                {post.body.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-wrap">{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}

async function ActivitiesDetailStitch({ locale, slug }: { locale: Locale; slug: string }) {
  const dict = dictionaries[locale];
  const text = dict.activities;
  const result = await getPosts(locale, "activities", slug);
  if (result.source === "error") {
    return (
      <StitchPublicFrame locale={locale} active="activities" sectionPath={`/kegiatan/${slug}`}>
        <main id="main-content" tabIndex={-1} className="flex-1 py-gutter-xl">
          <div className="max-w-4xl mx-auto px-page-margin">
            <h1 className="font-headline text-headline-md text-light-on-surface">{text.heading}</h1>
            <Notice locale={locale} source="error" />
            <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/kegiatan`}>{text.back}</Link>
          </div>
        </main>
      </StitchPublicFrame>
    );
  }
  const dbPost = result.source === "supabase" ? result.posts[0] : undefined;
  const stitchMatch = result.source === "demo" ? dict.activitiesPage.stitchItems.find((item) => item.slug === slug) : undefined;
  if (!dbPost && !stitchMatch) notFound();
  const post = dbPost ?? {
    slug: stitchMatch!.slug,
    title: stitchMatch!.title,
    summary: stitchMatch!.summary,
    body: stitchMatch!.body,
    publishedAt: null,
  };
  const date = dbPost ? formatPostDate(locale, dbPost.publishedAt, text.datePlaceholder) : stitchMatch!.dateText;
  const imageSrc = stitchMatch?.imageSrc ?? "/images/stitch/activity-1.jpg";

  return (
    <StitchPublicFrame locale={locale} active="activities" sectionPath={`/kegiatan/${post.slug}`}>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs text-light-secondary-container">
              <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">{dict.home}</Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
              <Link href={`/${locale}/kegiatan`} className="font-body text-body-sm hover:text-accent-gold">{dict.activitiesLabel}</Link>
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
            <Link className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline mb-gutter-lg" href={`/${locale}/kegiatan`}>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_back</span>
              {text.back}
            </Link>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
              <figure className="border-b border-light-outline-variant bg-light-surface-container-low">
                <Image
                  src={imageSrc}
                  alt={dict.images.diliAlt}
                  width={960}
                  height={540}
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
                <dl className="mt-gutter-lg grid gap-gutter-md rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-md sm:grid-cols-3">
                  <div>
                    <dt className="font-label text-label-sm uppercase text-light-primary">{text.eventDateLabel}</dt>
                    <dd className="mt-1 font-body text-body-md text-light-on-surface">{date}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm uppercase text-light-primary">{text.locationLabel}</dt>
                    <dd className="mt-1 font-body text-body-md text-light-on-surface">{stitchMatch ? stitchMatch.metaLine : text.datePlaceholder}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm uppercase text-light-primary">{text.organizerLabel}</dt>
                    <dd className="mt-1 font-body text-body-md text-light-on-surface">{stitchMatch ? stitchMatch.organizer : text.datePlaceholder}</dd>
                  </div>
                </dl>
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
  if (collection === "announcements") {
    return <AnnouncementsDetailStitch locale={locale} slug={slug} />;
  }
  return <ActivitiesDetailStitch locale={locale} slug={slug} />;
}

function PostsLoadingFallback({ locale, collection }: { locale: Locale; collection: Collection }) {
  const dict = dictionaries[locale];
  const heading =
    collection === "news"
      ? dict.news.heading
      : collection === "announcements"
        ? dict.announcements.heading
        : dict.activities.heading;
  return (
    <StitchPublicFrame locale={locale} active={collection}>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              {heading}
            </h1>
          </div>
        </section>
        <section className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin">
            <p role="status" className="font-body text-body-md text-light-on-surface-variant">
              {dict.dataSource.loading}
            </p>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}

export async function PostsPage({ params, collection, detail = false }: ContentParams & { collection: Collection; detail?: boolean }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || (detail && !slug)) notFound();
  return (
    <Suspense fallback={<PostsLoadingFallback locale={locale} collection={collection} />}>
      {detail ? <Detail locale={locale} collection={collection} slug={slug!} /> : <List locale={locale} collection={collection} />}
    </Suspense>
  );
}
