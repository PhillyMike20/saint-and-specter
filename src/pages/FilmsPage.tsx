import { useMemo, useState } from "react";
import { DocumentTitle } from "../components/DocumentTitle";
import { FilmCard } from "../components/FilmCard";
import { PageHeader } from "../components/PageHeader";
import { filmSeries, films, type FilmKind } from "../data/films";

const kinds: Array<FilmKind | "all"> = [
  "all",
  "flagship",
  "cinematic short",
  "montage",
  "short clip",
];

export function FilmsPage() {
  const [series, setSeries] = useState("all");
  const [kind, setKind] = useState<(typeof kinds)[number]>("all");

  const visible = useMemo(() => {
    return films.filter((film) => {
      const seriesOk = series === "all" || film.series === series;
      const kindOk = kind === "all" || film.kind === kind;
      return seriesOk && kindOk;
    });
  }, [series, kind]);

  return (
    <main>
      <DocumentTitle title="Films — Saint & Specter" />
      <PageHeader
        eyebrow="Cinema Catalog"
        title="The Films"
        intro={`${films.length} published shorts from Saint & Specter. Filter by series or form, then open a film for its caption, runtime, watch link, and director’s notes. Tolkien-inspired pieces are listed as non-commercial fan treatments.`}
      />

      <section className="mx-auto max-w-7xl px-6 pt-8 pb-20">
        <div className="flex flex-col gap-6">
          <div>
            <p className="tracked text-center text-sm text-gold">Series</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <FilterChip active={series === "all"} onClick={() => setSeries("all")}>
                All Series
              </FilterChip>
              {filmSeries.map((name) => (
                <FilterChip
                  key={name}
                  active={series === name}
                  onClick={() => setSeries(name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>
          </div>
          <div>
            <p className="tracked text-center text-sm text-gold">Form</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {kinds.map((value) => (
                <FilterChip
                  key={value}
                  active={kind === value}
                  onClick={() => setKind(value)}
                >
                  {value === "all" ? "All Forms" : value}
                </FilterChip>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-center font-body text-base text-muted">
          {visible.length} {visible.length === 1 ? "film" : "films"}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </section>
    </main>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tracked min-h-11 border px-4 py-2 text-xs transition ${
        active
          ? "border-gold bg-gold/15 text-gold-bright"
          : "border-line text-gold hover:border-gold hover:text-gold-bright"
      }`}
    >
      {children}
    </button>
  );
}
