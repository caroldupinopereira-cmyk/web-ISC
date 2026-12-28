import { notFound } from "next/navigation";
import { CampusPortal } from "@/components/campus-portal";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale } from "@/i18n/config";

export default async function PortalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <StitchPublicFrame locale={locale} active="portal">
    <CampusPortal copy={dictionaries[locale].campusPortal} brand={dictionaries[locale].name} />
  </StitchPublicFrame>;
}
