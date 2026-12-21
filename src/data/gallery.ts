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
    note: "The Morrígan is often remembered as the raven goddess who circles above the battlefield, foretelling victory or doom.\n\nYet in many Irish tales, she also appears as a striking maiden—beautiful, regal, and mysterious. She can offer guidance, test a hero's character, or reveal the fate that awaits those who choose the path of war. Beauty and terror are never far apart in her presence.\n\nI wanted to capture that duality: not simply a goddess of battle, but an embodiment of fate itself, cloaked in raven feathers, crowned in twilight, and watched over by her faithful crows.\n\nOne of the most captivating figures in Celtic mythology.",
    alt: "The Morrígan in black feathers, holding a sword among ravens and a triskelion battle standard",
    width: 1365,
    height: 2048,
  },
  {
    slug: "tyr-and-fenrir",
    title: "Man and Wolf",
    category: "Myth & Legend",
    note: "A warrior and the great wolf meet eye to eye before a gilded moon, the shattered chain still hanging from Fenrir’s throat.",
    alt: "Týr facing Fenrir before a gilded moon, with broken chains falling from the wolf",
    width: 1812,
    height: 2048,
  },
  {
    slug: "dark-pieta",
    title: "The Black Madonna",
    category: "Dark Fantasy",
    note: "She does not recoil from Death.\n\nShe gathers him into her arms, crowns him with silence, and holds him as gently as any mother would her sleeping son.\n\nFor even Death must have somewhere to rest.\n\nWhere the sacred meets the strange.",
    alt: "A veiled saint with a tarnished gold halo cradling a skeletal figure beneath gothic arches",
    width: 2048,
    height: 1153,
  },
  {
    slug: "the-fallen",
    title: "Fallen Angel",
    category: "Dark Fantasy",
    note: "Any Midnight Mass fans? Remember this guy?\nMy #11 favorite horror movie (technically a miniseries)",
    alt: "A bat-winged figure before a tarnished gold halo in a shadowed stone cavern",
    width: 1365,
    height: 2048,
  },
  {
    slug: "princess-of-barsoom",
    title: "Dejah Thoris",
    category: "Classical Literature",
    note: "The incomparable Dejah Thoris.\n\nPrincess of Helium. Diplomat. Warrior. A symbol of grace and courage beneath the dying skies of Barsoom.\n\nFew heroines in science fantasy have inspired the imagination quite like Edgar Rice Burroughs' timeless creation.",
    alt: "A regal figure in a carved golden doorway overlooking twin moons and red desert spires",
    width: 1022,
    height: 1536,
  },
  {
    slug: "threshold-of-light",
    title: "Galadriel",
    category: "Classical Literature",
    note: "\"The mightiest and fairest of all the Elves that remained in Middle-earth.\"\n— The Silmarillion\n\nGaladriel has always struck me as one of Tolkien's most captivating creations—ancient, wise, beautiful, and quietly formidable. Rather than depicting her in battle, I wanted to capture the stillness and timeless grace that surrounds her.\n\nFor the visual style, I drew inspiration from the rich, luminous look of a famous 19th-century Orientalist portrait—soft light, elegant detail, and a dreamlike realism that felt like a perfect fit for the Lady of Lórien.",
    alt: "An ethereal maiden in ivory and gold standing inside a vaulted woodland doorway",
    width: 768,
    height: 1024,
  },
  {
    slug: "the-architect-of-spheres",
    title: "Ahura Mazda",
    category: "Myth & Legend",
    note: "Mythic Mondays #1\n\nWelcome to Mythic Mondays—a new series celebrating the myths, legends, and sacred stories that have inspired humanity for thousands of years.\n\nToday's piece portrays Ahura Mazda, the wise Lord of Zoroastrian tradition, creating the universe through the power of divine thought. Rather than chaos giving birth to creation, this vision imagines the cosmos emerging from perfect wisdom, truth, and order.\n\nOne of the things I love about mythology is seeing how different cultures envisioned the beginning of everything.",
    alt: "A Persian illuminated-manuscript celestial creator weaving planets above a turquoise dome and Faravahar",
    width: 1024,
    height: 1536,
  },
  {
    slug: "odin-and-yggdrasil",
    title: "Odin and Yggdrasil",
    category: "Myth & Legend",
    note: "Odin and Yggdrasil—two ancient symbols woven into one.\n\nThe ravens keep watch as the World Tree rises and falls through the All-Father, its branches reaching toward the gods and its roots winding into darker realms below.\n\nNine worlds. One tree. One god who sacrificed everything for wisdom.",
    alt: "A monochrome-and-gold profile of Odin woven into Yggdrasil, the Nine Realms, ravens, and the World Serpent",
    width: 1024,
    height: 1536,
  },
  {
    slug: "the-autumnal-embrace",
    title: "Catherine and Heathcliff",
    category: "Classical Literature",
    note: "“Whatever our souls are made of, his and mine are the same.”\n— Emily Brontë, Wuthering Heights\n\nPerhaps that is what makes Catherine and Heathcliff so haunting: they do not simply love one another. They seem made from the same wild substance—beautiful, restless, and capable of ruin.",
    alt: "A symbolist embrace of lovers wrapped in windblown autumn branches before a golden moon",
    width: 640,
    height: 959,
  },
  {
    slug: "queen-of-the-winter-court",
    title: "The Snow Queen",
    category: "Classical Literature",
    note: "I've always been captivated by the Snow Queen.\n\nThere's a strange melancholy to the character—a sense that she exists somewhere between beauty and loneliness, wonder and danger.\n\nMy attempt to reimagine Andersen's Snow Queen as an ancient, otherworldly queen of winter.",
    alt: "A pale silver-haired fae sovereign in an antler crown beneath frostbitten woods",
    width: 640,
    height: 640,
  },
  {
    slug: "der-erlkonig",
    title: "Der Erlkönig",
    category: "Classical Literature",
    note: "Old Masters Resurrected — Der Erlkönig\n\nA father rides desperately through the night, his frightened child in his arms. The boy sees the Erlking calling from the darkness—first with promises and enchantment, then with threats. His father insists it is only fog, wind, and shadow.\n\nHe reaches home at last. But the child is dead in his arms.\n\nGoethe’s Erlkönig has long been one of my favorite German poems: a haunting collision of folklore, terror, and the possibility that the child sees something his father cannot.\n\nReimagined here in the storybook darkness of Arthur Rackham.",
    alt: "Ink-and-watercolor illustration of a father and child riding through gnarled woods pursued by the spectral Erlking",
    width: 640,
    height: 960,
  },
  {
    slug: "the-lady-of-the-reeds",
    title: "The Lady of the Lake",
    category: "Myth & Legend",
    note: "An armored, crowned maiden holds a sword upright among dark lily-pads, as if the lake itself had chosen its guardian.",
    alt: "An armored crowned maiden holding a sword upright amid dark lily-pad reeds",
    width: 640,
    height: 640,
  },
  {
    slug: "babylon-at-dusk",
    title: "Persepolis at Its Height",
    category: "Ancient History",
    note: "For nearly two centuries, this ceremonial capital of the Achaemenid Empire stood as one of the ancient world's greatest architectural achievements. Marble halls, towering columns, brilliant colors, and delegations from across the known world converged beneath the Persian kings.\n\nHistory leaves us ruins. Imagination lets us walk the streets again.",
    alt: "Tiered lapis-and-gold palaces, winged lamassu, and a sunlit imperial avenue in Babylon",
    width: 1402,
    height: 1122,
  },
  {
    slug: "valhalla",
    title: "Odin's Hall — Valhalla",
    category: "Myth & Legend",
    note: "In Norse mythology, those chosen by the Valkyries were carried from the battlefield to Odin’s great hall in Asgard, where they joined the einherjar—warriors destined to fight once more at Ragnarök.\n\nThe old descriptions of Valhalla are wonderfully strange and specific: a roof thatched with golden shields, rafters made from spears, benches strewn with armor, and 540 enormous doors through which the warriors will eventually march.\n\nAnd Valhalla was no place of eternal rest.\n\nEach day, the einherjar armed themselves and fought one another in preparation for the final battle. Each evening, their wounds were healed, and they returned to Odin’s hall to feast and drink until morning.\n\nA warrior's paradise.",
    alt: "A golden-roofed Norse mead hall overlooking waterfalls and warriors",
    width: 1403,
    height: 1121,
  },
  {
    slug: "thebes-on-the-nile",
    title: "Thebes, City of the Living",
    category: "Ancient History",
    note: "The ancient Egyptian city of Thebes at its height, with colossal seated pharaohs and obelisks watching over feluccas on the Nile.",
    alt: "Colossal seated pharaohs, obelisks, and feluccas on the sunlit Nile at Thebes",
    width: 2048,
    height: 1639,
  },
  {
    slug: "camelot",
    title: "Camelot",
    category: "Myth & Legend",
    note: "White towers. Golden light. Knights returning beneath the banners of a legendary king.\n\nCamelot, not yet as a memory—but as a dream still alive.",
    alt: "Lion-bannered knights looking across a stone bridge toward a gleaming white-and-gold citadel",
    width: 2048,
    height: 1636,
  },
  {
    slug: "constantinople",
    title: "Constantinople at Its Height — the Queen of Cities",
    category: "Ancient History",
    note: "Before the Ottoman conquest, it stood for centuries as the glittering heart of the Eastern Roman world: imperial palaces, crowded forums, immense churches, and the great dome of Hagia Sophia rising above it all.\n\nA city poised between Europe and Asia, Rome and Byzantium, antiquity and the medieval world.\n\nTrying to imagine what it must have felt like to walk these streets at the height of its splendor.",
    alt: "Hagia Sophia, purple-and-gold Chi-Rho banners, and a sunlit Byzantine colonnade in Constantinople",
    width: 2048,
    height: 1575,
  },
  {
    slug: "atlantis",
    title: "Atlantis",
    category: "Myth & Legend",
    note: "Plato described Atlantis not merely as a lost island, but as a wonder of the ancient world—a great maritime civilization built around the sacred center of Poseidon.\n\n“He made circular belts of sea and land enclosing one another alternately.”\n— Plato, Critias\n\nHere is Atlantis as I imagine it from Plato’s words: rising from the sea in rings of stone and water, magnificent beneath the gaze of its god.",
    alt: "A concentric ringed marble harbor city beneath a towering statue of Poseidon",
    width: 1363,
    height: 2048,
  },
  {
    slug: "imperial-rome",
    title: "Imperial Rome",
    category: "Ancient History",
    note: "“There was a dream that was Rome. You could only whisper it. Anything more than a whisper and it would vanish.”\n\n— Marcus Aurelius, Gladiator\n\nRome in her glory—the Eternal City at the height of her power, splendor, and ambition. 🏛️",
    alt: "SPQR banners, a triumphal arch, the Pantheon dome, and a sunlit marble forum in Imperial Rome",
    width: 1363,
    height: 2048,
  },
  {
    slug: "the-white-citadel",
    title: "The White City",
    category: "Classical Literature",
    note: "The White City. Strongholds of stone.\nA realm built on hope, valor, and the light that refuses to die.\n\nAll that is fair. All that is good.",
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
    title: "Ancalagon the Black",
    category: "Classical Literature",
    note: "For this piece, I wanted to convey less of a dragon—and more of a living catastrophe. A creature so immense that its wings could swallow the horizon and blot out the sun itself.",
    alt: "A charcoal-etching dragon blotting out an eclipsed moon above a burning citadel and lone warrior",
    width: 1536,
    height: 1024,
  },
  {
    slug: "the-road-to-castle-dracula",
    title: "The Road to the Castle",
    category: "Classical Literature",
    note: "Which Gothic setting would you refuse to enter after dark: Dracula's castle, Frankenstein's arctic wasteland, or Usher's crumbling house?",
    alt: "A monochrome engraving of a horse-drawn coach ascending a wolf-watched Carpathian pass toward a moonlit gothic fortress",
    width: 1536,
    height: 1024,
  },
  {
    slug: "the-iron-host",
    title: "David's Mighty Men",
    category: "Ancient History",
    note: "I've always been drawn to the lesser-known figures in great stories.\n\nDavid's Mighty Men were an elite band of warriors whose courage became the stuff of legend. One fought until his hand froze to his sword. Another stood alone against an army. Others risked everything for their king.\n\nTheir names may be unfamiliar today, but Scripture remembers them.\n\nInspired by the Mighty Men of David.",
    alt: "A monochrome engraving of a bearded crowned warlord with spear before a phalanx of helmeted warriors",
    width: 1024,
    height: 1024,
  },
  {
    slug: "achilles-before-troy",
    title: "Heroes — Achilles",
    category: "Myth & Legend",
    note: "Few heroes of the ancient world loom as large as Achilles.\n\nThe greatest warrior of the Greeks at Troy, he conquered cities, defeated legendary champions, slew Hector, and even fought the river god Scamander. Yet one of his most powerful moments came not through strength, but mercy—when he returned Hector’s body to the grieving King Priam.\n\nThe first in a new series exploring the great heroes of myth, legend, and history.",
    alt: "A monochrome engraving of a plumed Greek hero raising his spear before the burning walls of Troy and beached ships",
    width: 1254,
    height: 1254,
  },
  {
    slug: "the-spear-of-light",
    title: "Aeglos, the Spear of Gil-galad",
    category: "Classical Literature",
    note: "Tolkien Tuesday ⚔️\n\nFew weapons in Tolkien's legendarium are as iconic as Aeglos, the spear of Gil-galad, the last High King of the Noldor.\n\nIts name means \"Snow Point\" or \"Icicle,\" and Tolkien likely drew inspiration from Gungnir, Odin's legendary spear that never missed its mark.\n\nGil-galad wielded Aeglos during the War of the Last Alliance, where he fell fighting Sauron alongside Elendil. Though the two kings perished, their courage paved the way for Sauron's defeat.\n\nI've included both my interpretation of Gil-galad in battle and a close-up of Aeglos itself.",
    alt: "A monochrome study of an ornate etched silver spearhead framed by calligraphic scrollwork and faint wings",
    width: 1536,
    height: 2048,
  },
  {
    slug: "archangel-michael",
    title: "Michael the Archangel",
    category: "Myth & Legend",
    note: "“Quis ut Deus?” — Who is like God?\n\nMichael the Archangel, reimagined through the visionary world of William Blake.\n\nI gave him pupil-less golden eyes—something divine, radiant, and just unsettling enough to suggest a being not quite meant for mortal sight.\n\nOld Masters Resurrected.",
    alt: "A radiant golden-haired archangel bearing a flaming sword and embossed lion shield",
    width: 640,
    height: 855,
  },
  {
    slug: "the-chinvat-bridge",
    title: "The Chinvat Bridge",
    category: "Myth & Legend",
    note: "Mythic Monday 🏺\n\nIn Zoroastrian tradition, every soul must cross the Chinvat Bridge—the Bridge of Judgment.\n\nFor the righteous, it widens into a radiant path toward the House of Song. For the wicked, it narrows to a razor’s edge above the House of Lies.\n\nGood thoughts. Good words. Good deeds.\n\nThe ancient path across the bridge.\n\nThe Chinvat Bridge, imagined in the visionary style of William Blake.",
    alt: "An illuminated Zoroastrian manuscript depicting the Bridge of Judgment, two four-eyed guardian dogs, Daena, the House of Song, and the House of Lies",
    width: 640,
    height: 960,
  },
  {
    slug: "the-weaver-of-stars",
    title: "Atlas",
    category: "Myth & Legend",
    note: "Old Masters Resurrected: Atlas × William Blake\n\nCondemned to bear the heavens for eternity.\n\nBut what happens when the weight of the universe becomes indistinguishable from its beauty?\n\nAtlas, reimagined through the visionary art of William Blake.",
    alt: "A bearded cosmic creator lifting his arms beneath a swirling golden spiral galaxy",
    width: 640,
    height: 960,
  },
  {
    slug: "two-souls-one-life",
    title: "Two Lives. One Covenant.",
    category: "Allegory & Cosmic",
    note: "Saintly Sunday ✝️\n\nThis one comes from a particularly joyful place for me: I was recently married, and I feel incredibly blessed to begin this new chapter of life with my wife. 😊\n\nIn this piece, husband and wife remain two distinct persons, yet the light between them intertwines and becomes one. Their hands are joined, Christ presides above them, and the two are gathered into a single radiance—an image of the beautiful mystery of Christian marriage.\n\n“So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.” — Matthew 19:6\n\nTwo lives. One covenant. A new life together, before God.",
    alt: "A luminous golden-lit sacred painting of a couple kneeling hand-in-hand beneath Christ and angels bearing Genesis 2:24 and Matthew 19:6",
    width: 640,
    height: 768,
  },
  {
    slug: "the-winter-lantern",
    title: "The Veiled Woman of Winter",
    category: "Dark Fantasy",
    note: "They say a veiled woman wanders the ancient forests in the depths of winter. Even the oldest spirits bow before her, though none dare look beneath her hood.\n\nSome things were never meant to be known by mortals.",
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
    title: "The Dragon Who Remembered Eden",
    category: "Myth & Legend",
    note: "A white-robed maiden offers a golden apple to a dragon coiled in a flowering tree above a lily pond.",
    alt: "A white-robed maiden offering a golden apple to a coiled dragon resting in a flowering tree above a lily pond",
    width: 1638,
    height: 2048,
  },
  {
    slug: "the-wild-hunt",
    title: "Odin's Wild Hunt",
    category: "Myth & Legend",
    note: "When Christianity swept across the North, the old gods did not disappear. They lived on in folklore, superstition, and legend.\n\nOn the darkest nights of winter, Odin and his spectral host were still said to thunder across the heavens.\n\nThe old gods. The new faith. One winter sky.",
    alt: "Odin and a spectral host of riders and wolves thundering across a moonlit winter sky above a candlelit stone chapel",
    width: 1639,
    height: 2048,
  },
  {
    slug: "the-three-magi",
    title: "Three Wise Men",
    category: "Classical Literature",
    note: "The Three Wise Men bearing their gifts beneath the Star of Bethlehem, rendered as a Byzantine gold-and-lapis mosaic.",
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
    title: "Yuki-onna (雪女)",
    category: "Myth & Legend",
    note: "❄️ Mythic Monday | Yuki-onna (雪女) ❄️\nBeware the woman who leaves no footprints in the snow.\n\nFrom the ancient folklore of Japan emerges Yuki-onna, the mysterious Snow Woman—a spirit of haunting beauty who wanders the mountains and forests on bitter winter nights.\n\nClad in white, with flowing black hair and skin as pale as moonlight, she appears to unsuspecting travelers amid the swirling snow. Her icy breath can extinguish mortal life, yet some legends speak of her capacity for mercy, love, and sorrow.\n\nNeither wholly benevolent nor wholly malevolent, Yuki-onna embodies the duality of winter itself: breathtaking beauty and merciless destruction.\n\nThis collection of artworks explores the many facets of her legend—from her ethereal beauty and terrifying dominion over the blizzard to the poignant tragedy of a supernatural being who discovers mortal love, only to surrender it and return to the eternal embrace of winter.",
    alt: "A lantern-bearing woodsman on a snowy ridge gazing up as a frost spirit's face forms in the blizzard above a Japanese village",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-winter-bride",
    title: "The Winter Bride",
    category: "Myth & Legend",
    note: "❄️ Mythic Monday | Yuki-onna (雪女) ❄️\nBeware the woman who leaves no footprints in the snow.\n\nFrom the ancient folklore of Japan emerges Yuki-onna, the mysterious Snow Woman—a spirit of haunting beauty who wanders the mountains and forests on bitter winter nights.\n\nClad in white, with flowing black hair and skin as pale as moonlight, she appears to unsuspecting travelers amid the swirling snow. Her icy breath can extinguish mortal life, yet some legends speak of her capacity for mercy, love, and sorrow.\n\nNeither wholly benevolent nor wholly malevolent, Yuki-onna embodies the duality of winter itself: breathtaking beauty and merciless destruction.\n\nThis collection of artworks explores the many facets of her legend—from her ethereal beauty and terrifying dominion over the blizzard to the poignant tragedy of a supernatural being who discovers mortal love, only to surrender it and return to the eternal embrace of winter.",
    alt: "A tender embrace of the snow spirit and woodsman beneath frost-laden blossoms outside a warm shoji cabin",
    width: 1536,
    height: 2048,
  },
  {
    slug: "celestial-blizzard",
    title: "Celestial Blizzard",
    category: "Myth & Legend",
    note: "❄️ Mythic Monday | Yuki-onna (雪女) ❄️\nBeware the woman who leaves no footprints in the snow.\n\nFrom the ancient folklore of Japan emerges Yuki-onna, the mysterious Snow Woman—a spirit of haunting beauty who wanders the mountains and forests on bitter winter nights.\n\nClad in white, with flowing black hair and skin as pale as moonlight, she appears to unsuspecting travelers amid the swirling snow. Her icy breath can extinguish mortal life, yet some legends speak of her capacity for mercy, love, and sorrow.\n\nNeither wholly benevolent nor wholly malevolent, Yuki-onna embodies the duality of winter itself: breathtaking beauty and merciless destruction.\n\nThis collection of artworks explores the many facets of her legend—from her ethereal beauty and terrifying dominion over the blizzard to the poignant tragedy of a supernatural being who discovers mortal love, only to surrender it and return to the eternal embrace of winter.",
    alt: "A lone pilgrim before a snowbound torii gate as a lunar snow deity weaves swirling crystalline currents across mountain temples",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-bitter-chalice",
    title: "Alcohol — The False Angel of Oblivion",
    category: "Allegory & Cosmic",
    note: "🕯️ THROUGH THE VEIL THURSDAY — I\n\nShe promises peace. She offers forgetfulness. She asks only that you drink.\n\nBut look closely at her wings.\n\nToday begins a new series exploring humanity's demons—both literal and metaphorical—through dark allegorical art.\n\nFirst, we confront the spirit in the bottle.\n\nIs the greatest danger of temptation its cruelty—or its beauty?",
    alt: "A crimson-robed dark angel offering a glowing cup to a kneeling supplicant beside an hourglass, shattered portrait, and broken watch",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-serpents-cup",
    title: "Hatred — The Poison We Drink",
    category: "Allegory & Cosmic",
    note: "Through the Veil Thursday | Hatred\n\nI made this piece to give form to an old saying: hatred is like drinking poison and expecting someone else to die. Every sip feeds the serpent. The man he hates keeps walking.",
    alt: "A monochrome study of an emaciated pilgrim coiled in a giant serpent drinking from a chalice inside ruined gothic arches",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-ophanim",
    title: "The Ophanim",
    category: "Allegory & Cosmic",
    note: "What if heaven is more beautiful—and far stranger—than we ever imagined?",
    alt: "A radiant multi-winged seraph encircled by golden eye-studded wheels against a crimson nebula",
    width: 1536,
    height: 2048,
  },
  {
    slug: "the-yule-cat",
    title: "The Yule Cat (Jólakötturinn)",
    category: "Myth & Legend",
    note: "Not every Christmas creature brings gifts.\n\nIn Icelandic folklore, an enormous black cat emerges from the winter darkness on Christmas Eve, hunting those who have not received new clothing.\n\nThey call it Jólakötturinn — the Yule Cat.\n\nThis Caturday, venture into the darker side of Christmas folklore. 🐈‍⬛❄️",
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
    note: "One was loved by a queen.\n\nThe other was saved by a child.\n\nPerhaps dragons were never the monsters.",
    alt: "A crowned queen in black and gold touching the snout of an ancient dragon before a gilded moon",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-crimson-vigil",
    title: "Autumn Has Its Own Sacraments",
    category: "Dark Fantasy",
    note: "Autumn has its own sacraments.\n\nBeneath a blood-red moon, she raises the chalice while the last leaves fall like embers—and something ancient watches from beyond the ruined cathedral.\n\nWhat story do you see unfolding here?",
    alt: "A crimson-robed priestess raising a chalice beneath a blood moon and falling autumn leaves flanked by mourning angels",
    width: 1639,
    height: 2048,
  },
  {
    slug: "the-astral-citadel",
    title: "Avaroth — The Remnant",
    category: "Allegory & Cosmic",
    note: "Fathomless Friday | Avaroth — The Remnant\n\n“We mistook its birth for the death of a star.”\n\nWithin its luminous shells endure the monuments of civilizations long forgotten by the universe.\n\nPerhaps what we perceive as stellar death is merely the awakening of something eternal.",
    alt: "A hooded observer standing among stone ruins before a vast, non-Euclidean white-spired cosmic megastructure",
    width: 1086,
    height: 1448,
  },
  {
    slug: "the-shattered-mirror",
    title: "Can a Wound Also Become a Window?",
    category: "Allegory & Cosmic",
    note: "There are things we cannot see until something within us breaks.\n\nA hidden world of beauty and terror. Of ancient fears and forgotten truths.\n\nPerhaps the deepest wounds do not simply leave scars. Perhaps they alter the very way we perceive existence.\n\nCan a wound also become a window?",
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
