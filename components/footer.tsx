import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localePath, site, ui } from "@/lib/i18n";
import { ArrowUp, ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const navItems = [
    { href: localePath(locale, "/work"), label: ui.nav.work[locale] },
    { href: localePath(locale, "/about"), label: ui.nav.about[locale] },
    { href: localePath(locale, "/leadership"), label: ui.nav.leadership[locale] },
    { href: localePath(locale, "/gallery"), label: ui.nav.gallery[locale] },
    { href: localePath(locale, "/contact"), label: ui.nav.contact[locale] },
    { href: localePath(locale, "/resume"), label: ui.resume.eyebrow[locale] },
  ];

  return (
    <footer className="no-print relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -right-40 top-0 size-[36rem] rounded-full bg-lime/8 blur-[120px]" />

      <div className="container-x relative">
        <div className="grid gap-12 border-b border-white/10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-24">
          <div>
            <span className="eyebrow eyebrow-dot text-lime">{ui.footer.tagline[locale]}</span>
            <p className="display mt-6 max-w-[14ch] text-[clamp(2.8rem,6vw,5.8rem)] text-paper">
              {locale === "en" ? (
                <>
                  Let’s build
                  <br />
                  <span className="italic text-lime">what lasts.</span>
                </>
              ) : (
                <>
                  لنبنِ ما
                  <br />
                  <span className="italic text-lime">يبقى.</span>
                </>
              )}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="btn btn-lime"
              >
                {ui.common.emailMe[locale]}
                <ArrowUpRight className="size-4" />
              </a>
              <Link href={localePath(locale, "/contact")} className="btn btn-outline text-paper">
                {ui.common.getInTouch[locale]}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h3 className="mono text-[0.6rem] uppercase tracking-[0.2em] text-lime/80">
                {ui.footer.nav[locale]}
              </h3>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-paper/62 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mono text-[0.6rem] uppercase tracking-[0.2em] text-lime/80">
                {ui.footer.elsewhere[locale]}
              </h3>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-paper/62 transition-colors hover:text-lime"
                  >
                    <GithubIcon className="size-3.5" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-paper/62 transition-colors hover:text-lime"
                  >
                    <LinkedinIcon className="size-3.5" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-paper/62 transition-colors hover:text-lime"
                  >
                    <MailIcon className="size-3.5" />
                    {ui.common.emailMe[locale]}
                  </a>
                </li>
                <li>
                  <a
                    href={site.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-paper/62 transition-colors hover:text-lime"
                  >
                    <ArrowUpRight className="size-3.5" />
                    {ui.common.publication[locale]}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-b border-white/10 py-7 text-[0.75rem] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.fullName[locale]}. {ui.footer.rights[locale]}
          </p>
          <p className="mono text-[0.62rem] uppercase tracking-[0.16em]">
            {ui.footer.credit[locale]}
          </p>
        </div>

        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
          <p
            className="display select-none text-[clamp(3.4rem,11vw,9rem)] leading-[0.8] text-paper/8"
            aria-hidden
          >
            {locale === "en" ? "BELAL WALID" : "بلال وليد"}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start pb-2 text-[0.72rem] font-bold text-paper/60 transition-colors hover:text-lime sm:self-auto"
          >
            {ui.footer.backTop[locale]}
            <span className="grid size-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-lime">
              <ArrowUp className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
