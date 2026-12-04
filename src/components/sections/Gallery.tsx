import Image from "next/image";
import { Jewel } from "@/components/ornaments/Jewel";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent, UiCopy } from "@/types/content";

type GalleryProps = {
  section: SiteContent["gallery"];
  labels: UiCopy["lightbox"];
};

/** Masonry of illustrations; each opens the lightbox. Thumbnails are server-rendered. */
export function Gallery({ section, labels }: GalleryProps) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper relative overflow-hidden bg-jasmine washi px-5 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        id={headingId}
        kanji={section.kanji}
        eyebrow={section.eyebrow}
        title={section.title}
        intro={section.intro}
      />
      <Lightbox items={section.items} labels={labels}>
        <ul className="mx-auto mt-14 max-w-6xl columns-1 gap-6 min-[480px]:columns-2 lg:columns-3">
          {section.items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
              <figure>
                <button
                  type="button"
                  data-lightbox-index={i}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-card border border-gold/40 bg-white washi shadow-paper transition duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:border-gold hover:shadow-lift"
                >
                  <span className="relative isolate block">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 368px, (min-width: 480px) 45vw, 92vw"
                      className="h-auto w-full mix-blend-multiply transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="sr-only">{labels.open}</span>
                  <Jewel
                    size={22}
                    className="absolute top-3 right-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </button>
                {item.caption && (
                  <figcaption className="mt-2.5 px-1 font-display text-lg text-ink-soft italic">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </ul>
      </Lightbox>
    </section>
  );
}
