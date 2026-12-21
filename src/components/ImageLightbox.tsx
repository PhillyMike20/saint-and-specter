import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

interface ImageLightboxProps {
  src: string;
  alt: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageLightbox({
  src,
  alt,
  title,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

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
        onCloseRef.current();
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
              className="mx-auto block h-auto max-h-[calc(100dvh-8.5rem)] w-auto max-w-[min(92vw,46rem)] object-contain"
            />
          </TransformComponent>
        </TransformWrapper>
      </div>
    </div>,
    document.body,
  );
}
