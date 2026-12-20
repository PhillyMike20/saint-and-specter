import { Star } from "./Ornament";

export function SupportSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="support"
      className={`mx-auto max-w-3xl px-6 text-center ${compact ? "py-16" : "py-20 sm:py-28"}`}
    >
      <div className="mx-auto w-40 sm:w-52">
        <img
          src="/media/support/lantern.gif"
          alt="An antique brass lantern with a flickering golden flame"
          width={480}
          height={480}
          loading="lazy"
          className="h-auto w-full drop-shadow-[0_0_28px_rgba(240,185,77,0.45)]"
        />
      </div>
      <Star className="mx-auto mt-8 h-3 w-3 text-gold/70" />
      <h2 className="silver-text mt-7 font-display text-2xl tracking-[0.16em] uppercase sm:text-3xl">
        Keep the Lantern Burning
      </h2>
      <p className="mx-auto mt-8 max-w-xl font-body text-base leading-relaxed text-ivory/75">
        Saint &amp; Specter is an independent exploration of mythology, fantasy,
        faith, history, and the strange through art and storytelling. If
        you&rsquo;ve enjoyed wandering through the Archive, you can help keep the
        lantern burning and support what comes next.
      </p>
      <a
        href="https://ko-fi.com/saintandspecter"
        target="_blank"
        rel="noreferrer noopener"
        className="tracked mt-12 inline-block border border-gold/40 px-9 py-4 text-[0.62rem] text-gold transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:text-gold-bright"
      >
        Support Saint &amp; Specter
      </a>
    </section>
  );
}
