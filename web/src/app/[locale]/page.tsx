import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/i18n/config";
import { SiteFrame } from "@/components/site-frame";
import Link from "next/link";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const cards = [
    { path: "profil", title: text.profile, description: text.homeContent.profileDescription },
    { path: "program-studi", title: text.programs, description: text.homeContent.programsDescription },
    { path: "pendaftaran", title: text.admissions, description: text.homeContent.admissionsDescription },
  ];
  return (
    <SiteFrame locale={locale}>
      <section className="content-card hero-panel home-hero" aria-labelledby="welcome-heading">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-wide">{text.homeContent.eyebrow}</p>
          <h1 id="welcome-heading" className="text-4xl font-semibold leading-tight sm:text-5xl">{text.heading}</h1>
          <p className="mt-5 max-w-2xl leading-7">{text.content.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="primary-action" href={`/${locale}/profil`}>{text.content.profileLink}</Link>
            <Link className="language-option" href={`/${locale}/pendaftaran`}>{text.homeContent.admissionsLink}</Link>
          </div>
        </div>
        <aside className="motto-panel">
          <p className="text-sm font-semibold">{text.homeContent.mottoLabel}</p>
          <p lang="pt" className="mt-5 text-3xl font-semibold leading-tight">{text.content.motto}</p>
          <p lang="tet" className="mt-4">{text.content.mottoTetun}</p>
        </aside>
      </section>
      <div className="archive-notice mt-6">
        <p className="font-semibold">{text.content.archiveLabel}</p>
        <p className="mt-1">{text.content.archiveNotice}</p>
      </div>
      <section className="home-section" aria-labelledby="explore-heading">
        <h2 id="explore-heading" className="text-2xl font-semibold">{text.homeContent.exploreTitle}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-700">{text.homeContent.exploreIntro}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <Link key={card.path} href={`/${locale}/${card.path}`} className="content-card explore-card">
              <h3 className="text-xl font-semibold">{card.title}<span aria-hidden="true"> ↗</span></h3>
              <p className="mt-3 leading-7 text-slate-700">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section" aria-labelledby="areas-heading">
        <h2 id="areas-heading" className="text-2xl font-semibold">{text.homeContent.areasTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="content-card">
            <h3 className="text-xl font-semibold">{text.content.educationTitle}</h3>
            <p className="mt-3 leading-7 text-slate-700">{text.homeContent.educationSummary}</p>
          </article>
          <article className="content-card">
            <h3 className="text-xl font-semibold">{text.content.healthTitle}</h3>
            <p className="mt-3 leading-7 text-slate-700">{text.homeContent.healthSummary}</p>
          </article>
        </div>
        <Link className="inline-link mt-5 inline-flex min-h-11 items-center font-semibold" href={`/${locale}/program-studi`}>{text.content.programsLink} <span aria-hidden="true">→</span></Link>
      </section>
      <section className="content-card admissions-panel home-section" aria-labelledby="admissions-heading">
        <h2 id="admissions-heading" className="text-2xl font-semibold">{text.homeContent.admissionsTitle}</h2>
        <p className="mt-3 max-w-2xl leading-7">{text.homeContent.admissionsSummary}</p>
        <Link className="primary-action mt-6" href={`/${locale}/pendaftaran`}>{text.homeContent.admissionsLink}</Link>
      </section>
    </SiteFrame>
  );
}
