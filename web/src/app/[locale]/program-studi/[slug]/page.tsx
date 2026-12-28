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

  const metrics = [
    { label: text.programDetails.degreeShort, value: program.degree, highlight: true },
    { label: text.programDetails.studyPeriodLabel, value: text.placeholder, highlight: false },
    { label: text.programDetails.creditsLabel, value: text.placeholder, highlight: false },
    { label: text.programDetails.accreditationShort, value: text.placeholder, highlight: false },
  ];

  return (
    <StitchPublicFrame
      locale={locale}
      active="faculties"
      sectionPath={`/program-studi/${program.slug}`}
    >
      <section className="border-b-4 border-[#e0a82e] bg-[#004f6b] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <Link className="transition hover:text-white" href={`/${locale}`}>
              {text.programDetails.homeBreadcrumb}
            </Link>
            <span aria-hidden="true">›</span>
            <Link className="transition hover:text-white" href={`/${locale}/program-studi`}>
              {text.programDetails.facultiesBreadcrumb}
            </Link>
            <span aria-hidden="true">›</span>
            <span className="font-semibold text-[#f0ab00]">{program.name}</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#f0ab00]">
                {facultyTitle}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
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

      <div className="bg-[#f8f9fa] py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
                  {text.programDetails.demoBadge}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                {text.programDetails.overviewTitle}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">{program.overview}</p>
              <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">
                {text.content.programsNotice}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {metric.label}
                    </dt>
                    <dd
                      className={`mt-1.5 text-sm font-bold ${
                        metric.highlight ? "text-[#004f6b]" : "text-slate-800"
                      }`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                {text.programDetails.curriculumTitle}
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {program.focusAreas.map((focus) => (
                  <div
                    key={focus}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#004f6b] text-[11px] font-bold text-[#004f6b]"
                    >
                      ✓
                    </span>
                    <span className="text-sm leading-6 text-slate-700">{focus}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                {text.programDetails.careerTitle}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">
                {text.programDetails.careerDescription}
              </p>
              <p className="mt-4 text-xs leading-5 text-slate-500">
                {text.content.degreeNote}
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#004f6b]">
                {text.programDetails.sidebarEyebrow}
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-slate-900">
                {text.programDetails.sidebarTitle}
              </h2>

              <dl className="mt-5 divide-y divide-slate-200 text-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-600">{text.programDetails.headLabel}</dt>
                  <dd className="font-semibold text-slate-900">{text.placeholder}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-600">{text.programDetails.tuitionLabel}</dt>
                  <dd className="font-semibold text-[#004f6b]">{text.placeholder}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-600">{text.programDetails.graduateDegreeLabel}</dt>
                  <dd className="font-semibold text-slate-900">{program.degree}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <Link
                  href={`/${locale}/pendaftaran`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#004f6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#003b52]"
                >
                  <span>{text.programDetails.applyButton}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={`/${locale}/program-studi`}
                  className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {text.programDetails.backButton}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </StitchPublicFrame>
  );
}
