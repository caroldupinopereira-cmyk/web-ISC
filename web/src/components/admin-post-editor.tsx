import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/i18n/config";
import { requireAdmin, editorialKinds, editorColumns } from "@/lib/admin-posts";
import { isPostId, type PostValues } from "@/lib/post-input";
import { AdminFrame } from "./admin-frame";
import { AdminPostForm, DeletePostForm } from "./admin-post-form";

export function AdminLoading() {
  return <p role="status" className="site-container py-12"><span lang="tet">{dictionaries.tet.admin.loading}</span> / <span lang="pt">{dictionaries.pt.admin.loading}</span></p>;
}

export async function AdminPostEditor({ params, mode }: {
  params: Promise<{ locale: string; id?: string }>; mode: "new" | "edit" | "delete";
}) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const client = await requireAdmin(locale);
  const t = dictionaries[locale].editor;
  let initial: PostValues = { locale, kind: "news", title: "", slug: "", summary: "", body: "", status: "draft", version: "1" };
  if (mode !== "new") {
    if (!id || !isPostId(id)) notFound();
    const result = await client.from("posts").select(editorColumns).eq("id", id).in("kind", editorialKinds).maybeSingle();
    if (result.error) return <AdminFrame locale={locale}><p role="alert">{t.errors.unavailable}</p>
      <Link href={`/${locale}/admin`} className="inline-link mt-6 inline-flex min-h-11 items-center">{t.back}</Link></AdminFrame>;
    if (!result.data) notFound();
    initial = { locale: result.data.locale, kind: result.data.kind, title: result.data.title, slug: result.data.slug,
      summary: result.data.summary, body: result.data.body, status: result.data.status, version: String(result.data.version) };
  }
  let translation: { locale: "tet" | "pt"; title: string } | null = null;
  if (mode === "delete") {
    const otherLocale = initial.locale === "tet" ? "pt" : "tet";
    const sibling = await client
      .from("posts")
      .select("title")
      .eq("locale", otherLocale)
      .eq("kind", initial.kind)
      .eq("slug", initial.slug)
      .maybeSingle();
    if (!sibling.error && sibling.data) {
      translation = { locale: otherLocale, title: sibling.data.title };
    }
  }
  return <AdminFrame locale={locale}>
    <h1 className="text-3xl font-semibold">{mode === "new" ? t.newTitle : mode === "edit" ? t.editTitle : t.deleteTitle}</h1>
    {mode === "delete" ? <>
      <p className="mt-5 text-xl font-semibold">{initial.title}</p>
      <p className="mt-2 text-sm">{initial.locale === "tet" ? t.tet : t.pt} · {initial.kind === "news" ? t.news : t.announcement}</p>
      <p className="archive-notice mt-5">{t.deleteWarning}</p>
      <DeletePostForm locale={locale} id={id!} initial={initial} labels={t} translation={translation} />
    </> : <AdminPostForm locale={locale} id={mode === "edit" ? id! : null} initial={initial} labels={t} />}
  </AdminFrame>;
}
