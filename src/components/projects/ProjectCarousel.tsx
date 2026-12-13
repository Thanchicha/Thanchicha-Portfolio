"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ProjectCard, pad } from "./ProjectCard";

const slideWidths: Record<Project["tier"], string> = {
  1: "basis-[88%] sm:basis-[80%] lg:basis-[66%]",
  2: "basis-[84%] sm:basis-[56%] lg:basis-[34%]",
  3: "basis-[74%] sm:basis-[42%] lg:basis-[24%]",
};

interface ProjectCarouselProps {
  projects: Project[];
  label: string;
  locale?: Locale;
}

/**
 * Horizontal, draggable project carousel (Embla).
 * - Drag / swipe, prev/next buttons, ←/→ keys while focus is inside.
 * - Tabbing to an off-screen card scrolls it into view (Embla watchFocus).
 * - Counter + progress bar show there are more projects.
 */
export function ProjectCarousel({ projects, label, locale = "en" }: ProjectCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    duration: reduceMotion ? 10 : 28,
  });

  const [current, setCurrent] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const sync = useCallback((api: EmblaCarouselType) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
    const inView = api.slidesInView();
    setCurrent(inView.length ? Math.min(...inView) : api.selectedScrollSnap());
  }, []);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    // Initial read happens in a frame callback (not synchronously in the effect body).
    const frame = requestAnimationFrame(() => {
      sync(emblaApi);
      onScroll(emblaApi);
    });
    emblaApi.on("select", sync).on("reInit", sync).on("slidesInView", sync).on("scroll", onScroll).on("reInit", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      emblaApi.off("select", sync).off("reInit", sync).off("slidesInView", sync).off("scroll", onScroll).off("reInit", onScroll);
    };
  }, [emblaApi, sync, onScroll]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    }
  };

  const total = projects.length;
  const atEnd = !canNext;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      {/* Viewport bleeds into the right gutter so the next card visibly peeks */}
      <div ref={emblaRef} className="-mr-[var(--gutter)] cursor-grab overflow-hidden active:cursor-grabbing">
        <div className="flex touch-pan-y touch-pinch-zoom gap-4 pr-[var(--gutter)] md:gap-6">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              className={`min-w-0 shrink-0 grow-0 ${slideWidths[project.tier]}`}
            >
              <ProjectCard project={project} index={i} locale={locale} />
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center gap-6">
        <p className="label shrink-0 tabular-nums" aria-live="polite">
          <span className="text-fg">{pad(current + 1)}</span> / {pad(total)}
        </p>
        <div aria-hidden="true" className="relative h-px flex-1 bg-fg/15">
          <span
            className="absolute inset-y-0 left-0 bg-violet transition-[width] duration-150"
            style={{ width: `${Math.max(progress, 0.04) * 100}%` }}
          />
        </div>
        <p className="label hidden shrink-0 md:block" aria-hidden="true">
          {atEnd ? "End of list" : "Drag to explore"}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canPrev}
            aria-label="Previous projects"
            className="flex size-11 items-center justify-center rounded-full border border-fg/20 text-fg transition-colors hover:border-violet hover:text-lavender disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-fg/20 disabled:hover:text-fg"
          >
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canNext}
            aria-label="Next projects"
            className="flex size-11 items-center justify-center rounded-full border border-fg/20 text-fg transition-colors hover:border-violet hover:text-lavender disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-fg/20 disabled:hover:text-fg"
          >
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
