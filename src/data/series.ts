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
    ],
  },
  {
    slug: "inferno",
    title: "Inferno: Doré Brought to Life",
    framing:
      "Archival living engravings. Dante’s descent begins with a print that remains recognizable, barely moving, and newly alive.",
    entries: [{ filmId: "2131133743381516782", label: "Canto I: The Dark Wood of Error" }],
  },
  {
    slug: "middle-earth",
    title: "Middle-earth & Mythic Adaptations",
    framing:
      "Tolkien and literary short films. These pieces treat secondary-world legend as cinema: wonder, tragedy, scale, and the lone figure before an overwhelming presence.",
    entries: [
      { filmId: "2128590294073667894", label: "The Last Woodman of Mirkwood" },
      { filmId: "2115119699000205763", label: "The Tragedy of Túrin and Glaurung" },
      { filmId: "2117715182382444720", label: "The Awakening of the Elves" },
      { filmId: "2115451142628941946", label: "The Coming of Ancalagon the Black" },
      { filmId: "2105129417185845430", label: "Gandalf vs. the Balrog as a Gustave Doré Engraving" },
    ],
  },
];
