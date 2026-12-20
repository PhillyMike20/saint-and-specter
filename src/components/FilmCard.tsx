import { Link } from "react-router-dom";
import { formatRuntime, type Film } from "../data/films";

export function FilmCard({ film }: { film: Film }) {
  return (
    <article className="group plate overflow-hidden bg-obsidian-raised">
      <Link to={`/films/${film.id}`} className="block">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={film.thumbnail}
            alt={film.title}
            loading="lazy"
            className={`h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100 ${
              film.orientation === "portrait" ? "object-top" : "object-center"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
          <span className="tracked absolute top-3 left-3 text-[0.52rem] text-gold">
            {film.kind === "flagship" ? "Flagship" : film.kind}
          </span>
          <span className="absolute right-3 bottom-3 font-body text-xs text-ivory/80">
            {formatRuntime(film.duration_seconds)}
          </span>
        </div>
        <div className="px-5 py-5">
          {film.series && (
            <p className="tracked text-[0.5rem] text-gold/70">{film.series}</p>
          )}
          <h3 className="mt-2 font-display text-lg tracking-[0.08em] text-ivory uppercase transition-colors group-hover:text-gold-bright">
            {film.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
