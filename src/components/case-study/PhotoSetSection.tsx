import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { PhotoSet, ProjectImage } from "@/lib/types";

/**
 * A titled group of photos on the case-study page. Layouts: "diagrams" / "print" / "screens" (whole, with a
 * full-size link) or, by default, justified rows of whole photos (needs width/height on every image).
 */
const chunk = <T,>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, i * size + size));

export function PhotoSetSection({ set }: { set: PhotoSet }) {
  if (set.images.length === 0) return null;
  const id = `cs-photos-${set.id}`;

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
      ) : (
        // Owner (2026-12-15): photos are never squashed or cropped. Justified rows: every photo whole at
        // its own ratio, photos in a row share one height. Up to 4 per row on lg (rows balanced), 2 below lg.
        <>
          <div className="hidden flex-col gap-3 lg:flex">
            {chunk(set.images, Math.ceil(set.images.length / Math.ceil(set.images.length / 4))).map((row, r) => (
              <PhotoRow key={r} images={row} />
            ))}
          </div>
          <div className="flex flex-col gap-2 md:gap-3 lg:hidden">
            {chunk(set.images, 2).map((row, r) => (
              <PhotoRow key={r} images={row} />
            ))}
          </div>
        </>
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

function PhotoRow({ images }: { images: ProjectImage[] }) {
  // A lone photo would fill the whole width; cap it so a single row stays about one screen tall.
  const ratios = images.map((img) => (img.width && img.height ? img.width / img.height : 1.5));
  const total = ratios.reduce((a, b) => a + b, 0);
  return (
    <div className="mx-auto flex w-full gap-2 md:gap-3" style={{ maxWidth: `calc(min(100%, ${total} * 26rem))` }}>
      {images.map((img) => {
        const ratio = img.width && img.height ? img.width / img.height : 1.5;
        return (
          <figure key={img.src} className="min-w-0" style={{ flex: `${ratio} ${ratio} 0%` }}>
            <div className="relative overflow-hidden border border-line bg-surface" style={{ aspectRatio: ratio }}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
            </div>
            {img.caption && <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}
