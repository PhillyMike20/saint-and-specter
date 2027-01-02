export interface SeriesEntry {
  filmId: string;
  label: string;
}

export interface FlagshipSeries {
  slug: string;
  title: string;
  framing: string;
  entries: SeriesEntry[];
}

export const flagshipSeries: FlagshipSeries[] = [
  {
    slug: "field-notes",
    title: "Field Notes from Beyond the Veil",
    framing:
      "A found-artifact 1928 investigator journal following Elias Wakeley. Each film is presented as a recovered record: a case, a threshold, and the cost of looking too closely.",
    entries: [
      { filmId: "2126543295140503657", label: "Series Introduction" },
      { filmId: "2127792703970680858", label: "Entry I: Yog-Sothoth — The Key and the Gate" },
      { filmId: "2129355556972298546", label: "Entry II: The King in Yellow — The Forbidden Play" },
      { filmId: "2131456325938827716", label: "Entry III: Cthulhu — The Dreamer Beneath R'lyeh" },
      { filmId: "2134718061714522405", label: "Entry IV: The Colour Out of Space — The Last Remnant" },
      { filmId: "2139383741457846466", label: "Entry V: The Sasquatch: Guardian of the Threshold" },
    ],
  },
  {
    slug: "codex-draconis",
    title: "Codex Draconis: Of Scale and Shadow",
    framing:
      "A monumental Romantic-meets-painterly mythic bestiary. Dragons are treated as chronicle rather than spectacle: sacred, tyrannical, and older than the empires that named them.",
    entries: [
      { filmId: "2128297704686281001", label: "Series Launch" },
      { filmId: "2130759182970470462", label: "Entry I: Aži Dahāka — The Dragon of Darkness" },
      { filmId: "2135831925608567133", label: "Entry II: Ancalagon the Black" },
    ],
  },
  {
    slug: "inferno",
    title: "Dante Alighieri’s Inferno (After Gustave Doré)",
    framing:
      "A cinematic adaptation of Dante Alighieri’s Inferno, with scenes inspired by Gustave Doré’s 1861 illustrations for the text. Dante’s descent begins in the dark wood and continues to Beatrice’s plea to Virgil.",
    entries: [{ filmId: "2136552008333099431", label: "Cantos I & II" }],
  },
];
