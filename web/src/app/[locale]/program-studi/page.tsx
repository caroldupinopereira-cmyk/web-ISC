import { SectionPage } from "@/components/section-page";

export default function ProgramsPage({ params }: { params: Promise<{ locale: string }> }) {
  return <SectionPage params={params} section="program-studi" />;
}
