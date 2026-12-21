import { useCallback, useState } from "react";
import type { FilmArchivalArtifact } from "../data/films";
import { ImageLightbox } from "./ImageLightbox";

interface ArchivalArtifactsProps {
  artifacts: FilmArchivalArtifact[];
}

export function ArchivalArtifacts({ artifacts }: ArchivalArtifactsProps) {
  return (
    <div className="space-y-16">
      {artifacts.map((artifact) => (
        <ArchivalArtifactPlate key={artifact.src} artifact={artifact} />
      ))}
    </div>
  );
}

function ArchivalArtifactPlate({ artifact }: { artifact: FilmArchivalArtifact }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const handleCloseLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  return (
    <article>
      <p className="tracked text-sm text-gold">Archival Plate</p>
      <h2 className="silver-text mt-4 font-display text-2xl tracking-[0.08em] uppercase">
        {artifact.title}
      </h2>
      <p className="mt-5 font-serif text-xl leading-relaxed text-ivory italic">
        {artifact.directorNote}
      </p>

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
