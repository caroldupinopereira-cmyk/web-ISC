import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { dictionaries, isLocale, type Locale } from "@/i18n/config";
import { AdminFrame } from "@/components/admin-frame";
import { SubmitButton } from "@/components/submit-button";
import { authClient } from "@/lib/supabase/server";
import { checkAdmin } from "@/lib/admin-access";
import { signOut } from "./actions";

async function Dashboard({ locale, searchParams }: { locale: Locale; searchParams: Promise<{ error?: string }> }) {
  const client = await authClient();
  if (!client) redirect(`/${locale}/admin/login?error=unavailable`);
  const access = await checkAdmin(client);
  if (access !== "admin") redirect(`/${locale}/admin/login${access === "anonymous" ? "" : `?error=${access === "denied" ? "denied" : "unavailable"}`}`);
  const text = dictionaries[locale].admin;
  const { error } = await searchParams;
  return <AdminFrame locale={locale}>
    <h1 className="text-3xl font-semibold">{text.dashboardTitle}</h1>
    <p className="mt-4 leading-7">{text.verified}</p>
    <p className="archive-notice mt-6">{text.nextStep}</p>
    {error === "logout" && <p role="alert" className="mt-5">{text.logoutError}</p>}
    <form action={signOut.bind(null, locale)} className="mt-6"><SubmitButton label={text.signOut} pendingLabel={text.pending} /></form>
  </AdminFrame>;
}

export default async function AdminPage({ params, searchParams }: {
  params: Promise<{ locale: string }>; searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Suspense fallback={<AdminFrame locale={locale}><p role="status">{dictionaries[locale].admin.loading}</p></AdminFrame>}>
    <Dashboard locale={locale} searchParams={searchParams} />
  </Suspense>;
}
