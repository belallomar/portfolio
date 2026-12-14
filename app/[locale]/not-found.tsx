import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { site, ui } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 md:pt-48 md:pb-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[30rem] -translate-x-1/2 rounded-full bg-lime/20 blur-[120px]" />
      <div className="container-x relative text-center">
        <p className="display text-[clamp(6rem,20vw,14rem)] leading-[0.8] text-ink/10">404</p>
        <span className="eyebrow eyebrow-dot mt-4 text-emerald">
          This page is still in the lab · هذه الصفحة ما زالت في المختبر
        </span>
        <h1 className="display mx-auto mt-6 max-w-[18ch] text-balance text-[clamp(2.6rem,6vw,4.8rem)]">
          Wrong turn. <span className="italic text-emerald">Right curiosity.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-[0.95rem] leading-relaxed text-ink/55">
          The page you were looking for does not exist. Try the work, the story, or just say hello.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/en/work" className="btn btn-ink">
            {ui.common.exploreWork.en}
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/ar/work" className="btn btn-outline">
            {ui.common.exploreWork.ar}
            <ArrowRight className="size-4 flip-rtl" />
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn-outline">
            {ui.common.emailMe.en}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
