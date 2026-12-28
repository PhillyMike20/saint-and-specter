import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import {
  essaysInReadingOrder,
  formatEssayDate,
  romanNumeral,
} from "../data/marginalia";

export function MarginaliaPage() {
  const items = essaysInReadingOrder();

  return (
    <main>
      <DocumentTitle title="Marginalia — A Director’s Journal | Saint & Specter" />
      <header className="mx-auto max-w-3xl px-6 pt-12 pb-2 text-center sm:pt-16">
        <p className="tracked text-sm text-gold">Marginalia</p>
        <h1 className="silver-text mt-3 font-display text-2xl tracking-[0.08em] text-balance uppercase sm:text-4xl sm:tracking-[0.12em]">
          A Director’s Journal
        </h1>
        <div className="mt-4 flex items-center justify-center gap-3 text-gold">
          <span className="rule-gold w-12" />
          <Star className="h-2 w-2" />
          <span className="rule-gold w-12" />
        </div>
      </header>

      <div className="mx-auto max-w-2xl space-y-3 px-6 pt-6 text-center font-body text-base leading-[1.75] text-muted">
        <p>Not everything belongs in a frame.</p>
        <p>
          Marginalia is a director’s journal: essays on imagination, atmosphere,
          the Sublime, monstrosity, living images, miniature cinema, and the
          films that taught me how to look.
        </p>
        <p>
          These are notes from the margins: questions about creativity, visual
          culture, old traditions, new technologies, and the ideas that take
          shape between them.
        </p>
      </div>

      <Divider className="mx-auto mt-8 max-w-3xl px-6" />

      <section className="mx-auto max-w-4xl px-6 pt-6 pb-16">
        <ol className="divide-y divide-line border-y border-line">
          {items.map((essay) => (
            <li key={essay.slug}>
              <Link
                to={`/marginalia/${essay.slug}`}
                className="group grid grid-cols-1 gap-4 py-6 sm:grid-cols-[6.5rem_minmax(0,1fr)_10rem] sm:items-center sm:gap-6"
              >
                <div className="sm:pt-1">
                  <p className="tracked text-xs text-gold">
                    Leaf {romanNumeral(essay.essayNumber)}
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-xl tracking-[0.06em] text-ivory uppercase transition-colors group-hover:text-gold-bright sm:text-[1.5rem] sm:tracking-[0.1em]">
                    {essay.title}
                  </h2>
                  <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-muted">
                    {essay.subtitle}
                  </p>
                  <p className="tracked mt-3 text-xs text-silver">{essay.thematicTag}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-gold">
                    <span className="tracked text-xs">
                      {formatEssayDate(essay.publicationDate)}
                    </span>
                    <Star className="h-1.5 w-1.5" />
                    <span className="tracked text-xs">{essay.readingTime} MIN READ</span>
                    <Star className="h-1.5 w-1.5" />
                    <span className="tracked inline-flex min-h-11 items-center text-xs text-gold-bright">
                      Read Leaf →
                    </span>
                  </div>
                </div>
                {essay.featuredImage && (
                  <img
                    src={essay.featuredImage}
                    alt={essay.featuredImageAlt ?? essay.title}
                    loading="lazy"
                    className="aspect-[1638/960] w-full object-cover opacity-80 transition-opacity duration-[1200ms] group-hover:opacity-100"
                  />
                )}
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Star className="mx-auto h-2.5 w-2.5 text-gold" />
          <p className="tracked mt-5 text-xs text-muted">
            Seven leaves, set down as the work continues
          </p>
          <p className="mt-6">
            <Link
              to="/portfolio"
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              Director’s Profile →
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
