import { useRef, useState } from "react";
import { Link } from "react-router";
import { Reveal } from "@/components/Reveal";
import { Lightbox } from "@/components/Lightbox";
import { GALLERY_IMAGES, AWARDS, REVIEWS } from "@/lib/site";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openersRef = useRef<(HTMLButtonElement | null)[]>([]);

  const closeLightbox = () => {
    if (lightboxIndex !== null) {
      openersRef.current[lightboxIndex]?.focus();
    }
    setLightboxIndex(null);
  };

  return (
    <>
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-32 md:px-8 md:pb-20 md:pt-44">
          <p className="eyebrow">Café Fausse</p>
          <h1 className="display-xl mt-4">Gallery</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            The room, the plates, the evenings. Select any image to view it
            enlarged.
          </p>
        </div>
      </section>

      {/* Image grid */}
      <section className="border-b border-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <ul className="grid gap-6 sm:grid-cols-2">
            {GALLERY_IMAGES.map((image, i) => (
              <Reveal key={image.src} as="li" delay={(i % 2) * 80}>
                <button
                  ref={(el) => {
                    openersRef.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group block w-full cursor-pointer border border-sand text-left"
                  aria-label={`View enlarged: ${image.caption}`}
                >
                  <span className="block overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <span className="font-display text-lg">{image.caption}</span>
                    <span className="eyebrow">{image.tag}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Awards & reviews */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="eyebrow !text-gold">Awards &amp; Reviews</p>
            <h2 className="display-lg mt-4">What they say</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden bg-cream/15 md:grid-cols-3">
            {AWARDS.map((award, i) => (
              <Reveal key={award.title} delay={i * 80} className="bg-ink p-8">
                <p className="font-display text-4xl font-light text-gold">
                  {award.year}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em]">
                  {award.title}
                </p>
                {award.source && (
                  <p className="mt-1 text-xs text-cream/60">{award.source}</p>
                )}
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.source} delay={i * 80} as="figure">
                <blockquote className="font-display text-2xl font-light italic leading-snug">
                  “{review.quote}”
                </blockquote>
                <figcaption className="eyebrow mt-4 !text-gold">
                  — {review.source}
                </figcaption>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link
              to="/reservations"
              className="btn-secondary !border-cream !text-cream hover:!bg-cream hover:!text-ink"
            >
              Judge for yourself — Book a Table
            </Link>
          </Reveal>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          index={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
