"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isLocale } from "@/i18n/config";
import { requireAdmin, editorialKinds, editorColumns } from "@/lib/admin-posts";
import { isPostId, postVersion, readPostValues, validatePost, type PostFormState } from "@/lib/post-input";

function refreshPublic() {
  revalidatePath("/[locale]", "layout");
}

export async function savePost(locale: string, id: string | null, _state: PostFormState, form: FormData): Promise<PostFormState> {
  if (!isLocale(locale)) redirect("/tet/admin/login");
  // Periksa ulang pada setiap request, termasuk pemanggilan langsung action.
  const client = await requireAdmin(locale, true);
  const values = readPostValues(form);
  const input = validatePost(values);
  const version = postVersion(values.version);
  if (!input || (id !== null && (!isPostId(id) || !version))) return { error: "invalid", values };
  let outcome: "saved" | "created";
  try {
    if (id !== null) {
      const existing = await client.from("posts").select(editorColumns).eq("id", id).in("kind", editorialKinds).maybeSingle();
      if (existing.error) return { error: "unavailable", values };
      if (!existing.data || existing.data.version !== version) return { error: "conflict", values };
      const published_at = input.status === "published" ? existing.data.published_at ?? new Date().toISOString() : existing.data.published_at;
      const result = await client.from("posts").update({ ...input, published_at })
        .eq("id", id).eq("version", version!).in("kind", editorialKinds).select("id").maybeSingle();
      if (result.error) return { error: result.error.code === "23505" ? "duplicate" : "unavailable", values };
      if (!result.data) return { error: "conflict", values };
      outcome = "saved";
    } else {
      const result = await client.from("posts").insert({ ...input, published_at: input.status === "published" ? new Date().toISOString() : null }).select("id").single();
      if (result.error) return { error: result.error.code === "23505" ? "duplicate" : "unavailable", values };
      if (!result.data) return { error: "unavailable", values };
      outcome = "created";
    }
  } catch { return { error: "unavailable", values }; }
  refreshPublic();
  redirect(`/${locale}/admin?notice=${outcome}`);
}

export async function deletePost(locale: string, id: string, _state: PostFormState, form: FormData): Promise<PostFormState> {
  if (!isLocale(locale)) redirect("/tet/admin/login");
  const client = await requireAdmin(locale, true);
  const values = readPostValues(form);
  const version = postVersion(values.version);
  if (!isPostId(id) || !version) return { error: "invalid", values };
  if (form.get("confirm") !== "delete") return { error: "confirmation", values };
  const deleteTranslation = form.get("deleteTranslation") === "yes";
  try {
    const result = await client.from("posts").delete().eq("id", id).eq("version", version)
      .in("kind", editorialKinds).select("id,locale,kind,slug").maybeSingle();
    if (result.error) return { error: "unavailable", values };
    if (!result.data) return { error: "conflict", values };
    if (deleteTranslation) {
      const otherLocale = result.data.locale === "tet" ? "pt" : "tet";
      const sibling = await client.from("posts").delete()
        .eq("locale", otherLocale)
        .eq("kind", result.data.kind)
        .eq("slug", result.data.slug)
        .in("kind", editorialKinds);
      if (sibling.error) return { error: "unavailable", values };
    }
  } catch { return { error: "unavailable", values }; }
  refreshPublic();
  redirect(`/${locale}/admin?notice=deleted`);
}
