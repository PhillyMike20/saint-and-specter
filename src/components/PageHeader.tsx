import type { ReactNode } from "react";
import { Star } from "./Ornament";

export function PageHeader({
  eyebrow,
  title,
  intro,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  compact?: boolean;
}) {
  return (
    <header
      className={`mx-auto max-w-3xl px-6 text-center ${
        compact ? "pt-14 pb-2 sm:pt-16" : "pt-16 pb-4 sm:pt-24"
      }`}
    >
      <p className="tracked text-sm text-gold">{eyebrow}</p>
      <h1
        className={`silver-text mt-4 font-display text-3xl tracking-[0.12em] uppercase sm:text-5xl ${
          compact ? "sm:text-4xl" : ""
        }`}
      >
        {title}
      </h1>
      <div className="mt-5 flex items-center justify-center gap-3 text-gold">
        <span className="rule-gold w-14" />
        <Star className="h-2.5 w-2.5" />
        <span className="rule-gold w-14" />
      </div>
      {intro && (
        <div className="mx-auto mt-6 max-w-xl font-body text-lg leading-relaxed text-muted">
          {typeof intro === "string" ? <p>{intro}</p> : intro}
        </div>
      )}
    </header>
  );
}
