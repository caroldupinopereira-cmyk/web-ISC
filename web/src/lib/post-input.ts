export type PostValues = {
  locale: string; kind: string; slug: string; title: string;
  summary: string; body: string; status: string; version: string;
};
export type PostInput = Omit<PostValues, "version" | "locale" | "kind" | "status"> & {
  locale: "tet" | "pt"; kind: "news" | "announcement"; status: "draft" | "published";
};
export type PostError = "invalid" | "duplicate" | "unavailable" | "conflict" | "confirmation";
export type PostFormState = { error: PostError | null; values: PostValues };
export const isPostId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
export function readPostValues(form: FormData): PostValues {
  const field = (name: string, limit: number) => {
    const raw = form.get(name);
    // Batasi nilai yang dikirim kembali ke browser, termasuk input berlebihan.
    return typeof raw === "string" ? raw.slice(0, limit) : "";
  };
  return { locale: field("locale", 20), kind: field("kind", 30), slug: field("slug", 500), title: field("title", 1000),
    summary: field("summary", 2000), body: field("body", 100001), status: field("status", 30), version: field("version", 20) };
}
export function validatePost(values: PostValues): PostInput | null {
  const { locale, kind, status } = values;
  if ((locale !== "tet" && locale !== "pt") || (kind !== "news" && kind !== "announcement")
    || (status !== "draft" && status !== "published")) return null;
  const slug = values.slug.trim();
  const title = values.title.trim();
  const summary = values.summary.trim();
  const body = values.body.trim();
  // Postgres menghitung karakter Unicode, bukan UTF-16 code unit.
  const length = (value: string) => [...value].length;
  if (slug.length > 120 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)
    || length(title) < 1 || length(title) > 200 || length(summary) < 1 || length(summary) > 500
    || length(body) < 1 || length(body) > 50000 || [title, summary, body].some((value) => value.includes("\0"))) return null;
  return { locale, kind, status, slug, title, summary, body };
}
export function postVersion(raw: string): number | null {
  if (!/^[1-9][0-9]*$/.test(raw)) return null;
  const version = Number(raw);
  return Number.isInteger(version) && version < 2147483647 ? version : null;
}
