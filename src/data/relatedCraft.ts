export interface RelatedLeaf {
  slug: string;
  label: string;
}

export interface RelatedCraft {
  leaves: RelatedLeaf[];
  includeInfluences: boolean;
}

const leaf = (slug: string, label: string): RelatedLeaf => ({ slug, label });

const LEAF_I = leaf("the-image-before-the-image", "Leaf I · The Image Before the Image");
const LEAF_II = leaf("darkness-as-a-domain", "Leaf II · Darkness as a Domain");
const LEAF_III = leaf(
  "cosmic-horror-the-sublime-and-pitiable-monsters",
  "Leaf III · Cosmic Horror & The Sublime",
);
const LEAF_IV = leaf(
  "living-images-directing-ai-without-letting-it-direct-you",
  "Leaf IV · Living Images & Preservation",
);
const LEAF_V = leaf(
  "the-five-beat-miniature-and-the-power-of-silence",
  "Leaf V · Five-Beat Miniature & Silence",
);
const LEAF_VI = leaf("making-the-haunting-matter", "Leaf VI · Making the Haunting Matter");
const LEAF_VII = leaf(
  "what-moves-when-you-look-away",
  "Leaf VII · Found Footage & Withholding",
);

const relatedByFilmId: Record<string, RelatedCraft> = {
  // Entry IV: The Last Remnant
  "2134718061714522405": {
    leaves: [LEAF_V, LEAF_VI, LEAF_III],
    includeInfluences: true,
  },
  // Field Notes introduction + Entries I–III
  "2126543295140503657": {
    leaves: [LEAF_II, LEAF_VII, LEAF_III],
    includeInfluences: true,
  },
  "2127792703970680858": {
    leaves: [LEAF_II, LEAF_VII, LEAF_III],
    includeInfluences: true,
  },
  "2129355556972298546": {
    leaves: [LEAF_II, LEAF_VII, LEAF_III],
    includeInfluences: true,
  },
  "2131456325938827716": {
    leaves: [LEAF_II, LEAF_VII, LEAF_III],
    includeInfluences: true,
  },
  // Inferno
  "2131133743381516782": {
    leaves: [LEAF_IV, LEAF_I],
    includeInfluences: true,
  },
  // Gandalf vs the Balrog — fan treatment
  "2105129417185845430": {
    leaves: [LEAF_IV, LEAF_III],
    includeInfluences: true,
  },
  // Tolkien-inspired fan treatments, kept as living-image craft studies
  "2115451142628941946": {
    leaves: [LEAF_IV, LEAF_II, LEAF_V],
    includeInfluences: true,
  },
  "2115119699000205763": {
    leaves: [LEAF_IV, LEAF_II, LEAF_V],
    includeInfluences: true,
  },
  "2117715182382444720": {
    leaves: [LEAF_IV, LEAF_II, LEAF_V],
    includeInfluences: true,
  },
  "2128590294073667894": {
    leaves: [LEAF_IV, LEAF_II, LEAF_V],
    includeInfluences: true,
  },
  // Codex Draconis
  "2128297704686281001": {
    leaves: [LEAF_III, LEAF_IV],
    includeInfluences: true,
  },
  "2130759182970470462": {
    leaves: [LEAF_III, LEAF_IV],
    includeInfluences: true,
  },
  // Lucia's Night
  "2132208164053434413": {
    leaves: [LEAF_VI, LEAF_IV],
    includeInfluences: true,
  },
  // The Black Sun & Green Lantern
  "2133591086480183674": {
    leaves: [LEAF_VII, LEAF_V],
    includeInfluences: true,
  },
  "2102829713978786025": {
    leaves: [LEAF_VII, LEAF_V],
    includeInfluences: true,
  },
  // Fathomless Friday — cosmic invitation, not listed separately in the brief
  "2129047215830098013": {
    leaves: [LEAF_II, LEAF_III],
    includeInfluences: true,
  },
};

export function getRelatedCraft(filmId: string): RelatedCraft | undefined {
  return relatedByFilmId[filmId];
}
