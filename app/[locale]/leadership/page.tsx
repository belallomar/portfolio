import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/section-heading";
import { ArrowRight, ArrowUpRight, SparkIcon, UsersIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, ui } from "@/lib/i18n";
import { clubs, facilitation } from "@/lib/site";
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
        ? "Leadership — Communities, teaching, and facilitation"
        : "القيادة — المجتمعات والتدريس والتيسير",
    description: ui.leadership.hero.intro[locale],
    path: "/leadership",
  });
}

export default async function LeadershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.leadership;

  const stats = [
    { value: "1,000+", label: locale === "en" ? "community members reached" : "عضو في مجتمعات قادها" },
    { value: "54", label: locale === "en" ? "teachers trained across Egypt" : "معلماً دُرّبوا في مصر" },
    { value: "400", label: locale === "en" ? "applications reviewed" : "طلب تمت مراجعته" },
    { value: "3", label: locale === "en" ? "communities co-built" : "مجتمعات شارك في بنائها" },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow[locale]}
        title={
          locale === "en" ? (
            <>
              The best systems are made of{" "}
              <span className="italic text-emerald">people.</span>
            </>
          ) : (
            <>
              أفضل الأنظمة مصنوعة من <span className="italic text-emerald">الناس.</span>
            </>
          )
        }
        intro={t.hero.intro[locale]}
        aside={
          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/12 pt-5">
            {stats.map((stat) => (
              <div key={stat.value}>
                <p className="mono text-[1.45rem] leading-none" dir="ltr">
                  {stat.value}
                </p>
                <p className="mt-1 text-[0.64rem] leading-snug text-ink/45">{stat.label}</p>
              </div>
            ))}
          </div>
        }
      />

      <section className="section-pad">
        <div className="container-x">
          <SectionHeading eyebrow={t.clubs.eyebrow[locale]} title={t.clubs.title[locale]} />

          <div className="mt-12 space-y-14">
            {clubs.map((club, index) => (
              <article
                key={club.name}
                className={`grid gap-8 rounded-[1.6rem] border border-ink/10 bg-paper-warm p-4 md:p-6 lg:grid-cols-2 lg:items-center lg:gap-12 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-paper-deep">
                  <Image
                    src={club.image.src}
                    alt={club.image.alt[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                    <span className="latin-label rounded-full bg-paper/90 px-3.5 py-2 text-[0.65rem] font-bold text-ink backdrop-blur-md">
                      {club.name}
                    </span>
                    <span className="rounded-full bg-ink/85 px-3.5 py-2 text-[0.65rem] font-bold text-paper backdrop-blur-md">
                      {club.role[locale]}
                    </span>
                  </div>
                </div>

                <div className="px-1 pb-4 lg:px-4">
                  <div className="flex items-end justify-between gap-4">
                    <p
                      dir="ltr"
                      className="mono text-[clamp(2.4rem,5vw,3.8rem)] leading-none tracking-[-0.05em]"
                      style={{ color: club.accent === "#c9f36a" ? "#0f5c46" : undefined }}
                    >
                      {club.metric}
                    </p>
                    <span className="mono text-[0.58rem] uppercase tracking-[0.14em] text-ink/35">
                      {club.period[locale]}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.7rem] text-ink/45">{club.metricLabel[locale]}</p>

                  <h2 className="display display-latin mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight">
                    {club.name}
                  </h2>
                  <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-ink/58">
                    {club.summary[locale]}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-ink/10 pt-4">
                    {club.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[0.8rem] leading-snug text-ink/60"
                      >
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-ink text-[0.45rem] text-lime">
                          {i + 1}
                        </span>
                        {highlight[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section relative overflow-hidden bg-ink text-paper section-pad">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            eyebrow={t.work.eyebrow[locale]}
            title={t.work.title[locale]}
            intro={t.work.intro[locale]}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {facilitation.map((item) => (
              <article
                key={item.title.en}
                className="group flex flex-col overflow-hidden rounded-[1.3rem] border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  <p
                    dir="ltr"
                    className="mono absolute bottom-3 start-4 text-[1.8rem] leading-none text-lime"
                  >
                    {item.metric}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="mono text-[0.55rem] uppercase tracking-[0.14em] text-paper/35">
                    {item.period[locale]} · {item.role[locale]}
                  </span>
                  <h3 className="display mt-2 text-[1.55rem] leading-tight">{item.title[locale]}</h3>
                  <p className="mt-1.5 text-[0.66rem] font-semibold text-lime/70">
                    {item.metricLabel[locale]}
                  </p>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-paper/55">
                    {item.summary[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <SectionHeading eyebrow={t.philosophy.eyebrow[locale]} title={t.philosophy.title[locale]} />
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {t.philosophy.items.map((item, i) => (
              <div key={item.title.en} className="border-t border-ink/15 pt-5">
                <span className="grid size-9 place-items-center rounded-full bg-paper-deep text-emerald">
                  {i === 0 ? (
                    <SparkIcon className="size-4" />
                  ) : i === 1 ? (
                    <UsersIcon className="size-4" />
                  ) : (
                    <span className="mono text-[0.62rem]">{String(i + 1).padStart(2, "0")}</span>
                  )}
                </span>
                <h3 className="display mt-4 text-[1.7rem] leading-tight">{item.title[locale]}</h3>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-ink/58">
                  {item.body[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-5 rounded-[1.3rem] border border-ink/12 bg-paper-deep px-6 py-6">
            <p className="max-w-xl text-[0.92rem] font-semibold leading-relaxed text-ink/70">
              {locale === "en"
                ? "Looking for someone to run the room, train the team, or build the programme? That is the work I enjoy most."
                : "تبحث عن من يدير القاعة أو يدرّب الفريق أو يبني البرنامج؟ هذا هو العمل الذي أستمتع به أكثر."}
            </p>
            <Link href={localePath(locale, "/contact")} className="btn btn-ink">
              {ui.common.getInTouch[locale]}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-deep">
        <div className="container-x flex flex-wrap items-center justify-between gap-5 py-10">
          <div>
            <span className="eyebrow eyebrow-dot text-emerald">
              {ui.home.story.eyebrow[locale]}
            </span>
            <p className="display mt-3 text-[1.9rem]">
              {locale === "en" ? "The engineering story." : "قصة الهندسة."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={localePath(locale, "/about")} className="btn btn-outline">
              {ui.common.readStory[locale]}
              <ArrowRight className="size-4 flip-rtl" />
            </Link>
            <Link href={localePath(locale, "/work")} className="btn btn-outline">
              {ui.common.viewAllWork[locale]}
              <ArrowRight className="size-4 flip-rtl" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
