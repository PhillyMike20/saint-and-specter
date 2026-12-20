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
      <DocumentTitle title="Marginalia — Essays & Reflections | Saint & Specter" />
      <header className="mx-auto max-w-3xl px-6 pt-12 pb-2 text-center sm:pt-16">
        <p className="tracked text-[0.55rem] text-gold/70">Marginalia</p>
        <h1 className="silver-text mt-3 font-display text-3xl tracking-[0.12em] uppercase sm:text-4xl">
          Notes from the Edge of the Archive
        </h1>
        <div className="mt-4 flex items-center justify-center gap-3 text-gold">
          <span className="rule-gold w-12" />
          <Star className="h-2 w-2" />
          <span className="rule-gold w-12" />
        </div>
      </header>

      <div className="mx-auto max-w-2xl space-y-3 px-6 pt-6 text-center font-body text-base leading-[1.75] text-muted">
        <p>Not everything in the Archive belongs in a frame.</p>
        <p>
          Marginalia gathers short essays and reflections on art, myth, history,
          the sacred, the strange, and the changing tools we use to imagine
          them.
        </p>
        <p>
          These are notes from the margins: questions about creativity, visual
          culture, old traditions, new technologies, and the ideas that take
          shape between them.
        </p>
      </div>

      <Divider className="mx-auto mt-8 max-w-3xl px-6" />

      <section className="mx-auto max-w-4xl px-6 pt-6 pb-16">
        <ol className="divide-y divide-gold/12 border-y border-gold/15">
          {items.map((essay) => (
            <li key={essay.slug}>
              <Link
                to={`/marginalia/${essay.slug}`}
                className="group grid grid-cols-1 gap-4 py-6 sm:grid-cols-[8rem_minmax(0,1fr)_10rem] sm:items-center sm:gap-6"
              >
                <div className="sm:pt-1">
                  <p className="tracked text-[0.55rem] text-gold/70">
                    Leaf {romanNumeral(essay.essayNumber)}
                  </p>
                  {essay.category && (
                    <p className="tracked mt-2 text-[0.5rem] text-muted">{essay.category}</p>
                  )}
                </div>
                <div>
                  <h2 className="font-display text-xl tracking-[0.1em] text-ivory uppercase transition-colors group-hover:text-gold-bright sm:text-[1.5rem]">
                    {essay.title}
                  </h2>
                  <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-muted">
                    {essay.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-gold/70">
                    <span className="tracked text-[0.5rem]">
                      {formatEssayDate(essay.publicationDate)}
                    </span>
                    <Star className="h-1.5 w-1.5" />
                    <span className="tracked text-[0.5rem]">{essay.readingTime} MIN READ</span>
                    <Star className="h-1.5 w-1.5" />
                    <span className="tracked text-[0.5rem] text-gold group-hover:text-gold-bright">
                      Read Leaf →
                    </span>
                  </div>
                </div>
                {essay.featuredImage && (
                  <img
                    src={essay.featuredImage}
                    alt={essay.featuredImageAlt ?? essay.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover opacity-80 transition-opacity duration-[1200ms] group-hover:opacity-100"
                  />
                )}
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Star className="mx-auto h-2.5 w-2.5 text-gold/70" />
          <p className="tracked mt-5 text-[0.5rem] text-muted">
            Further notes are set down as the Archive grows
          </p>
        </div>
      </section>
    </main>
  );
}
