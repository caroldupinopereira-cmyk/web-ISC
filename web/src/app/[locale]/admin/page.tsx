import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { dictionaries, isLocale, type Locale } from "@/i18n/config";
import { AdminFrame } from "@/components/admin-frame";
import { SubmitButton } from "@/components/submit-button";
import { requireAdmin, editorialKinds } from "@/lib/admin-posts";
import { signOut } from "./actions";

type Query = { error?: string; notice?: string; page?: string };

async function Dashboard({ locale, searchParams }: { locale: Locale; searchParams: Promise<Query> }) {
  const client = await requireAdmin(locale);
  const text = dictionaries[locale].admin;
  const t = dictionaries[locale].editor;
  const { error, notice, page: rawPage } = await searchParams;
  const page = rawPage && /^[1-9][0-9]{0,3}$/.test(rawPage) ? Number(rawPage) : 1;
  const size = 20;
  const result = await client.from("posts").select("id,title,locale,kind,status,version")
    .eq("locale", locale).in("kind", editorialKinds).order("created_at", { ascending: false }).order("id", { ascending: true })
    .range((page - 1) * size, page * size);
  const rows = result.data?.slice(0, size) ?? [];
  const success = notice === "created" || notice === "saved" || notice === "deleted" ? t.notices[notice] : null;
  return <AdminFrame locale={locale}>
    <h1 className="text-3xl font-semibold">{text.dashboardTitle}</h1>
    <p className="mt-4 leading-7">{text.verified}</p>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <Link href={`/${locale}/admin/posts/new`} className="primary-action">{t.new}</Link>
      <form action={signOut.bind(null, locale)}><SubmitButton label={text.signOut} pendingLabel={text.pending} /></form>
    </div>
    {success && <p role="status" className="archive-notice mt-5">{success}</p>}
    {error === "logout" && <p role="alert" className="mt-5">{text.logoutError}</p>}
    <h2 className="mt-8 text-2xl font-semibold">{t.listTitle}</h2>
    {result.error ? <p role="alert" className="archive-notice mt-5">{t.errors.unavailable}</p> : <>
      {!rows.length && <p className="mt-5">{t.empty}</p>}
      <ul className="mt-5 grid gap-4">
        {rows.map((post) => <li key={post.id} className="rounded-lg border border-slate-300 p-4">
          <h3 className="break-words text-lg font-semibold">{post.title}</h3>
          <p className="mt-2 text-sm">{post.locale === "tet" ? t.tet : t.pt} · {post.kind === "news" ? t.news : t.announcement} · {post.status === "draft" ? t.draft : t.published}</p>
          <div className="mt-3 flex flex-wrap gap-5">
            <Link href={`/${locale}/admin/posts/${post.id}/edit`} className="inline-link inline-flex min-h-11 items-center">{t.edit}<span className="sr-only">: {post.title}</span></Link>
            <Link href={`/${locale}/admin/posts/${post.id}/delete`} className="inline-link inline-flex min-h-11 items-center">{t.delete}<span className="sr-only">: {post.title}</span></Link>
          </div>
        </li>)}
      </ul>
      <nav className="mt-6 flex flex-wrap items-center gap-5" aria-label={t.page}>
        {page > 1 && <Link href={`/${locale}/admin?page=${page - 1}`} className="inline-link inline-flex min-h-11 items-center">{t.previous}</Link>}
        <span>{t.page} {page}</span>
        {result.data && result.data.length > size && page < 9999 && <Link href={`/${locale}/admin?page=${page + 1}`} className="inline-link inline-flex min-h-11 items-center">{t.next}</Link>}
      </nav>
    </>}
  </AdminFrame>;
}

export default async function AdminPage({ params, searchParams }: {
  params: Promise<{ locale: string }>; searchParams: Promise<Query>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Suspense fallback={<AdminFrame locale={locale}><p role="status">{dictionaries[locale].admin.loading}</p></AdminFrame>}>
    <Dashboard locale={locale} searchParams={searchParams} />
  </Suspense>;
}
