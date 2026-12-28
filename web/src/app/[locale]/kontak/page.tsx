import { notFound } from "next/navigation";
import { ContactPortal } from "@/components/contact-portal";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { dictionaries, isLocale } from "@/i18n/config";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = dictionaries[locale].contactDesign;

  return (
    <StitchPublicFrame locale={locale} active="contact">
      <ContactPortal locale={locale} copy={copy} />
    </StitchPublicFrame>
  );
}
