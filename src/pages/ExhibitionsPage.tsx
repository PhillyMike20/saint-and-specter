import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import { exhibitions } from "../data/exhibitions";

export function ExhibitionsPage() {
  return (
    <main>
      <DocumentTitle title="Exhibitions — Curated by the Librarian | Saint & Specter" />
      <PageHeader
        eyebrow="Curated by the Librarian"
        title="Exhibitions"
        intro="Sequences of plates hung together for a season — each one a longer journey through a single realm of the Archive."
      />
      <Divider className="mx-auto max-w-3xl px-6" />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 justify-items-center gap-12">
          {exhibitions.map((exhibition) => (
            <Link
              key={exhibition.slug}
              to={`/exhibitions/${exhibition.slug}`}
              className="plate group relative block w-full max-w-2xl overflow-hidden bg-charcoal"
            >
              <img
                src={exhibition.image}
                alt={exhibition.title}
                loading="lazy"
                className="h-80 w-full object-cover opacity-50 transition-opacity duration-[1400ms] group-hover:opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/20" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                <span className="tracked text-[0.5rem] text-gold/70">
                  Exhibition {exhibition.no}
                </span>
                <span className="tracked text-[0.5rem] text-gold/70">{exhibition.status}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="tracked text-[0.5rem] text-gold/70">{exhibition.subtitle}</p>
                <h2 className="mt-4 font-display text-2xl tracking-[0.12em] text-ivory uppercase transition-colors group-hover:text-gold-bright">
                  {exhibition.title}
                </h2>
                <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-ivory/70">
                  {exhibition.blurb}
                </p>
                <div className="mt-5 flex items-center gap-3 text-gold/70">
                  <Star className="h-2 w-2" />
                  <span className="tracked text-[0.5rem]">{exhibition.plates} PLATES</span>
                  <span className="text-gold/40">•</span>
                  <span className="tracked text-[0.5rem]">{exhibition.videos} VIDEOS</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Star className="mx-auto h-2.5 w-2.5 text-gold/70" />
          <p className="tracked mt-5 text-[0.5rem] text-muted">
            Further exhibitions pending hanging
          </p>
        </div>
      </section>
    </main>
  );
}
