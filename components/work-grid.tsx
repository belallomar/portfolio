"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import type { Project, ProjectCategory } from "@/lib/projects";
import { ProjectCard } from "./project-card";

type Filter = "all" | ProjectCategory;

export function WorkGrid({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  const [active, setActive] = useState<Filter>("all");

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: ui.work.filters.all[locale] },
    { key: "mobility", label: ui.work.filters.mobility[locale] },
    { key: "ai", label: ui.work.filters.ai[locale] },
    { key: "product", label: ui.work.filters.product[locale] },
  ];

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-y border-ink/12 py-3.5">
        {filters.map((filter) => {
          const isActive = active === filter.key;
          const count =
            filter.key === "all"
              ? projects.length
              : projects.filter((p) => p.category === filter.key).length;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActive(filter.key)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.78rem] font-bold transition-colors ${
                isActive
                  ? "bg-ink text-paper"
                  : "border border-ink/12 text-ink/60 hover:border-ink/30 hover:text-ink"
              }`}
            >
              {filter.label}
              <span
                className={`mono text-[0.58rem] ${
                  isActive ? "text-lime" : "text-ink/35"
                }`}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
        <span className="mono ms-auto hidden text-[0.58rem] uppercase tracking-[0.16em] text-ink/35 sm:block">
          {filtered.length} {ui.common.projects[locale]}
        </span>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
    </div>
  );
}
