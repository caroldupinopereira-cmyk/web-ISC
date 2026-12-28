import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { dictionaries, isLocale, locales } from "@/i18n/config";
import { getAllProgramSlugs, getProgramBySlug } from "@/lib/programs";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProgramSlugs().map((slug) => ({ locale, slug })),
  );
}

export default async function ProgramDetailPage({ params }: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const program = getProgramBySlug(locale, slug);
  if (!program) notFound();

  const text = dictionaries[locale];
  const facultyTitle =
    program.faculty === "education"
      ? text.content.educationTitle
      : program.faculty === "health"
        ? text.content.healthTitle
        : text.content.mastersTitle;
  const facultyImage =
    program.faculty === "education"
      ? { src: "/images/education-faculty.jpg", alt: text.images.educationAlt }
      : program.faculty === "health"
        ? { src: "/images/health-faculty.jpg", alt: text.images.healthAlt }
        : { src: "/images/campus-hero.jpg", alt: text.images.campusAlt };

  return (
    <SiteFrame
      locale={locale}
      section="program-studi"
      detailSlug={program.slug}
      detailLocales={locales}
    >
      <Link
        className="inline-link inline-flex min-h-11 items-center font-semibold"
        href={`/${locale}/program-studi`}
      >
        <span aria-hidden="true">← </span>
        {text.programDetails.back}
      </Link>

      <article className="content-card mt-5 overflow-hidden border-t-4 border-t-[#0f2f44] !p-0">
        <figure className="border-b border-slate-200 bg-slate-100">
          <Image
            src={facultyImage.src}
            alt={facultyImage.alt}
            width={1280}
            height={720}
            sizes="(max-width: 1200px) 100vw, 1120px"
            className="aspect-[21/9] w-full object-cover"
          />
          <figcaption className="bg-slate-50 px-5 py-2 text-xs text-slate-500">
            {text.images.demoCaption}
          </figcaption>
        </figure>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-950">
              {text.programDetails.demoBadge}
            </span>
            <span className="rounded-full bg-[#e6f2f8] px-3 py-1 font-bold text-[#0f2f44]">
              {text.programDetails.degreeLabel}: {program.degree}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            {program.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-600">
            {text.programDetails.facultyLabel}: {facultyTitle}
          </p>

          <p className="archive-notice mt-6">{text.content.programsNotice}</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                {text.programDetails.overviewTitle}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">{program.overview}</p>
            </section>

            <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                {text.programDetails.focusTitle}
              </h2>
              <ol className="mt-3 space-y-2.5">
                {program.focusAreas.map((focus, index) => (
                  <li key={focus} className="flex items-start gap-3 leading-6 text-slate-700">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f2f44] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{focus}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900">
              {text.programDetails.officialInfoTitle}
            </h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {text.programDetails.accreditationLabel}
                </dt>
                <dd className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-950">
                  {text.placeholder}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {text.programDetails.curriculumLabel}
                </dt>
                <dd className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-950">
                  {text.placeholder}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {text.programDetails.headLabel}
                </dt>
                <dd className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-950">
                  {text.placeholder}
                </dd>
              </div>
            </dl>
          </section>

          <p className="mt-6 text-sm leading-6 text-slate-600">{text.content.degreeNote}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="primary-action" href={`/${locale}/pendaftaran`}>
              {text.programDetails.admissionsCta}
            </Link>
            <Link className="language-option" href={`/${locale}/program-studi`}>
              {text.programDetails.back}
            </Link>
          </div>
        </div>
      </article>
    </SiteFrame>
  );
}
