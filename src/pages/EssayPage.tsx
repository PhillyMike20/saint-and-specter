import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import {
  formatEssayDate,
  getEssay,
  getEssayNeighbours,
  romanNumeral,
  type Essay,
} from "../data/marginalia";

function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-ivory">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <span key={index}>{part}</span>;
  });
}

function EssayBody({ essay }: { essay: Essay }) {
  return (
    <div className="space-y-7">
      {essay.content.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={index}
              className="tracked pt-6 font-display text-base text-gold uppercase sm:pt-8"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="my-4 border-l border-line py-2 pl-6 font-display text-xl leading-relaxed text-ivory italic sm:text-2xl"
            >
              {renderInline(block.text)}
              {block.attribution && (
                <footer className="tracked mt-4 text-xs text-gold not-italic">
                  {block.attribution}
                </footer>
              )}
            </blockquote>
          );
        }
        if (block.type === "emphasis") {
          return (
            <p
              key={index}
              className="font-body text-[1.05rem] leading-[1.75] text-ivory italic sm:leading-[1.9]"
            >
              {renderInline(block.text)}
            </p>
          );
        }
        return (
            <p
              key={index}
              className="font-body text-[1.05rem] leading-[1.75] text-ivory sm:leading-[1.9]"
            >
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}

export function EssayPage() {
  const { slug } = useParams();
  const essay = slug ? getEssay(slug) : undefined;

  if (!essay) {
    return (
      <main className="px-6 py-24 text-center">
        <DocumentTitle title="Leaf Not Found — Marginalia | Saint & Specter" />
        <p className="font-display text-2xl text-ivory">This leaf is unwritten.</p>
        <Link to="/marginalia" className="tracked mt-8 inline-block text-sm text-gold-bright">
          Return to Marginalia →
        </Link>
      </main>
    );
  }

  const { previous, next } = getEssayNeighbours(essay.slug);

  return (
    <main>
      <DocumentTitle title={`${essay.title} | Marginalia — Saint & Specter`} />
      <header className="mx-auto max-w-2xl px-6 pt-10 text-center sm:pt-20">
        <p className="tracked text-sm text-gold">Marginalia</p>
        <p className="tracked mt-4 text-xs text-muted">
          Leaf {romanNumeral(essay.essayNumber)}
          {` · ${essay.thematicTag}`}
        </p>
        <h1 className="silver-text mt-6 font-display text-2xl leading-tight tracking-[0.06em] text-balance uppercase sm:text-4xl sm:tracking-[0.1em]">
          {essay.title}
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-muted">
          {essay.subtitle}
        </p>
        {essay.author && (
          <p className="tracked mt-6 text-sm text-ivory">{essay.author}</p>
        )}
        <div className="mt-4 flex items-center justify-center gap-3 text-gold">
          <span className="tracked text-xs">{formatEssayDate(essay.publicationDate)}</span>
          <Star className="h-1.5 w-1.5" />
          <span className="tracked text-xs">{essay.readingTime} MIN READ</span>
        </div>
      </header>

      {essay.featuredImage && (
        <figure className="mx-auto mt-8 max-w-5xl px-6 sm:mt-14">
          <img
            src={essay.featuredImage}
            alt={essay.featuredImageAlt ?? essay.title}
            className="w-full object-contain"
          />
        </figure>
      )}

      <Divider className="mx-auto mt-8 max-w-2xl px-6 sm:mt-14" />

      <article className="mx-auto max-w-[38rem] px-6 py-10 sm:py-16">
        <EssayBody essay={essay} />
        {essay.closingThought && (
          <p className="mt-14 border-t border-line pt-10 text-center font-display text-lg text-gold italic">
            {essay.closingThought}
          </p>
        )}
      </article>

      <nav className="mx-auto max-w-3xl border-t border-line px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2">
          <div className="text-center sm:text-left">
            {previous && (
              <Link to={`/marginalia/${previous.slug}`} className="group block">
                <p className="tracked text-xs text-gold">Previous Leaf</p>
                <p className="mt-3 font-display text-sm tracking-[0.1em] text-ivory uppercase group-hover:text-gold-bright">
                  {previous.title}
                </p>
              </Link>
            )}
          </div>
          <div className="text-center sm:text-right">
            {next && (
              <Link to={`/marginalia/${next.slug}`} className="group block">
                <p className="tracked text-xs text-gold">Next Leaf</p>
                <p className="mt-3 font-display text-sm tracking-[0.1em] text-ivory uppercase group-hover:text-gold-bright">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </div>
        <div className="mt-14 text-center">
          <Star className="mx-auto h-2 w-2 text-gold" />
          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
            <Link
              to="/marginalia"
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              Return to Marginalia →
            </Link>
            <Link
              to="/portfolio"
              className="tracked inline-flex min-h-11 items-center text-sm text-gold-bright hover:text-gold"
            >
              Director’s Profile →
            </Link>
          </div>
        </div>
      </nav>
    </main>
  );
}
