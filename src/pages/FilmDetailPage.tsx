import { Link, useParams } from "react-router-dom";
import { ArchivalArtifacts } from "../components/ArchivalArtifacts";
import { DocumentTitle } from "../components/DocumentTitle";
import { FanTreatmentBadge } from "../components/FanTreatmentBadge";
import { Divider, Star } from "../components/Ornament";
import { getCraftNote } from "../data/craft";
import { getRelatedCraft } from "../data/relatedCraft";
import {
  FAN_TREATMENT_NOTICE,
  filmSynopsis,
  filmYear,
  formatRuntime,
  getFilm,
  isFanTreatment,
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
        <Link to="/films" className="tracked mt-8 inline-block text-sm text-gold-bright">
          Return to Films →
        </Link>
      </main>
    );
  }

  const craft = getCraftNote(film.id);
  const related = getRelatedCraft(film.id);
  const fanTreatment = isFanTreatment(film);
  const archivalArtifacts = film.archivalArtifacts ?? [];

  return (
    <main className="pb-24">
      <DocumentTitle
        title={
          fanTreatment
            ? `${film.title} — Fan Treatment — Saint & Specter`
            : `${film.title} — Saint & Specter`
        }
      />
      <section className="mx-auto max-w-5xl px-6 pt-12">
        <p className="tracked text-center text-sm text-gold">
          {fanTreatment
            ? "Fan Treatment"
            : (film.series ?? "Saint & Specter Films")}
          {!fanTreatment && film.entry ? ` · ${film.entry}` : ""}
        </p>
        <h1 className="silver-text mt-4 text-center font-display text-3xl tracking-[0.08em] uppercase sm:text-5xl">
          {film.title}
        </h1>
        {fanTreatment && (
          <p className="mt-4 flex justify-center">
            <FanTreatmentBadge />
          </p>
        )}
        {film.identification && (
          <p className="mt-4 text-center font-body text-lg text-muted">
            {film.identification}
          </p>
        )}
        {fanTreatment && (
          <p className="mx-auto mt-5 max-w-2xl text-center font-body text-base leading-relaxed text-muted">
            {FAN_TREATMENT_NOTICE}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-gold">
          <span className="tracked text-xs">{filmYear(film)}</span>
          <Star className="h-1.5 w-1.5" />
          <span className="tracked text-xs">{formatRuntime(film.duration_seconds)}</span>
          <Star className="h-1.5 w-1.5" />
          <span className="tracked text-xs">{film.kind}</span>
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
            className="tracked border border-line bg-gold/15 px-8 py-4 text-sm text-gold-bright transition hover:bg-gold/25"
          >
            Watch on X
          </a>
          <Link
            to="/films"
            className="tracked border border-line px-8 py-4 text-sm text-silver transition hover:border-gold hover:text-gold-bright"
          >
            Back to Catalog
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-6">
        <p className="tracked text-sm text-gold">Synopsis</p>
        <p className="mt-4 font-serif text-xl leading-relaxed text-ivory italic">
          {filmSynopsis(film)}
        </p>
        <p className="mt-6 font-body text-base leading-relaxed text-muted">
          Thematic focus: {thematicFocus(film)}
        </p>
      </section>

      <Divider className="mx-auto mt-14 max-w-3xl px-6" />

      <section className="mx-auto mt-12 max-w-3xl px-6">
        <p className="tracked text-sm text-gold">Full Caption</p>
        <div className="mt-5 whitespace-pre-wrap font-body text-lg leading-relaxed text-ivory">
          {film.caption}
        </div>
        {fanTreatment && (
          <p className="mt-6 font-body text-base leading-relaxed text-muted">
            Caption preserved from the original post. This film remains a
            non-commercial fan treatment and is not an official or authorized
            adaptation.
          </p>
        )}
        <p className="mt-6 font-body text-base text-muted">{film.posted_display_et}</p>
      </section>

      {craft && (
        <>
          <Divider className="mx-auto mt-14 max-w-3xl px-6" />
          <section className="mx-auto mt-12 max-w-3xl px-6">
            <p className="tracked text-sm text-gold">Director&rsquo;s Notes &amp; Craft</p>
            <h2 className="silver-text mt-4 font-display text-2xl tracking-[0.08em] uppercase">
              How the Film Was Directed
            </h2>
            <p className="mt-4 font-body text-base text-muted">{craft.identification}</p>
            <p className="mt-5 font-serif text-xl text-ivory italic">{craft.logline}</p>
            <p className="mt-6 font-body text-lg leading-relaxed text-ivory">
              {craft.directorNote}
            </p>
            <CraftDetails craft={craft} />
          </section>
        </>
      )}

      {archivalArtifacts.length > 0 && (
        <>
          <Divider
            className={`mx-auto mt-14 px-6 ${
              archivalArtifacts.length > 1 ? "max-w-5xl" : "max-w-3xl"
            }`}
          />
          <section
            className={`mx-auto mt-12 px-6 ${
              archivalArtifacts.length > 1 ? "max-w-5xl" : "max-w-3xl"
            }`}
          >
            <ArchivalArtifacts artifacts={archivalArtifacts} />
          </section>
        </>
      )}

      {related && (
        <>
          <Divider className="mx-auto mt-14 max-w-3xl px-6" />
          <section className="mx-auto mt-12 max-w-3xl px-6">
            <p className="tracked text-sm text-gold">Related Craft &amp; Influences</p>
            <h2 className="silver-text mt-4 font-display text-2xl tracking-[0.08em] uppercase">
              Continue the Journal
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-muted">
              These Marginalia leaves and the director’s cinematic lineage sit
              beside the craft of this film.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {related.leaves.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/marginalia/${item.slug}`}
                    className="inline-flex min-h-11 items-center border border-line bg-obsidian-raised px-4 py-3 font-body text-sm text-ivory transition hover:border-gold hover:text-gold-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {related.includeInfluences && (
                <li>
                  <Link
                    to="/portfolio#cinematic-influences"
                    className="inline-flex min-h-11 items-center border border-line bg-gold/15 px-4 py-3 font-body text-sm text-gold-bright transition hover:bg-gold/25"
                  >
                    Cinematic &amp; Horror Influences
                  </Link>
                </li>
              )}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}

function CraftDetails({
  craft,
}: {
  craft: {
    visualDirection?: string;
    cinematography?: string;
    sound?: string;
    editing?: string;
  };
}) {
  const items = [
    { label: "Visual Direction", body: craft.visualDirection },
    { label: "AI-Assisted Cinematography", body: craft.cinematography },
    { label: "Sound Design", body: craft.sound },
    { label: "Editing", body: craft.editing },
  ].filter((item): item is { label: string; body: string } => Boolean(item.body?.trim()));

  if (items.length === 0) return null;

  return (
    <dl className="mt-10 space-y-8">
      {items.map((item) => (
        <CraftItem key={item.label} label={item.label} body={item.body} />
      ))}
    </dl>
  );
}

function CraftItem({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <dt className="tracked text-sm text-gold">{label}</dt>
      <dd className="mt-3 font-body text-lg leading-relaxed text-ivory">{body}</dd>
    </div>
  );
}
