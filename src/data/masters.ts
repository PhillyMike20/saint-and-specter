/**
 * Old Masters AI — structured data for each historical Master.
 *
 * `styleProfile` is an INTERNAL, server-side-only construct. It is never
 * rendered as editable prompt text for visitors. When the OpenAI integration
 * lands, the profile is combined with the visitor's description inside a
 * server function.
 *
 * Artwork fields are intentionally empty placeholders — carefully selected
 * public-domain artwork and its attribution will be populated later.
 */

export interface MasterStyleProfile {
  medium?: string;
  composition?: string;
  lighting?: string;
  lineworkOrBrushwork?: string;
  palette?: string;
  figureTreatment?: string;
  atmosphere?: string;
  perspective?: string;
  detailLevel?: string;
  recurringCharacteristics?: string;
}

export interface Master {
  id: string;
  name: string;
  lifespan: string;
  title: string;
  lineage: string;
  keywords: [string, string, string, string];
  /** ~75–125 words on visual language and historical significance. */
  description: string;
  /** Characteristics of the artist's visual language (visitor-facing). */
  visualLanguage: string[];
  representativeWorks: string[];
  historicalMovement: string;
  /** Public-domain artwork URL. Empty until real artwork is selected. */
  representativeArtwork: string;
  artworkTitle: string;
  artworkDate: string;
  artworkSource: string;
  artworkSourceURL: string;
  publicDomainStatus: string;
  /** Internal only — never exposed to visitors. */
  styleProfile: MasterStyleProfile;
}

const emptyArtwork = {
  representativeArtwork: "",
  artworkTitle: "",
  artworkDate: "",
  artworkSource: "",
  artworkSourceURL: "",
  publicDomainStatus: "Public Domain",
};

export const masters: Master[] = [
  {
    id: "blake",
    name: "William Blake",
    lifespan: "1757–1827",
    title: "The Visionary",
    lineage: "Visionary Spirituality",
    keywords: ["Mystical", "Symbolic", "Luminous", "Biblical"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Romanticism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/william-blake.webp",
    artworkTitle: "The Visionary — William Blake",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "hand-coloured relief etching and watercolour-tinted engraving, the look of an illuminated printed book page",
      composition: "tightly framed symmetrical, emblematic arrangements with figures filling the frame like an illuminated manuscript",
      lighting: "inner, supernatural radiance emanating from figures themselves rather than any natural source",
      lineworkOrBrushwork: "firm, flowing contour outlines enclosing luminous washes of colour",
      palette: "soft golds, flame orange, deep blue and rose, glowing against dark voids",
      figureTreatment: "muscular, sinuous, idealised nude and robed figures with streaming hair and beards, caught in ecstatic or anguished poses",
      atmosphere: "visionary, prophetic, mystical",
      perspective: "flattened, non-naturalistic space where scale follows spiritual importance",
      detailLevel: "ornamental, deliberately stylised rather than photographic",
      recurringCharacteristics: "mystical and biblical symbolism, swirling flame and cloud forms, spirals of energy, encircling suns and stars, angels and prophets",
    },
  },
  {
    id: "dore",
    name: "Gustave Doré",
    lifespan: "1832–1883",
    title: "The Engraver of the Sublime",
    lineage: "Supernatural Grandeur",
    keywords: ["Monumental", "Gothic", "Engraved", "Dramatic"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Romanticism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/gustave-dore.webp",
    artworkTitle: "The Engraver of the Sublime",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "highly detailed black-and-white wood engraving illustration",
      composition: "monumental, theatrical composition with sweeping architecture and vast receding space",
      lighting: "dramatic chiaroscuro and shafts of theatrical illumination piercing deep darkness",
      lineworkOrBrushwork: "dense engraved crosshatched linework building tone through fine parallel strokes",
      palette: "monochrome ink on paper, deep blacks against luminous paper whites",
      figureTreatment: "small human figures dwarfed by immense environments, crowds rendered as teeming multitudes",
      atmosphere: "gothic and biblical grandeur, sublime awe",
      perspective: "towering vertical scale and plunging depth, low viewpoints looking upward",
      detailLevel: "exhaustively detailed throughout, every surface engraved",
      recurringCharacteristics: "vast scale, cathedral interiors, forests and chasms, storm-riven skies, hosts of angels or damned souls",
    },
  },
  {
    id: "durer",
    name: "Albrecht Dürer",
    lifespan: "1471–1528",
    title: "The Master Engraver",
    lineage: "Symbolic Craftsmanship",
    keywords: ["Intricate", "Renaissance", "Apocalyptic", "Precise"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Northern Renaissance",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/albrecht-durer.jpg",
    artworkTitle: "The Master Engraver — Albrecht Dürer",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "fine Northern Renaissance copperplate engraving and woodcut",
      composition: "densely packed, meticulously ordered composition with every corner of the plate occupied",
      lighting: "even, descriptive light with modelled volumes and precise cast shadows",
      lineworkOrBrushwork: "immaculate burin line, disciplined hatching and stipple describing every texture",
      palette: "pure black ink line on white paper",
      figureTreatment: "anatomically exact figures in elaborate period drapery, portrait-sharp faces",
      atmosphere: "apocalyptic gravity and scholarly precision",
      perspective: "rigorous constructed linear perspective with a detailed receding landscape behind",
      detailLevel: "microscopically precise, hair, fur, cloth and foliage individually described",
      recurringCharacteristics: "apocalyptic and allegorical subject matter, banners of cloud, heraldic symmetry, animals and monsters rendered with naturalist accuracy",
    },
  },
  {
    id: "goya",
    name: "Francisco Goya",
    lifespan: "1746–1828",
    title: "The Painter of Nightmares",
    lineage: "The Psychological Shadow",
    keywords: ["Haunting", "Grotesque", "Psychological", "Macabre"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Romanticism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/goya.jpg",
    artworkTitle: "The Painter of Nightmares — Francisco Goya",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "aquatint etching and loose, dark oil painting",
      composition: "stark, off-balance compositions with figures pressed close to the picture plane and empty ground around them",
      lighting: "harsh raking light out of enveloping gloom, faces lit from below",
      lineworkOrBrushwork: "rapid, scratchy etched line and smeared, alla prima brushwork",
      palette: "bitumen blacks, earth browns, bone whites, with rare bruised ochre and blood red",
      figureTreatment: "distorted, grotesque, caricatured human forms with staring eyes and gaping mouths",
      atmosphere: "nightmarish, psychological, oppressive",
      perspective: "shallow indeterminate space with no clear horizon or ground",
      detailLevel: "selectively detailed, faces sharpened while surroundings dissolve",
      recurringCharacteristics: "witches, owls and bats, sleeping dreamers beset by monsters, cruelty and madness observed without comfort",
    },
  },
  {
    id: "martin",
    name: "John Martin",
    lifespan: "1789–1854",
    title: "The Painter of Apocalypse",
    lineage: "The Monumental Sublime",
    keywords: ["Cataclysmic", "Monumental", "Biblical", "Spectacular"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Romanticism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/john-martin.jpg",
    artworkTitle: "The Painter of Apocalypse — John Martin",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "large-scale Romantic oil painting and mezzotint",
      composition: "panoramic cataclysm seen from a great height, tiny foreground ledge overlooking immensity",
      lighting: "explosive light, lightning, volcanic fire and shafts of divine glare against pitch storm",
      lineworkOrBrushwork: "smooth blended paint with mezzotint-like velvety darks",
      palette: "molten orange and sulphur yellow against blue-black and slate grey",
      figureTreatment: "minute swarming multitudes, individually indistinct, overwhelmed by the event",
      atmosphere: "apocalyptic spectacle, terror and wonder",
      perspective: "extreme deep perspective, colossal architecture receding to a distant vanishing point",
      detailLevel: "grand forms first, teeming fine detail in the distance",
      recurringCharacteristics: "collapsing Babylonian and biblical cities, cliffs and chasms, deluge and fire, immense skies dominating the frame",
    },
  },
  {
    id: "rackham",
    name: "Arthur Rackham",
    lifespan: "1867–1939",
    title: "The Illustrator of Enchantment",
    lineage: "Folkloric Imagination",
    keywords: ["Folkloric", "Whimsical", "Gnarled", "Otherworldly"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Golden Age of Illustration",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/arthur-rackham.jpg",
    artworkTitle: "The Illustrator of Enchantment — Arthur Rackham",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "pen-and-ink drawing with delicate watercolour wash, printed as a book plate",
      composition: "decorative, illustrative framing with silhouetted foliage edging the scene",
      lighting: "soft, diffuse twilight with little dramatic contrast",
      lineworkOrBrushwork: "sinuous, nervous pen line over pale translucent washes",
      palette: "muted sepia, moss green, dusty blue and faded amber",
      figureTreatment: "spindly, long-limbed folkloric figures, faces both charming and slightly sinister",
      atmosphere: "folkloric enchantment, whimsy edged with unease",
      perspective: "shallow, tapestry-like depth",
      detailLevel: "fine detail concentrated in bark, roots, hair and drapery, backgrounds left airy",
      recurringCharacteristics: "gnarled anthropomorphic trees, fairies, goblins and Norse mythic figures, twisting roots and thorny thickets",
    },
  },
  {
    id: "charlemont",
    name: "Eduard Charlemont",
    lifespan: "1848–1906",
    title: "The Painter of Splendor",
    lineage: "Regal Elegance",
    keywords: ["Ornate", "Realistic", "Textural", "Regal"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Academic Realism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/eduard-charlemont.jpg",
    artworkTitle: "The Painter of Splendor — Eduard Charlemont",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "highly finished academic oil painting on panel",
      composition: "stately architectural interior with a single commanding figure placed against ornament",
      lighting: "warm directional daylight raking across carved surfaces, deep glowing shadows",
      lineworkOrBrushwork: "invisible, tightly blended brushwork with jewel-like surface finish",
      palette: "rich ivory, ochre, crimson and gilded bronze against cool marble greys",
      figureTreatment: "dignified, realistically observed figures in sumptuous robes, precise portraiture",
      atmosphere: "regal splendour and hushed opulence",
      perspective: "measured one-point interior perspective emphasising height and grandeur",
      detailLevel: "exhaustive textural realism in tile, metal, silk and stone",
      recurringCharacteristics: "Moorish and palatial interiors, intricate tilework and inlay, arched doorways, guarded thresholds",
    },
  },
  {
    id: "stuck",
    name: "Franz von Stuck",
    lifespan: "1863–1928",
    title: "The Dark Symbolist",
    lineage: "Psychological Symbolism",
    keywords: ["Mythic", "Symbolic", "Ominous", "Sensual"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "Symbolism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/franz-von-stuck.jpg",
    artworkTitle: "The Dark Symbolist — Franz von Stuck",
    publicDomainStatus: "Saint & Specter Original",
    styleProfile: {
      medium: "Symbolist oil painting in a heavy carved gilt frame",
      composition: "close, iconic, frontal composition with the figure isolated against a near-black ground",
      lighting: "single dramatic light on flesh, everything else swallowed in darkness",
      lineworkOrBrushwork: "firm sculptural modelling with smooth, dense paint",
      palette: "deep bituminous black, olive green, gold and pale flesh",
      figureTreatment: "statuesque, sensual mythological nudes and fauns with heavy-lidded, confrontational gazes",
      atmosphere: "ominous, erotic, mythic stillness",
      perspective: "compressed, almost relief-like shallow space",
      detailLevel: "controlled, with sharp focus on the figure and abstracted surroundings",
      recurringCharacteristics: "serpents, sphinxes, satyrs, sin and temptation, gold-black contrast and heraldic framing",
    },
  },
  {
    id: "friedrich",
    name: "Caspar David Friedrich",
    lifespan: "1774–1840",
    title: "The Painter of Contemplative Distance",
    lineage: "Contemplative Romanticism",
    keywords: ["Romantic", "Contemplative", "Sublime", "Solitary"],
    description: "",
    visualLanguage: [],
    representativeWorks: [],
    historicalMovement: "German Romanticism",
    ...emptyArtwork,
    representativeArtwork: "/media/old-masters/caspar-david-friedrich.jpg",
    artworkTitle: "Wanderer above the Sea of Fog — Caspar David Friedrich",
    artworkSource: "Wikimedia Commons",
    artworkSourceURL:
      "https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg",
    publicDomainStatus: "Public Domain",
    styleProfile: {
      medium: "early-nineteenth-century German Romantic oil landscape",
      composition: "a solitary figure seen from behind, looking out over fog, ruin, forest, or sea",
      lighting: "cool dawn, dusk, or moonlit atmosphere with a pale horizon beyond weather",
      lineworkOrBrushwork: "precise, quiet paint with crisp distant detail dissolving into mist",
      palette: "slate blue, fog grey, pine green, earth brown, and a thin gold or rose horizon",
      figureTreatment: "a small contemplative figure used as a measure of spiritual scale",
      atmosphere: "hushed, reverent, and inwardly sublime",
      perspective: "deep recession from a rocky foreground into veiled distance",
      detailLevel: "clear foreground incident yielding to atmospheric, nearly abstract distance",
      recurringCharacteristics: "wanderers, ruins, fir forests, crosses, moons, and seas of fog",
    },
  },
];

export const masterDisplayOrder = [
  "blake",
  "dore",
  "stuck",
  "martin",
  "friedrich",
  "rackham",
  "durer",
  "goya",
  "charlemont",
] as const;

export const mastersInLineageOrder = masterDisplayOrder
  .map((id) => masters.find((master) => master.id === id))
  .filter((master): master is Master => Boolean(master));

export type AspectRatioId = "portrait" | "square" | "landscape";

export const aspectRatios: {
  id: AspectRatioId;
  label: string;
  box: string;
}[] = [
  { id: "portrait", label: "Portrait", box: "h-14 w-10" },
  { id: "square", label: "Square", box: "h-12 w-12" },
  { id: "landscape", label: "Landscape", box: "h-10 w-16" },
];

export const moods = [
  "Let the Master Decide",
  "Radiant",
  "Mysterious",
  "Somber",
  "Terrifying",
  "Majestic",
] as const;

export const inspirationPrompts = [
  "A knight discovering a forgotten city",
  "An angel descending over ancient Rome",
  "A haunted castle beneath the moon",
  "Odin wandering through a winter forest",
];

export const summoningPhrases = [
  "The Master considers your request…",
  "Light and shadow gather…",
  "The vision emerges…",
];
