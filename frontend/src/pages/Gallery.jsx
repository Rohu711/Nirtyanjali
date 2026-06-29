import { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { GALLERY_CATEGORIES } from "../lib/site";
import Reveal from "../components/site/Reveal";

export default function Gallery() {
  const [activeId, setActiveId] = useState(
    GALLERY_CATEGORIES.find((c) => c.images.length > 0)?.id || GALLERY_CATEGORIES[0].id
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeCategory = useMemo(
    () => GALLERY_CATEGORIES.find((c) => c.id === activeId) || GALLERY_CATEGORIES[0],
    [activeId]
  );

  const hasImages = activeCategory.images.length > 0;

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = (e) => {
    e?.stopPropagation();
    setLightboxIndex((i) => (i === null ? null : (i - 1 + activeCategory.images.length) % activeCategory.images.length));
  };
  const next = (e) => {
    e?.stopPropagation();
    setLightboxIndex((i) => (i === null ? null : (i + 1) % activeCategory.images.length));
  };

  return (
    <div data-testid="page-gallery">
      {/* Heading */}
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
            Photographs from the life of Nrityanjali — The Dance Culture, arranged
            by occasion. New categories will be added as more images are shared.
          </p>
        </Reveal>
      </section>

      {/* Category filters */}
      <section className="container-x">
        <div
          data-testid="gallery-categories"
          className="flex flex-wrap gap-2 sm:gap-3 border-b border-[var(--border)] pb-6"
        >
          {GALLERY_CATEGORIES.map((c) => {
            const isActive = c.id === activeId;
            const count = c.images.length;
            return (
              <button
                key={c.id}
                type="button"
                data-testid={`gallery-category-${c.id}`}
                onClick={() => {
                  setActiveId(c.id);
                  setLightboxIndex(null);
                }}
                className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all duration-300 border ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                    : "bg-transparent text-[var(--ink)] border-[var(--border)] hover:border-[var(--ink)]"
                }`}
              >
                <span
                  className="font-medium tracking-wide"
                  dangerouslySetInnerHTML={{ __html: c.name }}
                />
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-[var(--gold)] text-[var(--ink)]"
                      : "bg-[var(--surface)] text-[var(--muted)] group-hover:bg-[var(--border)]"
                  }`}
                >
                  {count > 0 ? count : "soon"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Category description */}
      <section className="container-x pt-10">
        <Reveal>
          <div className="max-w-3xl">
            <div className="overline text-[var(--gold-deep)]">
              <span dangerouslySetInnerHTML={{ __html: activeCategory.name }} />
            </div>
            <p className="mt-3 font-display text-2xl sm:text-3xl text-[var(--ink)] leading-snug">
              {activeCategory.description}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Grid or empty */}
      <section className="container-x pt-12 pb-24">
        {hasImages ? (
          <div
            data-testid="gallery-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {activeCategory.images.map((src, i) => {
              const tall = i % 5 === 0 || i % 5 === 3;
              return (
                <Reveal key={src} delay={(i % 4) * 70}>
                  <button
                    type="button"
                    data-testid={`gallery-tile-${i}`}
                    onClick={() => openLightbox(i)}
                    className={`gallery-tile group block w-full ${
                      tall ? "row-span-2 aspect-[3/4]" : "aspect-square"
                    } overflow-hidden grain`}
                  >
                    <img
                      src={src}
                      alt={`${activeCategory.name} — ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal>
            <div
              data-testid="gallery-empty"
              className="border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-12 sm:p-20 text-center"
            >
              <Camera className="mx-auto text-[var(--gold-deep)]" size={28} />
              <div className="mt-6 overline">Coming soon</div>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl text-[var(--ink)]">
                Photographs are on their way.
              </h3>
              <p className="mt-4 max-w-xl mx-auto text-[var(--ink-soft)] leading-relaxed">
                This category will be filled in shortly as images from our archive are
                prepared for the web.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[60] bg-[var(--ink)]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-12"
          onClick={closeLightbox}
        >
          <button
            type="button"
            data-testid="gallery-lightbox-close"
            className="absolute top-5 right-5 sm:top-6 sm:right-6 text-[var(--bg)] hover:opacity-70 transition-opacity"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X size={26} />
          </button>

          <button
            type="button"
            data-testid="gallery-lightbox-prev"
            onClick={prev}
            aria-label="Previous"
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 text-[var(--bg)] hover:opacity-70 p-2"
          >
            <ChevronLeft size={30} />
          </button>

          <img
            src={activeCategory.images[lightboxIndex]}
            alt="Selected"
            className="max-h-[88vh] max-w-[88vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            data-testid="gallery-lightbox-next"
            onClick={next}
            aria-label="Next"
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 text-[var(--bg)] hover:opacity-70 p-2"
          >
            <ChevronRight size={30} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 overline text-[var(--bg)]/80">
            {lightboxIndex + 1} / {activeCategory.images.length}
          </div>
        </div>
      )}
    </div>
  );
}
