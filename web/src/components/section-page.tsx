import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { dictionaries, isLocale } from "@/i18n/config";
import { navigation } from "@/i18n/navigation";

export async function SectionPage({ params, section }: {
  params: Promise<{ locale: string }>;
  section: "profil" | "pendaftaran";
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const item = navigation.find((entry) => entry.path === section)!;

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

            <div className="mt-6 grid gap-6">
              <figure className="content-card overflow-hidden !p-0">
                <Image
                  src="/images/timor-dili.jpg"
                  alt={text.images.diliAlt}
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

        </>
      )}
    </SiteFrame>
  );
}
