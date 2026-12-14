import Link from "next/link";
import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { ArrowLeft, ArrowUpRight, MailIcon, MapPinIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
import { awards, education, experience, skills } from "@/lib/site";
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
  const featured = projects.filter((project) => project.featured).slice(0, 5);
  const featuredAwards = awards.filter((award) => award.featured);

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
                {site.fullName[locale]}
              </h1>
              <p className="mt-2 text-[0.95rem] font-semibold text-ink/60">{t.subtitle[locale]}</p>
            </div>
            <div className="space-y-1.5 text-[0.72rem] text-ink/55">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 hover:text-emerald"
                dir="ltr"
              >
                <MailIcon className="size-3.5" />
                {site.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPinIcon className="size-3.5" />
                {site.location[locale]}
              </p>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald"
              >
                github.com/belallomar
                <ArrowUpRight className="size-3" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald"
              >
                linkedin.com/in/belall-omar
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </header>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.profile[locale]}
            </h2>
            <p className="mt-2.5 text-[0.82rem] leading-relaxed text-ink/70">
              {locale === "en"
                ? "AI and machine learning engineer with a systems mindset. Founder of Biber, a smart-bike fleet with a Unity digital twin, YOLOv9 perception, and RL-based demand rebalancing — awarded at college and university level and published in a peer-reviewed journal. Comfortable across applied ML, simulation, and full-stack product, with a parallel record of building technical communities and training educators."
                : "مهندس ذكاء اصطناعي وتعلّم آلة بعقلية أنظمة. مؤسس Biber، منظومة دراجات ذكية بتوأم رقمي في Unity ورؤية YOLOv9 وإعادة توزيع قائمة على التعلم المعزز — حازت جوائز على مستوى الكلية والجامعة ونُشرت في مجلة محكّمة. متمكن في تعلم الآلة التطبيقي والمحاكاة والمنتجات المتكاملة، مع سجل موازٍ في بناء المجتمعات التقنية وتدريب المعلمين."}
            </p>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.experience[locale]}
            </h2>
            <div className="mt-3 space-y-5">
              {experience.map((item) => (
                <div key={item.role.en} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="text-[0.88rem] font-extrabold">{item.role[locale]}</h3>
                    <span className="mono text-[0.58rem] text-ink/40">{item.period[locale]}</span>
                  </div>
                  <p className="text-[0.72rem] font-semibold text-emerald">
                    {item.org[locale]}
                  </p>
                  <p className="mt-1 text-[0.76rem] leading-relaxed text-ink/62">
                    {item.summary[locale]}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {item.bullets.slice(0, 2).map((bullet, i) => (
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
              {t.projects[locale]}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {featured.map((project) => (
                <div key={project.slug} className="rounded-md border border-ink/10 p-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[0.8rem] font-extrabold">{project.title[locale]}</h3>
                    <span className="mono text-[0.55rem] text-ink/35">{project.period[locale]}</span>
                  </div>
                  <p className="mt-0.5 text-[0.7rem] leading-snug text-ink/55">
                    {project.tagline[locale]}
                  </p>
                  <p className="mono mt-1.5 text-[0.56rem] text-emerald">
                    {project.metrics
                      .slice(0, 2)
                      .map((metric) => `${metric.value} ${metric.label[locale]}`)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            <section className="resume-section">
              <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
                {t.education[locale]}
              </h2>
              <p className="mt-2.5 text-[0.82rem] font-bold">{education.degree[locale]}</p>
              <p className="text-[0.74rem] text-ink/55">{education.school[locale]}</p>
              <p className="mono mt-1 text-[0.58rem] text-ink/35">{education.period[locale]}</p>
            </section>

            <section className="resume-section">
              <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
                {t.languages[locale]}
              </h2>
              <p className="mt-2.5 text-[0.78rem] text-ink/65">{t.arabic[locale]}</p>
              <p className="text-[0.78rem] text-ink/65">{t.english[locale]}</p>
            </section>
          </div>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.awards[locale]}
            </h2>
            <div className="mt-2.5 space-y-1.5">
              {featuredAwards.map((award) => (
                <div key={award.title.en} className="flex items-baseline justify-between gap-4">
                  <p className="text-[0.74rem] text-ink/68">
                    <span className="font-bold">{award.title[locale]}</span>
                    <span className="text-ink/40"> — {award.org[locale]}</span>
                  </p>
                  <span className="mono shrink-0 text-[0.56rem] text-ink/35">{award.year}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section mt-7">
            <h2 className="mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-emerald">
              {t.skills[locale]}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.title.en}>
                  <p className="text-[0.72rem] font-bold">{group.title[locale]}</p>
                  <p className="mt-0.5 text-[0.68rem] leading-relaxed text-ink/55">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-8 border-t border-ink/12 pt-3 text-[0.6rem] text-ink/35">
            {site.email} · {site.location[locale]} · github.com/belallomar
          </footer>
        </article>
      </div>
    </div>
  );
}
