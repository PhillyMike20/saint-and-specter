import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { FanTreatmentBadge } from "../components/FanTreatmentBadge";
import { Divider, Star } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import { formatRuntime, getFilm, isFanTreatment } from "../data/films";
import { flagshipSeries } from "../data/series";

export function SeriesPage() {
  return (
    <main className="pb-24">
      <DocumentTitle title="Flagship Series — Saint & Specter" />
      <PageHeader
        eyebrow="Serialized Worlds"
        title="Flagship Series"
        intro="Saint & Specter’s flagship serialized worlds, framed as cinema and linked directly to each film."
      />

      <div className="mx-auto mt-8 max-w-6xl space-y-20 px-6">
        {flagshipSeries.map((series) => (
          <section key={series.slug} id={series.slug}>
            <header className="max-w-3xl">
              <p className="tracked text-sm text-gold">Flagship Series</p>
              <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.1em] uppercase sm:text-4xl">
                {series.title}
              </h2>
              <p className="mt-5 font-body text-lg leading-relaxed text-ivory">
                {series.framing}
              </p>
            </header>

            <div className="mt-10 grid gap-6">
              {series.entries.map((entry) => {
                const film = getFilm(entry.filmId);
                if (!film) return null;
                return (
                  <Link
                    key={entry.filmId}
                    to={`/films/${film.id}`}
                    className="plate group grid overflow-hidden bg-obsidian-raised md:grid-cols-[minmax(0,18rem)_1fr]"
                  >
                    <img
                      src={film.thumbnail}
                      alt={film.title}
                      className="aspect-video h-full w-full object-cover md:aspect-auto"
                    />
                    <div className="flex flex-col justify-center px-6 py-6">
                      <p className="tracked text-xs text-gold">{entry.label}</p>
                      <h3 className="mt-3 font-display text-2xl tracking-[0.06em] text-ivory uppercase group-hover:text-gold-bright">
                        {film.title}
                      </h3>
                      {isFanTreatment(film) && (
                        <p className="mt-3">
                          <FanTreatmentBadge />
                        </p>
                      )}
                      {film.identification && (
                        <p className="mt-3 font-body text-base text-muted">
                          {film.identification}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-3 text-gold">
                        <Star className="h-2 w-2" />
                        <span className="font-body text-sm text-silver">
                          {formatRuntime(film.duration_seconds)}
                        </span>
                        <span className="tracked text-xs text-gold-bright">
                          Open film →
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
            <Divider className="mt-16" />
          </section>
        ))}
      </div>
    </main>
  );
}
