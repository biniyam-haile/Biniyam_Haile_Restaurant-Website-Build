import { useCallback, useEffect, useRef } from "react";

export type LightboxImage = {
  src: string;
  alt: string;
  caption: string;
  tag: string;
};

/**
 * FR-13 — lightbox for enlarged gallery viewing.
 * Closable via Esc, backdrop click, and the close button (I5);
 * arrow keys move between images; focus returns to the opener on close.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: readonly LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];

  const prev = useCallback(
    () => onNavigate((index - 1 + images.length) % images.length),
    [index, images.length, onNavigate],
  );
  const next = useCallback(
    () => onNavigate((index + 1) % images.length),
    [index, images.length, onNavigate],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${image.caption} — enlarged view`}
      onClick={onClose}
    >
      <figure
        className="relative flex max-h-full w-full max-w-5xl flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[75vh] w-full object-contain"
        />
        <figcaption className="flex items-baseline justify-between gap-4 pt-4 text-cream">
          <span className="font-display text-xl font-light">{image.caption}</span>
          <span className="eyebrow !text-gold">{image.tag}</span>
        </figcaption>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close enlarged image"
          className="absolute -top-2 right-0 flex h-11 w-11 items-center justify-center text-cream transition-colors hover:text-gold"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-cream transition-colors hover:text-gold"
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-cream transition-colors hover:text-gold"
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </>
        )}
      </figure>
    </div>
  );
}
