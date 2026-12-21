export const cinematicStatement =
  "Mike Flanagan is my favorite horror director because he makes the supernatural part of what a character is already struggling with. I'm also drawn to the way folk horror can make an old custom feel beautiful right up to the point when you realize what it asks of an outsider. In my own shorts, I try to give the audience a concrete thing to notice: a sound with no source in the frame, a page that seems to preserve more than it should, or a faint glow that makes the ending mean something different.";

export interface InfluenceGroup {
  id: string;
  title: string;
  note: string;
  works: string[];
  leafSlug?: string;
  leafLabel?: string;
}

export const influenceGroups: InfluenceGroup[] = [
  {
    id: "flanagan",
    title: "Mike Flanagan — Make the Haunting Matter",
    note: "Michael’s explicitly named favorite horror director. The supernatural belongs to what a character is already carrying.",
    works: ["Midnight Mass", "The Haunting of Hill House", "Doctor Sleep"],
    leafSlug: "making-the-haunting-matter",
    leafLabel: "Read Leaf VI",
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
    leafSlug: "making-the-haunting-matter",
    leafLabel: "Read Leaf VI",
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
    leafSlug: "what-moves-when-you-look-away",
    leafLabel: "Read Leaf VII",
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
    leafSlug: "what-moves-when-you-look-away",
    leafLabel: "Read Leaf VII",
  },
  {
    id: "faces-scale",
    title: "Faces, Scale & Helplessness",
    note: "Who is allowed to see the horror, and the helplessness of standing before an intelligence that does not need to hurry.",
    works: ["Smile 2", "The Fourth Kind", "The Grudge (2004)", "It (2017)"],
    leafSlug: "what-moves-when-you-look-away",
    leafLabel: "Read Leaf VII",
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
      "Freddy vs. Jason",
    ],
    leafSlug: "cosmic-horror-the-sublime-and-pitiable-monsters",
    leafLabel: "Read Leaf III",
  },
];
