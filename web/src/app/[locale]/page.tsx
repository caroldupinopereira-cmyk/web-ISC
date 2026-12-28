import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { dictionaries, isLocale, type Locale } from "@/i18n/config";
import { getNewsDemoImage } from "@/lib/demo-images";
import { getPosts } from "@/lib/posts";

function formatPostDate(locale: Locale, publishedAt: string | null, fallback: string) {
  if (!publishedAt) return fallback;
  return new Intl.DateTimeFormat(locale === "tet" ? "pt-TL" : "pt-PT", {
    dateStyle: "medium",
    timeZone: "Asia/Dili",
  }).format(new Date(publishedAt));
}

async function LatestUpdates({ locale }: { locale: Locale }) {
  const text = dictionaries[locale];
  const [newsResult, announcementsResult, activitiesResult] = await Promise.all([
    getPosts(locale, "news"),
    getPosts(locale, "announcements"),
    getPosts(locale, "activities"),
  ]);
  const newsItems = newsResult.posts.slice(0, 3);
  const announcementItems = announcementsResult.posts.slice(0, 3);
  const agendaItems = activitiesResult.posts.slice(0, 2);

  return (
    <section className="home-section" aria-labelledby="latest-updates-heading">
      <div className="space-y-8">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="latest-updates-heading" className="section-heading text-2xl font-bold text-slate-900">
              {text.homeContent.latestNewsTitle}
            </h2>
            <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/berita`}>
              {text.homeContent.latestNewsAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {newsResult.source === "error" ? (
            <p className="archive-notice mt-4" role="alert">{text.dataSource.error}</p>
          ) : newsItems.length === 0 ? (
            <p className="content-card mt-4 text-sm text-slate-600">{text.dataSource.empty}</p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {newsItems.map((post) => {
                const img = getNewsDemoImage(locale, post.slug);
                return (
                  <article key={post.slug} className="content-card flex flex-col overflow-hidden !p-0">
                    <figure className="border-b border-slate-200 bg-slate-100">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={1280}
                        height={720}
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="aspect-video w-full object-cover"
                      />
                      <figcaption className="bg-slate-50 px-4 py-1.5 text-xs text-slate-500">
                        {text.images.demoCaption}
                      </figcaption>
                    </figure>
                    <div className="flex flex-1 flex-col items-start p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-950">
                          {text.news.demoLabel}
                        </span>
                        <span className="text-slate-500">
                          {formatPostDate(locale, post.publishedAt, text.news.datePlaceholder)}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">{post.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{post.summary}</p>
                      <Link className="inline-link mt-4 inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/berita/${post.slug}`}>
                        {text.news.readMore}<span className="sr-only">: {post.title}</span><span aria-hidden="true"> →</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="section-heading text-2xl font-bold text-slate-900">
              {text.homeContent.latestAnnouncementsTitle}
            </h2>
            <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/pengumuman`}>
              {text.homeContent.latestAnnouncementsAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {announcementsResult.source === "error" ? (
            <p className="archive-notice mt-4" role="alert">{text.dataSource.error}</p>
          ) : announcementItems.length === 0 ? (
            <p className="content-card mt-4 text-sm text-slate-600">{text.dataSource.empty}</p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {announcementItems.map((post) => (
                <article key={post.slug} className="content-card border-l-4 border-l-amber-400 !p-4">
                  <p className="text-xs text-slate-500">
                    {formatPostDate(locale, post.publishedAt, text.announcements.datePlaceholder)}
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug text-slate-900">
                    <Link className="hover:underline" href={`/${locale}/pengumuman/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{post.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="content-card border-t-4 border-t-[#0f2f44]">
          <h2 className="text-xl font-bold text-slate-900">{text.homeContent.rectorTitle}</h2>
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm font-medium text-amber-950">
            {text.homeContent.rectorMessage}
          </p>
        </article>

        <article className="content-card border-t-4 border-t-[#1b4f72]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900">{text.homeContent.agendaTitle}</h2>
            <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/kegiatan`}>
              {text.homeContent.agendaAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {activitiesResult.source === "error" ? (
            <p className="archive-notice mt-3" role="alert">{text.dataSource.error}</p>
          ) : agendaItems.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">{text.dataSource.empty}</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {agendaItems.map((item) => (
                <li key={item.slug} className="rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3">
                  <p className="text-xs font-semibold text-slate-500">
                    {formatPostDate(locale, item.publishedAt, text.activities.datePlaceholder)}
                  </p>
                  <Link className="mt-1 block font-bold text-slate-900 hover:underline" href={`/${locale}/kegiatan/${item.slug}`}>
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </section>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const cards = [
    { path: "profil", title: text.profile, description: text.homeContent.profileDescription },
    { path: "program-studi", title: text.programs, description: text.homeContent.programsDescription },
    { path: "pendaftaran", title: text.admissions, description: text.homeContent.admissionsDescription },
  ];
  const heroSection = (
    <section className="hero-showcase" aria-labelledby="welcome-heading">
      <div className="site-container">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200">
            {text.homeContent.eyebrow}
          </p>
          <h1 id="welcome-heading" className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {text.name}
          </h1>
          <p lang="pt" className="mt-3 text-2xl font-extrabold uppercase tracking-wide text-[#facc15] sm:text-3xl">
            {text.content.motto}
          </p>
          <p lang="tet" className="mt-1 text-sm font-semibold text-sky-100">
            {text.content.mottoTetun}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-sky-200">
            {text.homeContent.heroPillars}
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-slate-100">{text.content.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="primary-action" href={`/${locale}/profil`}>{text.content.profileLink}</Link>
            <Link className="language-option" href={`/${locale}/pendaftaran`}>{text.homeContent.admissionsLink}</Link>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <SiteFrame locale={locale} hero={heroSection}>
      <div className="archive-notice">
        <p className="font-semibold text-slate-900">{text.content.archiveLabel}</p>
        <p className="mt-1">{text.content.archiveNotice}</p>
      </div>

      <section className="home-section" aria-labelledby="explore-heading">
        <h2 id="explore-heading" className="section-heading text-2xl font-bold text-slate-900">{text.homeContent.exploreTitle}</h2>
        <p className="mt-2 max-w-2xl leading-7 text-slate-600">{text.homeContent.exploreIntro}</p>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <Link key={card.path} href={`/${locale}/${card.path}`} className="content-card explore-card">
              <h3 className="text-lg font-bold text-slate-900">{card.title}<span aria-hidden="true"> ↗</span></h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Suspense fallback={
        <section className="home-section" aria-busy="true">
          <p className="content-card text-sm text-slate-600" role="status">{text.dataSource.loading}</p>
        </section>
      }>
        <LatestUpdates locale={locale} />
      </Suspense>

      <section className="home-section" aria-labelledby="areas-heading">
        <h2 id="areas-heading" className="section-heading text-2xl font-bold text-slate-900">{text.homeContent.areasTitle}</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <article className="content-card overflow-hidden border-t-4 border-t-[#0f2f44] !p-0">
            <figure className="border-b border-slate-200 bg-slate-100">
              <Image
                src="/images/education-faculty.jpg"
                alt={text.images.educationAlt}
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 560px"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="bg-slate-50 px-4 py-1.5 text-xs text-slate-500">{text.images.demoCaption}</figcaption>
            </figure>
            <div className="p-6">
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {text.homeContent.educationCountLabel}
              </span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">{text.content.educationTitle}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text.homeContent.educationSummary}</p>
            </div>
          </article>
          <article className="content-card overflow-hidden border-t-4 border-t-[#1b4f72] !p-0">
            <figure className="border-b border-slate-200 bg-slate-100">
              <Image
                src="/images/health-faculty.jpg"
                alt={text.images.healthAlt}
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 560px"
                className="aspect-video w-full object-cover"
              />
              <figcaption className="bg-slate-50 px-4 py-1.5 text-xs text-slate-500">{text.images.demoCaption}</figcaption>
            </figure>
            <div className="p-6">
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {text.homeContent.healthCountLabel}
              </span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">{text.content.healthTitle}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text.homeContent.healthSummary}</p>
            </div>
          </article>
        </div>
        <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/program-studi`}>
          {text.content.programsLink} <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="content-card admissions-panel home-section" aria-labelledby="admissions-heading">
        <h2 id="admissions-heading" className="text-2xl font-bold text-slate-900">{text.homeContent.admissionsTitle}</h2>
        <p className="mt-2 max-w-2xl leading-7 text-slate-700">{text.homeContent.admissionsSummary}</p>
        <Link className="primary-action mt-5" href={`/${locale}/pendaftaran`}>{text.homeContent.admissionsLink}</Link>
      </section>
    </SiteFrame>
  );
}
