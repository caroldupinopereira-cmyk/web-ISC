import { notFound } from "next/navigation";
import { AdmissionsPortal } from "@/components/admissions-portal";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale } from "@/i18n/config";
import { getPrograms } from "@/lib/programs";

export default async function AdmissionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = dictionaries[locale].admissionsDesign;
  const programs = getPrograms(locale).map((item) => ({
    slug: item.slug,
    name: item.name,
    degree: item.degree,
  }));

  return (
    <StitchPublicFrame locale={locale} active="admissions">
      <AdmissionsPortal locale={locale} copy={copy} programs={programs} />
    </StitchPublicFrame>
  );
}
