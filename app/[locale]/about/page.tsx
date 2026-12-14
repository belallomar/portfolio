import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { PhotoGallery } from "@/components/photo-gallery";
import {
  ArrowUpRight,
  BookIcon,
  MapPinIcon,
  PrintIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
import {
  awards,
  credentials,
  education,
  experience,
  skills,
} from "@/lib/site";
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
        ? "About — Engineer, founder, community builder"
        : "عني — مهندس ومؤسس وباني مجتمعات",
    description: ui.about.hero.intro[locale],
    path: "/about",
  });
}

const certificateGallery = [
  {
    src: "/images/certificates/cs50-iti.webp",
    width: 911,
    height: 1280,
    alt: {
      en: "CS50x certificate from Harvard University and ITI",
      ar: "شهادة CS50x من جامعة هارفارد ومعهد تكنولوجيا المعلومات",
    },
    caption: {
      en: "CS50x — the course that reset how I think about programming.",
      ar: "CS50x — الدورة التي غيّرت نظرتي إلى البرمجة.",
    },
  },
  {
    src: "/images/certificates/first-place-college.webp",
    width: 1280,
    height: 927,
    alt: {
      en: "First-place certificate from the 6th Annual Student Conference",
      ar: "شهادة المركز الأول من المؤتمر الطلابي السنوي السادس",
    },
    caption: {
      en: "First place at college level for the Biber research paper.",
      ar: "المركز الأول على مستوى الكلية عن ورقة Biber البحثية.",
    },
  },
  {
    src: "/images/certificates/third-place-conference.webp",
    width: 1400,
    height: 2002,
    alt: {
      en: "Third-place certificate from the 7th Annual Student Conference",
      ar: "شهادة المركز الثالث من المؤتمر الطلابي السنوي السابع",
    },
    caption: {
      en: "Third place across all universities, plus the 150K EGP grant.",
      ar: "المركز الثالث بين كل الجامعات، مع منحة ١٥٠ ألف جنيه.",
    },
  },
  {
    src: "/images/certificates/alx-founder.webp",
    width: 1200,
    height: 675,
    alt: {
      en: "ALX Founder Academy certificate",
      ar: "شهادة أكاديمية المؤسسين ALX",
    },
    caption: {
      en: "ALX Founder Academy — where the startup instinct got structure.",
      ar: "أكاديمية المؤسسين ALX — حيث حصل حدس ريادة الأعمال على هيكل.",
    },
  },
  {
    src: "/images/certificates/ieee-completion.webp",
    width: 1600,
    height: 960,
    alt: {
      en: "IEEE certificate of completion",
      ar: "شهادة إتمام من IEEE",
    },
    caption: {
      en: "IEEE SCU — logistics, AI sessions, and a first-place competition.",
      ar: "IEEE — لوجستيات وجلسات ذكاء اصطناعي ومسابقة بالمركز الأول.",
    },
  },
  {
    src: "/images/certificates/backend-nodejs.webp",
    width: 897,
    height: 1280,
    alt: {
      en: "Backend fundamentals with Node.js certificate",
      ar: "شهادة أساسيات الواجهة الخلفية بـNode.js",
    },
    caption: {
      en: "Backend fundamentals with Node.js.",
      ar: "أساسيات الواجهة الخلفية بـNode.js.",
    },
  },
  {
    src: "/images/certificates/employability-skills.webp",
    width: 925,
    height: 668,
    alt: {
      en: "Employability skills track certificate",
      ar: "شهادة مسار مهارات التوظيف",
    },
    caption: {
      en: "Employability skills — the human side of engineering.",
      ar: "مهارات التوظيف — الجانب الإنساني من الهندسة.",
    },
  },
  {
    src: "/images/certificates/depi-business-english.webp",
    width: 1400,
    height: 1082,
    alt: {
      en: "Business English certificate from DEPI",
      ar: "شهادة إنجليزية الأعمال من DEPI",
    },
    caption: {
      en: "Business English through DEPI and MCIT.",
      ar: "إنجليزية الأعمال عبر DEPI ووزارة الاتصالات.",
    },
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.about;

  const featuredAwards = awards.filter((award) => award.featured);
  const otherAwards = awards.filter((award) => !award.featured);

  const awardIcon = (kind: string) =>
    kind === "publication" ? BookIcon : kind === "membership" ? UsersIcon : TrophyIcon;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/10 pb-14 pt-32 md:pb-20 md:pt-44">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-35" />
        <div className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-emerald/10 blur-[110px]" />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20">
            <div>
              <span className="eyebrow eyebrow-dot text-emerald">{t.hero.eyebrow[locale]}</span>
              <h1 className="display mt-6 max-w-[15ch] text-balance text-[clamp(3.1rem,7vw,6.6rem)]">
                {locale === "en" ? (
                  <>
                    Engineer by training.
                    <br />
                    <span className="italic text-emerald">Systems thinker</span> by habit.
                  </>
                ) : (
                  <>
                    مهندس بالتدريب.
                    <br />
                    <span className="italic text-emerald">مفكّر أنظمة</span> بالعادة.
                  </>
                )}
              </h1>
              <p className="mt-7 max-w-xl text-pretty text-[1rem] leading-relaxed text-ink/64 md:text-[1.06rem]">
                {t.hero.intro[locale]}
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink/12 pt-5 text-[0.76rem] text-ink/55">
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="size-3.5" />
                  {site.location[locale]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald" />
                  {site.availability[locale]}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[25rem] lg:ml-auto lg:mr-0">
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border border-ink/10" />
              <div className="arch relative aspect-[4/5] overflow-hidden border border-ink/10 bg-paper-deep">
                <Image
                  src="/images/portrait/portrait-suit.webp"
                  alt={
                    locale === "en"
                      ? "Portrait of Belal Walid Hussien"
                      : "صورة بلال وليد حسين"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 400px"
                  className="object-cover object-[center_25%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                <p className="absolute inset-x-4 bottom-4 rounded-xl bg-paper/90 p-3 text-[0.7rem] font-semibold leading-snug text-ink backdrop-blur-md">
                  “{ui.home.story.quote[locale]}”
                </p>
              </div>

              <div className="float-slow absolute -left-5 top-[16%] hidden rotate-[-4deg] rounded-xl border border-ink/10 bg-paper-warm px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(11,20,17,0.55)] sm:block">
                <p className="mono text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                  {locale === "en" ? "Education" : "التعليم"}
                </p>
                <p className="mt-1 text-[0.72rem] font-extrabold">
                  {locale === "en" ? "B.Sc. CS, 2025" : "بكالوريوس علوم حاسب، ٢٠٢٥"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 self-start">
            <span className="eyebrow eyebrow-dot text-emerald">{t.bio.eyebrow[locale]}</span>
            <p className="display mt-5 text-[2rem] leading-tight">
              {locale === "en" ? "The longer version." : "النسخة الأطول."}
            </p>
            <blockquote className="mt-7 border-s-2 border-emerald ps-4">
              <p className="text-[0.9rem] font-semibold leading-relaxed text-ink/70">
                “{t.bio.quote[locale]}”
              </p>
            </blockquote>
          </aside>

          <div>
            <h2 className="display max-w-[17ch] text-balance text-[clamp(2.4rem,5vw,4.2rem)]">
              {t.bio.title[locale]}
            </h2>
            <div className="prose-editorial mt-8 grid gap-6 md:gap-7">
              {t.bio.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-pretty !text-[1.12rem] !leading-[1.75] !text-ink/78 md:!text-[1.2rem]"
                      : "text-pretty !text-[0.98rem] !leading-[1.8]"
                  }
                >
                  {paragraph[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad border-y border-ink/10 bg-paper-deep">
        <div className="container-x">
          <SectionHeading eyebrow={t.values.eyebrow[locale]} title={t.values.title[locale]} />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.items.map((value, i) => (
              <div key={value.title.en} className="border-t border-ink/15 pt-5">
                <span className="mono text-[0.6rem] text-emerald">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-[1.6rem] leading-tight">{value.title[locale]}</h3>
                <p className="mt-2.5 text-[0.84rem] leading-relaxed text-ink/58">
                  {value.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.experience.eyebrow[locale]}
            title={t.experience.title[locale]}
          />
          <ol className="mt-12 ms-1.5 border-s border-ink/15">
            {experience.map((item) => (
              <li key={item.role.en} className="relative pb-12 ps-7 last:pb-0 md:ps-10">
                <span className="absolute -start-[5.5px] top-1.5 size-[10px] rounded-full border-2 border-paper bg-emerald" />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="mono text-[0.6rem] uppercase tracking-[0.12em] text-emerald">
                    {item.period[locale]}
                  </span>
                  <span className="text-[0.74rem] text-ink/45">{item.org[locale]}</span>
                </div>
                <h3 className="display mt-2 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">
                  {item.role[locale]}
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-ink/58">
                  {item.summary[locale]}
                </p>
                <ul className="mt-4 max-w-3xl space-y-2">
                  {item.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-ink/60"
                    >
                      <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-emerald/60" />
                      {bullet[locale]}
                    </li>
                  ))}
                </ul>
                {item.tags ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag text-ink/45">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Education & awards */}
      <section className="section-pad border-y border-ink/10 bg-paper-deep">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="eyebrow eyebrow-dot text-emerald">
              {t.education.eyebrow[locale]}
            </span>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
              {t.education.title[locale]}
            </h2>
            <div className="mt-8 rounded-[1.3rem] border border-ink/12 bg-paper-warm p-6 md:p-7">
              <p className="display text-[1.7rem] leading-tight">{education.degree[locale]}</p>
              <p className="mt-2 text-[0.85rem] font-semibold text-ink/65">
                {education.school[locale]}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-4 text-[0.72rem] text-ink/45">
                <span>{education.period[locale]}</span>
                <span className="h-3 w-px bg-ink/15" />
                <span>{education.location[locale]}</span>
              </div>
              <p className="mt-5 text-[0.82rem] leading-relaxed text-ink/55">
                {t.education.note[locale]}
              </p>
            </div>

            <div className="mt-8 rounded-[1.3rem] border border-ink/12 bg-paper-warm p-6 md:p-7">
              <p className="mono text-[0.58rem] uppercase tracking-[0.16em] text-ink/40">
                {locale === "en" ? "Languages" : "اللغات"}
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-4 text-[0.85rem]">
                  <span className="font-semibold">{locale === "en" ? "Arabic" : "العربية"}</span>
                  <span className="text-ink/45">
                    {locale === "en" ? "Native" : "اللغة الأم"}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-ink/10">
                  <div className="h-full w-full rounded-full bg-emerald" />
                </div>
                <div className="flex items-center justify-between gap-4 text-[0.85rem]">
                  <span className="font-semibold">{locale === "en" ? "English" : "الإنجليزية"}</span>
                  <span className="text-ink/45">
                    {locale === "en" ? "Professional" : "احترافية"}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-ink/10">
                  <div className="h-full w-[82%] rounded-full bg-emerald" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow eyebrow-dot text-emerald">{t.awards.eyebrow[locale]}</span>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
              {t.awards.title[locale]}
            </h2>

            <div className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
              {[...featuredAwards, ...otherAwards].map((award) => {
                const Icon = awardIcon(award.kind);
                return (
                  <div key={award.title.en} className="flex items-start gap-4 py-4">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-ink text-lime">
                      <Icon className="size-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.85rem] font-bold leading-snug">
                        {award.title[locale]}
                      </p>
                      <p className="mt-1 text-[0.72rem] text-ink/45">
                        {award.org[locale]}
                      </p>
                    </div>
                    <span className="mono shrink-0 text-[0.58rem] text-ink/35">{award.year}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading eyebrow={t.skills.eyebrow[locale]} title={t.skills.title[locale]} />
          <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.title.en} className="border-t border-ink/15 pt-5">
                <h3 className="text-[0.88rem] font-extrabold">{group.title[locale]}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="tag text-ink/55">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="border-y border-ink/10 bg-paper-deep section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.credentials.eyebrow[locale]}
            title={t.credentials.title[locale]}
            intro={t.credentials.intro[locale]}
          />

          <div className="mt-12 grid gap-x-12 gap-y-0 sm:grid-cols-2">
            {credentials.map((credential) => (
              <div
                key={credential.title.en}
                className="flex items-start justify-between gap-4 border-b border-ink/12 py-4"
              >
                <div>
                  <p className="text-[0.85rem] font-bold leading-snug">
                    {credential.title[locale]}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-ink/45">{credential.issuer[locale]}</p>
                </div>
                <span className="mono shrink-0 text-[0.58rem] text-ink/35">
                  {credential.year}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h3 className="display text-[1.9rem]">
                {locale === "en" ? "Selected certificates." : "شهادات مختارة."}
              </h3>
              <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/35">
                {locale === "en" ? "Tap to enlarge" : "اضغط للتكبير"}
              </span>
            </div>
            <PhotoGallery
              photos={certificateGallery.map((item) => ({
                src: item.src,
                alt: item.alt[locale],
                width: item.width,
                height: item.height,
                caption: item.caption[locale],
              }))}
              layout="masonry"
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

      {/* CV CTA */}
      <section className="section-pad">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[1.6rem] bg-ink px-6 py-10 text-paper md:px-12 md:py-14">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="eyebrow eyebrow-dot text-lime">{ui.resume.eyebrow[locale]}</span>
                <h2 className="display mt-4 max-w-[16ch] text-[clamp(2.2rem,4.4vw,3.8rem)]">
                  {t.cv.title[locale]}
                </h2>
                <p className="mt-3 max-w-xl text-[0.9rem] text-paper/55">{t.cv.body[locale]}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={localePath(locale, "/resume")} className="btn btn-lime">
                  <PrintIcon className="size-4" />
                  {t.cv.button[locale]}
                </Link>
                <Link
                  href={localePath(locale, "/contact")}
                  className="btn btn-outline text-paper"
                >
                  {ui.common.getInTouch[locale]}
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
