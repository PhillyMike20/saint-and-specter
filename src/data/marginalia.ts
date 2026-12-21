import { laterLeaves } from "./marginaliaLeaves";

export type MarginaliaCategory =
  | "AI & the Image"
  | "Myth & Memory"
  | "Art & the Sacred"
  | "The Strange & Sublime"
  | "Studio Notes"
  | "Directorial Craft"
  | "Philosophy"
  | "Craft"
  | "Cinematic Influences";

export type EssayBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "emphasis"; text: string };

export interface Essay {
  /** Sequential number, rendered as a Roman numeral (LEAF I, LEAF II…) */
  essayNumber: number;
  title: string;
  slug: string;
  subtitle: string;
  category?: MarginaliaCategory;
  /** Thematic tag shown on the index and article header */
  thematicTag: string;
  author?: string;
  /** Display date, e.g. "September 2026" */
  publicationDate: string;
  /** Minutes */
  readingTime: number;
  /** Optional absolute or bundled image URL */
  featuredImage?: string;
  featuredImageAlt?: string;
  content: EssayBlock[];
  /** Optional closing thought, set in gold italics at the end of the essay */
  closingThought?: string;
}

/**
 * Marginalia leaves, stored in publication order.
 * Add a new object here to publish a leaf — the landing page, the article
 * template and previous/next navigation all follow automatically.
 */
export const essays: Essay[] = [
  {
    essayNumber: 1,
    title: "The Image Before the Image",
    slug: "the-image-before-the-image",
    subtitle: "On imagination, intention, and AI-assisted creation",
    category: "AI & the Image",
    thematicTag: "Imagination · Intention",
    author: "Michael Stirm II",
    publicationDate: "September 2026",
    readingTime: 7,
    featuredImage: "/media/marginalia/the-image-before-the-image.jpg",
    featuredImageAlt:
      "A dreamer at a candlelit desk as smoke rises into a vision of a kneeling knight before a radiant gothic city",
    content: [
      {
        type: "paragraph",
        text: "For most people, artificial intelligence is still associated primarily with productivity: automating a task, summarizing information, analyzing data, or making some existing process more efficient. Over the past year, however, I have become increasingly interested in another possibility. What happens when AI is approached not simply as a tool for accomplishing work, but as a medium for exploring an idea?",
      },
      {
        type: "paragraph",
        text: "For me, that exploration has largely taken place through images.",
      },
      {
        type: "paragraph",
        text: "And the more I have worked with generative tools, the more I have become interested in what happens *before* an image appears on the screen.",
      },
      { type: "heading", text: "Before the Prompt" },
      { type: "paragraph", text: "Every image begins somewhere." },
      {
        type: "paragraph",
        text: "Sometimes it is a scene from literature or mythology. Sometimes it is a historical period, a fragment of poetry, or an atmosphere I want to make visible. From there come questions of composition, symbolism, artistic tradition, color, light, and mood. I look at references. I research visual traditions. I consider how other artists have approached similar subjects.",
      },
      { type: "paragraph", text: "Only then does prompting begin." },
      {
        type: "paragraph",
        text: "This is what I think of as **the image before the image**: the imagined work that exists before the generative system produces anything at all.",
      },
      {
        type: "paragraph",
        text: "The prompt is certainly part of the creative process, but it is not the beginning of it. Nor is a generated image necessarily the end. Results are rejected, revised, and regenerated. Composition changes. Lighting changes. Details disappear or emerge. Sometimes an unexpected result suggests an entirely different direction.",
      },
      {
        type: "paragraph",
        text: "Gradually, something imagined becomes something visible.",
      },
      { type: "heading", text: "Where Does the Creative Act Happen?" },
      {
        type: "paragraph",
        text: "Sharing some of this work publicly has exposed me to a useful criticism. If a generative model is mathematically producing an image from statistical relationships learned during training, can the person using it really claim to have made the creative decisions behind the result?",
      },
      {
        type: "paragraph",
        text: "The first part is straightforward: the model generates the pixels. It does not simply retrieve an intact image from my imagination and place it on the screen.",
      },
      {
        type: "paragraph",
        text: "But that leads to a question I find more interesting: **where does the creative act actually reside?**",
      },
      {
        type: "paragraph",
        text: "Before generation, someone has decided what should be depicted and why. Galahad should stand before the Grail. The encounter should feel visionary rather than literal. The light should seem supernatural rather than natural. The composition should suggest revelation rather than adventure.",
      },
      {
        type: "paragraph",
        text: "After generation, judgments continue. One result feels too theatrical. Another is visually impressive but misses the emotional register entirely. A third contains an unexpected detail worth developing. Each iteration becomes part of a process of bringing the visible image closer to—or sometimes deliberately farther from—the image that existed before it.",
      },
      {
        type: "paragraph",
        text: "This does not mean that every AI-generated image represents a significant creative achievement. Typing a few words into a generator and accepting the first result requires relatively little involvement. But that may tell us less about AI itself than about the range of ways people can engage with any medium.",
      },
      {
        type: "paragraph",
        text: "A camera can record a casual snapshot or become part of an elaborate photographic practice. The existence of the former does not make the latter impossible.",
      },
      { type: "heading", text: "Intention Meets Emergence" },
      { type: "paragraph", text: "There is, however, a complication." },
      {
        type: "paragraph",
        text: "I once described my AI-assisted work by saying that every creative decision, from concept to composition to refinement, was intentional. I would state that more carefully now.",
      },
      {
        type: "paragraph",
        text: "Generative systems introduce variation and unpredictability. I can describe the composition I want in considerable detail and still receive something I did not anticipate. The model contributes possibilities that were not consciously designed by me.",
      },
      {
        type: "paragraph",
        text: "That does not eliminate human intention. It changes the way intention operates.",
      },
      {
        type: "paragraph",
        text: "The process becomes a negotiation between **what was imagined beforehand and what emerges during creation**. I direct, evaluate, reject, retain, and refine, but I do not control every pixel. Occasionally the system produces something unexpected that changes my conception of the work itself.",
      },
      {
        type: "paragraph",
        text: 'This is one reason I find AI more interesting as a creative medium than the metaphor of a "vending machine" suggests. I rarely know precisely what the final image will look like when I begin. There is an image before the image, but it is not a blueprint. It is closer to an intention—a sense of what the work should communicate and how it should feel.',
      },
      {
        type: "paragraph",
        text: "The finished piece develops through the encounter between that intention and the possibilities the medium presents.",
      },
      { type: "heading", text: "The Question of Influence" },
      {
        type: "paragraph",
        text: "The idea of an image existing before its execution also raises a more difficult question: where do our imagined images come from?",
      },
      {
        type: "paragraph",
        text: "Mine are deeply shaped by things I have encountered elsewhere—mythology, history, poetry, fantasy literature, classical painting, engraving, cinema, and generations of visual storytelling. None of us imagines from a cultural vacuum.",
      },
      {
        type: "paragraph",
        text: "With generative AI, however, this question takes on particular ethical significance because the system's own visual capabilities are derived from training data.",
      },
      {
        type: "paragraph",
        text: "Concerns about copyright, attribution, environmental cost, and the livelihoods of working artists should not be dismissed as simple resistance to technological change. They are legitimate questions, and some remain unresolved. I am particularly cautious about using the names of living artists as shortcuts for producing recognizable styles. My own interest is more often in broader traditions and visual languages—Romanticism, Symbolism, illuminated printing, classical painting, engraving—and in asking what those traditions might contribute to a particular subject.",
      },
      {
        type: "paragraph",
        text: "Human artistic influence and machine training are not equivalent processes. Treating them as though they were risks overlooking important ethical and technical distinctions.",
      },
      {
        type: "paragraph",
        text: "Yet both invite us to consider the relationship between creativity and inheritance.",
      },
      {
        type: "paragraph",
        text: "Artists have always worked within traditions. They study composition, encounter the work of predecessors, adopt conventions, reject others, and combine influences into new forms. The image before the image is therefore never entirely ours. It carries traces of things we have read, seen, studied, remembered, and sometimes forgotten.",
      },
      {
        type: "paragraph",
        text: "AI makes that old creative condition newly visible—and considerably more complicated.",
      },
      { type: "heading", text: "Making the Imagined Visible" },
      {
        type: "paragraph",
        text: "Perhaps this is ultimately what interests me most about AI-assisted creation.",
      },
      {
        type: "paragraph",
        text: "It allows someone with an image in the mind's eye to enter into the process of making that image visible, even without the technical ability to paint it in oils, engrave it into copper, or construct it digitally by hand.",
      },
      {
        type: "paragraph",
        text: "That does not make those skills less valuable. My experience has been almost the opposite. The more closely I study composition, lighting, printmaking, painting, and visual history in order to guide generative systems, the more conscious I become of how much knowledge resides within the work of accomplished artists.",
      },
      {
        type: "paragraph",
        text: "Nor do I think AI removes the need for judgment. If anything, the abundance of possible outputs makes judgment increasingly important. The system can produce images almost endlessly. It cannot tell me which one expresses what I meant to express.",
      },
      { type: "paragraph", text: "That remains a human question." },
      { type: "heading", text: "The Image Before the Image" },
      {
        type: "paragraph",
        text: "For this reason, I am hesitant to describe AI-assisted creation as either the democratization of art or the destruction of it. Both conclusions seem too certain for a medium whose conventions, ethics, and creative practices are still being negotiated.",
      },
      {
        type: "paragraph",
        text: "I find it more useful to return to the moment before generation and ask:",
      },
      { type: "emphasis", text: "What am I actually trying to make visible?" },
      {
        type: "paragraph",
        text: "The answer might begin with a medieval legend, a line of poetry, an old engraving, a remembered landscape, or an image that exists nowhere except in imagination. Technology enters afterward. It gives that idea a way to take form, sometimes imperfectly and sometimes unexpectedly.",
      },
      {
        type: "paragraph",
        text: "Human judgment remains necessary throughout: to direct, interpret, reject, refine, and ultimately decide whether what appeared on the screen bears any meaningful relationship to what prompted its creation.",
      },
      {
        type: "paragraph",
        text: "That relationship between imagination and artifact may be where the most interesting questions about AI-assisted creativity reside.",
      },
      {
        type: "paragraph",
        text: "Because before there are pixels, there is intention.",
      },
      {
        type: "paragraph",
        text: "Before there is a prompt, there is an idea.",
      },
      {
        type: "paragraph",
        text: "And before there is the image we can see, there is the image we are trying to find.",
      },
    ],
  },
  ...laterLeaves,
];

export const romanNumeral = (n: number): string => {
  const table: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let rest = n;
  let out = "";
  for (const [value, glyph] of table) {
    while (rest >= value) {
      out += glyph;
      rest -= value;
    }
  }
  return out;
};

export const formatEssayDate = (value: string): string => {
  // Plain display dates such as "September 2026" pass through unchanged.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value.toUpperCase();
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return value;
  return d
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
    .toUpperCase();
};

/** Essays ordered for the journal index: Leaf I through the latest leaf. */
export const essaysInReadingOrder = (): Essay[] =>
  [...essays].sort((a, b) => a.essayNumber - b.essayNumber);

export const getEssay = (slug: string): Essay | undefined =>
  essays.find((e) => e.slug === slug);

/** Previous = lower essay number, Next = higher essay number. */
export const getEssayNeighbours = (slug: string) => {
  const ordered = [...essays].sort((a, b) => a.essayNumber - b.essayNumber);
  const i = ordered.findIndex((e) => e.slug === slug);
  return {
    previous: i > 0 ? ordered[i - 1] : undefined,
    next: i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : undefined,
  };
};
