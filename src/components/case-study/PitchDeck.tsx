"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { ProjectImage } from "@/lib/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Slide-by-slide viewer for a presentation deck (Embla, one slide per view).
 * Drag / swipe, prev/next buttons, ←/→ while focus is inside, counter + caption of the current slide.
 * Images lazy-load as they come near the viewport, so only the first slides load up front.
 */
export function PitchDeck({
  slides,
  label,
  start = 0,
  aspect = "16 / 9",
}: {
  slides: ProjectImage[];
  label: string;
  /** 0-based */ start?: number;
  /** CSS aspect-ratio shared by every slide. */
  aspect?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    duration: reduceMotion ? 10 : 24,
    startIndex: start,
  });
  const [current, setCurrent] = useState(start);

  const sync = useCallback((api: EmblaCarouselType) => {
    setCurrent(api.selectedScrollSnap());
    // A video keeps playing off-screen otherwise.
    api
      .rootNode()
      .querySelectorAll("video")
      .forEach((v) => v.pause());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const total = slides.length;
  const btn =
    "flex size-11 shrink-0 items-center justify-center rounded-full border border-fg/20 text-fg transition-colors hover:border-violet hover:text-lavender disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-fg/20 disabled:hover:text-fg";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      // Cap the width so slide + controls fit in one screen on short displays.
      className="mx-auto w-full"
      style={{ maxWidth: `calc(42svh * (${aspect}))` }}
    >
      {/* Focusable so ←/→ work without first tabbing to a button */}
      <div
        ref={emblaRef}
        tabIndex={0}
        className="cursor-grab overflow-hidden border border-line bg-surface active:cursor-grabbing"
      >
        <div className="flex touch-pan-y touch-pinch-zoom">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${total}`}
              aria-hidden={i !== current ? true : undefined}
              style={{ aspectRatio: aspect }}
              className="relative min-w-0 shrink-0 grow-0 basis-full"
            >
              {slide.video ? (
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={slide.src}
                  aria-label={slide.alt}
                  className="absolute inset-0 size-full bg-bg object-contain"
                >
                  <source src={slide.video} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1440px) 1344px, 100vw"
                  priority={i === start}
                  className="object-contain"
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4 md:gap-6">
        <p
          className="label shrink-0 tabular-nums"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="text-fg">{pad(current + 1)}</span> / {pad(total)}
        </p>
        <p
          className="min-w-0 flex-1 truncate text-sm text-muted"
          aria-hidden="true"
        >
          {slides[current]?.caption}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={current === 0}
            aria-label="Previous slide"
            className={btn}
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={current === total - 1}
            aria-label="Next slide"
            className={btn}
          >
            <ArrowRight
              aria-hidden="true"
              className="size-4"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="relative mt-4 h-px bg-fg/15">
        <span
          className="absolute inset-y-0 left-0 bg-violet transition-[width] duration-300"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
