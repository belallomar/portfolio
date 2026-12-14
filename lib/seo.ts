import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { site, ui } from "./i18n";

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export function buildMetadata({
  locale,
  title,
  description,
  path = "",
  image,
}: {
  locale: Locale;
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const pageTitle =
    title ?? ui.meta.title[locale];
  const pageDescription = description ?? ui.meta.description[locale];
  const cleanPath = path === "/" ? "" : path;
  const url = `/${locale}${cleanPath}`;
  const imageUrl = image ?? "/og.jpg";

  return {
    metadataBase: new URL(siteUrl),
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `/en${cleanPath}`,
        ar: `/ar${cleanPath}`,
        "x-default": `/en${cleanPath}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: `${site.fullName[locale]} — Portfolio`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      title: pageTitle,
      description: pageDescription,
      url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${site.fullName[locale]} — ${site.role[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
  };
}
