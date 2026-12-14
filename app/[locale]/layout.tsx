import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { amiri, instrument, jetbrains, manrope, plexArabic } from "@/lib/fonts";
import { isLocale, locales, site, ui } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#f3efe5",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const metadata = buildMetadata({ locale });
  return {
    ...metadata,
    title: {
      default: ui.meta.title[locale],
      template: `%s — ${site.fullName[locale]}`,
    },
    authors: [{ name: site.fullName[locale], url: site.github }],
    creator: site.fullName[locale],
    keywords:
      locale === "ar"
        ? ["بلال وليد", "ذكاء اصطناعي", "تعلم آلة", "Biber", "هندسة برمجيات", "مصر"]
        : [
            "Belal Walid",
            "AI engineer",
            "machine learning engineer",
            "Biber",
            "autonomous mobility",
            "NLP",
            "Egypt",
            "Suez Canal University",
          ],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;

  const fontVars = [
    instrument.variable,
    manrope.variable,
    jetbrains.variable,
    plexArabic.variable,
    amiri.variable,
  ].join(" ");

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={fontVars}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <div id="top" />
        <a href="#main" className="skip-link">
          {ui.nav.skip[locale]}
        </a>
        <Header
          locale={locale}
          labels={{
            work: ui.nav.work[locale],
            about: ui.nav.about[locale],
            leadership: ui.nav.leadership[locale],
            gallery: ui.nav.gallery[locale],
            contact: ui.nav.contact[locale],
            cta: ui.nav.cta[locale],
            menu: ui.nav.menu[locale],
            close: ui.nav.close[locale],
            language: ui.nav.language[locale],
            languageLabel: ui.nav.languageLabel[locale],
            available: ui.common.available[locale],
            brand: locale === "ar" ? "بلال وليد" : "Belal Walid",
            role: locale === "ar" ? "ذكاء اصطناعي وتعلّم آلة" : "AI & Machine Learning",
          }}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <div className="grain" aria-hidden />
        <Analytics />
      </body>
    </html>
  );
}
