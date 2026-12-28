"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

export function DemoAdmissionForm({ children, className, id, note, success }: {
  children: ReactNode;
  className?: string;
  id?: string;
  note: string;
  success: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);

  return <form id={id} className={className} autoComplete="off" aria-describedby="admission-demo-note"
    onSubmit={event => {
      event.preventDefault();
      setSubmitted(true);
    }}>
    <p id="admission-demo-note" className="exact-form-note">{note}</p>
    <fieldset disabled={!ready} className="exact-demo-fields">{children}</fieldset>
    {submitted && <p role="status" className="exact-form-success">{success}</p>}
  </form>;
}
