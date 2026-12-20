import { DocumentTitle } from "../components/DocumentTitle";
import { Divider } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import { SupportSection } from "../components/SupportSection";
import { YouTubeEmbed } from "../components/YouTubeEmbed";

export function ArchivePage() {
  return (
    <main>
      <DocumentTitle title="Archive — The Librarian | Saint & Specter" />
      <PageHeader
        eyebrow="About"
        title="The Archive"
        intro="An archive devoted to the sacred, the strange, and the stories humanity refuses to forget."
      />

      <section className="mx-auto max-w-3xl space-y-6 px-6 py-12">
        <p className="font-body text-base leading-relaxed text-ivory/80">
          Saint &amp; Specter explores mythology, fantasy literature, sacred art,
          folklore, horror, history, old illustration, illuminated manuscripts,
          and emerging creative technology. The films, exhibitions, and notes
          gathered here take forgotten gods, haunted places, imagined kingdoms,
          saints, monsters, relics, and legends seriously enough to picture them
          properly.
        </p>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="tracked text-center text-[0.55rem] text-gold/75">Welcome</p>
        <h2 className="silver-text mt-4 text-center font-display text-3xl tracking-[0.12em] uppercase">
          The Librarian Welcomes You
        </h2>
        <div className="plate mx-auto mt-10 aspect-video max-w-3xl overflow-hidden bg-charcoal">
          <YouTubeEmbed
            videoId="-roV3A2jI1U"
            title="The Librarian Welcomes You to Saint & Specter"
            poster="/media/librarian/librarian-welcome-youtube-thumb-maxresdefault.jpg"
          />
        </div>
        <p className="mt-4 text-center font-body text-sm text-muted">
          The Librarian Welcomes You to Saint &amp; Specter
        </p>
      </section>

      <Divider className="mx-auto max-w-3xl px-6" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <figure>
            <img
              src="/media/librarian/librarian.jpg"
              alt="The Librarian, a cloaked keeper of the Archive holding an old lantern"
              width={1280}
              height={1280}
              loading="lazy"
              className="w-full"
            />
          </figure>
          <div>
            <p className="tracked text-[0.58rem] text-gold/75">The Librarian</p>
            <div className="mt-7 space-y-5 font-serif text-2xl leading-snug text-ivory italic sm:text-[1.7rem]">
              <p>
                &ldquo;No one remembers when the Librarian first took charge of
                the Archive.
              </p>
              <p>Some say he merely catalogs its contents.</p>
              <p>
                Others suspect he has been collecting its stories far longer
                than anyone realizes.
              </p>
              <p>He is rarely seen without his lantern.</p>
              <p>
                If you encounter him among the stacks, listen carefully.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <SupportSection compact />
    </main>
  );
}
