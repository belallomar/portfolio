import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/section-heading";
import { WorkGrid } from "@/components/work-grid";
import { ArrowUpRight, GithubIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
import { lab } from "@/lib/site";
import { projects } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  return buildMetadata({
    locale,
    title:
      locale === "en"
        ? "Work — AI, autonomy, and product engineering"
        : "الأعمال — الذكاء الاصطناعي والاستقلالية وهندسة المنتجات",
    description: ui.work.hero.intro[locale],
    path: "/work",
  });
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.work;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow[locale]}
        title={
          locale === "en" ? (
            <>
              Built to survive contact with{" "}
              <span className="italic text-emerald">reality.</span>
            </>
          ) : (
            <>
              مبنيّ ليصمد أمام <span className="italic text-emerald">الواقع.</span>
            </>
          )
        }
        intro={t.hero.intro[locale]}
        aside={
          <div className="mt-6 flex items-center gap-5 border-t border-ink/12 pt-4 text-[0.72rem] text-ink/50">
            <span>
              <span className="mono text-ink">8</span> {ui.common.projects[locale]}
            </span>
            <span className="h-3 w-px bg-ink/15" />
            <span dir="ltr">2023 — 2026</span>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="container-x">
          <WorkGrid projects={projects} locale={locale} />
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-deep section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.lab.eyebrow[locale]}
            title={t.lab.title[locale]}
            intro={t.lab.intro[locale]}
          />
          <div className="mt-10 divide-y divide-ink/12 border-y border-ink/12">
            {lab.map((item, i) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-3 py-6 transition-colors hover:bg-paper/50 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-6 sm:px-3"
              >
                <span className="mono text-[0.6rem] text-ink/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-[1.05rem] font-extrabold tracking-[-0.02em] transition-colors group-hover:text-emerald">
                      {item.title}
                    </h3>
                    <span className="mono text-[0.55rem] uppercase tracking-[0.12em] text-ink/35">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-[0.83rem] leading-relaxed text-ink/55">
                    {item.description[locale]}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag text-ink/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="hidden size-9 place-items-center rounded-full border border-ink/15 transition-all group-hover:border-emerald group-hover:bg-emerald group-hover:text-paper sm:grid">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section bg-ink text-paper">
        <div className="container-x section-pad">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <span className="eyebrow eyebrow-dot text-lime">GitHub</span>
              <h2 className="display mt-4 max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.8rem)]">
                {t.cta.title[locale]}
              </h2>
              <p className="mt-4 max-w-xl text-[0.95rem] text-paper/55">{t.cta.body[locale]}</p>
            </div>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-lime justify-self-start md:justify-self-end"
            >
              <GithubIcon className="size-4" />
              {t.cta.button[locale]}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
