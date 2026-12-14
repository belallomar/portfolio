"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CloseIcon, SparkIcon } from "./icons";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type Labels = {
  close: string;
  prev: string;
  next: string;
  photo: string;
};

export function PhotoGallery({
  photos,
  labels,
  layout = "grid",
  priority = false,
}: {
  photos: Photo[];
  labels: Labels;
  layout?: "grid" | "masonry" | "carousel";
  priority?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const open = (nextIndex: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setIndex(nextIndex);
  };

  const close = useCallback(() => {
    setIndex(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  const step = useCallback(
    (direction: number) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + direction + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  if (photos.length === 0) return null;
  const active = index !== null ? photos[index] : null;

  const buttonClass =
    "group relative block w-full overflow-hidden rounded-[1rem] bg-paper-deep text-start focus-visible:outline-offset-4";

  return (
    <>
      {layout === "masonry" ? (
        <div className="columns-2 gap-3.5 md:columns-3 [&>*]:mb-3.5">
          {photos.map((photo, i) => (
            <button
              key={photo.src + i}
              type="button"
              className={buttonClass}
              onClick={(event) => open(i, event.currentTarget)}
              aria-label={`${labels.photo}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority={priority && i < 4}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {photo.caption ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/75 to-transparent p-3 pt-8 text-[0.68rem] font-medium text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.caption}
                </span>
              ) : null}
              <span className="pointer-events-none absolute end-2.5 top-2.5 grid size-7 place-items-center rounded-full bg-paper/85 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <SparkIcon className="size-3.5" />
              </span>
            </button>
          ))}
        </div>
      ) : layout === "carousel" ? (
        <div className="-mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {photos.map((photo, i) => (
            <button
              key={photo.src + i}
              type="button"
              className={`${buttonClass} w-[78%] shrink-0 snap-start sm:w-[42%]`}
              onClick={(event) => open(i, event.currentTarget)}
              aria-label={`${labels.photo}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 78vw, 42vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {photos.map((photo, i) => (
            <button
              key={photo.src + i}
              type="button"
              className={buttonClass}
              onClick={(event) => open(i, event.currentTarget)}
              aria-label={`${labels.photo}: ${photo.alt}`}
            >
              <span
                className="relative block"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={priority && i < 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </span>
              {photo.caption ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-12 text-[0.72rem] font-medium text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {photo.caption}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      )}

      <div
        className={`fixed inset-0 z-[90] flex flex-col bg-ink/97 text-paper backdrop-blur-xl transition-[opacity,visibility] duration-300 ${
          isOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={active?.alt ?? labels.photo}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
          <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-paper/50">
            {index !== null ? String(index + 1).padStart(2, "0") : "01"} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-lime hover:text-ink"
            aria-label={labels.close}
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
          {active ? (
            <div className="relative max-h-full w-full max-w-6xl">
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="100vw"
                className="mx-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => step(-1)}
            className="absolute start-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/55 backdrop-blur transition-colors hover:bg-lime hover:text-ink sm:start-6"
            aria-label={labels.prev}
          >
            <ArrowLeft className="size-5 flip-rtl" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="absolute end-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/55 backdrop-blur transition-colors hover:bg-lime hover:text-ink sm:end-6"
            aria-label={labels.next}
          >
            <ArrowRight className="size-5 flip-rtl" />
          </button>
        </div>

        <div className="border-t border-white/10 px-5 py-4 sm:px-8">
          <p className="mx-auto max-w-3xl text-center text-[0.82rem] leading-relaxed text-paper/60">
            {active?.caption ?? active?.alt}
          </p>
        </div>
      </div>
    </>
  );
}
