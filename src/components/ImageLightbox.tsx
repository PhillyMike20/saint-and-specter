import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

interface ImageLightboxProps {
  src: string;
  alt: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  index?: number;
  total?: number;
  onPrevious?: () => void;
  onNext?: () => void;
}

export function ImageLightbox({
  src,
  alt,
  title,
  isOpen,
  onClose,
  index,
  total,
  onPrevious,
  onNext,
}: ImageLightboxProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const handlersRef = useRef({ onClose, onPrevious, onNext });
  const hasNavigation = Boolean(onPrevious && onNext && total && total > 1);

  handlersRef.current = { onClose, onPrevious, onNext };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handlersRef.current.onClose();
      }
      if (event.key === "ArrowLeft") {
        handlersRef.current.onPrevious?.();
      }
      if (event.key === "ArrowRight") {
        handlersRef.current.onNext?.();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-obsidian/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
        <div>
          {typeof index === "number" && typeof total === "number" && (
            <p className="tracked text-xs text-gold">
              {index + 1} / {total}
            </p>
          )}
          <p id={titleId} className="tracked text-xs text-gold sm:text-sm">
            {title}
          </p>
          <p className="mt-1 font-body text-sm text-muted">
            Scroll, pinch, or double-click to inspect every panel.
          </p>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="tracked inline-flex min-h-11 items-center border border-line px-4 py-2 text-xs text-gold-bright transition hover:bg-gold/15"
        >
          Close
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1 overflow-hidden px-3 py-4 sm:px-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <TransformWrapper
          key={src}
          initialScale={1}
          minScale={0.5}
          maxScale={6}
          centerOnInit
          wheel={{ step: 0.08 }}
          pinch={{ step: 5 }}
          doubleClick={{ mode: "toggle", step: 1.4 }}
        >
          <TransformComponent
            wrapperClass="!h-full !w-full"
            contentClass="!flex !h-full !w-full !items-center !justify-center"
          >
            <img
              src={src}
              alt={alt}
              draggable={false}
              className={`mx-auto block h-auto w-auto object-contain ${
                hasNavigation
                  ? "max-h-[calc(100dvh-12.5rem)] max-w-[min(92vw,52rem)]"
                  : "max-h-[calc(100dvh-8.5rem)] max-w-[min(92vw,46rem)]"
              }`}
            />
          </TransformComponent>
        </TransformWrapper>
      </div>

      {hasNavigation && (
        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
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
      )}
    </div>,
    document.body,
  );
}
