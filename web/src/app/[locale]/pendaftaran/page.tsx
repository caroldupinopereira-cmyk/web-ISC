import { SectionPage } from "@/components/section-page";

export default function AdmissionsPage({ params }: { params: Promise<{ locale: string }> }) {
  return <SectionPage params={params} section="pendaftaran" />;
}
