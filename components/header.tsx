"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { ArrowUpRight, CloseIcon, GlobeIcon, MenuIcon } from "./icons";

type HeaderLabels = {
  work: string;
  about: string;
  leadership: string;
  gallery: string;
  contact: string;
  cta: string;
  menu: string;
  close: string;
  language: string;
  languageLabel: string;
  available: string;
  brand: string;
  role: string;
};

type NavItem = { href: string; label: string; key: string };

function swapLocale(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  if (parts[1] === "en" || parts[1] === "ar") {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

export function Header({
  locale,
  labels,
}: {
  locale: Locale;
  labels: HeaderLabels;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other: Locale = locale === "en" ? "ar" : "en";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const nav: NavItem[] = [
    { key: "work", href: localePath(locale, "/work"), label: labels.work },
    { key: "about", href: localePath(locale, "/about"), label: labels.about },
    {
      key: "leadership",
      href: localePath(locale, "/leadership"),
      label: labels.leadership,
    },
    { key: "gallery", href: localePath(locale, "/gallery"), label: labels.gallery },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-50">
        <div className="border-b border-ink/10 bg-paper/82 backdrop-blur-xl">
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 md:h-[4.9rem]">
            <Link
              href={localePath(locale)}
              className="group flex items-center gap-3"
              aria-label={`${labels.brand} — ${labels.role}`}
            >
              <span className="relative grid size-10 place-items-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-emerald">
                <span className="display text-[1.6rem] italic leading-none text-lime">B</span>
                <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-paper bg-lime" />
              </span>
              <span className="flex flex-col gap-[3px] leading-none">
                <span className="text-[0.98rem] font-extrabold tracking-[-0.02em]">
                  {labels.brand}
                </span>
                <span className="mono whitespace-nowrap text-[0.55rem] uppercase tracking-[0.22em] text-muted">
                  {labels.role}
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {nav.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`group relative rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors ${
                    isActive(item.href)
                      ? "text-ink"
                      : "text-ink/62 hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 -bottom-px h-px bg-ink transition-transform duration-300 ${
                      isActive(item.href)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <Link
                href={swapLocale(pathname, other)}
                hrefLang={other}
                lang={other}
                aria-label={labels.languageLabel}
                className="hidden items-center gap-1.5 rounded-full border border-ink/12 px-3.5 py-2 text-[0.72rem] font-bold transition-colors hover:border-ink/35 hover:bg-paper-warm sm:flex"
              >
                <GlobeIcon className="size-3.5" />
                {labels.language}
              </Link>

              <span className="hidden md:block">
                <Link
                  href={localePath(locale, "/contact")}
                  className="btn btn-ink text-[0.78rem]"
                >
                  {labels.cta}
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </span>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="grid size-11 place-items-center rounded-full border border-ink/12 transition-colors hover:border-ink/35 hover:bg-paper-warm lg:hidden"
                aria-label={labels.menu}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <MenuIcon className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[70] bg-ink text-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          open
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="grain-dark pointer-events-none absolute inset-0 opacity-[0.06]" />
        <div className="relative flex h-full flex-col">
          <div className="container-x flex h-[4.5rem] items-center justify-between border-b border-white/10 md:h-[4.9rem]">
            <Link
              href={localePath(locale)}
              className="flex items-center gap-3"
              onClick={() => setOpen(false)}
            >
              <span className="grid size-10 place-items-center rounded-full bg-lime">
                <span className="display text-[1.6rem] italic leading-none text-ink">B</span>
              </span>
              <span className="text-[0.95rem] font-extrabold tracking-[-0.02em]">
                {labels.brand}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
              aria-label={labels.close}
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <nav
            className="container-x flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-10"
            aria-label="Mobile"
          >
            {[...nav, { key: "contact", href: localePath(locale, "/contact"), label: labels.contact }].map(
              (item, index) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-white/10 py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="mono text-[0.62rem] text-lime/70">
                      0{index + 1}
                    </span>
                    <span className="display text-[2.4rem] leading-none transition-colors group-hover:text-lime sm:text-[3rem]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime" />
                </Link>
              ),
            )}
          </nav>

          <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6">
            <span className="flex items-center gap-2 text-[0.72rem] font-semibold text-lime">
              <span className="size-1.5 rounded-full bg-lime" />
              {labels.available}
            </span>
            <Link
              href={swapLocale(pathname, other)}
              hrefLang={other}
              lang={other}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[0.75rem] font-bold transition-colors hover:border-lime hover:text-lime"
              aria-label={labels.languageLabel}
            >
              <GlobeIcon className="size-4" />
              {labels.language}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
