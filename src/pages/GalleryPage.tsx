import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { FanTreatmentBadge } from "../components/FanTreatmentBadge";
import { GalleryLightbox } from "../components/GalleryLightbox";
import { PageHeader } from "../components/PageHeader";
import {
  GALLERY_FAN_TREATMENT_NOTICE,
  galleryCount,
  galleryFilters,
  galleryItemsFor,
  type GalleryFilter,
  type GalleryItem,
} from "../data/gallery";

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeId, setActiveId] = useState<string | null>(null);

  const visible = useMemo(() => galleryItemsFor(filter), [filter]);
  const activeIndex = visible.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? visible[activeIndex] : undefined;

  const closeLightbox = useCallback(() => setActiveId(null), []);

  const showPrevious = useCallback(() => {
    if (visible.length === 0) return;
    const nextIndex = activeIndex <= 0 ? visible.length - 1 : activeIndex - 1;
    setActiveId(visible[nextIndex]?.id ?? null);
  }, [activeIndex, visible]);

  const showNext = useCallback(() => {
    if (visible.length === 0) return;
    const nextIndex = activeIndex >= visible.length - 1 ? 0 : activeIndex + 1;
    setActiveId(visible[nextIndex]?.id ?? null);
  }, [activeIndex, visible]);

  useEffect(() => {
    if (activeId && !visible.some((item) => item.id === activeId)) {
      setActiveId(null);
    }
  }, [activeId, visible]);

  return (
    <main className="pb-24">
      <DocumentTitle title="Gallery — Saint & Specter" />
      <PageHeader
        eyebrow="The Archive of Images"
        title="Gallery"
        intro={
          <>
            <p>
              This gallery keeps Michael Stirm II’s AI-assisted artworks: plates
              gathered around the obsessions that return in his films — dark
              fantasy, myth, legend, classical literature, ancient history,
              allegory, archetype, and cosmic horror.
            </p>
            <p className="mt-4">
              Each image begins as an intention, a composition, and a visual
              ancestry. For the process behind that work, see{" "}
              <Link
                to="/marginalia/the-image-before-the-image"
                className="text-gold-bright underline decoration-line underline-offset-4 transition hover:text-gold"
              >
                The Image Before the Image
              </Link>
              .
            </p>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex flex-wrap justify-center gap-2">
          {galleryFilters.map((value) => (
            <FilterChip
              key={value}
              active={filter === value}
              count={galleryCount(value)}
              onClick={() => setFilter(value)}
            >
              {value}
            </FilterChip>
          ))}
        </div>

        <p className="mt-8 text-center font-body text-base text-muted">
          {visible.length} {visible.length === 1 ? "plate" : "plates"}
        </p>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onOpen={() => setActiveId(item.id)}
            />
          ))}
        </div>
      </section>

      {activeItem && (
        <GalleryLightbox
          item={activeItem}
          index={activeIndex}
          total={visible.length}
          onClose={closeLightbox}
          onPrevious={showPrevious}
          onNext={showNext}
        />
      )}
    </main>
  );
}

function GalleryCard({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: () => void;
}) {
  return (
    <article className="mb-5 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        className="group plate block w-full overflow-hidden bg-obsidian-raised text-left"
      >
        <span className="relative block">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
            className="h-auto w-full opacity-95 transition duration-700 group-hover:opacity-100"
          />
          {item.fanTreatment ? (
            <FanTreatmentBadge
              className="absolute top-3 left-3"
              title={GALLERY_FAN_TREATMENT_NOTICE}
            />
          ) : null}
        </span>
        <span className="block px-4 py-4">
          <span className="tracked block text-xs text-gold">{item.category}</span>
          <span className="mt-2 block font-display text-lg tracking-[0.06em] text-ivory uppercase transition-colors group-hover:text-gold-bright">
            {item.title}
          </span>
        </span>
      </button>
    </article>
  );
}

function FilterChip({
  active,
  count,
  onClick,
  children,
}: {
  active: boolean;
  count: number;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 border px-3 py-2 text-[0.7rem] tracking-[0.12em] uppercase transition sm:px-3.5 ${
        active
          ? "border-gold bg-gold/15 text-gold-bright"
          : "border-line text-gold hover:border-gold hover:text-gold-bright"
      }`}
    >
      {children}
      <span className="ml-2 text-muted">{count}</span>
    </button>
  );
}
