import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookIcon,
  MailIcon,
  MapPinIcon,
  SparkIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  return buildMetadata({ locale });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.home;
  const biber = projects.find((project) => project.slug === "biber")!;
  const featured = projects.filter(
    (project) => project.featured && project.slug !== "biber",
  );

  const marquee = [
    locale === "en" ? "Autonomous mobility" : "التنقل الذاتي",
    locale === "en" ? "Applied machine learning" : "تعلّم الآلة التطبيقي",
    locale === "en" ? "Digital twins" : "التوائم الرقمية",
    locale === "en" ? "NLP & language" : "معالجة اللغة",
    locale === "en" ? "Reinforcement learning" : "التعلّم المعزز",
    locale === "en" ? "Community building" : "بناء المجتمعات",
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-10 pt-32 md:pb-12 md:pt-40 xl:pt-44">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-35" />
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.14fr_0.86fr] lg:gap-16">
            <div>
              <span className="enter enter-1 eyebrow eyebrow-dot text-emerald">
                {t.hero.eyebrow[locale]}
              </span>

              <h1 className="display enter enter-1 mt-7 max-w-[15ch] text-balance text-[clamp(3.2rem,7.4vw,7.1rem)]">
                {locale === "en" ? (
                  <>
                    I build systems that{" "}
                    <span className="italic text-emerald">think</span>,{" "}
                    <span className="italic">move</span>, and connect.
                  </>
                ) : (
                  <>
                    أبني أنظمةً <span className="italic text-emerald">تفكّر</span>،{" "}
                    <span className="italic">تتحرّك</span>، وتتواصل.
                  </>
                )}
              </h1>

              <p className="enter enter-2 mt-7 max-w-xl text-pretty text-[1rem] leading-relaxed text-ink/66 md:text-[1.08rem]">
                {t.hero.intro[locale]}
              </p>

              <div className="enter enter-3 mt-9 flex flex-wrap items-center gap-3">
                <Link href={localePath(locale, "/work")} className="btn btn-ink">
                  {ui.common.exploreWork[locale]}
                  <ArrowRight className="size-4 flip-rtl" />
                </Link>
                <Link href={localePath(locale, "/about")} className="btn btn-outline">
                  {ui.common.readStory[locale]}
                </Link>
              </div>

              <div className="enter enter-4 mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink/10 pt-5 text-[0.76rem] text-ink/55">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald" />
                  </span>
                  {t.hero.availability[locale]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="size-3.5" />
                  {site.location[locale]}
                </span>
              </div>
            </div>

            <div className="enter enter-fade relative mx-auto w-full max-w-[30rem] lg:ml-auto lg:mr-0">
              <div className="absolute -inset-4 -z-10 rounded-t-full rounded-b-[2.6rem] border border-ink/10" />
              <div className="absolute -bottom-6 -left-5 -z-10 size-36 rounded-full bg-lime/70 blur-2xl" />

              <div className="arch relative aspect-[4/5] overflow-hidden border border-ink/10 bg-paper-deep">
                <Image
                  src="/images/portrait/hero.webp"
                  alt={t.hero.imageAlt[locale]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover object-[center_32%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <span className="rounded-full bg-paper/92 px-3.5 py-2 text-[0.68rem] font-bold text-ink backdrop-blur-md">
                    {t.hero.badge[locale]}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-ink/82 px-3.5 py-2 text-[0.68rem] font-bold text-paper backdrop-blur-md">
                    <TrophyIcon className="size-3.5 text-lime" />
                    {t.hero.badgeTwo[locale]}
                  </span>
                </div>
              </div>

              <div className="float-slow absolute -left-4 top-[18%] hidden rotate-[-4deg] rounded-xl border border-ink/10 bg-paper-warm px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(11,20,17,0.55)] sm:block">
                <p className="mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">
                  {locale === "en" ? "Currently" : "حالياً"}
                </p>
                <p className="mt-1 text-[0.72rem] font-extrabold">
                  {locale === "en" ? "Founder, Biber" : "مؤسس Biber"}
                </p>
              </div>

              <div className="float-slower absolute -right-3 top-[62%] hidden rotate-[3deg] rounded-xl border border-ink/10 bg-paper-warm px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(11,20,17,0.55)] sm:block">
                <p className="mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">
                  {locale === "en" ? "Publication" : "منشور"}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[0.72rem] font-extrabold">
                  <BookIcon className="size-3.5 text-emerald" />
                  {locale === "en" ? "JCC, 2025" : "JCC، ٢٠٢٥"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-y-8 border-t border-ink/12 pt-8 md:mt-20 md:grid-cols-4 md:gap-x-8">
            {t.stats.map((stat, i) => (
              <div
                key={stat.value}
                className={`md:px-6 ${
                  i > 0 ? "md:border-s md:border-ink/12" : ""
                } ${i % 2 === 1 ? "border-s border-ink/12 ps-5 md:ps-6" : ""}`}
              >
                <p
                  dir="ltr"
                  className="mono text-[clamp(1.7rem,3vw,2.35rem)] leading-none tracking-[-0.04em]"
                >
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[22ch] text-[0.72rem] leading-snug text-ink/50">
                  {locale === "en" ? stat.en : stat.ar}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <span className="mono inline-flex items-center gap-2 text-[0.56rem] uppercase tracking-[0.2em] text-ink/35">
              {t.hero.scroll[locale]}
              <ArrowDown className="size-3.5 animate-bounce" />
            </span>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee border-y border-ink/10 bg-ink py-4 text-paper" aria-hidden>
        <div className="marquee-track items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marquee.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="display px-6 text-[1.65rem] text-paper/80 md:text-[2rem]">
                    {item}
                  </span>
                  <SparkIcon className="size-3.5 text-lime" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Manifesto */}
      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-dots text-emerald/30 opacity-40" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
          <div className="lg:pt-3">
            <span className="eyebrow eyebrow-dot text-emerald">{t.manifesto.eyebrow[locale]}</span>
            <div className="relative mt-8 hidden aspect-[4/5] max-w-[13rem] overflow-hidden rounded-[1.2rem] lg:block">
              <Image
                src="/images/portrait/presenting.webp"
                alt={
                  locale === "en"
                    ? "Belal presenting his research at a conference"
                    : "بلال يقدّم بحثه في مؤتمر"
                }
                width={900}
                height={1350}
                sizes="220px"
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
            </div>
          </div>
          <div>
            <h2 className="display reveal max-w-[20ch] text-balance text-[clamp(2.5rem,5.4vw,4.9rem)]">
              {t.manifesto.title[locale]}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
              <p className="prose-editorial max-w-xl text-pretty">{t.manifesto.body[locale]}</p>
              <div className="border-t border-ink/12 pt-5 md:border-s md:border-t-0 md:ps-8 md:pt-0">
                <p className="mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                  {locale === "en" ? "Currently" : "حالياً"}
                </p>
                <p className="mt-2 text-sm font-bold leading-relaxed">
                  {locale === "en"
                    ? "B.Sc. Computer Science, Suez Canal University — 2025"
                    : "بكالوريوس علوم الحاسب، جامعة قناة السويس — ٢٠٢٥"}
                </p>
                <Link
                  href={localePath(locale, "/about")}
                  className="link-line mt-5 text-[0.8rem] font-bold text-emerald"
                >
                  {ui.common.readStory[locale]}
                  <ArrowRight className="size-3.5 flip-rtl" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biber flagship */}
      <section className="dark-section relative overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="pointer-events-none absolute -left-40 top-1/4 size-[40rem] rounded-full bg-emerald/25 blur-[130px]" />
        <div className="container-x relative section-pad">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex flex-col justify-center">
              <span className="eyebrow eyebrow-dot text-lime">{t.biber.eyebrow[locale]}</span>
              <h2 className="display mt-6 max-w-[13ch] text-balance text-[clamp(2.7rem,5.6vw,5.2rem)]">
                {locale === "en" ? (
                  <>
                    A bike with a brain.
                    <br />
                    <span className="italic text-lime">A fleet with a mind.</span>
                  </>
                ) : (
                  <>
                    دراجة <span className="italic text-lime">بعقل.</span>
                    <br />
                    وأسطول بوعي.
                  </>
                )}
              </h2>
              <p className="mt-6 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-paper/60">
                {t.biber.body[locale]}
              </p>

              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {t.biber.capabilities.map((capability, i) => (
                  <li key={capability.en} className="flex items-start gap-4 py-3.5">
                    <span className="mono pt-0.5 text-[0.6rem] text-lime/70">
                      0{i + 1}
                    </span>
                    <span className="text-[0.86rem] leading-snug text-paper/75">
                      {locale === "en" ? capability.en : capability.ar}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link href={localePath(locale, "/work/biber")} className="btn btn-lime">
                  {t.biber.cta[locale]}
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.4rem] border border-white/12 bg-ink-soft p-2">
                <Image
                  src="/images/projects/biber/hive-mind-ui.webp"
                  alt={
                    locale === "en"
                      ? "Biber hive-mind simulation dashboard showing fleet service, stations, and learned demand"
                      : "لوحة محاكاة العقل الجماعي في Biber تعرض خدمة الأسطول والمحطات والطلب المتعلّم"
                  }
                  width={1600}
                  height={704}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="h-auto w-full rounded-[0.9rem]"
                />
                <div className="flex items-center justify-between gap-4 px-3 pb-1.5 pt-3">
                  <span className="mono text-[0.55rem] uppercase tracking-[0.18em] text-paper/40">
                    {locale === "en" ? "30-day fleet simulation" : "محاكاة أسطول ٣٠ يوماً"}
                  </span>
                  <span className="flex items-center gap-1.5 text-[0.62rem] font-bold text-lime">
                    <span className="size-1.5 rounded-full bg-lime" />
                    99.96%
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-[1.15fr_0.85fr] gap-4">
                <div className="relative overflow-hidden rounded-[1.2rem] border border-white/12">
                  <Image
                    src="/images/projects/biber/unity-sim.webp"
                    alt={
                      locale === "en"
                        ? "Unity digital twin of a city street with a Biber bike and route minimap"
                        : "توأم رقمي في Unity لشارع مدينة مع دراجة Biber وخريطة مسار"
                    }
                    width={1400}
                    height={787}
                    sizes="(max-width: 1024px) 60vw, 380px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-[1.2rem] border border-white/12 bg-white/[0.04] p-4">
                  <div>
                    <p className="mono text-[1.7rem] leading-none text-lime">150K</p>
                    <p className="mt-1 text-[0.62rem] leading-snug text-paper/50">
                      {locale === "en" ? "EGP research grant" : "جنيه منحة بحثية"}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="mono text-[0.58rem] uppercase tracking-[0.15em] text-paper/35">
                      {locale === "en" ? "Peer-reviewed" : "بحث محكّم"}
                    </p>
                    <a
                      href={site.paper}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[0.65rem] font-bold text-paper/75 hover:text-lime"
                    >
                      Journal of Computing & Communication
                      <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.selectedWork.eyebrow[locale]}
            title={t.selectedWork.title[locale]}
            intro={t.selectedWork.intro[locale]}
            action={
              <Link href={localePath(locale, "/work")} className="btn btn-outline">
                {ui.common.viewAllWork[locale]}
                <ArrowRight className="size-4 flip-rtl" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {featured.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                size={i === 0 ? "large" : "default"}
                priority={i === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative overflow-hidden border-y border-ink/10 bg-paper-deep">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-30" />
        <div className="container-x relative section-pad grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="absolute -inset-3 rounded-[2rem] border border-ink/10" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-paper">
              <Image
                src="/images/portrait/portrait-suit.webp"
                alt={
                  locale === "en"
                    ? "Portrait of Belal Walid in a suit at the 7th Annual Student Conference"
                    : "صورة بلال وليد بالبدلة في المؤتمر الطلابي السنوي السابع"
                }
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-[center_28%]"
              />
            </div>
            <div className="absolute -bottom-5 -right-4 rotate-[3deg] rounded-xl border border-ink/10 bg-paper-warm px-4 py-3 shadow-[0_20px_50px_-30px_rgba(11,20,17,0.7)]">
              <p className="display text-[1.7rem] leading-none text-emerald">2025</p>
              <p className="mono mt-1 text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                {locale === "en" ? "CS graduate" : "خريج علوم حاسب"}
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow eyebrow-dot text-emerald">{t.story.eyebrow[locale]}</span>
            <h2 className="display mt-5 max-w-[15ch] text-balance text-[clamp(2.5rem,5vw,4.4rem)]">
              {t.story.title[locale]}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-ink/64">
              {t.story.body[locale]}
            </p>
            <blockquote className="mt-8 border-s-2 border-emerald ps-5">
              <p className="display max-w-lg text-[1.5rem] leading-snug text-ink/85 md:text-[1.8rem]">
                “{t.story.quote[locale]}”
              </p>
            </blockquote>
            <Link
              href={localePath(locale, "/about")}
              className="link-line mt-8 text-[0.82rem] font-bold text-emerald"
            >
              {t.story.cta[locale]}
              <ArrowRight className="size-3.5 flip-rtl" />
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.leadership.eyebrow[locale]}
            title={t.leadership.title[locale]}
            intro={t.leadership.intro[locale]}
            action={
              <Link href={localePath(locale, "/leadership")} className="btn btn-outline">
                {t.leadership.cta[locale]}
                <ArrowRight className="size-4 flip-rtl" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                image: "/images/leadership/greenish-club.webp",
                alt:
                  locale === "en"
                    ? "Greenish student community members"
                    : "أعضاء مجتمع Greenish الطلابي",
                metric: "10 → 60+",
                label: locale === "en" ? "Greenish members" : "أعضاء Greenish",
                role: locale === "en" ? "Vice President" : "نائب الرئيس",
                icon: UsersIcon,
              },
              {
                image: "/images/leadership/microsoft-golden.webp",
                alt:
                  locale === "en"
                    ? "Microsoft Student Club golden members"
                    : "الأعضاء الذهبيون في نادي مايكروسوفت",
                metric: "400 → 150",
                label:
                  locale === "en" ? "applicants → curated members" : "متقدماً → عضو مختار",
                role:
                  locale === "en" ? "Co-founder & Technical Head" : "شريك مؤسس ورئيس تقني",
                icon: SparkIcon,
              },
              {
                image: "/images/leadership/ieee-group.webp",
                alt:
                  locale === "en"
                    ? "IEEE SCU student branch members"
                    : "أعضاء فرع IEEE بجامعة قناة السويس",
                metric: "1st",
                label:
                  locale === "en" ? "IEEE AI competition" : "مسابقة ذكاء اصطناعي IEEE",
                role: locale === "en" ? "AI Committee & Logistics" : "لجنة الذكاء الاصطناعي واللوجستيات",
                icon: TrophyIcon,
              },
            ].map((club) => (
              <Link
                key={club.role}
                href={localePath(locale, "/leadership")}
                className="group overflow-hidden rounded-[1.4rem] border border-ink/10 bg-paper-warm transition-all duration-500 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_30px_60px_-45px_rgba(11,20,17,0.6)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={club.image}
                    alt={club.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute start-3 top-3 grid size-8 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur">
                    <club.icon className="size-4" />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-end justify-between gap-3">
                    <p className="mono text-[1.5rem] leading-none" dir="ltr">
                      {club.metric}
                    </p>
                    <ArrowUpRight className="size-4 text-ink/35 transition-colors group-hover:text-emerald" />
                  </div>
                  <p className="mt-1.5 text-[0.68rem] text-ink/48">{club.label}</p>
                  <p className="mt-4 border-t border-ink/10 pt-3 text-[0.8rem] font-bold">
                    {club.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="relative overflow-hidden bg-emerald text-paper">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="container-x relative section-pad grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <span className="eyebrow eyebrow-dot text-lime">{t.credentials.eyebrow[locale]}</span>
            <h2 className="display mt-5 max-w-[16ch] text-balance text-[clamp(2.4rem,4.8vw,4.2rem)]">
              {t.credentials.title[locale]}
            </h2>
            <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-paper/65">
              {t.credentials.intro[locale]}
            </p>
            <Link href={localePath(locale, "/about#credentials")} className="btn btn-lime mt-8">
              {t.credentials.cta[locale]}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="relative mx-auto h-[21rem] w-full max-w-md sm:h-[24rem]">
            {[
              {
                src: "/images/certificates/cs50-iti.webp",
                alt:
                  locale === "en"
                    ? "CS50x certificate from Harvard and ITI"
                    : "شهادة CS50x من هارفارد ومعهد تكنولوجيا المعلومات",
                classes: "left-0 top-4 -rotate-6 group-hover:-rotate-8",
                width: 911,
                height: 1280,
              },
              {
                src: "/images/certificates/first-place-college.webp",
                alt:
                  locale === "en"
                    ? "First place certificate from the Faculty of Science"
                    : "شهادة المركز الأول من كلية العلوم",
                classes: "right-0 top-14 rotate-5 group-hover:rotate-7",
                width: 1280,
                height: 927,
              },
              {
                src: "/images/certificates/alx-founder.webp",
                alt:
                  locale === "en"
                    ? "ALX Founder Academy certificate"
                    : "شهادة أكاديمية المؤسسين ALX",
                classes: "left-1/2 bottom-0 -translate-x-1/2 rotate-1 group-hover:rotate-0",
                width: 1200,
                height: 675,
              },
            ].map((certificate) => (
              <div
                key={certificate.src}
                className={`group absolute w-[62%] overflow-hidden rounded-lg border border-white/25 bg-paper p-1.5 shadow-[0_28px_60px_-30px_rgba(0,0,0,0.55)] transition-transform duration-500 ${certificate.classes}`}
              >
                <Image
                  src={certificate.src}
                  alt={certificate.alt}
                  width={certificate.width}
                  height={certificate.height}
                  sizes="280px"
                  className="h-auto w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.gallery.eyebrow[locale]}
            title={t.gallery.title[locale]}
            action={
              <Link href={localePath(locale, "/gallery")} className="btn btn-outline">
                {t.gallery.cta[locale]}
                <ArrowRight className="size-4 flip-rtl" />
              </Link>
            }
          />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                src: "/images/portrait/dean-award.webp",
                alt:
                  locale === "en"
                    ? "Belal receiving his first-place certificate with the dean"
                    : "بلال يتسلم شهادة المركز الأول مع العميد",
                className: "aspect-[4/5] md:mt-10",
              },
              {
                src: "/images/gallery/team-3rd.webp",
                alt:
                  locale === "en"
                    ? "Biber team holding their third-place award"
                    : "فريق Biber يحمل جائزة المركز الثالث",
                className: "aspect-[4/5]",
              },
              {
                src: "/images/leadership/greenish-session.webp",
                alt:
                  locale === "en"
                    ? "Belal facilitating a Greenish session"
                    : "بلال ييسّر جلسة Greenish",
                className: "aspect-square md:mt-16",
              },
              {
                src: "/images/work/ischool-group-2.webp",
                alt:
                  locale === "en"
                    ? "iSchool students with Belal"
                    : "طلاب iSchool مع بلال",
                className: "aspect-square md:mt-6",
              },
            ].map((photo) => (
              <Link
                key={photo.src}
                href={localePath(locale, "/gallery")}
                className={`media-frame group block rounded-[1.1rem] ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative overflow-hidden bg-lime text-ink">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-30" />
        <div className="container-x relative section-pad">
          <span className="eyebrow eyebrow-dot text-ink/55">{t.contact.eyebrow[locale]}</span>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <h2 className="display max-w-[16ch] text-balance text-[clamp(2.9rem,6.4vw,6rem)]">
              {t.contact.title[locale]}
            </h2>
            <div>
              <p className="max-w-md text-[0.95rem] leading-relaxed text-ink/65">
                {t.contact.body[locale]}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`mailto:${site.email}`} className="btn btn-ink">
                  <MailIcon className="size-4" />
                  {ui.common.emailMe[locale]}
                </a>
                <Link
                  href={localePath(locale, "/contact")}
                  className="btn border border-ink/30 text-ink hover:bg-ink hover:text-paper"
                >
                  {t.contact.cta[locale]}
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
              <p className="mono mt-6 text-[0.6rem] uppercase tracking-[0.18em] text-ink/45">
                {site.email} · {site.location[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
