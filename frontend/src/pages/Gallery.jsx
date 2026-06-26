import { useState } from "react";
import { X } from "lucide-react";
import { MEDIA } from "../lib/site";
import Reveal from "../components/site/Reveal";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <div data-testid="page-gallery">
      <section className="container-x pt-20 pb-10">
        <Reveal>
          <div className="overline">Gallery</div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl text-[var(--ink)] leading-[1.02] max-w-4xl">
            Frames from the studio &amp; the stage.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-[var(--ink-soft)] text-lg leading-relaxed">
            Placeholder photographs — performance and class images will be added by the
            institute. Click any frame for a closer look.
          </p>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {MEDIA.gallery.map((src, i) => {
            // Editorial varied heights
            const tall = i % 5 === 0 || i % 5 === 3;
            return (
              <Reveal key={src + i} delay={(i % 4) * 80}>
                <button
                  type="button"
                  data-testid={`gallery-tile-${i}`}
                  onClick={() => setActive(src)}
                  className={`gallery-tile group block w-full ${tall ? "row-span-2 aspect-[3/4]" : "aspect-square"} overflow-hidden grain`}
                >
                  <img
                    src={src}
                    alt={`Performance ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {active && (
        <div
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[60] bg-[var(--ink)]/95 backdrop-blur-sm flex items-center justify-center p-6 sm:p-12"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            data-testid="gallery-lightbox-close"
            className="absolute top-6 right-6 text-[var(--bg)] hover:opacity-70 transition-opacity"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <img
            src={active}
            alt="Selected"
            className="max-h-[90vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
