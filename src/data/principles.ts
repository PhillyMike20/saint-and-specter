export interface DirectorialPrinciple {
  id: string;
  title: string;
  summary: string;
  points: { heading: string; body: string }[];
  leafSlug: string;
  leafLabel: string;
}

export const directorialPrinciples: DirectorialPrinciple[] = [
  {
    id: "atmosphere-darkness",
    title: "Atmosphere & Darkness",
    summary:
      "Atmosphere comes before action. Environments act as characters, and darkness is another intelligence’s domain.",
    points: [
      {
        heading: "Environments as characters",
        body: "Ancient forests, moonlit ruins, desolate coastlines, mist-covered valleys, abandoned houses, and subterranean gateways are directed as presences. A forest can feel aware. A ruined city can challenge human history. A house can remember its inhabitants.",
      },
      {
        heading: "Darkness as a domain",
        body: "Darkness is not merely the absence of light. It suggests another intelligence’s territory, an ancient presence, and a threshold where ordinary physical laws fail. Crossing into darkness means crossing into someone else’s country. Darkness is never used merely to hide visual details.",
      },
      {
        heading: "Suggestion and earned revelation",
        body: "Massive silhouettes behind fog, movement beneath black water, and shapes motionless among trees let the mind complete the threat. Concealment is not permanent doctrine. The work believes in the magnificent, earned revelation.",
      },
      {
        heading: "Movement when unobserved",
        body: "Statues changing position between shots, figures closer after the camera looks away, faces different in reflection, and doorways leading somewhere new challenge trust in visual continuity deliberately, never as cheap jump scares.",
      },
      {
        heading: "Descents and forbidden thresholds",
        body: "Crypts, submerged cities, sealed chambers, and passages beneath ruined cathedrals turn physical movement into metaphysical discovery. The crossing itself is an event.",
      },
    ],
    leafSlug: "darkness-as-a-domain",
    leafLabel: "Read Leaf II — Darkness as a Domain",
  },
  {
    id: "horror-sublime",
    title: "Horror & The Sublime",
    summary:
      "A conventional monster threatens a life. A cosmic entity threatens an understanding of existence. Wonder and dread arrive together.",
    points: [
      {
        heading: "Cosmic entities and conventional monsters",
        body: "The films are drawn to intelligences older than civilization, indifferent to humanity, and beyond the ready names of animal, god, or machine. Investigators, scholars, monks, archivists, and witnesses keep seeking knowledge even when discovery may destroy them.",
      },
      {
        heading: "Uncanny, coherent anatomy",
        body: "Creature design prefers strange, internally coherent anatomy — impossible proportions, organic structures resembling architecture, limbs bending unnaturally — rather than generic grotesqueness.",
      },
      {
        heading: "Tragic bargains and meaningful restraint",
        body: "Violence and body horror serve cost, transformation, or spiritual violation. A scholar may trade sanity for knowledge. A parent may bargain in grief. Someone may receive exactly what they desired, at terrible cost. Restraint beats excess.",
      },
      {
        heading: "Wonder and dread together",
        body: "The Sublime joins extraordinary beauty to overwhelming terror, vastness, or power: a celestial being above mountains, a dragon emerging from storm clouds, a radiant angel inspiring fear rather than comfort. Pitiable monsters let an audience fear and pity in the same breath.",
      },
    ],
    leafSlug: "cosmic-horror-the-sublime-and-pitiable-monsters",
    leafLabel: "Read Leaf III — Cosmic Horror, the Sublime, and Pitiable Monsters",
  },
  {
    id: "visual-language",
    title: "Visual Language & Camera",
    summary:
      "Photorealism for place; illustration for story. Grade cold and neutral. Keep human scale against monumental presences.",
    points: [
      {
        heading: "Let the subject dictate the aesthetic",
        body: "Photorealistic landscapes, naturalistic lighting, believable atmosphere, and physical weight serve immersive horror. Romantic painting, Gothic illustration, classical engraving, chiaroscuro, nineteenth-century book illustration, and Symbolist art serve mythological and literary works. One look is never forced onto every film.",
      },
      {
        heading: "Neutral cold-shadow grading",
        body: "Avoid artificial sepia, orange washes, overprocessed HDR, and oversaturation. Dark horror lives in cold blue-gray shadows, deep blacks, pale moonlight, and restrained warm accents. Luminous gold is reserved for sacred or mythic moments.",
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
    leafSlug: "living-images-directing-ai-without-letting-it-direct-you",
    leafLabel: "Read Leaf IV — Living Images",
  },
  {
    id: "story-sound-silence",
    title: "Story, Sound & Silence",
    summary:
      "Complete 15–45 second miniature cinema, a five-beat arc, sound designed at the storyboard, and silence as structure.",
    points: [
      {
        heading: "Complete miniature stories",
        body: "The shorts are designed as complete 15–45 second films, with a sweet spot of 20–30 seconds, rather than disconnected reels of pretty images. Every film needs an emotional destination: awe, dread, melancholy, grief, longing, reverence, or sacrifice.",
      },
      {
        heading: "The five-beat arc",
        body: "Invitation, Disturbance, Discovery, Confrontation, Aftermath or Revelation. A starting point, not a rigid formula. The opening hooks curiosity without lengthy exposition. Escalation is deliberate so the climax feels earned.",
      },
      {
        heading: "Reframing endings",
        body: "Value endings that change the meaning of everything before them, as in the Cthulhu short’s closing line: “It was never sleeping. We were.” Do not overexplain. Leave room for interpretation.",
      },
      {
        heading: "Sound and strategic silence",
        body: "Sound is planned at the storyboard stage: wind through ancient forests, subterranean rumbling, water moving in darkness, and sounds that reveal a creature’s scale before the camera does. Silence is an instrument — birds stopping, wind going unnaturally still, near-total silence after a climax. Music serves emotion. Sometimes environmental sound alone is stronger.",
      },
    ],
    leafSlug: "the-five-beat-miniature-and-the-power-of-silence",
    leafLabel: "Read Leaf V — The Five-Beat Miniature and the Power of Silence",
  },
  {
    id: "living-image-production",
    title: "Living-Image Production",
    summary:
      "Concept, storyboard, approved stills, living-image animation, then editorial and sound. Preserve the picture. Cut with intention.",
    points: [
      {
        heading: "Concept and storyboard",
        body: "Every film begins as a written image: a myth, a page, a threshold, a weather. The short is then boarded as a sequence of stills, each with a job in the five-part architecture.",
      },
      {
        heading: "Approved stills before motion",
        body: "Composition, anatomy, lighting, and scale are solved in approved stills before animation. The model proposes; the director selects. A moving error is harder to forgive than a still one.",
      },
      {
        heading: "Living-image animation",
        body: "Approved stills are animated in Runway, Kling, or Google Veo as Living Images: a painting or photograph subtly coming alive. Strict visual preservation forbids invented riders, shifting faces, extra limbs, and mutating architecture. Movement is not confused with cinematic quality.",
      },
      {
        heading: "Editorial and sound design",
        body: "Assembly in CapCut is where the film becomes a film: precise cut points, clean hard cuts over gimmicky transitions, consistent grading, visual continuity, narration, score, and strategic silence. The finished work should feel intentionally directed, not mechanically assembled.",
      },
    ],
    leafSlug: "living-images-directing-ai-without-letting-it-direct-you",
    leafLabel: "Read Leaf IV — Living Images",
  },
];
