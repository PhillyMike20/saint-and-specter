import { Link } from "react-router-dom";
import { FanTreatmentBadge } from "./FanTreatmentBadge";
import { formatRuntime, isFanTreatment, type Film } from "../data/films";

export function FilmCard({ film }: { film: Film }) {
  const fanTreatment = isFanTreatment(film);

  return (
    <article className="group plate overflow-hidden bg-obsidian-raised">
      <Link to={`/films/${film.id}`} className="block">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={film.thumbnail}
            alt={film.title}
            loading="lazy"
            className={`h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100 ${
              film.orientation === "portrait" ? "object-top" : "object-center"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
          {fanTreatment ? (
            <FanTreatmentBadge className="absolute top-3 left-3" />
          ) : (
            <span className="tracked absolute top-3 left-3 bg-obsidian/80 px-2 py-1 text-xs text-gold-bright">
              {film.kind === "flagship" ? "Flagship" : film.kind}
            </span>
          )}
          <span className="absolute right-3 bottom-3 bg-obsidian/80 px-2 py-1 font-body text-sm text-ivory">
            {formatRuntime(film.duration_seconds)}
          </span>
        </div>
        <div className="px-5 py-5">
          {fanTreatment ? (
            <p className="tracked text-xs text-gold">Fan Treatment</p>
          ) : (
            film.series && <p className="tracked text-xs text-gold">{film.series}</p>
          )}
          {film.identification && (
            <p className="mt-2 font-body text-sm text-muted">{film.identification}</p>
          )}
          <h3 className="mt-2 font-display text-lg tracking-[0.06em] text-ivory uppercase transition-colors group-hover:text-gold-bright">
            {film.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
