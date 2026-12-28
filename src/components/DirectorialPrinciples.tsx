import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { directorialPrinciples } from "../data/principles";

export function DirectorialPrinciples() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openMobileId, setOpenMobileId] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const accordionRefs = useRef<Record<string, HTMLElement | null>>({});
  const baseId = useId();

  const focusTab = (index: number) => {
    const next = (index + directorialPrinciples.length) % directorialPrinciples.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(directorialPrinciples.length - 1);
    }
  };

  const handleMobileToggle = (principleId: string) => {
    setOpenMobileId((current) => {
      const next = current === principleId ? null : principleId;
      if (next) {
        requestAnimationFrame(() => {
          const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          accordionRefs.current[next]?.scrollIntoView({
            block: "nearest",
            behavior: reduceMotion ? "auto" : "smooth",
          });
        });
      }
      return next;
    });
  };

  const active = directorialPrinciples[activeIndex];

  return (
    <div>
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="Directorial Principles"
          className="flex flex-wrap justify-center gap-2"
        >
          {directorialPrinciples.map((principle, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={principle.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${principle.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${principle.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`tracked min-h-12 border px-4 py-3 text-xs transition ${
                  selected
                    ? "border-gold-bright bg-gold/20 text-gold-bright"
                    : "border-line bg-obsidian-raised text-ivory hover:border-gold hover:text-gold-bright"
                }`}
              >
                {principle.title}
              </button>
            );
          })}
        </div>

        {active && (
          <div
            role="tabpanel"
            id={`${baseId}-panel-${active.id}`}
            aria-labelledby={`${baseId}-tab-${active.id}`}
            className="mt-8 border border-line bg-obsidian-raised p-8"
          >
            <PrincipleBody principle={active} />
          </div>
        )}
      </div>

      <div className="space-y-3 md:hidden">
        {directorialPrinciples.map((principle) => {
          const expanded = openMobileId === principle.id;
          const headerId = `${baseId}-accordion-header-${principle.id}`;
          const panelId = `${baseId}-accordion-${principle.id}`;
          return (
            <article
              key={principle.id}
              ref={(node) => {
                accordionRefs.current[principle.id] = node;
              }}
              className="border border-line bg-obsidian-raised"
            >
              <h3>
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => handleMobileToggle(principle.id)}
                  className={`flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left ${
                    expanded ? "bg-gold/20 text-gold-bright" : "text-ivory"
                  }`}
                >
                  <span className="font-display text-base tracking-[0.08em] uppercase">
                    {principle.title}
                  </span>
                  <span aria-hidden="true" className="text-gold-bright">
                    {expanded ? "–" : "+"}
                  </span>
                </button>
              </h3>
              {expanded && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headerId}
                  className="border-t border-line px-5 py-6"
                >
                  <PrincipleBody principle={principle} />
                  <button
                    type="button"
                    onClick={() => handleMobileToggle(principle.id)}
                    className="tracked mt-8 inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
                  >
                    Close principle
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PrincipleBody({
  principle,
}: {
  principle: (typeof directorialPrinciples)[number];
}) {
  return (
    <div>
      <p className="font-serif text-xl leading-relaxed text-ivory italic">
        {principle.summary}
      </p>
      {principle.lead && (
        <p className="mt-5 font-body text-base leading-relaxed text-muted">
          {principle.lead}
        </p>
      )}
      <div className="mt-8 space-y-7">
        {principle.points.map((point) => (
          <section key={point.heading}>
            <h4 className="tracked text-sm text-gold">{point.heading}</h4>
            <p className="mt-3 font-body text-base leading-relaxed text-ivory">
              {point.body}
            </p>
          </section>
        ))}
      </div>
      <ul className="mt-8 space-y-3">
        {principle.leaves.map((leaf) => (
          <li key={leaf.slug}>
            <Link
              to={`/marginalia/${leaf.slug}`}
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              {leaf.label} →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
