import { getFilm, isFanTreatment } from "./films";

export const GALLERY_ART_CATEGORIES = [
  "Dark Fantasy",
  "Myth & Legend",
  "Classical Literature",
  "Ancient History",
  "Allegory & Cosmic",
] as const;

export const GALLERY_CATEGORIES = [
  ...GALLERY_ART_CATEGORIES,
  "Film Stills",
] as const;

export type GalleryArtCategory = (typeof GALLERY_ART_CATEGORIES)[number];
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
export type GalleryFilter = GalleryCategory | "All";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  note: string;
  width: number;
  height: number;
  filmHref?: string;
  fanTreatment?: boolean;
}

interface ArtworkRecord {
  slug: string;
  title: string;
  category: GalleryArtCategory;
  note: string;
  alt: string;
  width: number;
  height: number;
}

interface FilmStillRecord {
  filmId: string;
  note: string;
  width: number;
  height: number;
}

/**
 * AI-assisted artworks. Add a new object here, drop the file in
 * `public/gallery/`, and the Gallery page will pick it up.
 */
const artworks: ArtworkRecord[] = [
  {
    slug: "the-morrigan",
    title: "The Morrígan",
    category: "Myth & Legend",
    note: "The raven goddess stands among broken shields, sword lowered, while the battle-standard of the triple spiral waits in the dusk.",
    alt: "The Morrígan in black feathers, holding a sword among ravens and a triskelion battle standard",
    width: 1365,
    height: 2048,
  },
  {
    slug: "tyr-and-fenrir",
    title: "Týr & Fenrir",
    category: "Myth & Legend",
    note: "A warrior and the great wolf meet eye to eye before a gilded moon, the shattered chain still hanging from Fenrir’s throat.",
    alt: "Týr facing Fenrir before a gilded moon, with broken chains falling from the wolf",
    width: 1812,
    height: 2048,
  },
  {
    slug: "dark-pieta",
    title: "Dark Pietà",
    category: "Dark Fantasy",
    note: "A veiled saint with a tarnished gold halo cradles a skeletal figure beneath gothic arches, mercy held in the same hands as ruin.",
    alt: "A veiled saint with a tarnished gold halo cradling a skeletal figure beneath gothic arches",
    width: 2048,
    height: 1153,
  },
  {
    slug: "the-fallen",
    title: "The Fallen",
    category: "Dark Fantasy",
    note: "A bat-winged figure stands in a shadowed cavern, the old halo still burning behind him like a memory that will not go out.",
    alt: "A bat-winged figure before a tarnished gold halo in a shadowed stone cavern",
    width: 1365,
    height: 2048,
  },
  {
    slug: "princess-of-barsoom",
    title: "Princess of Barsoom",
    category: "Classical Literature",
    note: "A regal figure pauses in a carved golden doorway, looking out over twin moons and the red desert spires of Barsoom.",
    alt: "A regal figure in a carved golden doorway overlooking twin moons and red desert spires",
    width: 1022,
    height: 1536,
  },
  {
    slug: "threshold-of-light",
    title: "Threshold of Light",
    category: "Dark Fantasy",
    note: "An ethereal maiden in ivory and gold stands inside a vaulted woodland doorway, one hand on the stone as the forest light pours in.",
    alt: "An ethereal maiden in ivory and gold standing inside a vaulted woodland doorway",
    width: 768,
    height: 1024,
  },
  {
    slug: "the-architect-of-spheres",
    title: "The Architect of Spheres",
    category: "Myth & Legend",
    note: "In the language of an illuminated manuscript, a celestial maker weaves planets above a turquoise dome while the Faravahar keeps watch.",
    alt: "A Persian illuminated-manuscript celestial creator weaving planets above a turquoise dome and Faravahar",
    width: 1024,
    height: 1536,
  },
  {
    slug: "odin-and-yggdrasil",
    title: "Odin & Yggdrasil",
    category: "Myth & Legend",
    note: "Odin’s profile is woven into the World Tree: Nine Realms, ravens, and the coiled World Serpent held in monochrome and gold.",
    alt: "A monochrome-and-gold profile of Odin woven into Yggdrasil, the Nine Realms, ravens, and the World Serpent",
    width: 1024,
    height: 1536,
  },
  {
    slug: "the-autumnal-embrace",
    title: "The Autumnal Embrace",
    category: "Classical Literature",
    note: "Two lovers are wrapped in windblown autumn branches before a golden moon, as if the season itself had chosen to hold them.",
    alt: "A symbolist embrace of lovers wrapped in windblown autumn branches before a golden moon",
    width: 640,
    height: 959,
  },
  {
    slug: "queen-of-the-winter-court",
    title: "Queen of the Winter Court",
    category: "Dark Fantasy",
    note: "A pale, silver-haired sovereign in an antler crown looks out from frostbitten woods, winter made royal and unkind.",
    alt: "A pale silver-haired fae sovereign in an antler crown beneath frostbitten woods",
    width: 640,
    height: 640,
  },
  {
    slug: "der-erlkonig",
    title: "Der Erlkönig",
    category: "Classical Literature",
    note: "Father and child ride through gnarled woods while the spectral Erlking reaches from the mist, Goethe’s ballad rendered in ink and watercolor.",
    alt: "Ink-and-watercolor illustration of a father and child riding through gnarled woods pursued by the spectral Erlking",
    width: 640,
    height: 960,
  },
  {
    slug: "the-lady-of-the-reeds",
    title: "The Lady of the Reeds",
    category: "Myth & Legend",
    note: "An armored, crowned maiden holds a sword upright among dark lily-pads, as if the lake itself had chosen its guardian.",
    alt: "An armored crowned maiden holding a sword upright amid dark lily-pad reeds",
    width: 640,
    height: 640,
  },
  {
    slug: "babylon-at-dusk",
    title: "Babylon at Dusk",
    category: "Ancient History",
    note: "Tiered palaces of lapis and gold rise above a crowded imperial avenue, winged lamassu keeping the last light of the day.",
    alt: "Tiered lapis-and-gold palaces, winged lamassu, and a sunlit imperial avenue in Babylon",
    width: 1402,
    height: 1122,
  },
  {
    slug: "valhalla",
    title: "Valhalla",
    category: "Myth & Legend",
    note: "A golden-roofed mead hall overlooks waterfalls and gathering warriors, the hall of the slain imagined as living architecture.",
    alt: "A golden-roofed Norse mead hall overlooking waterfalls and warriors",
    width: 1403,
    height: 1121,
  },
  {
    slug: "thebes-on-the-nile",
    title: "Thebes on the Nile",
    category: "Ancient History",
    note: "Colossal seated pharaohs and obelisks watch feluccas glide down a sunlit Nile, the city of the dead still facing the river of the living.",
    alt: "Colossal seated pharaohs, obelisks, and feluccas on the sunlit Nile at Thebes",
    width: 2048,
    height: 1639,
  },
  {
    slug: "camelot",
    title: "Camelot",
    category: "Myth & Legend",
    note: "Lion-bannered knights look across a stone bridge toward a gleaming white-and-gold citadel, legend held at the edge of arrival.",
    alt: "Lion-bannered knights looking across a stone bridge toward a gleaming white-and-gold citadel",
    width: 2048,
    height: 1636,
  },
  {
    slug: "constantinople",
    title: "Constantinople",
    category: "Ancient History",
    note: "Hagia Sophia rises beyond a sunlit Byzantine colonnade, purple-and-gold Chi-Rho banners marking the imperial city.",
    alt: "Hagia Sophia, purple-and-gold Chi-Rho banners, and a sunlit Byzantine colonnade in Constantinople",
    width: 2048,
    height: 1575,
  },
  {
    slug: "atlantis",
    title: "Atlantis",
    category: "Myth & Legend",
    note: "A concentric marble harbor city gathers beneath a towering statue of Poseidon, the lost island imagined as a living capital.",
    alt: "A concentric ringed marble harbor city beneath a towering statue of Poseidon",
    width: 1363,
    height: 2048,
  },
  {
    slug: "imperial-rome",
    title: "Imperial Rome",
    category: "Ancient History",
    note: "SPQR banners, a triumphal arch, and the Pantheon dome preside over a sunlit marble forum crowded with the life of the city.",
    alt: "SPQR banners, a triumphal arch, the Pantheon dome, and a sunlit marble forum in Imperial Rome",
    width: 1363,
    height: 2048,
  },
  {
    slug: "the-white-citadel",
    title: "The White Citadel",
    category: "Dark Fantasy",
    note: "A white-spired fortress sits among misty alpine peaks, drawn in watercolor and ink as if remembered from a traveler’s last page.",
    alt: "A painterly watercolor-and-ink white-spired fortress nestled in misty alpine peaks",
    width: 2048,
    height: 2048,
  },
  {
    slug: "medusa",
    title: "Medusa",
    category: "Myth & Legend",
    note: "A silver-draped Gorgon stands among moonlit Greek ruins, stone reliefs watching as the serpents of her hair catch the night.",
    alt: "A silver-draped Gorgon framed by moonlit Greek ruins and stone reliefs",
    width: 640,
    height: 962,
  },
  {
    slug: "the-black-wyrm",
    title: "The Black Wyrm",
    category: "Dark Fantasy",
    note: "A charcoal-dark dragon blots out an eclipsed moon above a burning citadel, while a lone warrior keeps the ridge.",
    alt: "A charcoal-etching dragon blotting out an eclipsed moon above a burning citadel and lone warrior",
    width: 1536,
    height: 1024,
  },
  {
    slug: "the-road-to-castle-dracula",
    title: "The Road to Castle Dracula",
    category: "Classical Literature",
    note: "A horse-drawn coach climbs a wolf-watched Carpathian pass toward a moonlit gothic fortress, as if Stoker’s road had been engraved from memory.",
    alt: "A monochrome engraving of a horse-drawn coach ascending a wolf-watched Carpathian pass toward a moonlit gothic fortress",
    width: 1536,
    height: 1024,
  },
  {
    slug: "the-iron-host",
    title: "The Iron Host",
    category: "Ancient History",
    note: "A bearded, crowned warlord holds his spear before a phalanx of helmeted warriors, the host gathered as one iron will.",
    alt: "A monochrome engraving of a bearded crowned warlord with spear before a phalanx of helmeted warriors",
    width: 1024,
    height: 1024,
  },
  {
    slug: "achilles-before-troy",
    title: "Achilles Before Troy",
    category: "Classical Literature",
    note: "A plumed Greek hero raises his spear before the burning walls of Troy, the beached ships waiting on a dark sea.",
    alt: "A monochrome engraving of a plumed Greek hero raising his spear before the burning walls of Troy and beached ships",
    width: 1254,
    height: 1254,
  },
  {
    slug: "the-spear-of-light",
    title: "The Spear of Light",
    category: "Dark Fantasy",
    note: "An ornate silver spearhead is studied in monochrome, framed by calligraphic scrollwork and the faint suggestion of wings.",
    alt: "A monochrome study of an ornate etched silver spearhead framed by calligraphic scrollwork and faint wings",
    width: 1536,
    height: 2048,
  },
  {
    slug: "archangel-michael",
    title: "Archangel Michael",
    category: "Myth & Legend",
    note: "A radiant, golden-haired archangel bears a flaming sword and an embossed lion shield, light held as both weapon and vow.",
    alt: "A radiant golden-haired archangel bearing a flaming sword and embossed lion shield",
    width: 640,
    height: 855,
  },
  {
    slug: "the-chinvat-bridge",
    title: "The Chinvat Bridge",
    category: "Myth & Legend",
    note: "An illuminated Zoroastrian manuscript of the Bridge of Judgment: two four-eyed guardian dogs, Daena, the House of Song, and the House of Lies.",
    alt: "An illuminated Zoroastrian manuscript depicting the Bridge of Judgment, two four-eyed guardian dogs, Daena, the House of Song, and the House of Lies",
    width: 640,
    height: 960,
  },
  {
    slug: "the-weaver-of-stars",
    title: "The Weaver of Stars",
    category: "Myth & Legend",
    note: "A bearded cosmic creator lifts his arms beneath a swirling golden spiral galaxy, as if the heavens were still being set in motion.",
    alt: "A bearded cosmic creator lifting his arms beneath a swirling golden spiral galaxy",
    width: 640,
    height: 960,
  },
  {
    slug: "two-souls-one-life",
    title: "Two Souls, One Life",
    category: "Classical Literature",
    note: "A couple kneels hand in hand beneath Christ and angels, the sacred painting lit in gold around Genesis 2:24 and Matthew 19:6.",
    alt: "A luminous golden-lit sacred painting of a couple kneeling hand-in-hand beneath Christ and angels bearing Genesis 2:24 and Matthew 19:6",
    width: 640,
    height: 768,
  },
  {
    slug: "the-winter-lantern",
    title: "The Winter Lantern",
    category: "Dark Fantasy",
    note: "A hooded maiden in gold-embroidered robes holds a sun lantern along a snowy forest path, watched by antlered spirits in the trees.",
    alt: "A hooded golden-embroidered maiden holding a sun lantern along a snowy forest path watched by antlered spirits",
    width: 960,
    height: 1200,
  },
  {
    slug: "bellona",
    title: "Bellona",
    category: "Myth & Legend",
    note: "The bronze-armored war goddess stands with spear and ornate shield before a burning citadel, her red hair streaming through the smoke.",
    alt: "A bronze-armored red-haired war goddess with spear and ornate shield before a burning citadel",
    width: 960,
    height: 1200,
  },
  {
    slug: "the-golden-apple",
    title: "The Golden Apple",
    category: "Myth & Legend",
    note: "A white-robed maiden offers a golden apple to a coiled dragon resting in a flowering tree above a lily pond.",
    alt: "A white-robed maiden offering a golden apple to a coiled dragon resting in a flowering tree above a lily pond",
    width: 1638,
    height: 2048,
  },
  {
    slug: "the-wild-hunt",
    title: "The Wild Hunt",
    category: "Myth & Legend",
    note: "Odin and a spectral host of riders and wolves thunder across a moonlit winter sky above a candlelit stone chapel.",
    alt: "Odin and a spectral host of riders and wolves thundering across a moonlit winter sky above a candlelit stone chapel",
    width: 1639,
    height: 2048,
  },
  {
    slug: "the-three-magi",
    title: "The Three Magi",
    category: "Classical Literature",
    note: "A Byzantine gold-and-lapis mosaic of the three kings bearing gifts beneath the Star of Bethlehem.",
    alt: "A Byzantine gold-and-lapis mosaic of the three kings bearing gifts beneath the Star of Bethlehem",
    width: 1199,
    height: 1312,
  },
  {
    slug: "the-frost-dragons-chalice",
    title: "The Frost Dragon's Chalice",
    category: "Dark Fantasy",
    note: "A gilded mosaic of a haloed winter queen raising a jeweled chalice toward a crystalline ice dragon.",
    alt: "A gilded mosaic of a haloed winter queen raising a jeweled chalice toward a crystalline ice dragon",
    width: 1086,
    height: 1448,
  },
  {
    slug: "watcher-of-the-winter-vale",
    title: "Watcher of the Winter Vale",
    category: "Dark Fantasy",
    note: "A winged seraph with golden halo and sword stands on a snowy crag above a quiet village under the moon.",
    alt: "A winged seraph with golden halo and sword standing on a snowy crag above a quiet village",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-moons-summons",
    title: "The Moon's Summons",
    category: "Dark Fantasy",
    note: "A kneeling traveler reaches toward a luminous silver-haired fae sovereign accompanied by a white stag beneath ruined arches.",
    alt: "A kneeling traveler reaching toward a luminous silver-haired fae sovereign accompanied by a white stag beneath ruined arches",
    width: 1536,
    height: 1024,
  },
  {
    slug: "yuki-onna",
    title: "Yuki-Onna",
    category: "Myth & Legend",
    note: "A lantern-bearing woodsman on a snowy ridge gazes up as a frost spirit’s face forms in the blizzard above a Japanese village.",
    alt: "A lantern-bearing woodsman on a snowy ridge gazing up as a frost spirit's face forms in the blizzard above a Japanese village",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-winter-bride",
    title: "The Winter Bride",
    category: "Myth & Legend",
    note: "The snow spirit and the woodsman hold a tender embrace beneath frost-laden blossoms outside a warm shoji cabin.",
    alt: "A tender embrace of the snow spirit and woodsman beneath frost-laden blossoms outside a warm shoji cabin",
    width: 1536,
    height: 2048,
  },
  {
    slug: "celestial-blizzard",
    title: "Celestial Blizzard",
    category: "Myth & Legend",
    note: "A lone pilgrim stands before a snowbound torii gate as a lunar snow deity weaves swirling crystalline currents across mountain temples.",
    alt: "A lone pilgrim before a snowbound torii gate as a lunar snow deity weaves swirling crystalline currents across mountain temples",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-bitter-chalice",
    title: "The Bitter Chalice",
    category: "Allegory & Cosmic",
    note: "A crimson-robed dark angel offers a glowing cup to a kneeling supplicant beside an hourglass, a shattered portrait, and a broken watch.",
    alt: "A crimson-robed dark angel offering a glowing cup to a kneeling supplicant beside an hourglass, shattered portrait, and broken watch",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-serpents-cup",
    title: "The Serpent's Cup",
    category: "Allegory & Cosmic",
    note: "A monochrome study of an emaciated pilgrim coiled in a giant serpent, drinking from a chalice inside ruined gothic arches.",
    alt: "A monochrome study of an emaciated pilgrim coiled in a giant serpent drinking from a chalice inside ruined gothic arches",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-ophanim",
    title: "The Ophanim",
    category: "Allegory & Cosmic",
    note: "A radiant multi-winged seraph is encircled by golden eye-studded wheels against a crimson nebula.",
    alt: "A radiant multi-winged seraph encircled by golden eye-studded wheels against a crimson nebula",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-yule-cat",
    title: "The Yule Cat (Jólakötturinn)",
    category: "Myth & Legend",
    note: "A colossal black cat with glowing amber eyes looms over a snowbound Icelandic village as a traveler in a red shawl looks on.",
    alt: "A colossal black cat with glowing amber eyes looming over a snowbound Icelandic village as a traveler in a red shawl looks on",
    width: 1086,
    height: 1448,
  },
  {
    slug: "persephone",
    title: "Persephone",
    category: "Myth & Legend",
    note: "A dual-realm portrait of the Queen of Spring and the Underworld, holding a split pomegranate between white blossoms and Cerberus.",
    alt: "A dual-realm portrait of the Queen of Spring and the Underworld holding a split pomegranate between white blossoms and Cerberus",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-dragons-consort",
    title: "The Dragon's Consort",
    category: "Dark Fantasy",
    note: "A crowned queen in black and gold touches the snout of an ancient dragon before a gilded moon.",
    alt: "A crowned queen in black and gold touching the snout of an ancient dragon before a gilded moon",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-crimson-vigil",
    title: "The Crimson Vigil",
    category: "Dark Fantasy",
    note: "A crimson-robed priestess raises a chalice beneath a blood moon and falling autumn leaves, flanked by mourning angels.",
    alt: "A crimson-robed priestess raising a chalice beneath a blood moon and falling autumn leaves flanked by mourning angels",
    width: 1639,
    height: 2048,
  },
  {
    slug: "the-astral-citadel",
    title: "The Astral Citadel",
    category: "Allegory & Cosmic",
    note: "A hooded observer stands among stone ruins before a vast, non-Euclidean white-spired cosmic megastructure.",
    alt: "A hooded observer standing among stone ruins before a vast, non-Euclidean white-spired cosmic megastructure",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-shattered-mirror",
    title: "The Shattered Mirror",
    category: "Allegory & Cosmic",
    note: "A lone traveler stands before a fractured stained-glass cosmos centered on an all-seeing eye.",
    alt: "A lone traveler standing before a fractured stained-glass cosmos centered on an all-seeing eye",
    width: 1199,
    height: 1312,
  },
];

/**
 * Curated film stills. Add a film id here to surface its thumbnail
 * in the Gallery; fan treatments inherit the film’s existing flag.
 */
const filmStills: FilmStillRecord[] = [
  {
    filmId: "2134718061714522405",
    note: "A scholar walks toward a well veined with violet light, the last remnant of a colour that should have died with the soil.",
    width: 1920,
    height: 1080,
  },
  {
    filmId: "2128297704686281001",
    note: "A lone figure is reflected in a dragon’s eye, fire filling the iris like a world about to be judged.",
    width: 1280,
    height: 720,
  },
  {
    filmId: "2130759182970470462",
    note: "A chained dragon’s eye burns in the dark, the imprisoned fire of Aži Dahāka still awake.",
    width: 1280,
    height: 720,
  },
  {
    filmId: "2131133743381516782",
    note: "Dante stands in Doré’s dark wood, the engraving held almost still so the forest can begin to breathe.",
    width: 1080,
    height: 1344,
  },
  {
    filmId: "2132208164053434413",
    note: "Saint Lucia walks the winter ice while Lussi’s train of spirits gathers at the edge of the light.",
    width: 1620,
    height: 1080,
  },
  {
    filmId: "2126543295140503657",
    note: "A scholar stands before a colossal tentacled presence rising over ruined stone, the first recovered image of Field Notes.",
    width: 1920,
    height: 1080,
  },
  {
    filmId: "2133591086480183674",
    note: "A fan-made cinematic tribute imagining one last hunt, staged as supernatural action rather than nostalgia.",
    width: 1920,
    height: 1080,
  },
  {
    filmId: "2128590294073667894",
    note: "A non-commercial fan treatment: a woodman of Mirkwood faces the spiders and the growing Shadow.",
    width: 1916,
    height: 1080,
  },
  {
    filmId: "2105129417185845430",
    note: "A non-commercial fan treatment in Doré engraving language: light against shadow on the bridge of Khazad-dûm.",
    width: 959,
    height: 1200,
  },
  {
    filmId: "2115451142628941946",
    note: "A non-commercial fan treatment: a cloaked figure looks out over a river valley as stormlight breaks across the mountains.",
    width: 900,
    height: 1200,
  },
  {
    filmId: "2115119699000205763",
    note: "A non-commercial fan treatment of Túrin’s tragedy: a dragon’s gaze, a black sword, and a victory that arrives too late.",
    width: 900,
    height: 1200,
  },
  {
    filmId: "2117715182382444720",
    note: "A non-commercial fan treatment of the Elves awakening under the stars at Cuiviénen.",
    width: 1200,
    height: 675,
  },
];

const artworkItems: GalleryItem[] = artworks.map((artwork) => ({
  id: artwork.slug,
  title: artwork.title,
  category: artwork.category,
  src: `/gallery/${artwork.slug}.jpg`,
  alt: artwork.alt,
  note: artwork.note,
  width: artwork.width,
  height: artwork.height,
}));

const filmStillItems: GalleryItem[] = filmStills.flatMap((still) => {
  const film = getFilm(still.filmId);
  if (!film) return [];
  const fanTreatment = isFanTreatment(film);
  return [
    {
      id: `still-${film.id}`,
      title: film.title,
      category: "Film Stills" as const,
      src: film.thumbnail,
      alt: fanTreatment
        ? `${film.title} — non-commercial fan treatment still`
        : `${film.title} — film still`,
      note: still.note,
      width: still.width,
      height: still.height,
      filmHref: `/films/${film.id}`,
      fanTreatment,
    },
  ];
});

export const galleryItems: GalleryItem[] = [...artworkItems, ...filmStillItems];

export const galleryFilters: GalleryFilter[] = ["All", ...GALLERY_CATEGORIES];

export function galleryCount(filter: GalleryFilter): number {
  if (filter === "All") return galleryItems.length;
  return galleryItems.filter((item) => item.category === filter).length;
}

export function galleryItemsFor(filter: GalleryFilter): GalleryItem[] {
  if (filter === "All") return galleryItems;
  return galleryItems.filter((item) => item.category === filter);
}
