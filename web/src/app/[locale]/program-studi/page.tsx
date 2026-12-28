import Link from "next/link";
import { notFound } from "next/navigation";
import { FacultyFilter } from "@/components/faculty-filter";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale } from "@/i18n/config";

export default async function ProgramsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale].facultyDesign;
  const home = dictionaries[locale].homeDesign.copy;

  return <StitchPublicFrame locale={locale} active="faculties">
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
          <nav aria-label={text.breadcrumb} className="flex items-center gap-gutter-xs text-light-secondary-container">
            <Link href={`/${locale}`} className="font-body text-body-sm hover:text-accent-gold">{home[9]}</Link>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
            <span className="font-body text-body-sm text-accent-gold" aria-current="page">{text.breadcrumb}</span>
          </nav>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">{text.title}</h1>
          <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">{text.intro}</p>
        </div>
      </section>
      <FacultyFilter label={text.filterLabel} allLabel={text.all} countTemplate={text.count}
        faculties={text.faculties.map(faculty => ({
          id: faculty.id,
          category: faculty.category,
          programCount: faculty.programs.length,
          content: <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <div className="w-12 h-12 rounded-sm bg-light-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">{faculty.icon}</span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-title text-title-lg text-light-on-surface">{faculty.title}</h2>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{text.deanLabel}: {faculty.dean}</span>
                  </div>
                </div>
                <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs rounded-sm shrink-0">
                  {text.accreditationLabel} {faculty.accreditation}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{faculty.description}</p>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary uppercase">{text.programsLabel}</span>
                <ul className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-sm bg-light-surface">
                  {faculty.programs.map(program => <li key={program.name} className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-md text-light-on-surface">{program.name}</span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">{program.degree} · {program.semesters} {text.semesters}</span>
                  </li>)}
                </ul>
              </div>
            </div>
            <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
              <Link href={`/${locale}#pendaftaran`} className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-md">{text.apply}</span>
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
              </Link>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{text.quota.replace("{count}", String(faculty.quota))}</span>
            </footer>
          </article>,
        }))} />
    </main>
  </StitchPublicFrame>;
}
