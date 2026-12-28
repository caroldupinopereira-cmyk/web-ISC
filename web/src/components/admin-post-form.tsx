"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { dictionaries, Locale } from "@/i18n/config";
import type { PostValues, PostFormState } from "@/lib/post-input";
import { savePost, deletePost } from "@/app/[locale]/admin/posts/actions";
import { SubmitButton } from "./submit-button";

type Labels = (typeof dictionaries)["pt"]["editor"];

export function AdminPostForm({ locale, id = null, initial, labels: t }: {
  locale: Locale; id?: string | null; initial: PostValues; labels: Labels;
}) {
  const [state, action] = useActionState(savePost.bind(null, locale, id), { error: null, values: initial } as PostFormState);
  const v = state.values;
  return <form action={action} className="mt-6 grid gap-5">
    {state.error && <p role="alert" className="archive-notice">{t.errors[state.error]}</p>}
    <input type="hidden" name="version" value={v.version} />
    <div className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="content-locale" className="block font-semibold">{t.language}</label>
        <select id="content-locale" name="locale" defaultValue={v.locale} className="form-input" required>
          <option value="tet">{t.tet}</option><option value="pt">{t.pt}</option>
        </select>
      </div>
      <div><label htmlFor="kind" className="block font-semibold">{t.kind}</label>
        <select id="kind" name="kind" defaultValue={v.kind} className="form-input" required>
          <option value="news">{t.news}</option><option value="announcement">{t.announcement}</option>
        </select>
      </div>
    </div>
    <div><label htmlFor="title" className="block font-semibold">{t.title}</label>
      <input id="title" name="title" defaultValue={v.title} maxLength={200} required className="form-input" />
    </div>
    <div><label htmlFor="slug" className="block font-semibold">{t.slug}</label>
      <input id="slug" name="slug" defaultValue={v.slug} maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*" required className="form-input" aria-describedby="slug-help" />
      <p id="slug-help" className="mt-2 text-sm leading-6">{t.slugHelp}</p>
    </div>
    <div><label htmlFor="summary" className="block font-semibold">{t.summary}</label>
      <textarea id="summary" name="summary" defaultValue={v.summary} maxLength={500} rows={3} required className="form-input" />
    </div>
    <div><label htmlFor="body" className="block font-semibold">{t.body}</label>
      <textarea id="body" name="body" defaultValue={v.body} maxLength={50000} rows={12} required className="form-input" aria-describedby="body-help" />
      <p id="body-help" className="mt-2 text-sm leading-6">{t.bodyHelp}</p>
    </div>
    <div><label htmlFor="status" className="block font-semibold">{t.status}</label>
      <select id="status" name="status" defaultValue={v.status} required className="form-input">
        <option value="draft">{t.draft}</option><option value="published">{t.published}</option>
      </select>
      <p className="mt-2 text-sm leading-6">{t.publicationHelp}</p>
    </div>
    <p className="archive-notice">{t.demoReminder}</p>
    <div className="flex flex-wrap items-center gap-4">
      <SubmitButton label={t.save} pendingLabel={t.pending} />
      <Link href={`/${locale}/admin`} className="inline-link inline-flex min-h-11 items-center">{t.cancel}</Link>
    </div>
  </form>;
}

export function DeletePostForm({ locale, id, initial, labels: t, translation = null }: {
  locale: Locale;
  id: string;
  initial: PostValues;
  labels: Labels;
  translation?: { locale: Locale; title: string } | null;
}) {
  const [state, action] = useActionState(deletePost.bind(null, locale, id), { error: null, values: initial } as PostFormState);
  return <form action={action} className="mt-6 grid gap-5">
    {state.error && <p role="alert" className="archive-notice">{t.errors[state.error]}</p>}
    <input type="hidden" name="version" value={initial.version} />
    <label className="flex items-start gap-3 leading-7">
      <input type="checkbox" name="confirm" value="delete" required className="mt-1 h-5 w-5 shrink-0" />
      {t.confirmDelete}
    </label>
    {translation && (
      <label className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-sm leading-6">
        <input type="checkbox" name="deleteTranslation" value="yes" className="mt-1 h-5 w-5 shrink-0" />
        <span>
          <span className="font-semibold">{t.deleteAlsoTranslation}</span>{" "}
          ({translation.locale === "tet" ? t.tet : t.pt}: {translation.title})
        </span>
      </label>
    )}
    <div className="flex flex-wrap items-center gap-4">
      <SubmitButton label={t.delete} pendingLabel={t.pending} />
      <Link href={`/${locale}/admin`} className="inline-link inline-flex min-h-11 items-center">{t.cancel}</Link>
    </div>
  </form>;
}
