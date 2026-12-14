import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${
        tone === "dark" ? "text-paper" : "text-ink"
      } ${className}`}
    >
      <div className="max-w-3xl">
        {eyebrow ? (
          <span
            className={`eyebrow eyebrow-dot ${
              tone === "dark" ? "text-lime" : "text-emerald"
            }`}
          >
            {eyebrow}
          </span>
        ) : null}
        <h2 className="display mt-5 text-balance text-[clamp(2.4rem,5vw,4.5rem)]">
          {title}
        </h2>
        {intro ? (
          <p
            className={`mt-5 max-w-2xl text-pretty text-[0.98rem] leading-relaxed ${
              tone === "dark" ? "text-paper/60" : "text-ink/60"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 pb-14 pt-32 md:pb-20 md:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-lime/20 blur-[100px]" />
      <div className="container-x relative">
        <span className="eyebrow eyebrow-dot text-emerald">{eyebrow}</span>
        <div className="mt-7 grid gap-8 md:grid-cols-[1.35fr_0.65fr] md:items-end">
          <h1 className="display max-w-[16ch] text-balance text-[clamp(3rem,7.2vw,6.8rem)]">
            {title}
          </h1>
          <div className="max-w-md md:pb-2">
            <p className="text-pretty text-[1rem] leading-relaxed text-ink/64 md:text-[1.06rem]">
              {intro}
            </p>
            {aside}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
