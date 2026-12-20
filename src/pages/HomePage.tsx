import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import { FilmCard } from "../components/FilmCard";
import { SupportSection } from "../components/SupportSection";
import { exhibitionBanner } from "../data/exhibitions";
import { flagshipFilms } from "../data/films";

const pillars = ["Myth", "Literature", "Faith", "Fantasy", "The Supernatural"];

export function HomePage() {
  return (
    <main>
      <DocumentTitle title="Saint & Specter — Cinematic AI Short Films" />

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
          className="mx-auto h-24 w-24 rounded-full border border-gold/40 object-cover shadow-[0_0_40px_rgba(212,162,76,0.25)] sm:h-28 sm:w-28"
        />
        <h1 className="silver-text mt-6 font-display text-4xl tracking-[0.16em] uppercase sm:text-6xl">
          Saint &amp; Specter
        </h1>
        <div className="mt-5 flex items-center justify-center gap-3 text-gold">
          <span className="rule-gold w-14" />
          <Star className="h-2.5 w-2.5" />
          <span className="rule-gold w-14" />
        </div>
        <p className="tracked mt-5 text-[0.62rem] text-gold sm:text-[0.72rem]">
          {pillars.join(" · ")}
        </p>
        <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-ivory/80 italic sm:text-xl">
          Cinematic AI short films from a gothic archive — directed by Michael
          Stirm II.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/films"
            className="tracked border border-gold/50 bg-gold/10 px-8 py-4 text-[0.62rem] text-gold-bright transition hover:bg-gold/20"
          >
            Watch the Films
          </Link>
          <Link
            to="/portfolio"
            className="tracked border border-gold/30 px-8 py-4 text-[0.62rem] text-silver transition hover:border-gold hover:text-gold-bright"
          >
            Directing Portfolio
          </Link>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6 py-8" />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <header className="text-center">
          <p className="tracked text-[0.58rem] text-gold/75">Flagship Cinema</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.14em] uppercase sm:text-4xl">
            The Films
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed text-muted">
            Nine flagship shorts lead the catalog — series launches, case files,
            and standalone tributes. The full cinema holds twenty published works.
          </p>
        </header>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipFilms.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/films"
            className="tracked text-[0.6rem] text-gold transition hover:text-gold-bright"
          >
            Enter the Full Catalog →
          </Link>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="relative isolate mt-8 overflow-hidden">
        <img
          src={exhibitionBanner.image}
          alt={exhibitionBanner.title}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-obsidian/55" />
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="tracked text-[0.58rem] text-gold/80">{exhibitionBanner.eyebrow}</p>
          <h2 className="silver-text mt-5 font-display text-3xl tracking-[0.12em] uppercase sm:text-5xl">
            {exhibitionBanner.title}
          </h2>
          <p className="mt-6 font-serif text-lg text-ivory italic">{exhibitionBanner.subtitle}</p>
          <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-relaxed text-ivory/70">
            {exhibitionBanner.quote}
          </p>
          <Link
            to={exhibitionBanner.href}
            className="tracked mt-10 inline-block border border-gold/45 px-9 py-4 text-[0.6rem] text-gold transition hover:border-gold hover:text-gold-bright"
          >
            {exhibitionBanner.cta} →
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-px bg-gold/10 md:grid-cols-3">
        <Link to="/old-masters-ai" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-[0.52rem] text-gold/70">Old Masters AI</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.1em] text-ivory uppercase">
            Resurrect the Masters
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-sm leading-relaxed text-muted">
            Choose a Master, describe what you imagine, and receive a custom
            prompt for the image generator of your choice.
          </p>
        </Link>
        <Link to="/marginalia" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-[0.52rem] text-gold/70">Marginalia</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.1em] text-ivory uppercase">
            Notes from the Edge
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-sm leading-relaxed text-muted">
            Essays on imagination, intention, and the image that exists before
            the image.
          </p>
        </Link>
        <Link to="/archive" className="bg-obsidian px-8 py-14 text-center">
          <p className="tracked text-[0.52rem] text-gold/70">The Archive</p>
          <h2 className="mt-5 font-display text-xl tracking-[0.1em] text-ivory uppercase">
            The Librarian Welcomes You
          </h2>
          <p className="mx-auto mt-5 max-w-sm font-body text-sm leading-relaxed text-muted">
            Meet the keeper of the stacks, and hear the welcome that opens the
            Archive.
          </p>
        </Link>
      </section>

      <SupportSection />
    </main>
  );
}
