import { useCallback, useState } from "react";
import type { FilmSourceIllustration } from "../data/films";
import { ImageLightbox } from "./ImageLightbox";

const SOURCE_ILLUSTRATIONS_INTRO =
  "These scenes were inspired by two of Gustave Doré’s 1861 engravings illustrating Dante Alighieri’s Inferno.";

interface SourceIllustrationsProps {
  illustrations: FilmSourceIllustration[];
}

export function SourceIllustrations({ illustrations }: SourceIllustrationsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeIllustration =
    activeIndex === null ? undefined : illustrations[activeIndex];

  const handleCloseLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || illustrations.length < 2) return current;
      return (current - 1 + illustrations.length) % illustrations.length;
    });
  }, [illustrations.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || illustrations.length < 2) return current;
      return (current + 1) % illustrations.length;
    });
  }, [illustrations.length]);

  return (
    <div>
      <p className="tracked text-sm text-gold">Source Illustrations</p>
      <p className="mt-5 font-serif text-xl leading-relaxed text-ivory italic">
        {SOURCE_ILLUSTRATIONS_INTRO}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:grid-rows-[auto_auto_auto] md:gap-x-8 md:gap-y-0">
        {illustrations.map((illustration, index) => (
          <SourceIllustrationPlate
            key={illustration.src}
            illustration={illustration}
            onEnlarge={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {activeIllustration && (
        <ImageLightbox
          src={activeIllustration.src}
          alt={activeIllustration.alt}
          title={activeIllustration.title}
          isOpen
          onClose={handleCloseLightbox}
          index={activeIndex ?? undefined}
          total={illustrations.length}
          onPrevious={illustrations.length > 1 ? handlePrevious : undefined}
          onNext={illustrations.length > 1 ? handleNext : undefined}
        />
      )}
    </div>
  );
}

function SourceIllustrationPlate({
  illustration,
  onEnlarge,
}: {
  illustration: FilmSourceIllustration;
  onEnlarge: () => void;
}) {
  return (
    <article className="grid grid-rows-[auto_auto_auto] md:row-span-3 md:grid-rows-subgrid">
      <h3 className="silver-text font-display text-xl tracking-[0.08em] uppercase sm:text-2xl">
        {illustration.title}
      </h3>
      <p className="mt-4 font-serif text-lg leading-relaxed text-ivory italic">
        {illustration.caption}
      </p>
      <figure className="plate mt-8 overflow-hidden bg-charcoal">
        <button
          type="button"
          onClick={onEnlarge}
          className="group block w-full cursor-zoom-in text-left"
          aria-haspopup="dialog"
          aria-label={`Enlarge ${illustration.title}`}
        >
          <img
            src={illustration.src}
            alt={illustration.alt}
            className="mx-auto h-auto w-full object-contain"
          />
          <span className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="font-body text-sm text-muted">
              Full engraving, uncropped. Select to enlarge.
            </span>
            <span className="tracked shrink-0 text-xs text-gold-bright transition group-hover:text-gold">
              Enlarge
            </span>
          </span>
        </button>
      </figure>
    </article>
  );
}
