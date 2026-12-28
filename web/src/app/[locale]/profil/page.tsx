import Link from "next/link";
import { notFound } from "next/navigation";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale } from "@/i18n/config";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = dictionaries[locale].aboutDesign;

  return (
    <StitchPublicFrame locale={locale} active="about">
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs text-light-secondary-container"
            >
              <Link className="font-body text-body-sm hover:text-accent-gold" href={`/${locale}`}>
                {copy.homeBreadcrumb}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-body text-body-sm text-accent-gold" aria-current="page">
                {copy.breadcrumb}
              </span>
            </nav>
            <span className="font-label text-label-md text-accent-gold uppercase">
              {copy.eyebrow}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              {copy.title}
            </h1>
            <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
              {copy.subtitle}
            </p>
          </div>
        </section>

        <section className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {copy.historyTitle}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {copy.historyBody}
                </p>
                <p className="rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                  {copy.historyNotice}
                </p>
              </article>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-light-primary text-headline-md"
                      aria-hidden="true"
                    >
                      visibility
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {copy.visionTitle}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {copy.visionBody}
                  </p>
                </article>

                <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-light-primary text-headline-md"
                      aria-hidden="true"
                    >
                      flag
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {copy.missionTitle}
                    </h2>
                  </div>
                  <ul className="flex flex-col gap-gutter-sm">
                    {copy.missions.map((mission) => (
                      <li key={mission} className="flex items-start gap-gutter-xs">
                        <span
                          className="material-symbols-outlined text-light-primary text-body-lg shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {mission}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {copy.focusTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {copy.focusAreas.map((area) => (
                    <div
                      key={area.title}
                      className="p-gutter-md rounded-sm bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center gap-gutter-sm">
                        <span
                          className="material-symbols-outlined text-light-primary text-title-lg"
                          aria-hidden="true"
                        >
                          {area.icon}
                        </span>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {area.title}
                        </h3>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {area.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  {copy.sidebarEyebrow}
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {copy.sidebarTitle}
                </h2>
                <dl className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
                  {copy.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                    >
                      <dt className="font-body text-body-sm text-light-on-surface-variant">
                        {fact.label}
                      </dt>
                      <dd className="font-label text-label-md text-light-on-surface text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <Link
                    href={`/${locale}/program-studi`}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-primary-deep transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-md">{copy.facultiesButton}</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    href={`/${locale}/pendaftaran`}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-md">{copy.admissionsButton}</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}
