import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { dictionaries, isLocale } from "@/i18n/config";
import { navigation, type Section } from "@/i18n/navigation";
import { getPrograms } from "@/lib/programs";

export async function SectionPage({ params, section }: {
  params: Promise<{ locale: string }>;
  section: Section;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const item = navigation.find((entry) => entry.path === section)!;
  const programs = getPrograms(locale);
  const facultyGroups = [
    {
      key: "education",
      title: text.content.educationTitle,
      borderClass: "border-t-[#0f2f44]",
      image: { src: "/images/education-faculty.jpg", alt: text.images.educationAlt },
      items: programs.filter((program) => program.faculty === "education"),
    },
    {
      key: "health",
      title: text.content.healthTitle,
      borderClass: "border-t-[#1b4f72]",
      image: { src: "/images/health-faculty.jpg", alt: text.images.healthAlt },
      items: programs.filter((program) => program.faculty === "health"),
    },
    {
      key: "masters",
      title: text.content.mastersTitle,
      borderClass: "border-t-[#eab308]",
      image: { src: "/images/campus-hero.jpg", alt: text.images.campusAlt },
      items: programs.filter((program) => program.faculty === "masters"),
    },
  ] as const;

  return (
    <SiteFrame locale={locale} section={section}>
      <header className="content-card border-t-4 border-t-[#0f2f44]">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1b4f72]">
          {text.homeContent.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{text[item.key]}</h1>
        {section !== "pendaftaran" && (
          <p className="mt-2 text-sm font-medium text-slate-600">{text.content.archiveLabel}</p>
        )}
      </header>

      {section === "pendaftaran" ? (
        <div className="mt-6 grid gap-6">
          <p className="archive-notice">{text.content.admissionsNote}</p>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="content-card border-t-4 border-t-[#0f2f44]">
              <h2 className="text-xl font-bold text-slate-900">{text.content.admissionsInfoTitle}</h2>
              <dl className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-slate-800">{text.content.admissionsReqLabel}</dt>
                  <dd className="rounded bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">{text.content.admissionsReqValue}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-slate-800">{text.content.admissionsScheduleLabel}</dt>
                  <dd className="rounded bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">{text.placeholder}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-slate-800">{text.content.admissionsFeeLabel}</dt>
                  <dd className="rounded bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">{text.placeholder}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="text-sm font-semibold text-slate-800">{text.content.admissionsChannelLabel}</dt>
                  <dd className="text-xs font-semibold text-slate-700">{text.content.admissionsChannelValue}</dd>
                </div>
              </dl>
            </section>

            <section className="content-card border-t-4 border-t-[#facc15]">
              <h2 className="text-xl font-bold text-slate-900">{text.content.admissionsStepsTitle}</h2>
              <ol className="mt-4 space-y-3">
                {text.content.admissionsSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 leading-6 text-slate-700">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f2f44] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="content-card admissions-panel">
            <h2 className="text-lg font-bold text-slate-900">{text.content.admissionsFutureTitle}</h2>
            <p className="mt-2 leading-7 text-slate-700">{text.content.admissionsFutureNote}</p>
          </section>
        </div>
      ) : (
        <>
          <p className="archive-notice mt-6">{text.content.archiveNotice}</p>
          {section === "profil" ? (
            <div className="mt-6 grid gap-6">
              <figure className="content-card overflow-hidden !p-0">
                <Image
                  src="/images/campus-hero.jpg"
                  alt={text.images.campusAlt}
                  width={1280}
                  height={720}
                  sizes="(max-width: 1200px) 100vw, 1120px"
                  className="aspect-[21/9] w-full object-cover"
                />
                <figcaption className="bg-slate-50 px-5 py-2.5 text-xs text-slate-600">{text.images.demoCaption}</figcaption>
              </figure>
              <div className="grid gap-6 lg:grid-cols-3">
                <section className="content-card lg:col-span-2">
                  <h2 className="text-xl font-bold text-slate-900">{text.content.historyTitle}</h2>
                  <p className="mt-3 leading-7 text-slate-700">{text.content.intro}</p>
                  <p className="mt-3 leading-7 text-slate-700">{text.content.history}</p>
                </section>
                <aside className="content-card admissions-panel">
                  <h3 className="text-lg font-bold text-slate-900">{text.content.dateTitle}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{text.content.dateNote}</p>
                </aside>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <section className="content-card border-t-4 border-t-[#1b4f72]">
                  <h2 className="text-xl font-bold text-slate-900">{text.content.visionTitle}</h2>
                  <p className="mt-3 leading-7 text-slate-700">{text.content.vision}</p>
                </section>
                <section className="content-card border-t-4 border-t-[#facc15]">
                  <h2 className="text-xl font-bold text-slate-900">{text.content.missionTitle}</h2>
                  <ol className="mt-4 space-y-3">
                    {text.content.missions.map((mission, index) => (
                      <li key={mission} className="flex items-start gap-3 leading-6 text-slate-700">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f2f44] text-xs font-bold text-white">
                          {index + 1}
                        </span>
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>

              <section className="content-card">
                <h2 className="text-xl font-bold text-slate-900">{text.content.identityTitle}</h2>
                <p className="mt-3 leading-7 text-slate-700">{text.content.identity}</p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <span className="h-5 w-5 rounded-full bg-[#1b4f72]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-800">{text.content.colorBlue}</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <span className="h-5 w-5 rounded-full border border-amber-400 bg-[#facc15]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-800">{text.content.colorYellow}</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
                    <span className="h-5 w-5 rounded-full bg-slate-900" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-800">{text.content.colorBlack}</span>
                  </div>
                </div>
              </section>

              <p className="archive-notice">{text.content.leadershipNote}</p>
            </div>
          ) : (
            <div className="mt-6 space-y-8">
              <p className="leading-7 text-slate-700">{text.content.programsNotice}</p>

              {facultyGroups.map((group) => (
                <section key={group.key} className={`content-card overflow-hidden border-t-4 ${group.borderClass} !p-0`}>
                  <figure className="border-b border-slate-200 bg-slate-100">
                    <Image
                      src={group.image.src}
                      alt={group.image.alt}
                      width={1280}
                      height={720}
                      sizes="(max-width: 1200px) 100vw, 1120px"
                      className="aspect-[21/9] w-full object-cover"
                    />
                    <figcaption className="bg-slate-50 px-5 py-2 text-xs text-slate-500">{text.images.demoCaption}</figcaption>
                  </figure>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-xl font-bold text-slate-900">{group.title}</h2>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {text.content.archiveBadge}
                      </span>
                    </div>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((program) => (
                        <li key={program.slug}>
                          <Link
                            href={`/${locale}/program-studi/${program.slug}`}
                            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 transition hover:border-[#1b4f72] hover:bg-[#e6f2f8]/60"
                          >
                            <span className="font-medium text-slate-900">{program.name}</span>
                            <span className="flex shrink-0 items-center gap-2">
                              <span className="rounded bg-[#e6f2f8] px-2 py-0.5 text-xs font-bold text-[#0f2f44]">
                                {program.degree}
                              </span>
                              <span aria-hidden="true" className="text-sm text-[#1b4f72]">→</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              ))}

              <p className="archive-notice">{text.content.degreeNote}</p>
            </div>
          )}
        </>
      )}
    </SiteFrame>
  );
}
