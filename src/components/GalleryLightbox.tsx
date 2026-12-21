import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FanTreatmentBadge } from "./FanTreatmentBadge";
import { FAN_TREATMENT_NOTICE } from "../data/films";
import type { GalleryItem } from "../data/gallery";

export function GalleryLightbox({
  item,
  index,
  total,
  onClose,
  onPrevious,
  onNext,
}: {
  item: GalleryItem;
  index: number;
  total: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const handlers = useRef({ onClose, onPrevious, onNext });
  const [captionHasMore, setCaptionHasMore] = useState(false);
  handlers.current = { onClose, onPrevious, onNext };

  useEffect(() => {
    const node = captionRef.current;
    if (!node) return;

    node.scrollTop = 0;

    const updateCaptionOverflow = () => {
      const remaining = node.scrollHeight - node.clientHeight - node.scrollTop;
      setCaptionHasMore(remaining > 2);
    };

    updateCaptionOverflow();
    node.addEventListener("scroll", updateCaptionOverflow);
    window.addEventListener("resize", updateCaptionOverflow);
    return () => {
      node.removeEventListener("scroll", updateCaptionOverflow);
      window.removeEventListener("resize", updateCaptionOverflow);
    };
  }, [item.id]);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handlers.current.onClose();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlers.current.onPrevious();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        handlers.current.onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus.current?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-stretch justify-center bg-obsidian/95 px-4 py-4 backdrop-blur-sm sm:px-6 sm:py-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-6xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4">
          <p className="tracked text-xs text-gold">
            {index + 1} / {total}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="tracked min-h-11 border border-line px-4 py-2 text-xs text-gold-bright transition hover:border-gold"
          >
            Close
          </button>
        </div>

        <figure className="mt-3 flex min-h-0 flex-1 items-center justify-center overflow-hidden">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="max-h-full max-w-full object-contain"
          />
        </figure>

        <div className="mt-3 shrink-0">
          <div
            ref={captionRef}
            className="max-h-[58vh] overflow-y-auto border border-line bg-obsidian-raised px-4 py-3 sm:max-h-[40vh] sm:px-6 sm:py-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <p className="tracked text-xs text-gold">{item.category}</p>
              {item.fanTreatment && <FanTreatmentBadge />}
            </div>
            <h2
              id={titleId}
              className="mt-2 font-display text-xl tracking-[0.08em] text-ivory uppercase sm:mt-3 sm:text-2xl"
            >
              {item.title}
            </h2>
            {item.filmHref && (
              <p className="mt-3">
                <Link
                  to={item.filmHref}
                  className="tracked text-sm text-gold-bright hover:text-gold"
                >
                  Open the film →
                </Link>
              </p>
            )}
            <div className="mt-3 space-y-3">
              {item.note.split(/\n{2,}/).map((paragraph, paragraphIndex) => (
                <p
                  key={`${item.id}-${paragraphIndex}`}
                  className="whitespace-pre-line font-body text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {item.fanTreatment && (
              <p className="mt-3 font-body text-xs leading-snug text-muted sm:text-sm sm:leading-relaxed">
                {FAN_TREATMENT_NOTICE}
              </p>
            )}
          </div>
          {captionHasMore && (
            <p className="tracked mt-2 text-center text-[0.65rem] text-gold">
              Scroll the caption for more
            </p>
          )}
        </div>

        <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrevious}
            className="tracked min-h-11 border border-line px-4 py-2 text-xs text-silver transition hover:border-gold hover:text-gold-bright"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={onNext}
            className="tracked min-h-11 border border-line px-4 py-2 text-xs text-silver transition hover:border-gold hover:text-gold-bright"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
