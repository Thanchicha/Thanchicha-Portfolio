import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { PhotoSet, ProjectImage } from "@/lib/types";

/**
 * A titled group of photos on the case-study page.
 * - A set with a portrait (`tall`) photo: two columns, the portrait spans two rows.
 * - Any image with `span`: an editorial mosaic (dense grid, 2 cols on phones / 4 from lg, fixed row height).
 *   Order the images so the cells pack into full rows (see the SmartProcure set).
 * - Otherwise: an even grid — 2 columns on phones, two rows from lg (owner: the whole set fits one screen).
 */
const spanClass = {
  feature: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
  single: "",
} as const;

export function PhotoSetSection({ set }: { set: PhotoSet }) {
  if (set.images.length === 0) return null;
  const id = `cs-photos-${set.id}`;
  const hasTall = set.images.some((img) => img.tall);
  const isMosaic = set.images.some((img) => img.span);

  return (
    <section
      aria-labelledby={id}
      className="mt-8 border-t border-line pt-5 md:pt-6"
    >
      <Reveal>
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            {set.context && (
              <p className="label text-lavender">{set.context}</p>
            )}
            <h2
              id={id}
              className="display mt-1 text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1]"
            >
              {set.title}
            </h2>
          </div>
          {set.note && (
            <p className="max-w-md text-muted md:text-right">{set.note}</p>
          )}
        </div>
      </Reveal>

      {set.layout === "diagrams" ? (
        // Owner (2026-12-14): diagrams and tables shown whole and large, each with a caption.
        <div className={`grid items-start gap-x-4 gap-y-5 ${set.images.length >= 6 ? "md:grid-cols-2 lg:grid-cols-4" : set.images.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : set.images.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"}`}>
          {set.images.map((img) => (
            <figure key={img.src} className="flex flex-col gap-3">
              <PrintLink img={img} sizes={set.images.length > 1 ? "(min-width:1024px) 33vw, 100vw" : "48rem"} />
              {img.caption && <figcaption className="text-sm text-muted">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ) : set.layout === "screens" ? (
        // Owner (2026-12-14): app screens shown whole, not cropped, as one overview row on desktop.
        <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {set.images.map((img, i) => (
            <Reveal key={img.src} delay={Math.min(i, 6) * 0.04}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width ?? 540}
                height={img.height ?? 1170}
                sizes="(min-width:1024px) 12vw, (min-width:640px) 25vw, 50vw"
                className="h-auto w-full rounded-xl border border-line bg-surface"
              />
            </Reveal>
          ))}
        </div>
      ) : set.layout === "print" ? (
        // Poster left, brochure spreads stacked right; column widths make both sides equally tall
        // for a 2:3 poster + two ~1.41:1 spreads. Width capped so it fits a laptop screen.
        <div className="mx-auto grid max-w-[calc((100svh-12rem)*0.85)] gap-3 sm:grid-cols-[0.96fr_1fr]">
          <PrintLink
            img={set.images[0]}
            sizes="(min-width:640px) 45vw, 100vw"
          />
          {set.images.length > 1 && (
            <div className="flex flex-col gap-3">
              {set.images.slice(1).map((img) => (
                <PrintLink
                  key={img.src}
                  img={img}
                  sizes="(min-width:640px) 50vw, 100vw"
                />
              ))}
            </div>
          )}
        </div>
      ) : isMosaic ? (
        <div className="grid auto-rows-[38vw] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[26vw] md:gap-3 lg:auto-rows-[clamp(5rem,6.5vw,8rem)] lg:grid-cols-4">
          {set.images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={Math.min(i, 6) * 0.04}
              className={`h-full ${spanClass[img.span ?? "single"]}`}
            >
              <Photo
                img={img}
                frame="h-full min-h-0 flex-1"
                sizes={
                  img.span === "feature" || img.span === "wide"
                    ? "(min-width:1024px) 50vw, 100vw"
                    : "(min-width:1024px) 25vw, 50vw"
                }
              />
            </Reveal>
          ))}
        </div>
      ) : hasTall ? (
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {set.images.map((img) => (
            <Reveal
              key={img.src}
              className={img.tall ? "md:row-span-2" : undefined}
            >
              <Photo
                img={img}
                frame={
                  img.tall
                    ? "aspect-[3/4] md:aspect-auto md:min-h-0 md:flex-1"
                    : "aspect-[3/2]"
                }
                sizes="(min-width:768px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </div>
      ) : (
        // Even grid: 2 columns on phones; from lg every photo fits in two rows (n/2 columns), and the
        // width is capped by the screen height so the whole set fits in one screen on short displays.
        <div
          className="mx-auto grid max-w-[calc((100svh-16rem)*var(--cols)/1.7)] grid-cols-2 gap-2 md:gap-3 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
          style={
            { "--cols": Math.ceil(set.images.length / 2) } as CSSProperties
          }
        >
          {set.images.map((img, i) => (
            <Reveal key={img.src} delay={Math.min(i, 6) * 0.04}>
              <Photo
                img={img}
                frame="aspect-[4/3]"
                sizes="(min-width:1024px) 20vw, 50vw"
              />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

/** Uncropped image that opens full size (for print material with small text). */
function PrintLink({ img, sizes }: { img: ProjectImage; sizes: string }) {
  return (
    <Reveal>
      <a
        href={img.src}
        target="_blank"
        rel="noopener"
        className="group relative block overflow-hidden border border-line bg-surface"
      >
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width ?? 1600}
          height={img.height ?? 1200}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
        />
        <span className="label absolute right-2 bottom-2 rounded-full bg-bg/85 px-3 py-1.5 text-fg backdrop-blur">
          Full size ↗<span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
    </Reveal>
  );
}

function Photo({
  img,
  frame,
  sizes,
}: {
  img: ProjectImage;
  frame: string;
  sizes: string;
}) {
  return (
    <figure className="flex h-full flex-col gap-3">
      <div
        className={`relative overflow-hidden border border-line bg-surface ${frame}`}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          style={img.position ? { objectPosition: img.position } : undefined}
          className="object-cover"
        />
      </div>
      {img.caption && (
        <figcaption className="text-sm text-muted">{img.caption}</figcaption>
      )}
    </figure>
  );
}
