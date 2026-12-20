import { Link, useParams } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import { getCraftNote } from "../data/craft";
import {
  filmSynopsis,
  filmYear,
  formatRuntime,
  getFilm,
  thematicFocus,
} from "../data/films";

export function FilmDetailPage() {
  const { id } = useParams();
  const film = id ? getFilm(id) : undefined;

  if (!film) {
    return (
      <main className="px-6 py-24 text-center">
        <DocumentTitle title="Film Not Found — Saint & Specter" />
        <p className="font-display text-2xl text-ivory">This film is not in the catalog.</p>
        <Link to="/films" className="tracked mt-8 inline-block text-[0.6rem] text-gold">
          Return to Films →
        </Link>
      </main>
    );
  }

  const craft = getCraftNote(film.id);

  return (
    <main className="pb-24">
      <DocumentTitle title={`${film.title} — Saint & Specter`} />
      <section className="mx-auto max-w-5xl px-6 pt-12">
        <p className="tracked text-center text-[0.55rem] text-gold/75">
          {film.series ?? "Saint & Specter Films"}
          {film.entry ? ` · ${film.entry}` : ""}
        </p>
        <h1 className="silver-text mt-4 text-center font-display text-3xl tracking-[0.1em] uppercase sm:text-5xl">
          {film.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-gold/80">
          <span className="tracked text-[0.5rem]">{filmYear(film)}</span>
          <Star className="h-1.5 w-1.5" />
          <span className="tracked text-[0.5rem]">{formatRuntime(film.duration_seconds)}</span>
          <Star className="h-1.5 w-1.5" />
          <span className="tracked text-[0.5rem]">{film.kind}</span>
        </div>

        <figure className="plate mt-10 overflow-hidden bg-charcoal">
          <img
            src={film.thumbnail}
            alt={film.title}
            className="mx-auto max-h-[70vh] w-full object-contain"
          />
        </figure>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={film.post_url}
            target="_blank"
            rel="noreferrer noopener"
            className="tracked border border-gold/50 bg-gold/10 px-8 py-4 text-[0.6rem] text-gold-bright transition hover:bg-gold/20"
          >
            Watch on X
          </a>
          <Link
            to="/films"
            className="tracked border border-gold/25 px-8 py-4 text-[0.6rem] text-silver transition hover:border-gold hover:text-gold"
          >
            Back to Catalog
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-6">
        <p className="tracked text-[0.52rem] text-gold/70">Synopsis</p>
        <p className="mt-4 font-serif text-xl leading-relaxed text-ivory/90 italic">
          {filmSynopsis(film)}
        </p>
        <p className="mt-6 font-body text-sm leading-relaxed text-muted">
          Thematic focus: {thematicFocus(film)}
        </p>
      </section>

      <Divider className="mx-auto mt-14 max-w-3xl px-6" />

      <section className="mx-auto mt-12 max-w-3xl px-6">
        <p className="tracked text-[0.52rem] text-gold/70">Full Caption</p>
        <div className="mt-5 whitespace-pre-wrap font-body text-base leading-relaxed text-ivory/85">
          {film.caption}
        </div>
        <p className="mt-6 font-body text-xs text-muted">{film.posted_display_et}</p>
      </section>

      {craft && (
        <>
          <Divider className="mx-auto mt-14 max-w-3xl px-6" />
          <section className="mx-auto mt-12 max-w-3xl px-6">
            <p className="tracked text-[0.52rem] text-gold/70">Director&rsquo;s Notes</p>
            <h2 className="silver-text mt-4 font-display text-2xl tracking-[0.1em] uppercase">
              Craft Breakdown
            </h2>
            <p className="mt-5 font-serif text-lg text-ivory/85 italic">{craft.logline}</p>
            <p className="mt-6 font-body text-base leading-relaxed text-ivory/80">
              {craft.directorNote}
            </p>
            <dl className="mt-10 space-y-8">
              <CraftItem label="Visual Direction" body={craft.visualDirection} />
              <CraftItem label="AI-Assisted Cinematography" body={craft.cinematography} />
              <CraftItem label="Sound Design" body={craft.sound} />
              <CraftItem label="Editing" body={craft.editing} />
            </dl>
          </section>
        </>
      )}
    </main>
  );
}

function CraftItem({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <dt className="tracked text-[0.5rem] text-gold/70">{label}</dt>
      <dd className="mt-3 font-body text-base leading-relaxed text-ivory/80">{body}</dd>
    </div>
  );
}
