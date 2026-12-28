import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdmissionsTabs } from "@/components/admissions-tabs";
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
  const featuredNews = newsResult.posts[0];
  const otherNews = newsResult.posts.slice(1, 4);
  const announcementItems = announcementsResult.posts.slice(0, 3);
  const agendaItems = activitiesResult.posts.slice(0, 2);

  return (
    <section className="home-section space-y-10" aria-labelledby="latest-updates-heading">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#1b4f72]">
          {text.homeContent.newsEyebrow}
        </p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="latest-updates-heading" className="section-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            {text.homeContent.latestNewsTitle}
          </h2>
          <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/berita`}>
            {text.homeContent.latestNewsAll} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {newsResult.source === "error" ? (
          <p className="archive-notice mt-4" role="alert">{text.dataSource.error}</p>
        ) : !featuredNews ? (
          <p className="content-card mt-4 text-sm text-slate-600">{text.dataSource.empty}</p>
        ) : (
          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            <article className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-white shadow-sm lg:col-span-7">
              {(() => {
                const img = getNewsDemoImage(locale, featuredNews.slug);
                return (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="h-72 w-full object-cover opacity-80 sm:h-96"
                  />
                );
              })()}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071f33] via-[#071f33]/65 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#facc15] px-2.5 py-0.5 font-bold text-slate-950">
                    {text.news.demoLabel}
                  </span>
                  <span className="text-slate-200">
                    {formatPostDate(locale, featuredNews.publishedAt, text.news.datePlaceholder)}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {featuredNews.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-200">{featuredNews.summary}</p>
                <Link className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-[#facc15] hover:underline" href={`/${locale}/berita/${featuredNews.slug}`}>
                  {text.news.readMore} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            <div className="flex flex-col divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-5">
              {otherNews.length > 0 ? otherNews.map((post) => {
                const img = getNewsDemoImage(locale, post.slug);
                return (
                  <article key={post.slug} className="grid grid-cols-[96px_1fr] gap-4 p-4">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={320}
                      height={200}
                      className="h-20 w-24 rounded-md object-cover"
                    />
                    <div className="flex flex-col">
                      <p className="text-xs font-semibold text-slate-500">
                        {formatPostDate(locale, post.publishedAt, text.news.datePlaceholder)}
                      </p>
                      <h3 className="mt-1 text-sm font-bold leading-snug text-slate-900">
                        <Link className="hover:underline" href={`/${locale}/berita/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      <Link className="mt-auto pt-2 text-xs font-semibold text-[#1b4f72] hover:underline" href={`/${locale}/berita/${post.slug}`}>
                        {text.news.readMore} →
                      </Link>
                    </div>
                  </article>
                );
              }) : (
                <div className="flex flex-1 flex-col justify-center p-6 text-sm text-slate-600">
                  <p>{text.images.demoCaption}</p>
                  <Link className="inline-link mt-3 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/berita`}>
                    {text.homeContent.latestNewsAll} →
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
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
            <div className="mt-4 space-y-3">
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

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="section-heading text-2xl font-bold text-slate-900">
              {text.homeContent.agendaTitle}
            </h2>
            <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/kegiatan`}>
              {text.homeContent.agendaAll} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {activitiesResult.source === "error" ? (
            <p className="archive-notice mt-4" role="alert">{text.dataSource.error}</p>
          ) : agendaItems.length === 0 ? (
            <p className="content-card mt-4 text-sm text-slate-600">{text.dataSource.empty}</p>
          ) : (
            <div className="mt-4 space-y-3">
              {agendaItems.map((item) => (
                <article key={item.slug} className="content-card border-l-4 border-l-[#1b4f72] !p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    {formatPostDate(locale, item.publishedAt, text.activities.datePlaceholder)}
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug text-slate-900">
                    <Link className="hover:underline" href={`/${locale}/kegiatan/${item.slug}`}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const quickItems = [
    { path: "pendaftaran", icon: "↗", title: text.admissions, sub: text.homeContent.quickAdmissionsSub },
    { path: "program-studi", icon: "◈", title: text.programs, sub: text.homeContent.quickProgramsSub },
    { path: "profil", icon: "◎", title: text.profile, sub: text.homeContent.quickProfileSub },
    { path: "berita", icon: "✦", title: text.newsLabel, sub: text.homeContent.quickNewsSub },
  ];
  const facultyCards = [
    {
      image: "/images/timor-dili.jpg",
      alt: text.images.diliAlt,
      count: text.homeContent.educationCountLabel,
      title: text.content.educationTitle,
      summary: text.homeContent.educationSummary,
    },
    {
      image: "/images/timor-cristo-rei.jpg",
      alt: text.images.cristoReiAlt,
      count: text.homeContent.healthCountLabel,
      title: text.content.healthTitle,
      summary: text.homeContent.healthSummary,
    },
    {
      image: "/images/timor-coast.jpg",
      alt: text.images.coastAlt,
      count: text.homeContent.mastersCountLabel,
      title: text.content.mastersTitle,
      summary: text.homeContent.mastersSummary,
    },
  ];
  const admissionTabs = [
    {
      id: "education",
      label: text.homeContent.admissionsTabEducation,
      title: text.content.educationTitle,
      steps: text.content.admissionsSteps,
      note: text.homeContent.admissionsTabNote,
    },
    {
      id: "health",
      label: text.homeContent.admissionsTabHealth,
      title: text.content.healthTitle,
      steps: text.content.admissionsSteps,
      note: text.homeContent.admissionsTabNote,
    },
    {
      id: "masters",
      label: text.homeContent.admissionsTabMasters,
      title: text.content.mastersTitle,
      steps: text.content.admissionsSteps,
      note: text.homeContent.admissionsTabNote,
    },
  ];

  const heroSection = (
    <>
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
              <Link className="primary-action" href={`/${locale}/pendaftaran`}>{text.homeContent.admissionsLink} →</Link>
              <Link className="language-option" href={`/${locale}/program-studi`}>{text.programs}</Link>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div>
            <strong>{text.homeContent.statProgramsValue}</strong>
            <span>{text.homeContent.statProgramsLabel}</span>
          </div>
          <div>
            <strong>{text.homeContent.statFacultiesValue}</strong>
            <span>{text.homeContent.statFacultiesLabel}</span>
          </div>
          <div>
            <strong>{text.homeContent.statStudentsValue}</strong>
            <span>{text.homeContent.statStudentsLabel}</span>
          </div>
        </div>
      </section>
      <section className="quick-access" aria-label={text.footer.quickLinksTitle}>
        <div className="site-container quick-grid">
          {quickItems.map((item) => (
            <Link key={item.path} href={`/${locale}/${item.path}`} className="quick-item">
              <span className="quick-icon" aria-hidden="true">{item.icon}</span>
              <span className="flex flex-col">
                <strong className="text-sm font-bold text-[#0f2f44]">{item.title}</strong>
                <small className="text-xs text-slate-600">{item.sub}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );

  return (
    <SiteFrame locale={locale} hero={heroSection}>
      <div className="archive-notice">
        <p className="font-semibold text-slate-900">{text.content.archiveLabel}</p>
        <p className="mt-1">{text.content.archiveNotice}</p>
      </div>

      <section className="home-section" aria-labelledby="areas-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1b4f72]">
              {text.homeContent.facultyLabel}
            </p>
            <h2 id="areas-heading" className="section-heading mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              {text.homeContent.areasTitle}
            </h2>
          </div>
          <Link className="inline-link inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/program-studi`}>
            {text.content.programsLink} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {facultyCards.map((faculty) => (
            <article key={faculty.title} className="content-card flex flex-col overflow-hidden !p-0">
              <div className="relative border-b border-slate-200 bg-slate-100">
                <Image
                  src={faculty.image}
                  alt={faculty.alt}
                  width={1280}
                  height={720}
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded bg-[#0f2f44] px-2.5 py-1 text-xs font-bold text-white">
                  {faculty.count}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#eab308]">
                  {text.homeContent.facultyLabel}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900">{faculty.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{faculty.summary}</p>
                <Link className="inline-link mt-4 inline-flex min-h-11 items-center text-sm font-semibold" href={`/${locale}/program-studi`}>
                  {text.homeContent.exploreFaculty} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section overflow-hidden rounded-2xl bg-[#071f33] text-white shadow-lg" aria-labelledby="campus-split-heading">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-72 lg:col-span-6">
            <Image
              src="/images/timor-dili.jpg"
              alt={text.images.diliAlt}
              width={1280}
              height={720}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-[#facc15] px-6 py-5 text-slate-950">
              <strong className="block text-2xl font-extrabold">{text.homeContent.campusHighlightTitle}</strong>
              <span className="text-xs font-semibold">{text.homeContent.campusHighlightSub}</span>
            </div>
          </div>
          <div className="p-6 sm:p-10 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#facc15]">
              {text.homeContent.campusEyebrow}
            </p>
            <h2 id="campus-split-heading" className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {text.homeContent.rectorTitle}
            </h2>
            <p className="mt-3 rounded-lg border border-amber-300/30 bg-white/10 px-4 py-3 text-sm text-amber-100">
              {text.homeContent.rectorMessage}
            </p>
            <div className="mt-6 divide-y divide-white/15">
              {text.homeContent.campusPillars.map((pillar) => (
                <div key={pillar.num} className="flex items-center gap-4 py-3.5">
                  <span className="text-sm font-bold text-[#facc15]">{pillar.num}</span>
                  <div>
                    <p className="text-sm font-bold text-white">{pillar.title}</p>
                    <p className="text-xs text-slate-300">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link className="primary-action mt-6 bg-[#facc15] text-slate-950 hover:bg-[#fde047]" href={`/${locale}/profil`}>
              {text.content.profileLink} →
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section rounded-2xl border border-slate-200 bg-[#eff4f8] p-6 sm:p-10" aria-labelledby="admissions-heading">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1b4f72]">
              {text.homeContent.admissionsEyebrow}
            </p>
            <h2 id="admissions-heading" className="section-heading mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              {text.homeContent.admissionsTitle}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{text.homeContent.admissionsSummary}</p>
            <div className="mt-5 border-l-4 border-l-[#facc15] bg-white px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {text.homeContent.admissionsDeadlineLabel}
              </p>
              <p className="mt-1 text-lg font-bold text-[#0f2f44]">{text.placeholder}</p>
            </div>
            <Link className="primary-action mt-6" href={`/${locale}/pendaftaran`}>
              {text.homeContent.admissionsLink} →
            </Link>
          </div>
          <div className="lg:col-span-7">
            <AdmissionsTabs tabs={admissionTabs} />
          </div>
        </div>
      </section>

      <Suspense fallback={
        <section className="home-section" aria-busy="true">
          <p className="content-card text-sm text-slate-600" role="status">{text.dataSource.loading}</p>
        </section>
      }>
        <LatestUpdates locale={locale} />
      </Suspense>
    </SiteFrame>
  );
}
