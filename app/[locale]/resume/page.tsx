import Link from "next/link";
import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { ArrowLeft, ArrowUpRight, MailIcon, MapPinIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, ui } from "@/lib/i18n";
import { resume } from "@/lib/resume";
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
    title: locale === "en" ? "Résumé" : "السيرة الذاتية",
    description:
      locale === "en"
        ? "Print-ready résumé: AI/ML engineering, autonomous mobility, product engineering, leadership, education, and awards."
        : "سيرة ذاتية جاهزة للطباعة: هندسة الذكاء الاصطناعي، التنقل الذاتي، هندسة المنتجات، القيادة، التعليم، والجوائز.",
    path: "/resume",
  });
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.resume;

  return (
    <div className="resume-shell bg-paper-deep pb-20 pt-28 md:pt-32">
      <div className="container-x">
        <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <Link
            href={localePath(locale, "/about")}
            className="inline-flex items-center gap-2 text-[0.75rem] font-semibold text-ink/55 transition-colors hover:text-emerald"
          >
            <ArrowLeft className="size-3.5 flip-rtl" />
            {ui.nav.about[locale]}
          </Link>
          <PrintButton label={ui.common.print[locale]} />
        </div>

        <article className="resume-card mx-auto max-w-4xl rounded-[1.4rem] border border-ink/12 bg-white px-6 py-9 shadow-[0_30px_80px_-60px_rgba(11,20,17,0.55)] sm:px-10 sm:py-12">
          <header className="flex flex-wrap items-start justify-between gap-6 border-b border-ink/15 pb-7">
            <div>
              <p className="mono text-[0.56rem] uppercase tracking-[0.2em] text-emerald">
                {t.eyebrow[locale]}
              </p>
              <h1 className="display mt-2 text-[clamp(2.4rem,5vw,3.6rem)] leading-none">
                {resume.name[locale]}
              </h1>
            </div>
            <div className="space-y-1.5 text-[0.72rem] text-ink/55">
              <p className="flex items-center gap-2">
                <MailIcon className="size-3.5" />
                <a href={`mailto:${resume.email[locale]}`} className="hover:text-emerald">
                  {resume.email[locale]}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPinIcon className="size-3.5" />
                {resume.location[locale]}
              </p>
              <a
                href={resume.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald"
              >
                {resume.github}
                <ArrowUpRight className="size-3" />
              </a>
              <a
                href={resume.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald"
              >
                {resume.linkedin}
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </header>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.summary[locale]}
            </h2>
            <p className="mt-2.5 text-[0.82rem] leading-relaxed text-ink/70">
              {resume.summary[locale]}
            </p>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.experience[locale]}
            </h2>
            <div className="mt-3 space-y-5">
              {resume.experience.map((item) => (
                <div key={item.role.en} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="text-[0.88rem] font-extrabold">{item.role[locale]}</h3>
                    <span className="mono text-[0.58rem] text-ink/40">{item.period[locale]}</span>
                  </div>
                  <p className="text-[0.72rem] font-semibold text-emerald">
                    {item.org[locale]}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {item.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-ink/58"
                      >
                        <span className="mt-[0.42rem] size-1 shrink-0 rounded-full bg-emerald/60" />
                        {bullet[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.training[locale]}
            </h2>
            <div className="mt-3 space-y-1.5">
              {resume.training.map((item) => (
                <p key={item.en} className="text-[0.78rem] text-ink/70">
                  {item[locale]}
                </p>
              ))}
            </div>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.collegeProjects[locale]}
            </h2>
            <div className="mt-3 space-y-1.5">
              {resume.collegeProjects.map((item) => (
                <p key={item.en} className="text-[0.78rem] text-ink/70">
                  {item[locale]}
                </p>
              ))}
            </div>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.extracurricular[locale]}
            </h2>
            <div className="mt-3 space-y-1.5">
              {resume.extracurricular.map((item) => (
                <p key={item.en} className="text-[0.78rem] text-ink/70">
                  {item[locale]}
                </p>
              ))}
            </div>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.skills[locale]}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {resume.skills.map((group) => (
                <div key={group.en}>
                  <p className="text-[0.72rem] font-bold">{group[locale]}</p>
                  <p className="mt-0.5 text-[0.68rem] leading-relaxed text-ink/55">
                    {group.items.map((item) => item[locale]).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-8 border-t border-ink/12 pt-3 text-[0.6rem] text-ink/35">
            {resume.email[locale]} · {resume.location[locale]} · {resume.github}
          </footer>
        </article>
      </div>
    </div>
  );
}
