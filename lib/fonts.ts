import localFont from "next/font/local";

export const instrument = localFont({
  src: [
    {
      path: "../app/fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const manrope = localFont({
  src: [
    {
      path: "../app/fonts/Manrope-Variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const jetbrains = localFont({
  src: [
    {
      path: "../app/fonts/JetBrainsMono-Variable.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["Consolas", "monospace"],
});

export const plexArabic = localFont({
  src: [
    { path: "../app/fonts/PlexArabic-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/PlexArabic-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/PlexArabic-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/PlexArabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-ar",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const amiri = localFont({
  src: [
    { path: "../app/fonts/Amiri-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/Amiri-700.woff2", weight: "700", style: "normal" },
    { path: "../app/fonts/Amiri-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-amiri-ar",
  display: "swap",
  fallback: ["Traditional Arabic", "Times New Roman", "serif"],
});

