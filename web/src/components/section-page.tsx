import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { dictionaries, isLocale } from "@/i18n/config";
import { navigation, type Section } from "@/i18n/navigation";

export async function SectionPage({ params, section }: {
  params: Promise<{ locale: string }>;
  section: Section;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale];
  const item = navigation.find((item) => item.path === section)!;
  return (
    <SiteFrame locale={locale} section={section}>
      <h1 className="text-3xl font-semibold">{text[item.key]}</h1>
      {section === "pendaftaran" ? (
        <p className="content-card mt-6 leading-7">{text.content.admissionsNote}</p>
      ) : (
        <>
          <p className="mt-4 text-sm font-semibold">{text.content.archiveLabel}</p>
          <p className="archive-notice mt-4">{text.content.archiveNotice}</p>
          {section === "profil" ? (
            <div className="mt-6 grid gap-6">
              <section className="content-card">
                <h2 className="text-xl font-semibold">{text.content.historyTitle}</h2>
                <p className="mt-3 leading-7">{text.content.intro}</p>
                <p className="mt-3 leading-7">{text.content.history}</p>
                <h3 className="mt-5 font-semibold">{text.content.dateTitle}</h3>
                <p className="mt-2 leading-7">{text.content.dateNote}</p>
              </section>
              <div className="grid gap-6 md:grid-cols-2">
                <section className="content-card">
                  <h2 className="text-xl font-semibold">{text.content.visionTitle}</h2>
                  <p className="mt-3 leading-7">{text.content.vision}</p>
                </section>
                <section className="content-card">
                  <h2 className="text-xl font-semibold">{text.content.missionTitle}</h2>
                  <ul className="mt-3 list-disc space-y-3 pl-5 leading-7">
                    {text.content.missions.map((mission) => <li key={mission}>{mission}</li>)}
                  </ul>
                </section>
              </div>
              <section className="content-card">
                <h2 className="text-xl font-semibold">{text.content.identityTitle}</h2>
                <p className="mt-3 leading-7">{text.content.identity}</p>
              </section>
              <p className="text-sm leading-6">{text.content.leadershipNote}</p>
            </div>
          ) : (
            <>
              <p className="mt-6 leading-7">{text.content.programsNotice}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {[
                  { title: text.content.educationTitle, programs: text.content.educationPrograms },
                  { title: text.content.healthTitle, programs: text.content.healthPrograms },
                ].map((faculty) => (
                  <section key={faculty.title} className="content-card">
                    <h2 className="text-xl font-semibold">{faculty.title}</h2>
                    <ul className="mt-4 list-disc space-y-2 pl-5">
                      {faculty.programs.map((program) => <li key={program}>{program}</li>)}
                    </ul>
                  </section>
                ))}
              </div>
              <p className="mt-6 text-sm leading-6">{text.content.degreeNote}</p>
            </>
          )}
        </>
      )}
    </SiteFrame>
  );
}
