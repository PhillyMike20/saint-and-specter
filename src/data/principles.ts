export interface PrincipleLeafLink {
  slug: string;
  label: string;
}

export interface DirectorialPrinciple {
  id: string;
  title: string;
  summary: string;
  lead?: string;
  points: { heading: string; body: string }[];
  leaves: PrincipleLeafLink[];
}

export const directorialPrinciples: DirectorialPrinciple[] = [
  {
    id: "atmosphere-darkness",
    title: "Atmosphere & Darkness",
    summary:
      "Atmosphere comes before action. Environments act as characters, and darkness is another intelligence’s domain.",
    lead: "These ideas belong together, but they do different work. A place can act as a character. Darkness can be occupied territory. Suggestion manages what the audience is allowed to know. Unobserved movement unsettles trust in the frame. A descent turns a crossing into discovery.",
    points: [
      {
        heading: "Environments as characters",
        body: "Ancient forests, moonlit ruins, desolate coastlines, mist-covered valleys, abandoned houses, and subterranean gateways are directed as presences. A forest can feel aware. A ruined city can challenge human history. A house can remember its inhabitants. This is worldbuilding: the setting has a life before the plot arrives.",
      },
      {
        heading: "Darkness as a domain",
        body: "Darkness is not merely the absence of light. It suggests another intelligence’s territory, an ancient presence, and a threshold where ordinary physical laws fail. Crossing into darkness means crossing into someone else’s country. Darkness is never used merely to hide visual details.",
      },
      {
        heading: "Suggestion and earned revelation",
        body: "Massive silhouettes behind fog, movement beneath black water, and shapes motionless among trees let the mind complete the threat. This is the management of information and suspense. Concealment is not permanent doctrine. The work believes in the magnificent, earned revelation.",
      },
      {
        heading: "Movement when unobserved",
        body: "Statues changing position between shots, figures closer after the camera looks away, faces different in reflection, and doorways leading somewhere new challenge trust in visual continuity deliberately, never as cheap jump scares. The unease comes from a world that continues to act after the witness has looked away.",
      },
      {
        heading: "Descents and forbidden thresholds",
        body: "Crypts, submerged cities, sealed chambers, and passages beneath ruined cathedrals turn physical movement into metaphysical discovery. The crossing itself is an event. These are narrative journeys into forbidden spaces, not merely atmospheric settings.",
      },
    ],
    leaves: [
      {
        slug: "darkness-as-a-domain",
        label: "Leaf II — how darkness and inhabited places claim a domain",
      },
      {
        slug: "what-moves-when-you-look-away",
        label: "Leaf VII — restricted looking, unseen movement, and earned revelation",
      },
    ],
  },
  {
    id: "horror-sublime",
    title: "Horror & The Sublime",
    summary:
      "A conventional monster threatens a life. A cosmic entity threatens an understanding of existence. Wonder and dread can arrive together, and the Sublime also reaches sacred beauty, myth, heroism, and transcendence.",
    lead: "Cosmic dread, creature design, tragic bargains, the Sublime, and sympathetic monsters are related concerns. They are not variations of one idea. Each has its own work to do.",
    points: [
      {
        heading: "Cosmic entities and conventional monsters",
        body: "The films are drawn to intelligences older than civilization, indifferent to humanity, and beyond the ready names of animal, god, or machine. Investigators, scholars, monks, archivists, and witnesses keep seeking knowledge even when discovery may destroy them.",
      },
      {
        heading: "Uncanny, coherent anatomy",
        body: "Creature design prefers strange, internally coherent anatomy — impossible proportions, organic structures resembling architecture, limbs bending unnaturally — rather than generic grotesqueness. The form should suggest a reality that is complete in itself, even when human understanding cannot finish it.",
      },
      {
        heading: "Tragic bargains and meaningful restraint",
        body: "Violence and body horror serve cost, transformation, or spiritual violation. A scholar may trade sanity for knowledge. A parent may bargain in grief. Someone may receive exactly what they desired, at terrible cost. Restraint beats excess.",
      },
      {
        heading: "The Sublime",
        body: "The Sublime joins extraordinary beauty to overwhelming vastness, power, or terror: a celestial being above mountains, a dragon emerging from storm clouds, a radiant angel inspiring fear rather than comfort. It is not only a horror principle. Sacred beauty, mythology, spiritual mystery, heroism, sacrifice, and transcendence belong to it as well. Wonder and dread can arrive together; beauty can also stand without terror.",
      },
      {
        heading: "Sympathetic monsters",
        body: "A sympathetic or pitiable monster lets an audience fear and pity in the same breath. Pity does not excuse harm. It complicates the looking, and it asks the director to see vulnerability inside terror.",
      },
    ],
    leaves: [
      {
        slug: "cosmic-horror-the-sublime-and-pitiable-monsters",
        label: "Leaf III — cosmic horror and the nature of monstrosity",
      },
    ],
  },
  {
    id: "visual-language",
    title: "Visual Language & Camera",
    summary:
      "Photorealism for place; illustration for story. Let color serve the subject. Keep human scale against monumental presences.",
    points: [
      {
        heading: "Let the subject dictate the aesthetic",
        body: "Photorealistic landscapes, naturalistic lighting, believable atmosphere, and physical weight serve immersive horror. Romantic painting, Gothic illustration, classical engraving, chiaroscuro, nineteenth-century book illustration, and Symbolist art serve mythological and literary works. One look is never forced onto every film.",
      },
      {
        heading: "Subject-driven color grading",
        body: "Avoid artificial sepia, orange washes, overprocessed HDR, and oversaturation. For dark cinematic horror, I often prefer cold blue-gray shadows, deep blacks, pale moonlight, and restrained warm accents. Sacred, mythological, Romantic, and Symbolist works may use luminous gold, warmth, and richer color when the subject asks for it. Neutral-to-cool grading is a preference for certain cinematic subjects, not a rule for every artwork or film.",
      },
      {
        heading: "Human scale against the monumental",
        body: "A figure, a city, a mountain, and a weather of cloud keep vastness measurable. Without that measure, size is only size. With it, scale itself can carry dread and wonder.",
      },
      {
        heading: "Restrained camera grammar",
        body: "Slow push-ins, subtle lateral tracking, gentle upward tilts, and locked static frames. Avoid whip pans, rapid zooms, and random orbiting. A stationary camera can be more powerful than a moving one.",
      },
    ],
    leaves: [
      {
        slug: "the-image-before-the-image",
        label: "Leaf I — the imagined work that exists before the picture is made",
      },
      {
        slug: "living-images-directing-ai-without-letting-it-direct-you",
        label: "Leaf IV — aesthetic fitness, camera discipline, and visual preservation",
      },
    ],
  },
  {
    id: "story-sound-silence",
    title: "Story, Sound & Silence",
    summary:
      "Complete miniature cinema, a flexible five-beat arc, sound designed at the storyboard, and silence used with intention.",
    points: [
      {
        heading: "Complete miniature stories",
        body: "Most shorts are designed as complete miniature films, typically 15–45 seconds for social platforms, with 20–30 seconds often practical, rather than disconnected reels of pretty images. Duration serves the story. Every film needs an emotional destination: awe, dread, melancholy, grief, longing, reverence, or sacrifice.",
      },
      {
        heading: "The five-beat arc",
        body: "Invitation, Disturbance, Discovery, Confrontation, Aftermath or Revelation. A starting point, not a rigid formula. Some stories need fewer beats; some need more. The opening hooks curiosity without lengthy exposition. Escalation is deliberate so the climax feels earned.",
      },
      {
        heading: "Reframing endings",
        body: "Value endings that change the meaning of everything before them, as in the Cthulhu short’s closing line: “It was never sleeping. We were.” Not every film needs a written twist. A final image or sound can do the same work. Do not overexplain. Leave room for interpretation.",
      },
      {
        heading: "Sound and strategic silence",
        body: "Sound is planned at the storyboard stage: wind through ancient forests, subterranean rumbling, water moving in darkness, and sounds that reveal a creature’s scale before the camera does. Silence is an instrument — birds stopping, wind going unnaturally still, near-total silence after a climax. Music serves emotion. Sometimes environmental sound alone is stronger.",
      },
    ],
    leaves: [
      {
        slug: "the-five-beat-miniature-and-the-power-of-silence",
        label: "Leaf V — complete short films, narrative architecture, and silence",
      },
    ],
  },
  {
    id: "living-image-production",
    title: "Living-Image Production",
    summary:
      "Concept, storyboard, approved stills, living-image animation, then editorial and sound. Preserve the picture. Cut with intention.",
    points: [
      {
        heading: "Concept and storyboard",
        body: "Every film begins as a written image: a myth, a page, a threshold, a weather. The short is then boarded as a sequence of stills, each with a job in the sequence. The five-beat architecture is a useful starting point, not a requirement that every board follow the same count.",
      },
      {
        heading: "Approved stills before motion",
        body: "Composition, anatomy, lighting, and scale are solved in approved stills before animation. The model proposes; the director selects. A moving error is harder to forgive than a still one.",
      },
      {
        heading: "Living-image animation",
        body: "Approved stills are animated as Living Images: a painting or photograph subtly coming alive. Strict visual preservation forbids invented riders, shifting faces, extra limbs, and mutating architecture. Movement is not confused with cinematic quality.",
      },
      {
        heading: "Editorial and sound design",
        body: "Assembly is where the film becomes a film: precise cut points, clean hard cuts over gimmicky transitions, consistent grading, visual continuity, narration, score, and strategic silence. The finished work should feel intentionally directed, not mechanically assembled.",
      },
      {
        heading: "Current production tools",
        body: "In the current workflow, approved stills are animated in Runway, Kling, or Google Veo, and the cut is assembled in CapCut. These are working tools. They can change. Authorship, approved stills, visual preservation, intentional animation, and editorial judgment remain the enduring principles.",
      },
    ],
    leaves: [
      {
        slug: "living-images-directing-ai-without-letting-it-direct-you",
        label: "Leaf IV — directing AI without letting it direct you",
      },
      {
        slug: "the-image-before-the-image",
        label: "Leaf I — intention before generation",
      },
    ],
  },
];
