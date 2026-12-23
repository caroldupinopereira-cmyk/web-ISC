import { SectionPage } from "@/components/section-page";

export default function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  return <SectionPage params={params} section="profil" />;
}
