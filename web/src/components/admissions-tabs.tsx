"use client";

import { useState } from "react";

type TabItem = {
  id: string;
  label: string;
  title: string;
  steps: readonly string[];
  note: string;
};

export function AdmissionsTabs({ tabs }: { tabs: readonly TabItem[] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "education");
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="grid grid-cols-3 border-b border-slate-200" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-14 border-r border-slate-200 px-2 py-3 text-xs font-bold transition last:border-r-0 sm:px-4 sm:text-sm ${
                isActive
                  ? "bg-white text-[#0f2f44] shadow-[inset_0_-3px_0_#facc15]"
                  : "bg-slate-50/70 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8" role="tabpanel">
        <h3 className="text-xl font-bold text-slate-900">{current.title}</h3>
        <ol className="mt-5 divide-y divide-slate-200">
          {current.steps.map((step, index) => (
            <li key={step} className="flex items-center gap-4 py-3.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-slate-50 text-xs font-bold text-[#0f2f44]">
                {index + 1}
              </span>
              <span className="text-sm font-medium text-slate-800">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-lg bg-amber-50/80 px-3.5 py-2 text-xs font-medium text-amber-950">
          {current.note}
        </p>
      </div>
    </div>
  );
}
