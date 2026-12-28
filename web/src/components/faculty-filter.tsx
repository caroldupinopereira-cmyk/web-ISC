"use client";

import { Fragment, useState, type ReactNode } from "react";

export function FacultyFilter({ label, allLabel, countTemplate, faculties }: {
  label: string;
  allLabel: string;
  countTemplate: string;
  faculties: { id: string; category: string; programCount: number; content: ReactNode }[];
}) {
  const [selected, setSelected] = useState("all");
  const visible = faculties.filter(faculty => selected === "all" || faculty.id === selected);
  const count = countTemplate.replace("{faculties}", String(visible.length))
    .replace("{programs}", String(visible.reduce((total, faculty) => total + faculty.programCount, 0)));

  return <>
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-md">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div role="group" aria-label={label} className="flex flex-wrap items-center gap-gutter-sm">
          {[{ id: "all", category: allLabel }, ...faculties].map(filter => <button key={filter.id}
            type="button" aria-pressed={selected === filter.id} aria-controls="faculty-results"
            onClick={() => setSelected(filter.id)}
            className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-state-change ease-state-change ${selected === filter.id ? "bg-light-primary text-light-on-primary" : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary"}`}>
            {filter.category}
          </button>)}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{count}</p>
      </div>
    </section>
    <section id="faculty-results" aria-label={label} className="py-section bg-light-surface">
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
        {visible.map(faculty => <Fragment key={faculty.id}>{faculty.content}</Fragment>)}
      </div>
    </section>
  </>;
}
