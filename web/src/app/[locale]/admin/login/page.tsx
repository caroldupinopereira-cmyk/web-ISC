import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { dictionaries, isLocale, type Locale } from "@/i18n/config";
import { AdminFrame } from "@/components/admin-frame";
import { SubmitButton } from "@/components/submit-button";
import { authClient } from "@/lib/supabase/server";
import { checkAdmin } from "@/lib/admin-access";
import { signIn } from "../actions";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ error?: string }> };

async function Login({ locale, searchParams }: { locale: Locale; searchParams: Props["searchParams"] }) {
  const text = dictionaries[locale].admin;
  const client = await authClient();
  if (client && await checkAdmin(client) === "admin") redirect(`/${locale}/admin`);
  const { error } = await searchParams;
  const message = error === "invalid" ? text.invalid : error === "denied" ? text.denied : error === "unavailable" ? text.unavailable : null;
  return <AdminFrame locale={locale} login>
    <h1 className="text-3xl font-semibold">{text.loginTitle}</h1>
    <p className="mt-3 leading-7">{text.loginIntro}</p>
    {(!client || message) && <p role="alert" className="archive-notice mt-5">{!client ? text.unavailable : message}</p>}
    <form action={signIn.bind(null, locale)} className="mt-6 grid gap-5">
      <div><label htmlFor="email" className="block font-semibold">{text.email}</label>
        <input id="email" name="email" type="email" autoComplete="username" required maxLength={254} className="form-input" disabled={!client} />
      </div>
      <div><label htmlFor="password" className="block font-semibold">{text.password}</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={256} className="form-input" disabled={!client} />
      </div>
      {client && <SubmitButton label={text.signIn} pendingLabel={text.pending} />}
    </form>
    <p className="mt-6 text-sm leading-6">{text.accountNote}</p>
  </AdminFrame>;
}

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Suspense fallback={<AdminFrame locale={locale} login><p role="status">{dictionaries[locale].admin.loading}</p></AdminFrame>}>
    <Login locale={locale} searchParams={searchParams} />
  </Suspense>;
}
