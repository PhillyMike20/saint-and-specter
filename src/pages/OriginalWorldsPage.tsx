import { useCallback, useState } from "react";
import { DocumentTitle } from "../components/DocumentTitle";
import { ImageLightbox } from "../components/ImageLightbox";
import { Divider } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import {
  originalWorlds,
  worldsPage,
  type OriginalWorld,
  type WorldPlate,
} from "../data/worlds";

interface ActivePlate {
  worldId: string;
  plateId: string;
}

export function OriginalWorldsPage() {
  const [active, setActive] = useState<ActivePlate | null>(null);

  const activeWorld = originalWorlds.find((world) => world.id === active?.worldId);
  const plates = activeWorld?.plates ?? [];
  const activeIndex = plates.findIndex((plate) => plate.id === active?.plateId);
  const activePlate = activeIndex >= 0 ? plates[activeIndex] : undefined;

  const closeLightbox = useCallback(() => setActive(null), []);

  const showPrevious = useCallback(() => {
    if (!activeWorld || plates.length === 0) return;
    const nextIndex = activeIndex <= 0 ? plates.length - 1 : activeIndex - 1;
    const nextPlate = plates[nextIndex];
    if (!nextPlate) return;
    setActive({ worldId: activeWorld.id, plateId: nextPlate.id });
  }, [activeIndex, activeWorld, plates]);

  const showNext = useCallback(() => {
    if (!activeWorld || plates.length === 0) return;
    const nextIndex = activeIndex >= plates.length - 1 ? 0 : activeIndex + 1;
    const nextPlate = plates[nextIndex];
    if (!nextPlate) return;
    setActive({ worldId: activeWorld.id, plateId: nextPlate.id });
  }, [activeIndex, activeWorld, plates]);

  return (
    <main className="pb-24">
      <DocumentTitle title="Original Worlds — Saint & Specter" />
      <PageHeader
        eyebrow={worldsPage.eyebrow}
        title={worldsPage.title}
        intro={worldsPage.intro}
      />

      <nav
        aria-label="Jump to an original world"
        className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2 px-6"
      >
        {originalWorlds.map((world) => (
          <a
            key={world.id}
            href={`#${world.id}`}
            className="min-h-11 border border-line px-3 py-2 text-[0.7rem] tracking-[0.12em] text-gold uppercase transition hover:border-gold hover:text-gold-bright sm:px-3.5"
          >
            {world.jumpLabel}
          </a>
        ))}
      </nav>

      <div className="mx-auto mt-16 max-w-6xl space-y-8 px-6">
        {originalWorlds.map((world, index) => (
          <div key={world.id}>
            <WorldSection
              world={world}
              onOpenPlate={(plate) =>
                setActive({ worldId: world.id, plateId: plate.id })
              }
            />
            {index < originalWorlds.length - 1 && <Divider className="mt-20" />}
          </div>
        ))}
      </div>

      {activePlate && (
        <ImageLightbox
          src={activePlate.src}
          alt={activePlate.alt}
          title={activePlate.title}
          isOpen
          onClose={closeLightbox}
          index={activeIndex}
          total={plates.length}
          onPrevious={showPrevious}
          onNext={showNext}
        />
      )}
    </main>
  );
}

function WorldSection({
  world,
  onOpenPlate,
}: {
  world: OriginalWorld;
  onOpenPlate: (plate: WorldPlate) => void;
}) {
  // Catalogue plates stay two-up. An odd last lot is centered at the same
  // width as the others, so five lots do not collapse into a ragged three-column row.
  const pairedLayout =
    world.id === "call-of-liberty" ||
    world.id === "blackwell-auction-house" ||
    world.plates.length === 4;
  const gridClass = pairedLayout
    ? "grid grid-cols-1 gap-8 md:grid-cols-2"
    : "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id={world.id} className="scroll-mt-28">
      <header className="max-w-3xl">
        <p className="tracked text-sm text-gold">World {world.number}</p>
        <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase sm:text-4xl">
          {world.title}
          {world.id === "world-of-awe" && (
            <span className="mt-3 block font-serif text-xl tracking-normal text-gold italic normal-case sm:text-2xl">
              Working Title
            </span>
          )}
        </h2>
        <p className="mt-5 inline-flex border border-line px-3 py-2 font-body text-sm text-gold">
          {world.status}
        </p>
        {world.link && (
          <p className={world.link.emphasis === "button" ? "mt-6" : "mt-5"}>
            <a
              href={world.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                world.link.emphasis === "button"
                  ? "tracked inline-flex min-h-11 items-center border border-line bg-gold/15 px-6 py-3 text-sm text-gold-bright transition hover:bg-gold/25"
                  : "font-body text-base text-gold-bright underline decoration-line underline-offset-4 transition hover:text-gold"
              }
            >
              {world.link.label}
            </a>
          </p>
        )}
        <div className="mt-6 space-y-5 font-body text-lg leading-relaxed text-ivory">
          {world.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {world.processNote && (
          <aside className="mt-8 border border-line bg-obsidian-raised px-6 py-6">
            <p className="tracked text-xs text-gold">{world.processNote.heading}</p>
            <div className="mt-4 space-y-4 font-body text-base leading-relaxed text-muted">
              {world.processNote.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </aside>
        )}
      </header>

      <div className="mt-12">
        <p className="tracked text-sm text-gold">{world.showcaseLabel}</p>
        <div className={`mt-6 ${gridClass}`}>
          {world.plates.map((plate, index) => {
            const centerInPairedRow =
              pairedLayout &&
              world.plates.length % 2 === 1 &&
              index === world.plates.length - 1;

            return (
              <WorldPlateCard
                key={plate.id}
                plate={plate}
                className={
                  centerInPairedRow
                    ? "md:col-span-2 md:mx-auto md:w-[calc(50%-1rem)]"
                    : undefined
                }
                onOpen={() => onOpenPlate(plate)}
              />
            );
          })}
        </div>
        {world.pendingNote && (
          <p className="mt-8 border border-line/70 px-5 py-4 text-center font-body text-base text-muted">
            {world.pendingNote}
          </p>
        )}
      </div>
    </section>
  );
}

function WorldPlateCard({
  plate,
  onOpen,
  className,
}: {
  plate: WorldPlate;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <figure className={`plate overflow-hidden bg-charcoal ${className ?? ""}`}>
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full cursor-zoom-in text-left"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${plate.title}`}
      >
        <img
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          loading="lazy"
          className="mx-auto h-auto w-full object-contain"
        />
        <figcaption className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
          <span className="font-body text-sm leading-snug text-ivory">
            {plate.caption}
          </span>
          <span className="tracked shrink-0 text-xs text-gold-bright transition group-hover:text-gold">
            Enlarge
          </span>
        </figcaption>
      </button>
    </figure>
  );
}
