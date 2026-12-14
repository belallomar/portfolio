import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/section-heading";
import { ContactForm, CopyEmail } from "@/components/contact-form";
import {
  ArrowUpRight,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { isLocale, localePath, site, ui } from "@/lib/i18n";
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
    title: locale === "en" ? "Contact — Let’s build" : "تواصل — لنبنِ معاً",
    description: ui.contact.hero.intro[locale],
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.contact;

  const reasons =
    locale === "en"
      ? [
          {
            title: "AI / ML roles",
            body: "Applied research, computer vision, NLP, or product teams where models meet users.",
          },
          {
            title: "Research collaborations",
            body: "Autonomous mobility, fleet learning, or clinical ML with a real deployment path.",
          },
          {
            title: "A hard product problem",
            body: "A prototype that needs to become a system — or a system that needs to become honest.",
          },
        ]
      : [
          {
            title: "أدوار الذكاء الاصطناعي",
            body: "بحث تطبيقي أو رؤية حاسوبية أو معالجة لغة أو فرق منتجات حيث تلتقي النماذج بالمستخدمين.",
          },
          {
            title: "تعاون بحثي",
            body: "التنقل الذاتي أو تعلّم الأساطيل أو الذكاء الاصطناعي السريري بمسار نشر حقيقي.",
          },
          {
            title: "مشكلة منتج صعبة",
            body: "نموذج أولي يحتاج أن يصبح نظاماً — أو نظام يحتاج أن يصبح صادقاً.",
          },
        ];

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow[locale]}
        title={
          locale === "en" ? (
            <>
              Let’s make the next system{" "}
              <span className="italic text-emerald">real.</span>
            </>
          ) : (
            <>
              لنجعل النظام القادم <span className="italic text-emerald">واقعاً.</span>
            </>
          )
        }
        intro={t.hero.intro[locale]}
        aside={
          <p className="mt-6 inline-flex items-center gap-2 border-t border-ink/12 pt-4 text-[0.72rem] font-semibold text-ink/50">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald" />
            </span>
            {site.availability[locale]}
          </p>
        }
      />

      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <span className="eyebrow eyebrow-dot text-emerald">{t.details.email[locale]}</span>
            <a
              href={`mailto:${site.email}`}
              className="email-address mt-4 block break-words text-[clamp(1.4rem,2.5vw,2.3rem)] leading-tight text-ink transition-colors hover:text-emerald"
              dir="ltr"
            >
              {site.email}
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-ink">
                <MailIcon className="size-4" />
                {ui.common.emailMe[locale]}
              </a>
              <CopyEmail
                email={site.email}
                label={ui.common.copyEmail[locale]}
                copiedLabel={ui.common.copied[locale]}
              />
            </div>

            <dl className="mt-10 space-y-5 border-t border-ink/12 pt-6">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-emerald" />
                <div>
                  <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                    {t.details.location[locale]}
                  </dt>
                  <dd className="mt-1 text-[0.85rem] font-semibold">
                    {site.location[locale]} — {locale === "en" ? "open to relocation" : "متاح للانتقال"}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-emerald" />
                <div>
                  <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                    {t.details.availability[locale]}
                  </dt>
                  <dd className="mt-1 text-[0.85rem] font-semibold">{site.availability[locale]}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 flex size-4 shrink-0 items-center justify-center">
                  <span className="size-1.5 rounded-full bg-emerald/50" />
                </span>
                <div>
                  <dt className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                    {locale === "en" ? "Response time" : "وقت الرد"}
                  </dt>
                  <dd className="mt-1 text-[0.82rem] text-ink/55">{t.details.response[locale]}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-9 border-t border-ink/12 pt-6">
              <p className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                {t.social[locale]}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/12 px-3.5 py-2 text-[0.7rem] font-bold transition-colors hover:border-ink/35 hover:bg-paper-warm"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub
                  <ArrowUpRight className="size-3" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/12 px-3.5 py-2 text-[0.7rem] font-bold transition-colors hover:border-ink/35 hover:bg-paper-warm"
                >
                  <LinkedinIcon className="size-3.5" />
                  LinkedIn
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>

            <div className="mt-9 rounded-[1.2rem] border border-ink/10 bg-paper-deep p-5">
              <p className="mono text-[0.55rem] uppercase tracking-[0.14em] text-ink/35">
                {locale === "en" ? "Good reasons to write" : "أسباب وجيهة للكتابة"}
              </p>
              <div className="mt-4 space-y-4">
                {reasons.map((reason, i) => (
                  <div key={reason.title} className="flex items-start gap-3">
                    <span className="mono mt-0.5 text-[0.58rem] text-emerald">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-[0.8rem] font-bold">{reason.title}</p>
                      <p className="mt-0.5 text-[0.72rem] leading-snug text-ink/50">
                        {reason.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 rounded-[1.8rem] border border-ink/10" />
            <div className="relative rounded-[1.5rem] border border-ink/12 bg-paper-warm p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <span className="eyebrow eyebrow-dot text-emerald">
                    {locale === "en" ? "Start a conversation" : "ابدأ محادثة"}
                  </span>
                  <p className="mt-2 text-[0.76rem] text-ink/45">
                    {locale === "en"
                      ? "Fill this in and your email app opens with a draft."
                      : "املأ هذا وسيفتح تطبيق بريدك مسودة جاهزة."}
                  </p>
                </div>
                <MailIcon className="size-6 text-ink/20" />
              </div>

              <div className="mt-6">
                <ContactForm
                  email={site.email}
                  labels={{
                    name: t.form.name[locale],
                    email: t.form.email[locale],
                    subject: t.form.subject[locale],
                    message: t.form.message[locale],
                    send: t.form.send[locale],
                    note: t.form.note[locale],
                    opened: t.form.opened[locale],
                    placeholderSubject: t.form.placeholderSubject[locale],
                    placeholderMessage: t.form.placeholderMessage[locale],
                  }}
                />
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.2rem] bg-ink px-5 py-5 text-paper">
              <div>
                <p className="mono text-[0.55rem] uppercase tracking-[0.14em] text-lime/70">
                  {locale === "en" ? "Prefer a one-pager?" : "تفضّل صفحة واحدة؟"}
                </p>
                <p className="mt-1 text-[0.8rem] font-semibold">
                  {locale === "en" ? "The résumé is print-ready." : "السيرة جاهزة للطباعة."}
                </p>
              </div>
              <Link href={localePath(locale, "/resume")} className="btn btn-lime">
                {ui.about.cv.button[locale]}
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
