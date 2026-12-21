import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import { FilmCard } from "../components/FilmCard";
import { SupportSection } from "../components/SupportSection";
import { homepageFilms } from "../data/films";

const pillars = ["Myth", "Literature", "Faith", "Fantasy", "The Supernatural"];

export function HomePage() {
  return (
    <main>
      <DocumentTitle title="Saint & Specter — Mythic Gothic Cinema" />

      <section className="relative isolate overflow-hidden">
        <img
          src="/media/brand/banner.jpg"
          alt="Saint & Specter — a ruined Gothic arch beneath a full moon, reflected in dark water"
          className="aspect-[3/1] w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
      </section>

      <section className="relative -mt-10 px-6 pb-8 text-center sm:-mt-14">
        <img
          src="/media/brand/profile-logo.jpg"
          alt="Saint & Specter medallion: the Saint and the hooded Specter"
          className="mx-auto h-24 w-24 rounded-full border border-line object-cover shadow-[0_0_40px_rgba(212,162,76,0.25)] sm:h-28 sm:w-28"
        />
        <h1 className="silver-text mt-6 font-display text-4xl tracking-[0.16em] uppercase sm:text-6xl">
          Saint &amp; Specter
        </h1>
        <div className="mt-5 flex items-center justify-center gap-3 text-gold">
          <span className="rule-gold w-14" />
          <Star className="h-2.5 w-2.5" />
          <span className="rule-gold w-14" />
        </div>
        <p className="tracked mt-5 text-sm text-gold sm:text-base">
          {pillars.join(" · ")}
        </p>
        <p className="mt-6 font-display text-xl tracking-[0.12em] text-gold-bright uppercase sm:text-2xl">
          Where the sacred meets the strange
        </p>
        <div className="mx-auto mt-8 w-full max-w-3xl">
          <div className="plate overflow-hidden bg-charcoal shadow-[0_0_40px_rgba(212,162,76,0.18)]">
            <iframe
              src="https://www.youtube.com/embed/-roV3A2jI1U"
              title="The Librarian Welcomes You to Saint & Specter"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
              className="aspect-video h-auto w-full"
            />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/films"
            className="tracked border border-line bg-gold/15 px-8 py-4 text-sm text-gold-bright transition hover:bg-gold/25"
          >
            Watch the Films
          </Link>
          <Link
            to="/gallery"
            className="tracked border border-line px-8 py-4 text-sm text-silver transition hover:border-gold hover:text-gold-bright"
          >
            View the Plates
          </Link>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6 py-8" />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <header className="text-center">
          <p className="tracked text-sm text-gold">Flagship Cinema</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.12em] uppercase sm:text-4xl">
            The Films
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-muted">
            Series introductions, case files, and standalone shorts from Saint
            &amp; Specter. Open the catalog for the full cinema, or enter a
            flagship series.
          </p>
        </header>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {homepageFilms.map((film, index) => (
            <div
              key={film.id}
              className={
                index === homepageFilms.length - 2
                  ? "lg:col-span-2 lg:col-start-2"
                  : "lg:col-span-2"
              }
            >
              <FilmCard film={film} />
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/films"
            className="tracked text-sm text-gold-bright transition hover:text-gold"
          >
            Enter the Full Catalog →
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-8 grid max-w-6xl gap-px bg-line md:grid-cols-3">
        <Link to="/series" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-sm text-gold">Flagship Series</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.08em] text-ivory uppercase">
            Serialized Worlds
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-base leading-relaxed text-muted">
            Field Notes, Codex Draconis, and Inferno, each with a direct path
            into the films.
          </p>
        </Link>
        <Link to="/old-masters-ai" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-sm text-gold">Old Masters AI</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.08em] text-ivory uppercase">
            Illustration for Story
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-base leading-relaxed text-muted">
            Choose a Master from the studio’s artistic ancestry, describe what
            you imagine, and receive a prompt shaped by that visual language.
          </p>
        </Link>
        <Link to="/marginalia" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-sm text-gold">Marginalia</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.08em] text-ivory uppercase">
            Notes from the Edge
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-base leading-relaxed text-muted">
            A director’s journal: atmosphere, the Sublime, living images, and
            the films that taught me how to look.
          </p>
        </Link>
      </section>

      <SupportSection />
    </main>
  );
}
