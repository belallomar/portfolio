import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/section-heading";
import { PhotoGallery } from "@/components/photo-gallery";
import { ProjectArtwork } from "@/components/project-artwork";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  GithubIcon,
} from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
import {
  getNextProject,
  getPreviousProject,
  getProject,
  projects,
} from "@/lib/projects";
import { buildMetadata, siteUrl } from "@/lib/seo";

export const dynamicParams = true;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    title: `${project.title[locale]} — ${project.tagline[locale]}`,
    description: project.summary[locale],
    path: `/work/${project.slug}`,
    image: project.cover?.src,
  });
}

function ProjectVisual({
  project,
  locale,
  sizes,
  priority = false,
}: {
  project: ReturnType<typeof getProject>;
  locale: Locale;
  sizes: string;
  priority?: boolean;
}) {
  if (!project) return null;
  if (project.cover) {
    return (
      <Image
        src={project.cover.src}
        alt={project.cover.alt[locale]}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    );
  }
  return project.artwork ? <ProjectArtwork kind={project.artwork} /> : null;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const previous = getPreviousProject(slug);
  const category = ui.work.filters[project.category][locale];
  const accentStyle = { "--accent": project.accent } as CSSProperties;

  const photos = project.gallery.map((image) => ({
    src: image.src,
    alt: image.alt[locale],
    width: image.width,
    height: image.height,
    caption: image.caption?.[locale],
  }));

  const linkLabel = (type: string) =>
    type === "github"
      ? ui.common.sourceCode[locale]
      : type === "live"
        ? ui.common.liveDemo[locale]
        : ui.common.publication[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title[locale],
    alternateName: project.title[locale === "en" ? "ar" : "en"],
    description: project.summary[locale],
    abstract: project.overview[0]?.[locale],
    author: {
      "@type": "Person",
      name: site.fullName[locale],
      url: site.github,
    },
    dateCreated: project.period.en,
    url: `${siteUrl}/${locale}/work/${project.slug}`,
    image: project.cover ? `${siteUrl}${project.cover.src}` : `${siteUrl}/og.jpg`,
    keywords: project.stack.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section
        className="relative overflow-hidden bg-ink pb-10 pt-32 text-paper md:pt-40"
        style={accentStyle}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="pointer-events-none absolute -right-40 top-0 size-[34rem] rounded-full bg-[var(--accent)] opacity-[0.13] blur-[110px]" />
        <div className="container-x relative">
          <div className="flex flex-wrap items-center gap-3 text-[0.7rem] text-paper/40">
            <Link
              href={localePath(locale, "/work")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-lime"
            >
              <ArrowLeft className="size-3.5 flip-rtl" />
              {ui.common.backToWork[locale]}
            </Link>
            <span>/</span>
            <span className="mono text-[0.6rem] uppercase tracking-[0.16em]">
              {project.number} — {category}
            </span>
          </div>

          <div className="mt-9 grid gap-9 lg:grid-cols-[1fr_0.46fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="display text-[clamp(3.4rem,9vw,8.2rem)]">{project.title[locale]}</h1>
              <p className="display mt-3 max-w-[24ch] text-balance text-[clamp(1.35rem,2.5vw,2.1rem)] leading-tight text-paper/50">
                {project.tagline[locale]}
              </p>
            </div>
            <div className="lg:border-s lg:border-white/15 lg:ps-7 lg:pb-2">
              <p className="max-w-md text-pretty text-[0.92rem] leading-relaxed text-paper/62">
                {project.summary[locale]}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="tag text-paper/55">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-t border-white/10 pt-5 sm:grid-cols-[0.8fr_0.8fr_1.4fr]">
            <div>
              <p className="mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/32">
                {ui.common.role[locale]}
              </p>
              <p className="mt-1.5 text-[0.8rem] font-semibold text-paper/75">
                {project.role[locale]}
              </p>
            </div>
            <div>
              <p className="mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/32">
                {ui.common.year[locale]}
              </p>
              <p className="mt-1.5 text-[0.8rem] font-semibold text-paper/75">
                {project.period[locale]}
              </p>
            </div>
            <div>
              <p className="mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/32">
                {ui.common.links[locale]}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-2">
                {project.links.map((link) => (
                  <a
                    key={link.href + link.type}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-paper/70 transition-colors hover:text-lime"
                  >
                    {link.type === "github" ? <GithubIcon className="size-3.5" /> : null}
                    {link.label?.[locale] ?? linkLabel(link.type)}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-4 text-paper md:pb-8">
        <div className="container-x">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-soft md:aspect-[16/8]">
            <ProjectVisual
              project={project}
              locale={locale}
              sizes="(max-width: 1024px) 100vw, 1400px"
              priority
            />
          </div>

          <div className="mt-4 grid grid-cols-3 divide-x divide-white/10 rounded-[1rem] border border-white/10 bg-white/[0.03]">
            {project.metrics.map((metric) => (
              <div key={metric.value} className="px-4 py-4 sm:px-6 sm:py-5">
                <p
                  dir="ltr"
                  className="mono text-[clamp(1.25rem,2.4vw,1.8rem)] leading-none text-lime"
                >
                  {metric.value}
                </p>
                <p className="mt-1.5 text-[0.62rem] leading-snug text-paper/45 sm:text-[0.7rem]">
                  {metric.label[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-[0.3fr_1fr] lg:gap-20">
          <aside className="self-start lg:sticky lg:top-28">
            <span className="eyebrow eyebrow-dot text-emerald">{ui.common.overview[locale]}</span>
            <dl className="mt-7 space-y-5 border-t border-ink/12 pt-5 text-[0.78rem]">
              <div>
                <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                  {ui.common.role[locale]}
                </dt>
                <dd className="mt-1 font-semibold leading-snug">{project.role[locale]}</dd>
              </div>
              <div>
                <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                  {ui.common.year[locale]}
                </dt>
                <dd className="mt-1 font-semibold leading-snug">{project.period[locale]}</dd>
              </div>
              <div>
                <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                  {ui.common.stack[locale]}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag text-ink/55">
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                  {ui.common.links[locale]}
                </dt>
                <dd className="mt-2 space-y-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href + link.type}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 font-semibold text-emerald hover:underline"
                    >
                      {link.label?.[locale] ?? linkLabel(link.type)}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <div>
            <div className="space-y-6">
              {project.overview.map((paragraph, i) => (
                <p
                  key={i}
                  className={`text-pretty leading-[1.75] text-ink/72 ${
                    i === 0
                      ? "text-[1.18rem] md:text-[1.32rem]"
                      : "text-[1rem] md:text-[1.06rem]"
                  }`}
                >
                  {paragraph[locale]}
                </p>
              ))}
            </div>

            {project.quote ? (
              <blockquote className="mt-10 border-s-2 border-emerald ps-6">
                <p className="display text-[1.7rem] leading-snug text-ink/85 md:text-[2.1rem]">
                  “{project.quote[locale]}”
                </p>
              </blockquote>
            ) : null}

            <div className="relative mt-12 overflow-hidden rounded-[1.4rem] border border-ink/12 bg-paper-deep p-6 md:p-8">
              <span className="eyebrow eyebrow-dot text-emerald">
                {ui.common.challenge[locale]}
              </span>
              <p className="mt-4 max-w-2xl text-pretty text-[1.05rem] leading-relaxed text-ink/75 md:text-[1.15rem]">
                {project.challenge[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-ink/10 bg-paper-deep section-pad">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-25" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow={ui.common.approach[locale]}
            title={ui.common.howItWorks[locale]}
          />
          <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {project.approach.map((step, i) => (
              <div key={step.title.en} className="border-t border-ink/15 pt-5">
                <span className="mono text-[0.6rem] text-emerald">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-[1.7rem] leading-tight">
                  {step.title[locale]}
                </h3>
                <p className="mt-3 max-w-prose text-[0.9rem] leading-relaxed text-ink/60">
                  {step.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section relative overflow-hidden bg-ink text-paper section-pad">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            eyebrow={ui.common.whatItProves[locale]}
            title={ui.common.results[locale]}
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <ul className="space-y-5">
              {project.results.map((result, i) => (
                <li key={i} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime/15 text-lime">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="text-[0.92rem] leading-relaxed text-paper/72">
                    {result[locale]}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-6">
              {project.resultTable ? (
                <div className="overflow-x-auto rounded-[1rem] border border-white/12 bg-white/[0.03] p-1">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {project.resultTable.headers[locale].map((header) => (
                          <th key={header} scope="col">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.resultTable.rows.map((row) => (
                        <tr key={row.label.en}>
                          <th scope="row" className="normal-case tracking-normal text-paper/75">
                            {row.label[locale]}
                          </th>
                          {row.values.map((value, i) => (
                            <td key={i} className="mono text-lime/90">
                              {value}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}

              {project.note ? (
                <div className="rounded-[1rem] border border-lime/20 bg-lime/[0.06] p-5">
                  <span className="mono text-[0.55rem] uppercase tracking-[0.16em] text-lime/80">
                    {ui.common.note[locale]}
                  </span>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/60">
                    {project.note[locale]}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {photos.length > 0 ? (
        <section className="section-pad">
          <div className="container-x">
            <SectionHeading
              eyebrow={ui.common.gallery[locale]}
              title={locale === "en" ? "The work, up close." : "العمل عن قرب."}
            />
            <div className="mt-10">
              <PhotoGallery
                photos={photos}
                layout={photos.length > 3 ? "grid" : "grid"}
                labels={{
                  close: ui.common.close[locale],
                  prev: ui.common.prev[locale],
                  next: ui.common.next[locale],
                  photo: ui.common.photo[locale],
                }}
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-ink/10 bg-paper-deep">
        <div className="container-x py-12 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6 text-[0.75rem]">
            <Link
              href={localePath(locale, "/work")}
              className="inline-flex items-center gap-2 font-semibold text-ink/55 transition-colors hover:text-emerald"
            >
              <ArrowLeft className="size-3.5 flip-rtl" />
              {ui.common.backToWork[locale]}
            </Link>
            <Link
              href={localePath(locale, `/work/${previous.slug}`)}
              className="inline-flex items-center gap-2 font-semibold text-ink/55 transition-colors hover:text-emerald"
            >
              <ArrowLeft className="size-3.5 flip-rtl" />
              {ui.common.previousProject[locale]}: {previous.title[locale]}
            </Link>
          </div>

          <Link
            href={localePath(locale, `/work/${next.slug}`)}
            className="group mt-8 grid items-center gap-7 sm:grid-cols-[1fr_auto]"
          >
            <div>
              <span className="eyebrow eyebrow-dot text-emerald">
                {ui.common.nextProject[locale]}
              </span>
              <h2 className="display mt-3 text-[clamp(2.4rem,5.5vw,4.4rem)] transition-colors group-hover:text-emerald">
                {next.title[locale]}
              </h2>
              <p className="mt-2 max-w-lg text-[0.88rem] text-ink/55">{next.tagline[locale]}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-bold text-ink">
                {ui.common.viewProject[locale]}
                <ArrowRight className="size-4 flip-rtl transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
            <div
              className="relative hidden aspect-[4/3] w-[16rem] overflow-hidden rounded-[1.1rem] sm:block"
              style={{ backgroundColor: next.accent }}
            >
              <ProjectVisual project={next} locale={locale} sizes="256px" />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
