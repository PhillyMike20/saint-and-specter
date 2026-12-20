import { Link } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import { howItsMade } from "../data/craft";
import {
  filmSynopsis,
  filmYear,
  films,
  formatRuntime,
  thematicFocus,
} from "../data/films";

export function PortfolioPage() {
  return (
    <main className="pb-24">
      <DocumentTitle title="Portfolio — Michael Stirm II | Saint & Specter" />
      <PageHeader
        eyebrow="Filmmaker"
        title="Michael Stirm II"
        intro="Director of Saint & Specter Films. A cinema practice devoted to myth, literature, faith, fantasy, and the supernatural."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-[0.8fr_1.2fr]">
        <img
          src="/media/brand/profile-logo.jpg"
          alt="Saint & Specter medallion"
          className="mx-auto w-56 rounded-full border border-gold/30 object-cover"
        />
        <div>
          <p className="tracked text-[0.55rem] text-gold/75">Artistic Statement</p>
          <div className="mt-5 space-y-5 font-body text-base leading-relaxed text-ivory/85">
            <p>
              I make short films that treat old stories as living cinema. The
              work sits where sacred image and gothic dread meet: dragons as
              chronicle, forbidden texts as case files, thresholds as invitations.
            </p>
            <p>
              Saint &amp; Specter is the studio name for that practice. Each film
              is written, directed, and finished as a complete miniature — image,
              sound, title, and aftermath — then published for an audience that
              still wants myth to feel dangerous and beautiful.
            </p>
            <p>
              AI-assisted tools are part of the camera department. They do not
              replace intention. The image before the image — the imagined work
              that exists before generation — remains the director&rsquo;s
              responsibility.
            </p>
          </div>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-[0.55rem] text-gold/75">Selected Filmography</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.12em] uppercase">
            2026
          </h2>
        </header>

        <div className="mt-12 space-y-5 md:hidden">
          {films.map((film) => (
            <article key={film.id} className="border border-gold/15 bg-obsidian-raised p-5">
              <p className="tracked text-[0.48rem] text-gold/70">
                {filmYear(film)} · {formatRuntime(film.duration_seconds)}
              </p>
              <Link
                to={`/films/${film.id}`}
                className="mt-3 block font-display text-lg tracking-[0.06em] text-ivory uppercase"
              >
                {film.title}
              </Link>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                {filmSynopsis(film)}
              </p>
              <p className="mt-3 font-body text-sm text-ivory/80">
                <span className="tracked mr-2 text-[0.48rem] text-gold/70">Series</span>
                {film.series ?? "Standalone"}
              </p>
              <p className="mt-2 font-body text-sm text-ivory/80">
                <span className="tracked mr-2 text-[0.48rem] text-gold/70">Role</span>
                Director, Writer, AI Cinematography, Sound, Edit
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                <span className="tracked mr-2 text-[0.48rem] text-gold/70">Focus</span>
                {thematicFocus(film)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold/20">
                {["Year", "Title", "Runtime", "Series", "Role", "Thematic Focus"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="tracked px-3 py-3 text-[0.48rem] text-gold/70"
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {films.map((film) => (
                <tr key={film.id} className="border-b border-gold/10 align-top">
                  <td className="px-3 py-4 font-body text-sm text-muted">{filmYear(film)}</td>
                  <td className="px-3 py-4">
                    <Link
                      to={`/films/${film.id}`}
                      className="font-display text-sm tracking-[0.06em] text-ivory uppercase hover:text-gold-bright"
                    >
                      {film.title}
                    </Link>
                    <p className="mt-2 max-w-xs font-body text-xs leading-relaxed text-muted">
                      {filmSynopsis(film)}
                    </p>
                  </td>
                  <td className="px-3 py-4 font-body text-sm text-ivory/80">
                    {formatRuntime(film.duration_seconds)}
                  </td>
                  <td className="px-3 py-4 font-body text-sm text-ivory/80">
                    {film.series ?? "Standalone"}
                  </td>
                  <td className="px-3 py-4 font-body text-sm text-ivory/80">
                    Director, Writer, AI Cinematography, Sound, Edit
                  </td>
                  <td className="px-3 py-4 font-body text-sm leading-relaxed text-muted">
                    {thematicFocus(film)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <header className="text-center">
          <p className="tracked text-[0.55rem] text-gold/75">Process</p>
          <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.12em] uppercase">
            How It&rsquo;s Made
          </h2>
        </header>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {howItsMade.map((stage) => (
            <article key={stage.step} className="border border-gold/15 bg-obsidian-raised p-7">
              <p className="tracked text-[0.52rem] text-gold/70">Stage {stage.step}</p>
              <h3 className="mt-3 font-display text-xl tracking-[0.08em] text-ivory uppercase">
                {stage.title}
              </h3>
              <p className="mt-4 font-body text-sm leading-relaxed text-ivory/75">{stage.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
