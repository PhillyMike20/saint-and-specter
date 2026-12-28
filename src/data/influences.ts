export const cinematicStatement =
  "Mike Flanagan is my favorite horror director because he makes the supernatural part of what a character is already struggling with. I'm also drawn to the way folk horror can make an old custom feel beautiful right up to the point when you realize what it asks of an outsider. In my own shorts, I try to give the audience a concrete thing to notice: a sound with no source in the frame, a page that seems to preserve more than it should, or a faint glow that makes the ending mean something different.";

export interface InfluenceLeafLink {
  slug: string;
  label: string;
}

export interface InfluenceGroup {
  id: string;
  title: string;
  note: string;
  works: string[];
  image: string;
  imageAlt: string;
  leaves?: InfluenceLeafLink[];
}

export const influenceGroups: InfluenceGroup[] = [
  {
    id: "flanagan",
    title: "Mike Flanagan — Make the Haunting Matter",
    note: "My favorite horror director. The supernatural belongs to what a character is already carrying.",
    works: ["Midnight Mass", "The Haunting of Hill House", "Doctor Sleep"],
    image: "/media/influences/flanagan.jpg",
    imageAlt:
      "Ink-and-gold engraving of a candlelit woman writing at a window while a pale face watches from the dark, and a moonlit church mirrored on still water",
    leaves: [
      {
        slug: "making-the-haunting-matter",
        label: "Leaf VI — how a haunting belongs to a life already in progress",
      },
    ],
  },
  {
    id: "folk-horror",
    title: "Folk Horror — The Pull of an Older World",
    note: "Customs, landscapes, and older faiths that remain beautiful until they make their demand of an outsider.",
    works: [
      "The Wicker Man (1973)",
      "Midsommar",
      "The Ritual",
      "Wrong Turn",
      "Antlers",
    ],
    image: "/media/influences/folk-horror.jpg",
    imageAlt:
      "Ink-and-gold engraving of a cloaked figure approaching a towering wicker stag among standing stones at sunset",
    leaves: [
      {
        slug: "making-the-haunting-matter",
        label: "Leaf VI — older worlds that remain beautiful until they make their demand",
      },
    ],
  },
  {
    id: "bargains",
    title: "Forbidden Bargains & Thresholds",
    note: "Grief, desire, and descent: the thing you wanted back can return wrong, and a stair can leave ordinary law behind.",
    works: [
      "Pumpkinhead",
      "Pet Sematary (1989)",
      "Obsession",
      "Hellraiser",
      "As Above, So Below",
    ],
    image: "/media/influences/bargains.jpg",
    imageAlt:
      "Ink-and-gold engraving of a hooded figure kneeling with a lantern before an ornate gold box, a root-demon looming over a graveyard stair",
    leaves: [
      {
        slug: "darkness-as-a-domain",
        label: "Leaf II — descents, thresholds, and the cost of crossing",
      },
    ],
  },
  {
    id: "unobserved",
    title: "What You Hear & What Moves Unobserved",
    note: "Found footage, withheld figures, and houses that rearrange themselves when the camera looks away.",
    works: [
      "Willow Creek",
      "Hell House LLC",
      "The Conjuring",
      "The Haunting (1999)",
      "Paranormal Activity",
      "Sinister",
      "V/H/S",
      "They",
    ],
    image: "/media/influences/unobserved.jpg",
    imageAlt:
      "Ink-and-gold engraving of a camera aimed down a haunted hallway, a pale figure in a doorway, and a dark shape crouched above the stairs",
    leaves: [
      {
        slug: "what-moves-when-you-look-away",
        label: "Leaf VII — found footage, withheld figures, and unseen movement",
      },
    ],
  },
  {
    id: "faces-scale",
    title: "Faces, Scale & Helplessness",
    note: "Who is allowed to see the horror, and the helplessness of standing before an intelligence that does not need to hurry.",
    works: ["Smile 2", "The Fourth Kind", "The Grudge (2004)", "It (2017)"],
    image: "/media/influences/faces-scale.jpg",
    imageAlt:
      "Ink-and-gold engraving of a lone figure standing in a flooded stone hall beneath a vast, swirling storm-face of clouds",
    leaves: [
      {
        slug: "what-moves-when-you-look-away",
        label: "Leaf VII — who may see, and helplessness before a superior intelligence",
      },
    ],
  },
  {
    id: "pitiable-spectacle",
    title: "Pitiable Monsters & Earned Spectacle",
    note: "Fear and pity in the same breath, and the knowledge of when a withheld presence has earned its revelation.",
    works: [
      "In a Violent Nature",
      "Basket Case",
      "Castle Freak",
      "The Texas Chain Saw Massacre",
      "Longlegs",
    ],
    image: "/media/influences/pitiable-spectacle.jpg",
    imageAlt:
      "Ink-and-gold engraving of a chained, hooded figure huddled beside a candle while a masked figure with a knife stands over them in a ruined hall",
    leaves: [
      {
        slug: "what-moves-when-you-look-away",
        label: "Leaf VII — withholding, and the revelation that has been earned",
      },
    ],
  },
];
