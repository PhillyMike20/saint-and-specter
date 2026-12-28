import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { DirectorialPrinciples } from "../components/DirectorialPrinciples";
import { DocumentTitle } from "../components/DocumentTitle";
import { ImageLightbox } from "../components/ImageLightbox";
import { Divider } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import { directingShortlist, readingList } from "../data/craft";
import { cinematicStatement, influenceGroups } from "../data/influences";
import {
  filmSynopsis,
  filmYear,
  films,
  formatRuntime,
  getFilm,
  isFanTreatment,
  thematicFocus,
} from "../data/films";
import { mastersInLineageOrder } from "../data/masters";

const portraitSrc = "/media/directors-profile-portrait.jpg";
const portraitAlt =
  "Illustrated horror-character profile portrait of Michael Stirm II — The Verdict: Ed Harley from Pumpkinhead (1988), surrounded by Father Karras, R.J. MacReady, Van Helsing, and The King in Yellow";

export function PortfolioPage() {
  const tributeFilm = getFilm("2108674929574998153");
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);
  const handleClosePortrait = useCallback(() => {
    setIsPortraitOpen(false);
  }, []);

  return (
    <main className="pb-24">
      <DocumentTitle title="Director’s Profile — Michael Stirm II | Saint & Specter" />
      <PageHeader
        eyebrow="Director’s Profile"
        title="Michael Stirm II"
        intro="Director of Saint & Specter Films. Mythic Gothic Cinema: where the sacred meets the strange."
      />

      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-12 md:grid-cols-[minmax(0,22rem)_1fr] lg:grid-cols-[minmax(0,26rem)_1fr]">
        <figure className="plate overflow-hidden bg-charcoal">
          <button
            type="button"
            onClick={() => setIsPortraitOpen(true)}
            className="group block w-full cursor-zoom-in text-left"
            aria-haspopup="dialog"
            aria-label="Enlarge illustrated profile portrait of Michael Stirm II"
          >
            <img
              src={portraitSrc}
              alt={portraitAlt}
              className="mx-auto h-auto w-full object-contain"
            />
            <span className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
              <span className="font-body text-sm text-muted">
                Full poster, uncropped. Select to enlarge and read every note.
              </span>
              <span className="tracked shrink-0 text-xs text-gold-bright transition group-hover:text-gold">
                Enlarge
              </span>
            </span>
          </button>
        </figure>
        <div>
          <p className="tracked text-sm text-gold">Director’s Statement</p>
          <div className="mt-5 space-y-5 font-body text-lg leading-relaxed text-ivory">
            <p>
              I make Mythic Gothic Cinema. Saint &amp; Specter works where the
              sacred meets the strange: dragons as chronicle, forbidden texts as
              recovered case files, saints and monsters as images that still
              know how to wound and console. Beauty is treated as a language,
              and darkness as another.
            </p>
            <p>
              The films follow a discovered-artifact ethos. A journal, a
              bestiary, an engraving, a threshold — each piece is framed as
              something found and then brought to life, rather than as a glossy
              demonstration of tools. The guiding proposition is simple: the
              most powerful horror comes not from discovering that monsters
              exist, but from discovering that our understanding of reality was
              never complete.
            </p>
            <p>
              The work aims at the Sublime, where wonder and dread arrive
              together. AI-assisted tools belong to the camera department. They
              do not replace intention. The image before the image remains the
              director’s responsibility.
            </p>
            <p>
              <Link
                to="/marginalia/the-image-before-the-image"
                className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
              >
                Leaf I — The Image Before the Image →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ImageLightbox
        src={portraitSrc}
        alt={portraitAlt}
        title="Illustrated Profile Portrait"
        isOpen={isPortraitOpen}
        onClose={handleClosePortrait}
      />

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Directorial Approach</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            Directorial Principles
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-muted">
            Five pillars of the studio’s craft. Open a principle for the full
            depth, then follow the Marginalia essays that take those ideas
            further.
          </p>
        </header>
        <div className="mt-12">
          <DirectorialPrinciples />
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Film-School Reel</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            Curated Directing Shortlist
          </h2>
        </header>
        <div className="mt-12 grid gap-6">
          {directingShortlist.map((item, index) => {
            const film = getFilm(item.filmId);
            if (!film) return null;
            return (
              <Link
                key={item.filmId}
                to={`/films/${film.id}`}
                className="plate group grid overflow-hidden bg-obsidian-raised md:grid-cols-[minmax(0,16rem)_1fr]"
              >
                <img
                  src={film.thumbnail}
                  alt={film.title}
                  className="aspect-video h-full w-full object-cover"
                />
                <div className="px-6 py-6">
                  <p className="tracked text-xs text-gold">
                    {index === 0 ? "Lead piece" : `Shortlist ${index + 1}`}
                    {isFanTreatment(film) ? " · Fan Treatment" : ""}
                  </p>
                  <h3 className="mt-3 font-display text-2xl tracking-[0.06em] text-ivory uppercase group-hover:text-gold-bright">
                    {film.title}
                  </h3>
                  {item.stats && (
                    <p className="mt-3 tracked text-xs text-gold/90">{item.stats}</p>
                  )}
                  {isFanTreatment(film) && film.identification && (
                    <p className="mt-3 font-body text-sm text-muted">{film.identification}</p>
                  )}
                  <p className="mt-3 font-body text-base leading-relaxed text-muted">
                    {item.reason}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Formative Reading</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            Five Books That Shaped My Creative Vision
          </h2>
        </header>
        <ol className="mt-12 space-y-5">
          {readingList.map((book, index) => (
            <li key={book.title}>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View "${book.title}" on Amazon (opens in new tab)`}
                className="group flex items-start justify-between gap-4 border border-line bg-obsidian-raised px-6 py-5 transition hover:border-gold"
              >
                <div>
                  <p className="tracked text-xs text-gold">Book {index + 1}</p>
                  <p className="mt-2 font-display text-xl tracking-[0.06em] text-ivory uppercase transition-colors group-hover:text-gold-bright">
                    {book.title}
                  </p>
                  <p className="mt-2 font-body text-base text-muted">{book.author}</p>
                </div>
                <span className="tracked mt-1 shrink-0 text-xs text-gold transition-colors group-hover:text-gold-bright">
                  Amazon ↗
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Artistic Ancestry</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            Nine Masters
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-muted">
            The studio’s visual ancestry, distilled into creative roles and
            carried into Old Masters AI.
          </p>
        </header>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mastersInLineageOrder.map((master) => (
            <Link
              key={master.id}
              to="/old-masters-ai"
              className="border border-line bg-obsidian-raised p-6 transition hover:border-gold"
            >
              <p className="font-display text-xl tracking-[0.06em] text-ivory uppercase">
                {master.name}
              </p>
              <p className="mt-3 font-serif text-lg text-gold italic">{master.lineage}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/old-masters-ai"
            className="tracked text-sm text-gold-bright hover:text-gold"
          >
            Open Old Masters AI →
          </Link>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section
        id="cinematic-influences"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16"
      >
        <header className="text-center">
          <p className="tracked text-sm text-gold">Cinematic Lineage</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            Cinematic &amp; Horror Influences
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-body text-lg leading-relaxed text-ivory">
            {cinematicStatement}
          </p>
          <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed text-muted">
            The order below is thematic, not a ranking. Mike Flanagan is my
            favorite horror director. The other works are specific films and
            craft touchstones I return to.
          </p>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/marginalia/making-the-haunting-matter"
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              Leaf VI — Making the Haunting Matter →
            </Link>
            <Link
              to="/marginalia/what-moves-when-you-look-away"
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              Leaf VII — What Moves When You Look Away →
            </Link>
          </p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {influenceGroups.map((group) => (
            <article
              key={group.id}
              className="border border-line bg-obsidian-raised p-7"
            >
              <div className="mb-5 overflow-hidden border border-line/60 bg-obsidian">
                <img
                  src={group.image}
                  alt={group.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover"
                />
              </div>
              <h3 className="font-display text-xl tracking-[0.06em] text-ivory uppercase">
                {group.title}
              </h3>
              <p className="mt-4 font-body text-base leading-relaxed text-muted">
                {group.note}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.works.map((work) => (
                  <li
                    key={work}
                    className="border border-line px-3 py-2 font-body text-sm text-ivory"
                  >
                    {work}
                  </li>
                ))}
              </ul>
              {group.leaves && group.leaves.length > 0 && (
                <ul className="mt-6 space-y-2">
                  {group.leaves.map((leaf) => (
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
              )}
            </article>
          ))}
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      {tributeFilm && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <header className="text-center">
            <p className="tracked text-sm text-gold">Personal Tribute</p>
            <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
              For Guillermo
            </h2>
          </header>
          <Link
            to={`/films/${tributeFilm.id}`}
            className="plate group mt-12 grid overflow-hidden bg-obsidian-raised md:grid-cols-[minmax(0,16rem)_1fr]"
          >
            <img
              src={tributeFilm.thumbnail}
              alt={tributeFilm.title}
              className="aspect-video h-full w-full object-cover"
            />
            <div className="px-6 py-6">
              <p className="tracked text-xs text-gold">
                Personal Tribute · On Guillermo del Toro &amp; Pan&rsquo;s Labyrinth
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-[0.06em] text-ivory uppercase group-hover:text-gold-bright">
                {tributeFilm.title}
              </h3>
              <p className="mt-3 font-body text-base leading-relaxed text-muted">
                When I first saw <em>Pan&rsquo;s Labyrinth</em> in college, something
                changed in me. It showed me that the strange, the beautiful, the
                frightening, and the sacred could all belong to the same world—and
                that maybe I wasn&rsquo;t alone in seeing things that way. I made this
                little film as a thank-you to Guillermo del Toro for opening that
                door for me.
              </p>
              <blockquote className="mt-5 border-l border-gold/60 pl-4 font-serif text-lg leading-relaxed text-ivory italic">
                “Thank you for showing all of us strange ones that there are other
                worlds—and other people who can see them.”
              </blockquote>
            </div>
          </Link>
        </section>
      )}

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Selected Filmography</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase">
            2026
          </h2>
        </header>

        <div className="mt-12 space-y-5 md:hidden">
          {films.map((film) => (
            <article key={film.id} className="border border-line bg-obsidian-raised p-5">
              <p className="tracked text-xs text-gold">
                {filmYear(film)} · {formatRuntime(film.duration_seconds)}
              </p>
              <Link
                to={`/films/${film.id}`}
                className="mt-3 block font-display text-lg tracking-[0.06em] text-ivory uppercase"
              >
                {film.title}
              </Link>
              {isFanTreatment(film) && (
                <p className="tracked mt-2 text-xs text-gold">Fan Treatment</p>
              )}
              <p className="mt-3 font-body text-base leading-relaxed text-muted">
                {filmSynopsis(film)}
              </p>
              <p className="mt-3 font-body text-base text-ivory">
                <span className="tracked mr-2 text-xs text-gold">Series</span>
                {isFanTreatment(film) ? "Fan Treatment" : (film.series ?? "Standalone")}
              </p>
              <p className="mt-2 font-body text-base text-ivory">
                <span className="tracked mr-2 text-xs text-gold">Role</span>
                Director, Writer, AI Cinematography, Sound, Edit
              </p>
              <p className="mt-2 font-body text-base leading-relaxed text-muted">
                <span className="tracked mr-2 text-xs text-gold">Focus</span>
                {thematicFocus(film)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                {["Year", "Title", "Runtime", "Series", "Role", "Thematic Focus"].map(
                  (heading) => (
                    <th key={heading} className="tracked px-3 py-3 text-xs text-gold">
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {films.map((film) => (
                <tr key={film.id} className="border-b border-line align-top">
                  <td className="px-3 py-4 font-body text-base text-muted">{filmYear(film)}</td>
                  <td className="px-3 py-4">
                    <Link
                      to={`/films/${film.id}`}
                      className="font-display text-sm tracking-[0.06em] text-ivory uppercase hover:text-gold-bright"
                    >
                      {film.title}
                    </Link>
                    {isFanTreatment(film) && (
                      <p className="tracked mt-2 text-xs text-gold">Fan Treatment</p>
                    )}
                    <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-muted">
                      {filmSynopsis(film)}
                    </p>
                  </td>
                  <td className="px-3 py-4 font-body text-base text-ivory">
                    {formatRuntime(film.duration_seconds)}
                  </td>
                  <td className="px-3 py-4 font-body text-base text-ivory">
                    {isFanTreatment(film) ? "Fan Treatment" : (film.series ?? "Standalone")}
                  </td>
                  <td className="px-3 py-4 font-body text-base text-ivory">
                    Director, Writer, AI Cinematography, Sound, Edit
                  </td>
                  <td className="px-3 py-4 font-body text-base leading-relaxed text-muted">
                    {thematicFocus(film)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
