export interface WorldPlate {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface WorldLink {
  label: string;
  href: string;
  emphasis: "button" | "subtle";
}

export interface OriginalWorld {
  id: string;
  number: string;
  jumpLabel: string;
  title: string;
  status: string;
  link?: WorldLink;
  overview: string[];
  processNote?: {
    heading: string;
    paragraphs: string[];
  };
  showcaseLabel: string;
  plates: WorldPlate[];
  pendingNote?: string;
}

export const worldsPage = {
  eyebrow: "ORIGINAL IP & VISUAL DEVELOPMENT",
  title: "ORIGINAL WORLDS",
  intro:
    "Michael Stirm II’s original worlds and intellectual properties, gathered here across published verse, found-artifact visual lore, mythological worldbuilding, and autobiographical graphic storytelling. Each section is a distinct body of work: a founding-era myth in development, a Victorian auction catalogue of forbidden relics, a collaborative fantasy cosmology, and a graphic memoir drawn from letters written in Rome.",
} as const;

export const originalWorlds: OriginalWorld[] = [
  {
    id: "call-of-liberty",
    number: "I",
    jumpLabel: "I. The Call of Liberty",
    title: "The Call of Liberty",
    status: "Published Book · Cinematic Treatment in Development",
    link: {
      label: "Visit thecallofliberty.com ↗",
      href: "https://thecallofliberty.com/",
      emphasis: "button",
    },
    overview: [
      "A mythological reimagining of the early United States, originally published as the epic-verse children’s book The Call of Liberty: George Washington’s Epic Journey (ages 7–12, inspired by Homer, Virgil, and Michael’s semester studying Roman mythology and art in Rome).",
      "Currently in development as a mature, cinematic treatment, expanding the founding era into a mythic drama guided by classical archetypes such as Libertas, Roman goddess of liberty, as unseen patron and protector.",
    ],
    showcaseLabel: "Visual Development",
    plates: [
      {
        id: "call-of-liberty-washington",
        src: "/media/worlds/call-of-liberty-washington.jpg",
        alt: "Character sheet for George Washington in The Call of Liberty, showing portrait, profile, back view, costume details, and Libertas as patron and protector",
        title: "George Washington — Character Sheet",
        caption: "George Washington — Character Sheet",
        width: 1639,
        height: 2048,
      },
      {
        id: "call-of-liberty-libertas",
        src: "/media/worlds/call-of-liberty-libertas.jpg",
        alt: "Character sheet for Libertas, Roman Goddess of Liberty, Patron and Protector, holding a torch beside an eagle and a stone inscribed Duty, Honor, Liberty",
        title: "Libertas — Roman Goddess of Liberty, Patron & Protector",
        caption: "Libertas — Roman Goddess of Liberty, Patron & Protector",
        width: 683,
        height: 1024,
      },
    ],
  },
  {
    id: "blackwell-auction-house",
    number: "II",
    jumpLabel: "II. The Blackwell Auction House",
    title: "The Blackwell Auction House: The Forbidden Auction Catalogue",
    status:
      "Original Found-Artifact Series · Catalogue No. XII, October 1893 · Ongoing",
    overview: [
      "Impossible artifacts, dubious provenance, and objects perhaps better left uncollected. Presented as aged plates from The Blackwell Auction House (London · Paris · Vienna — Catalogue No. XII, October 1893), this ongoing found-artifact series documents relics drawn from sacred history, dark folklore, and myth—each accompanied by provenance notes, detail sketches, and unsettling conditions of sale.",
      "From a centuries-spanning travel journal written in a single unchanging hand and a Heavenly Messenger’s clipped wings, to the scorched blade of Saint Michael and a bone flute recovered with children’s shoes bearing the date 1284, every lot treats legend as something dangerously tangible.",
    ],
    showcaseLabel: "Catalogue No. XII · Featured Lots",
    plates: [
      {
        id: "blackwell-lot-33",
        src: "/media/worlds/auction-house-04.jpg",
        alt: "Aged Blackwell Auction House catalogue page, Catalogue No. XII, October 1893: Lot 33, The Stranger’s Notebook, a worn leather-bound travel journal of unknown provenance beside a candle, compass, and hourglass, with six inset journal pages spanning Jerusalem AD 30–33, Constantinople 1204, Prague 1349, London 1666, Verdun 1916, and October 2026 in the same handwriting.",
        title: "LOT 33 — The Stranger’s Notebook",
        caption:
          "LOT 33 — The Stranger’s Notebook · The places change. The centuries change. The handwriting does not.",
        width: 2048,
        height: 3072,
      },
      {
        id: "blackwell-lot-37",
        src: "/media/worlds/auction-house-01.jpg",
        alt: "Aged Blackwell Auction House catalogue page, Catalogue No. XII, October 1893: Lot 37, The Clipped Wings, attributed to a Heavenly Messenger, showing large white feathered wings on an iron reliquary stand in a ruined Gothic hall with detail sketches below.",
        title: "LOT 37 — The Clipped Wings",
        caption: "LOT 37 — The Clipped Wings · Some things should remain lost.",
        width: 1024,
        height: 1536,
      },
      {
        id: "blackwell-lot-52",
        src: "/media/worlds/auction-house-02.jpg",
        alt: "Aged Blackwell Auction House catalogue page, Catalogue No. XII, October 1893: Lot 52, The Sword of the Archangel, attributed to Saint Michael, showing a long engraved sword hanging before dark curtains beside a Quis ut Deus banner and kneeling knight, with detail sketches below.",
        title: "LOT 52 — The Sword of the Archangel",
        caption: "LOT 52 — The Sword of the Archangel · Do not draw the sword after sunset.",
        width: 2048,
        height: 3072,
      },
      {
        id: "blackwell-lot-81",
        src: "/media/worlds/auction-house-03.jpg",
        alt: "Aged Blackwell Auction House catalogue page, Catalogue No. XII, October 1893: Lot 81, The Piper’s Flute, attributed to the Piper of Hamelin, showing a silver-fitted bone flute on dark velvet beside torn red cloth and a child’s shoe before a moonlit Gothic town, with detail sketches below.",
        title: "LOT 81 — The Piper’s Flute",
        caption:
          "LOT 81 — The Piper’s Flute · Condition of sale: the instrument must never be played.",
        width: 2048,
        height: 3072,
      },
      {
        id: "blackwell-lot-94",
        src: "/media/worlds/auction-house-05.jpg",
        alt: "Aged Blackwell Auction House catalogue page, Catalogue No. XII, October 1893: Lot 94, The Solstice Bell, recovered from a frozen abbey, showing a tarnished silver handbell with a frieze of hunting hounds and a cloaked rider beneath a rising moon, set on crimson velvet beside a candle, travel chest, and fragmentary abbey transcript in a moonlit Gothic ruin, with three detail sketches below.",
        title: "LOT 94 — The Solstice Bell",
        caption:
          "LOT 94 — The Solstice Bell · Some bells summon prayer. Others, a more ancient company.",
        width: 2048,
        height: 3072,
      },
    ],
  },
  {
    id: "world-of-awe",
    number: "III",
    jumpLabel: "III. The World of Awe",
    title: "The World of Awe",
    status: "Original Fantasy World · Co-Created with Melody Stirm · In Development",
    link: {
      label: "First Glimpse on X ↗",
      href: "https://x.com/SaintandSpecter/status/2122166952822989081",
      emphasis: "subtle",
    },
    overview: [
      "Built collaboratively by Michael and his wife Melody, The World of Awe is an original fantasy world born from music and love, where light and darkness struggle across the ages.",
      "The World of Awe is a working title. These five plates represent a first glimpse of its foundational mythology.",
    ],
    showcaseLabel: "Mythology Plates",
    plates: [
      {
        id: "world-of-awe-01",
        src: "/media/worlds/world-of-awe-01.jpg",
        alt: "Foundational mythology plate for The World of Awe, with celestial figures above a world of light, ruins, and the six pillars of the cosmology",
        title: "The World of Awe",
        caption: "Plate I — The World of Awe",
        width: 1199,
        height: 1312,
      },
      {
        id: "world-of-awe-02",
        src: "/media/worlds/world-of-awe-02.jpg",
        alt: "Mythology plate of Awe, the Eternal Source, shown as a radiant figure of light and love above a waterfall landscape",
        title: "Awe — The Eternal Source",
        caption: "Plate II — Awe, the Eternal Source",
        width: 1199,
        height: 1312,
      },
      {
        id: "world-of-awe-03",
        src: "/media/worlds/world-of-awe-03.jpg",
        alt: "Mythology plate of The First Song, showing two aspects of Awe singing the universe into existence",
        title: "The First Song",
        caption: "Plate III — The First Song",
        width: 1199,
        height: 1312,
      },
      {
        id: "world-of-awe-04",
        src: "/media/worlds/world-of-awe-04.jpg",
        alt: "Character plate for Melody, Guardian of the Dawn, with staff, Simorgh, turnaround views, abilities, and symbols",
        title: "Melody — Guardian of the Dawn",
        caption: "Plate IV — Melody, Guardian of the Dawn",
        width: 1199,
        height: 1312,
      },
      {
        id: "world-of-awe-05",
        src: "/media/worlds/world-of-awe-05.jpg",
        alt: "Mythology plate of the six foundational pillars of The World of Awe, from the eternal struggle of light and shadow to free will, sacrifice, and hope",
        title: "The Six Foundational Pillars",
        caption: "Plate V — The Six Foundational Pillars",
        width: 1199,
        height: 1312,
      },
    ],
  },
  {
    id: "rome-spring-2008",
    number: "IV",
    jumpLabel: "IV. Rome — Spring 2008",
    title: "Rome — Spring 2008: A Study Abroad in Thirteen Emails",
    status:
      "Autobiographical Graphic Memoir · Work in Progress (7 of 13 Pages Completed)",
    overview: [
      "Rome — Spring 2008: A Study Abroad in Thirteen Emails is an autobiographical graphic memoir transforming thirteen original emails Michael sent to his family while studying abroad at the American University of Rome into a short, illustrated graphic novel. Drawing upon original 2008 correspondence and personal photographs, it documents traveling through Europe, exploring Rome’s cultural and historical treasures, navigating university life, and the personal growth of living abroad at twenty-one—preserving the authenticity, humor, and youthful perspective of the original letters.",
    ],
    processNote: {
      heading: "Creative Process & Technology Stack",
      paragraphs: [
        "Human-led, AI-assisted collaboration. Michael serves as author, creative director, and editor, working with ChatGPT as collaborative storyboard artist, visual designer, and production assistant alongside OpenAI’s integrated image-generation and image-editing capabilities.",
        "For each email, he maps the narrative arc, builds a panel-by-panel storyboard, selects text from digitized original emails, supplies archival 2008 photographs and location references, maintains a semi-realistic painterly visual style bible across all thirteen pages, and directs iterative revisions for character likeness, historical accuracy, narrative authenticity, and visual continuity.",
      ],
    },
    showcaseLabel: "Completed Pages · Emails 1–7 of 13",
    plates: [
      {
        id: "rome-email-01",
        src: "/media/worlds/rome-email-01.jpg",
        alt: "Graphic memoir page for Email 1 of 13, Rome: First Week in Rome, showing Michael’s first days studying abroad",
        title: "Email 1 of 13 — Rome: First Week in Rome",
        caption: "Email 1 of 13 — Rome: First Week in Rome",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-02",
        src: "/media/worlds/rome-email-02.jpg",
        alt: "Graphic memoir page for Email 2 of 13, Rome: Campo di Fiori, Pantheon and Dan’s 21st",
        title: "Email 2 of 13 — Rome: Campo di Fiori, Pantheon & Dan’s 21st",
        caption: "Email 2 of 13 — Rome: Campo di Fiori, Pantheon & Dan’s 21st",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-03",
        src: "/media/worlds/rome-email-03.jpg",
        alt: "Graphic memoir page for Email 3 of 13, Venice: Carnevale",
        title: "Email 3 of 13 — Venice: Carnevale",
        caption: "Email 3 of 13 — Venice: Carnevale",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-04",
        src: "/media/worlds/rome-email-04.jpg",
        alt: "Graphic memoir page for Email 4 of 13, Interlaken: Paragliding and Zurich",
        title: "Email 4 of 13 — Interlaken: Paragliding & Zurich",
        caption: "Email 4 of 13 — Interlaken: Paragliding & Zurich",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-05",
        src: "/media/worlds/rome-email-05.jpg",
        alt: "Graphic memoir page for Email 5 of 13, Munich: Strong Beer Festival, Dachau and Hofbräuhaus",
        title: "Email 5 of 13 — Munich: Strong Beer Festival, Dachau & Hofbräuhaus",
        caption: "Email 5 of 13 — Munich: Strong Beer Festival, Dachau & Hofbräuhaus",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-06",
        src: "/media/worlds/rome-email-06.jpg",
        alt: "Graphic memoir page for Email 6 of 13, 21 in Rome: 21st Birthday and Cooking Lesson",
        title: "Email 6 of 13 — 21 in Rome: 21st Birthday & Cooking Lesson",
        caption: "Email 6 of 13 — 21 in Rome: 21st Birthday & Cooking Lesson",
        width: 1024,
        height: 1536,
      },
      {
        id: "rome-email-07",
        src: "/media/worlds/rome-email-07.jpg",
        alt: "Graphic memoir page for Email 7 of 13, Rome: Angels and Demons Tour and Vatican Museums",
        title: "Email 7 of 13 — Rome: Angels & Demons Tour & Vatican Museums",
        caption: "Email 7 of 13 — Rome: Angels & Demons Tour & Vatican Museums",
        width: 1024,
        height: 1536,
      },
    ],
    pendingNote: "Emails 8–13 — In Production",
  },
];
