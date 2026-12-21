import { useCallback, useState } from "react";
import type { FilmArchivalArtifact } from "../data/films";
import { ImageLightbox } from "./ImageLightbox";

interface ArchivalArtifactsProps {
  artifacts: FilmArchivalArtifact[];
}

export function ArchivalArtifacts({ artifacts }: ArchivalArtifactsProps) {
  const isMultiPlate = artifacts.length > 1;
  const hasOddTrailingPlate = isMultiPlate && artifacts.length % 2 === 1;

  return (
    <div
      className={
        isMultiPlate
          ? "grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-14"
          : "space-y-16"
      }
    >
      {artifacts.map((artifact, index) => {
        const isTrailingOddPlate =
          hasOddTrailingPlate && index === artifacts.length - 1;

        return (
          <ArchivalArtifactPlate
            key={`${artifact.src}-${artifact.title}`}
            artifact={artifact}
            compact={isMultiPlate}
            className={
              isTrailingOddPlate
                ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-1rem)]"
                : undefined
            }
          />
        );
      })}
    </div>
  );
}

function ArchivalArtifactPlate({
  artifact,
  compact = false,
  className,
}: {
  artifact: FilmArchivalArtifact;
  compact?: boolean;
  className?: string;
}) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const handleCloseLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  return (
    <article className={`flex h-full flex-col ${className ?? ""}`.trim()}>
      <div className={compact ? "md:flex-1" : undefined}>
        <p className="tracked text-sm text-gold">Archival Plate</p>
        <h2
          className={`silver-text mt-4 font-display tracking-[0.08em] uppercase ${
            compact ? "text-xl sm:text-2xl" : "text-2xl"
          }`}
        >
          {artifact.title}
        </h2>
        <p
          className={`mt-5 font-serif leading-relaxed text-ivory italic ${
            compact ? "text-lg sm:text-xl" : "text-xl"
          }`}
        >
          {artifact.directorNote}
        </p>
      </div>

      <figure className="plate mt-8 overflow-hidden bg-charcoal">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="group block w-full cursor-zoom-in text-left"
          aria-haspopup="dialog"
          aria-label={`Enlarge ${artifact.title}`}
        >
          <img
            src={artifact.src}
            alt={artifact.alt}
            className="mx-auto h-auto w-full object-contain"
          />
          <span className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="font-body text-sm text-muted">
              Full page, uncropped. Select to enlarge and inspect every panel.
            </span>
            <span className="tracked shrink-0 text-xs text-gold-bright transition group-hover:text-gold">
              Enlarge
            </span>
          </span>
        </button>
      </figure>

      <ImageLightbox
        src={artifact.src}
        alt={artifact.alt}
        title={artifact.title}
        isOpen={isLightboxOpen}
        onClose={handleCloseLightbox}
      />
    </article>
  );
}
