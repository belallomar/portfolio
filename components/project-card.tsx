import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localePath, ui } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { ArrowUpRight } from "./icons";
import { ProjectArtwork } from "./project-artwork";

export function ProjectCard({
  project,
  locale,
  size = "default",
  priority = false,
}: {
  project: Project;
  locale: Locale;
  size?: "default" | "large";
  priority?: boolean;
}) {
  const category = ui.work.filters[project.category][locale];

  return (
    <article className="group relative">
      <Link
        href={localePath(locale, `/work/${project.slug}`)}
        className="block focus-visible:outline-offset-8"
        aria-label={`${project.title[locale]} — ${project.tagline[locale]}`}
      >
        <div
          className={`relative overflow-hidden rounded-[1.5rem] ${
            size === "large" ? "aspect-[16/11]" : "aspect-[4/3]"
          }`}
          style={{ backgroundColor: project.accent }}
        >
          {project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt[locale]}
              fill
              priority={priority}
              sizes={
                size === "large"
                  ? "(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 900px"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
              }
              className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
            />
          ) : project.artwork ? (
            <div className="absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
              <ProjectArtwork kind={project.artwork} />
            </div>
          ) : null}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/28 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="absolute start-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[0.6rem] font-medium tracking-[0.14em] text-ink backdrop-blur-md">
            {project.number}
          </span>
          <span className="absolute end-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.02em] text-paper backdrop-blur-md">
            {category}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3
                className={`display text-[1.9rem] leading-[1.05] transition-colors group-hover:text-emerald sm:text-[2.2rem] ${
                  size === "large" ? "md:text-[2.8rem]" : ""
                }`}
              >
                {project.title[locale]}
              </h3>
              <span className="mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                {project.period[locale]}
              </span>
            </div>
            <p className="mt-2 max-w-[38ch] text-[0.9rem] leading-relaxed text-ink/62">
              {project.tagline[locale]}
            </p>
          </div>

          <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-3.5">
          {project.metrics.slice(0, 2).map((metric) => (
            <span key={metric.value + metric.label.en} className="flex items-baseline gap-1.5">
              <span className="mono text-[0.78rem] font-medium text-ink" dir="ltr">
                {metric.value}
              </span>
              <span className="text-[0.68rem] text-ink/48">{metric.label[locale]}</span>
            </span>
          ))}
        </div>
      </Link>
    </article>
  );
}
