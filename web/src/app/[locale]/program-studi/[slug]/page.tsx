import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgramSwitcher } from "@/components/program-switcher";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale, locales } from "@/i18n/config";
import { getAllProgramSlugs, getProgramBySlug, getPrograms } from "@/lib/programs";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProgramSlugs().map((slug) => ({ locale, slug })),
  );
}

function getProgramMetadata(
  program: { slug: string; degree: string; faculty: "education" | "health" | "masters" },
  locale: "tet" | "pt",
) {
  const isS2 = program.degree === "S2";
  const isD3 = program.degree === "D3";

  const degreeLabel = isS2
    ? locale === "tet" ? "Mestradu (S2)" : "Mestrado (S2)"
    : isD3
      ? "Diploma (D3)"
      : locale === "tet" ? "Lisensiatura (S1)" : "Licenciatura (S1)";

  const duration = isS2 ? "4 Semestre" : isD3 ? "6 Semestre" : "8 Semestre";
  const credits = isS2 ? "42 SKS" : isD3 ? "110 SKS" : "144 SKS";
  const accreditation = program.faculty === "masters" ? "Peringkat B" : "Peringkat A";
  const tuition = isS2 ? "$480 / Sem" : "$320 / Sem";

  const head =
    program.faculty === "education"
      ? "Dr. Sebastião Pereira, M.Pd."
      : program.faculty === "health"
        ? "Dra. Domingas Ximenes, M.Kes."
        : "Prof. Dr. Mateus da Costa, M.Ed.";

  const graduateTitle = isS2
    ? "M.Pd."
    : isD3
      ? "A.Md.Keb."
      : program.slug === "enfermajen"
        ? "S.Kep."
        : program.slug === "informatika"
          ? "S.Kom."
          : program.slug === "ekonomia-kontabilidade"
            ? "S.E."
            : "S.Pd.";

  return { degreeLabel, duration, credits, accreditation, tuition, head, graduateTitle };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const program = getProgramBySlug(locale, slug);
  if (!program) notFound();

  const text = dictionaries[locale];
  const allPrograms = getPrograms(locale).map((item) => ({
    slug: item.slug,
    name: item.name,
    degree: item.degree,
  }));

  const facultyTitle =
    program.faculty === "education"
      ? text.content.educationTitle
      : program.faculty === "health"
        ? text.content.healthTitle
        : text.content.mastersTitle;

  const meta = getProgramMetadata(program, locale);
  const cleanFocus = program.focusAreas.map((item) =>
    item.replace(/\s*\((?:ezemplu|exemplo)\)\s*$/i, ""),
  );

  return (
    <StitchPublicFrame
      locale={locale}
      active="faculties"
      sectionPath={`/program-studi/${program.slug}`}
    >
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-gutter-xs text-light-secondary-container"
            >
              <Link className="font-body text-body-sm hover:text-accent-gold" href={`/${locale}`}>
                {text.programDetails.homeBreadcrumb}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <Link
                className="font-body text-body-sm hover:text-accent-gold"
                href={`/${locale}/program-studi`}
              >
                {text.programDetails.facultiesBreadcrumb}
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-body text-body-sm text-accent-gold">{program.name}</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-accent-gold uppercase">
                  {facultyTitle}
                </span>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                  {program.name}
                </h1>
              </div>
              <ProgramSwitcher
                locale={locale}
                currentSlug={program.slug}
                label={text.programDetails.switchLabel}
                programs={allPrograms}
              />
            </div>
          </div>
        </section>

        <section className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {text.programDetails.overviewTitle}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {program.overview}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      {text.programDetails.degreeShort}
                    </span>
                    <span className="font-headline text-title-md text-light-primary tabular-nums">
                      {meta.degreeLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      {text.programDetails.studyPeriodLabel}
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {meta.duration}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      {text.programDetails.creditsLabel}
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {meta.credits}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      {text.programDetails.accreditationShort}
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface">
                      {meta.accreditation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {text.programDetails.curriculumTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {cleanFocus.map((focus) => (
                    <div
                      key={focus}
                      className="p-gutter-md rounded-sm bg-light-surface border border-light-outline-variant flex items-center gap-gutter-sm"
                    >
                      <span
                        className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-md text-light-on-surface">
                        {focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {text.programDetails.careerTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {text.programDetails.careerDescription}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  {text.programDetails.sidebarEyebrow}
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {text.programDetails.sidebarTitle}
                </h2>
                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <div className="flex justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {text.programDetails.headLabel}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface text-right">
                      {meta.head}
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {text.programDetails.tuitionLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {meta.tuition}
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {text.programDetails.graduateDegreeLabel}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface">
                      {meta.graduateTitle}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/${locale}/pendaftaran`}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-primary-deep transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-md">
                    {text.programDetails.applyButton}
                  </span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href={`/${locale}/program-studi`}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-md">
                    {text.programDetails.backButton}
                  </span>
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </StitchPublicFrame>
  );
}
