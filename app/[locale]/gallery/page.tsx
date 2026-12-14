import type { Metadata } from "next";
import { PageHero } from "@/components/section-heading";
import { PhotoGallery } from "@/components/photo-gallery";
import type { Locale } from "@/lib/i18n";
import { isLocale, site, ui } from "@/lib/i18n";
import { gallery } from "@/lib/site";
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
    title: locale === "en" ? "Gallery — Field notes" : "المعرض — ملاحظات ميدانية",
    description: ui.gallery.hero.intro[locale],
    path: "/gallery",
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const t = ui.gallery;

  const groups = [
    {
      key: "conferences" as const,
      label: t.groups.conferences[locale],
      eyebrow: "01",
    },
    { key: "leadership" as const, label: t.groups.leadership[locale], eyebrow: "02" },
    { key: "teaching" as const, label: t.groups.teaching[locale], eyebrow: "03" },
  ];

  const labels = {
    close: ui.common.close[locale],
    prev: ui.common.prev[locale],
    next: ui.common.next[locale],
    photo: ui.common.photo[locale],
  };

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow[locale]}
        title={
          locale === "en" ? (
            <>
              Receipts from the <span className="italic text-emerald">field.</span>
            </>
          ) : (
            <>
              إيصالات من <span className="italic text-emerald">الميدان.</span>
            </>
          )
        }
        intro={t.hero.intro[locale]}
        aside={
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/12 pt-4 text-[0.72rem] text-ink/45">
            <span>
              <span className="mono text-ink">{String(gallery.length).padStart(2, "0")}</span>{" "}
              {locale === "en" ? "photographs" : "صورة"}
            </span>
            <span className="h-3 w-px bg-ink/15" />
            <span>{locale === "en" ? "3 chapters" : "٣ فصول"}</span>
            <span className="h-3 w-px bg-ink/15" />
            <span dir="ltr">2023 — 2026</span>
          </div>
        }
      />

      <section className="section-pad">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.key}
                href={`#${group.key}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/12 px-4 py-2 text-[0.75rem] font-semibold text-ink/60 transition-colors hover:border-ink/35 hover:text-ink"
              >
                <span className="mono text-[0.55rem] text-emerald">{group.eyebrow}</span>
                {group.label}
                <span className="mono text-[0.55rem] text-ink/30">
                  {gallery.filter((item) => item.group === group.key).length}
                </span>
              </a>
            ))}
          </div>

          <div className="space-y-20">
            {groups.map((group) => {
              const photos = gallery
                .filter((item) => item.group === group.key)
                .map((item) => ({
                  src: item.src,
                  alt: item.alt[locale],
                  width: item.width,
                  height: item.height,
                  caption: item.caption?.[locale],
                }));

              return (
                <section key={group.key} id={group.key} className="scroll-mt-28">
                  <div className="flex items-end justify-between gap-4 border-b border-ink/12 pb-4">
                    <div className="flex items-baseline gap-4">
                      <span className="mono text-[0.62rem] text-emerald">{group.eyebrow}</span>
                      <h2 className="display text-[clamp(2rem,4vw,3.1rem)]">{group.label}</h2>
                    </div>
                    <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/35">
                      {photos.length} {locale === "en" ? "images" : "صور"}
                    </span>
                  </div>
                  <div className="mt-7">
                    <PhotoGallery photos={photos} labels={labels} layout="masonry" />
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-ink/12 pt-6">
            <p className="text-[0.78rem] text-ink/45">{t.note[locale]}</p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
