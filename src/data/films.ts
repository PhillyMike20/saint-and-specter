import filmsJson from "./films.json";

export type FilmKind = "flagship" | "cinematic short" | "montage" | "short clip";

export interface FilmMetrics {
  views: number;
  likes: number;
  bookmarks: number;
  reposts: number;
  replies: number;
  quotes: number;
}

export const archivalArtifactKinds = {
  storyboard: "storyboard",
  conceptArt: "conceptArt",
  comicPage: "comicPage",
} as const;

export type ArchivalArtifactKind =
  (typeof archivalArtifactKinds)[keyof typeof archivalArtifactKinds];

export interface FilmArchivalArtifact {
  kind: ArchivalArtifactKind;
  src: string;
  alt: string;
  title: string;
  directorNote: string;
}

export interface FilmSourceIllustration {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface Film {
  id: string;
  title: string;
  series: string | null;
  entry: string | null;
  kind: FilmKind;
  post_url: string;
  caption: string;
  duration_seconds: number;
  aspect: string;
  orientation: "landscape" | "portrait";
  posted_at_et: string;
  posted_display_et: string;
  metrics?: FilmMetrics;
  thumbnail: string;
  status: string;
  note?: string;
  identification?: string;
  fanTreatment?: boolean;
  archivalArtifacts?: FilmArchivalArtifact[];
  sourceIllustrations?: FilmSourceIllustration[];
}

export const films = filmsJson as Film[];

export const LAST_REMNANT_ID = "2134718061714522405";

export const FAN_TREATMENT_NOTICE =
  "This is a non-commercial fan treatment. Saint & Specter does not own or claim rights to J.R.R. Tolkien’s legendarium, Middle-earth, or the characters, places, and stories drawn from that work. The film is presented here as a craft study.";

export const flagshipFilms = films.filter((film) => film.kind === "flagship");

export const homepageFilms = [
  "2128297704686281001",
  "2127792703970680858",
  "2126543295140503657",
  "2133591086480183674",
  "2102829713978786025",
]
  .map((id) => films.find((film) => film.id === id))
  .filter((film): film is Film => Boolean(film));

export const filmSeries = Array.from(
  new Set(films.map((film) => film.series).filter((series): series is string => Boolean(series))),
).sort((a, b) => a.localeCompare(b));

export function getFilm(id: string): Film | undefined {
  return films.find((film) => film.id === id);
}

export function isFanTreatment(film: Film): boolean {
  return film.fanTreatment === true;
}

export function formatRuntime(seconds: number): string {
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const remainder = total % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

export function filmYear(film: Film): string {
  return film.posted_at_et.slice(0, 4);
}

export function filmSynopsis(film: Film): string {
  const firstBlock = film.caption.split("\n\n")[0]?.trim() ?? film.caption;
  return firstBlock.replace(/\s+/g, " ");
}

export function thematicFocus(film: Film): string {
  if (film.series?.includes("Field Notes")) {
    return "Cosmic horror, forbidden knowledge, and the scholar who records what should remain unseen.";
  }
  if (film.series === "Codex Draconis") {
    return "Dragons as sacred imagination: gods, tyrants, and the myths that outlive empires.";
  }
  if (isFanTreatment(film)) {
    return "A non-commercial fan treatment of secondary-world wonder, courage in darkness, and the memory of light. Saint & Specter claims no rights to the underlying legendarium.";
  }
  if (film.title.includes("Black Sun") || film.title.includes("BLACK SUN")) {
    return "Supernatural action cinema, mythic confrontation, and the last hunt.";
  }
  if (film.series?.includes("Inferno")) {
    return "Dante Alighieri’s Inferno, with scenes inspired by Gustave Doré’s illustrations, from the dark wood to Beatrice’s plea to Virgil.";
  }
  if (film.title.includes("Green Lantern")) {
    return "A fan-made Weird West tribute: frontier myth, strange light, and a rider facing the unknown.";
  }
  if (film.series === "Seasonal folklore") {
    return "Folk calendar, winter rite, and the return of light against the dark.";
  }
  if (film.title.includes("Hounds of God")) {
    return "Livonian werewolf folklore, faith against darkness, and monstrous beings serving a righteous purpose.";
  }
  if (film.title.includes("Wild Hunt")) {
    return "Germanic and Scandinavian folklore, the winter Wild Hunt, and the nights between Christmas and Twelfth Night.";
  }
  return "Myth, literature, faith, fantasy, and the supernatural rendered as cinema.";
}
