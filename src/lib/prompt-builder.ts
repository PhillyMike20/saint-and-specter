/**
 * Deterministic, client-side prompt construction for Old Masters AI.
 *
 * The visitor supplies the subject; the selected Master silently supplies a
 * hidden visual-language profile. The Master's NAME must never appear in the
 * generated prompt — only concrete visual characteristics (period, medium,
 * technique, composition, light, palette, atmosphere).
 *
 * Nothing here is rendered on the Master cards; these profiles are
 * prompt-generation data only.
 */

import type { AspectRatioId, Master } from "../data/masters";

/* ------------------------------------------------------------------ */
/* Subject sensing — light-touch adaptation, never subject replacement */
/* ------------------------------------------------------------------ */

type SubjectKind = "architecture" | "figure" | "nature" | "general";

const SUBJECT_HINTS: Record<Exclude<SubjectKind, "general">, RegExp> = {
  architecture:
    /\b(city|cities|citadel|castle|cathedral|church|temple|palace|hall|tower|ruin|ruins|street|bridge|gate|throne|room|interior|chamber|library|monastery|fortress|walls?|rome|babylon|jerusalem)\b/i,
  figure:
    /\b(knight|angel|woman|man|girl|boy|king|queen|warrior|saint|prophet|witch|goddess|god|demon|figure|portrait|face|rider|priest|monk|soldier|maiden|child|hero|spirit|ghost)\b/i,
  nature:
    /\b(forest|wood|woods|tree|trees|mountain|mountains|river|sea|ocean|valley|storm|sky|moon|desert|field|garden|cliff|lake|snow|winter|wilderness|marsh|island)\b/i,
};

function senseSubject(scene: string): SubjectKind {
  if (SUBJECT_HINTS.architecture.test(scene)) return "architecture";
  if (SUBJECT_HINTS.nature.test(scene)) return "nature";
  if (SUBJECT_HINTS.figure.test(scene)) return "figure";
  return "general";
}

/* ------------------------------------------------------------------ */
/* Hidden Master profiles (never displayed, never named in the prompt) */
/* ------------------------------------------------------------------ */

interface HiddenProfile {
  /** Period / tradition / medium, stated without the artist's identity. */
  tradition: string;
  /** Technique, line and surface. */
  technique: string;
  /** Composition and perspective, varied by the kind of subject given. */
  composition: Record<SubjectKind, string>;
  /** Lighting. */
  lighting: string;
  /** Palette. */
  palette: string;
  /** Treatment of figures / landscape / architecture as appropriate. */
  treatment: string;
  /** Atmosphere and visual character. */
  atmosphere: string;
}

const profiles: Record<string, HiddenProfile> = {
  blake: {
    tradition:
      "Render it as a late-eighteenth-century visionary British Romantic work — a hand-coloured relief etching finished in luminous transparent watercolour, in the tradition of illuminated printing",
    technique:
      "Draw with elegant, sinuous contour lines that hold every form clearly, filling them with delicate, glowing washes rather than dissolving them into painterly haze",
    composition: {
      architecture:
        "Set the architecture in a symbolic, non-naturalistic space where structures rise like a revelation, arranged around a strong central figure with sweeping, ascending and circular movement",
      figure:
        "Build the composition around a commanding central figure suspended in indeterminate or cosmic space, with sweeping gesture and encircling, ascending forms",
      nature:
        "Let the natural forms curve and spiral into emblematic patterns around a central presence, the space visionary rather than measured",
      general:
        "Arrange the scene emblematically, with a strong central presence, sweeping gesture, and circular, ascending movement through indeterminate visionary space",
    },
    lighting:
      "Light the scene from within: a supernatural radiance issuing from the figures, from flame, star or cloud, rather than from any natural source",
    palette:
      "Keep the palette luminous but restrained — gold, amber, rose, pale blue, ochre and crimson glowing against darker surroundings",
    treatment:
      "Give any human forms an elongated, idealized, archetypal bearing, muscular or ethereal, their gestures prophetic rather than casual",
    atmosphere:
      "The whole should feel mystical, prophetic, ecstatic and strange, closer to sacred vision than to observed reality",
  },

  dore: {
    tradition:
      "Render it as a nineteenth-century Romantic wood engraving for a monumental literary edition, in dense black and white",
    technique:
      "Build every tone from engraved line — close crosshatching, etched texture and fine parallel strokes describing shadow, stone, foliage, cloud and cloth",
    composition: {
      architecture:
        "Compose it monumentally, with towering architecture and plunging depth seen from a low or vertiginous viewpoint, human figures reduced to small presences within an immense space",
      figure:
        "Place the figure small within a vast environment, dwarfed by cliffs, vaults, forest or sky, so that scale itself carries the drama",
      nature:
        "Open the scene into vast distance — enormous cliffs, forests, chasms or skies receding steeply, with any human presence kept tiny",
      general:
        "Compose it on a monumental scale with extreme depth and towering verticality, the environment overwhelming everything within it",
    },
    lighting:
      "Use powerful chiaroscuro: brilliant shafts of light cutting through immense darkness, glowing horizons and illuminated cloud against deep ink-black shadow",
    palette:
      "Work in monochrome — black, white, charcoal and silver-grey, the whites of the paper carrying the light",
    treatment:
      "Let crowds read as teeming masses and single figures as small dramatic accents, always subordinate to the spectacle around them",
    atmosphere:
      "The mood should be sublime, Gothic and awe-inspiring, grand and tragic in its bearing",
  },

  durer: {
    tradition:
      "Render it as a Northern Renaissance copperplate engraving of the early sixteenth century, black ink on warm ivory paper",
    technique:
      "Use crisp, disciplined burin lines and controlled hatching to describe every texture — hair, fur, cloth, wood, stone, metal and foliage — with minute exactitude, modelling form through line density rather than washes",
    composition: {
      architecture:
        "Order the space with precise Renaissance perspective: convincing architecture, a carefully organised foreground, middle ground and receding distance, every corner of the plate considered",
      figure:
        "Place solid, sculptural figures in a clearly structured space, their drapery and features described with meticulous observation",
      nature:
        "Describe the landscape with a naturalist's precision — every leaf, rock and distant fortified town resolved, receding in ordered depth",
      general:
        "Structure the plate with clear spatial logic, symbolic objects deliberately placed, and densely observed detail throughout",
    },
    lighting:
      "Let form emerge from the density of the hatching, with strong but controlled contrast rather than painterly gradation",
    palette:
      "Keep it to black engraved line on aged ivory paper; if colour is unavoidable, keep it restrained and historically grounded",
    treatment:
      "Give any figures anatomical solidity and gravity — contemplative, devout, anxious or apocalyptic in bearing",
    atmosphere:
      "The character should be intellectual, devotional and intricate, disciplined and heavy with symbolic weight",
  },

  goya: {
    tradition:
      "Render it as a late-eighteenth-century Spanish Romantic work — an etching with aquatint, or a dark, roughly painted oil",
    technique:
      "Use scratchy etched marks, grainy aquatint tone and rough, smoky passages; let the surface stay imperfect and unsettling",
    composition: {
      architecture:
        "Let the setting emerge only partly from darkness, its space ambiguous and unstable, with no reassuring measure of depth",
      figure:
        "Press the figures close to the picture plane in shallow, indeterminate space, isolated or awkwardly clustered, exposed by the light",
      nature:
        "Leave the ground and horizon uncertain, forms half-swallowed by gloom rather than clearly described",
      general:
        "Keep the space shallow and indeterminate, the scene emerging from an enveloping darkness with nothing firmly located",
    },
    lighting:
      "Use harsh, localised illumination surrounded by engulfing darkness — light that exposes rather than comforts",
    palette:
      "Work in charcoal black, dirty grey, ivory and sepia, or in earth browns, ochre, black and muted red with sickly highlights",
    treatment:
      "Render any human presence with unflinching imperfection — expressive, worn, frightened or psychologically exposed rather than idealised",
    atmosphere:
      "The mood should be haunting, irrational and macabre, observed without consolation",
  },

  martin: {
    tradition:
      "Render it as a large-scale early-nineteenth-century British Romantic oil painting of the apocalyptic sublime, with mezzotint-like velvety darks",
    technique:
      "Use smooth, blended paint and deep atmospheric gradation, grand forms first and teeming fine detail dissolving into the distance",
    composition: {
      architecture:
        "Compose it as an immense panorama: colossal architecture receding through terraces, towers and bridges toward a distant vanishing point, with a narrow foreground ledge from which to look out over it",
      figure:
        "Keep the figure minute against an overwhelming prospect, a small foreground vantage looking out across vast space",
      nature:
        "Open onto a panoramic immensity of cliffs, chasms, waters and storm-filled sky, the horizon drawn far back",
      general:
        "Compose it as a vast panoramic spectacle seen from a high vantage, with extreme depth and an overwhelming sky",
    },
    lighting:
      "Light it explosively — shafts of glare, lightning or fire breaking against enormous storm cloud, with glowing horizons beyond",
    palette:
      "Use molten orange and sulphur yellow against blue-black, slate grey and smoke, with brilliant supernatural highlights",
    treatment:
      "Let human beings and crowds appear minute, present chiefly to register the scale of what surrounds them",
    atmosphere:
      "The mood should be sublime and spectacular, awe-inspiring in scale and grandeur",
  },

  rackham: {
    tradition:
      "Render it as a Golden Age book illustration of the Edwardian era — pen-and-ink drawing finished with delicate, transparent watercolour washes",
    technique:
      "Draw with expressive, wiry, irregular pen lines and crosshatched shadow, letting the drawing remain visible beneath thin colour",
    composition: {
      architecture:
        "Frame the architecture with twisting branches, roots and foliage at the edges of the plate, the depth shallow and tapestry-like, the stonework aged and softened by growth",
      figure:
        "Set slender figures within an enchanted setting, framed by gnarled trees, roots and foliage in shallow, storybook depth",
      nature:
        "Let the vegetation take over the composition: twisting trunks, intricate roots and textured bark framing the scene like a storybook plate",
      general:
        "Compose it as a storybook plate, framed by twisting natural or architectural forms, with shallow tapestry-like depth",
    },
    lighting:
      "Light it softly — moonlight, twilight or woodland shade, diffuse rather than theatrical",
    palette:
      "Keep the colour muted: sepia, moss green, dusty blue, faded amber, grey, brown, pale rose and parchment",
    treatment:
      "Make any figures slender, slightly elongated and folkloric, charming yet faintly uncanny; let trees and vegetation feel almost animate, branches twisting like limbs",
    atmosphere:
      "The mood should be enchanted and folkloric, mysterious and half-revealed, whimsy edged with unease",
  },

  charlemont: {
    tradition:
      "Render it as a highly finished late-nineteenth-century academic oil painting, precisely drawn and smoothly modelled",
    technique:
      "Bring every material to a refined finish — the weight of fabric, the sheen of metal, embroidery, carved stone, inlay and ceramic all described with controlled realism",
    composition: {
      architecture:
        "Set the scene in an ornate interior of carved stone, arches, patterned surfaces, screens and hanging textiles, formally balanced and measured in its perspective",
      figure:
        "Place a single statuesque figure formally within a richly detailed architectural interior, framed by a doorway, column or decorated screen",
      nature:
        "Frame the view through an architectural opening, ornament and carved surfaces holding the foreground against the light beyond",
      general:
        "Arrange the scene formally and symmetrically within a richly ornamented architectural setting",
    },
    lighting:
      "Use controlled interior light entering from a doorway or opening, luminous on the principal forms and falling away into a darker interior",
    palette:
      "Work in ivory, cream, black, bronze, deep brown, muted red, gold and dark green against cool stone",
    treatment:
      "Give any figure a dignified, composed and commanding bearing, with exceptional attention to costume, folds, ornament and weight",
    atmosphere:
      "The mood should be regal, quiet and imposing, luxurious in its textures",
  },

  stuck: {
    tradition:
      "Render it as a late-nineteenth-century German Symbolist oil painting, polished and sculptural in its surface",
    technique:
      "Model forms with firm, sculptural precision in dense, controlled paint, letting everything beyond the principal form sink into near-black",
    composition: {
      architecture:
        "Compress the space almost to relief, the architecture simplified to a dark, near-symmetrical ground behind the principal form",
      figure:
        "Compose closely and frontally around a single monumental figure, iconic and still, isolated against a simplified, nearly black ground",
      nature:
        "Reduce the surroundings to shadowed, simplified masses so that the principal form stands out in stark figure-ground contrast",
      general:
        "Compose it closely and iconically, near-symmetrical and still, with strong figure-ground contrast against darkness",
    },
    lighting:
      "Use a single severe directional light that sculpts the principal form while everything around it disappears into shadow",
    palette:
      "Keep to bituminous black, olive green, bronze, deep brown, muted red, pale flesh and antique gold",
    treatment:
      "Make any figure statuesque and deliberate, psychologically charged, held in confrontational stillness",
    atmosphere:
      "The mood should be mythic and ominous, ritualistic, tense and mysterious",
  },

  cole: {
    tradition:
      "Render it as an early-nineteenth-century American Romantic landscape oil painting in the Hudson River School manner",
    technique:
      "Model the terrain carefully, with crisply drawn foliage in the foreground giving way to soft atmospheric distance and a smoothly graded, luminous sky",
    composition: {
      architecture:
        "Set the architecture within an expansive landscape — distant towers, temples or ruins glimpsed across valleys and rivers, the eye led from a detailed foreground through middle ground to a luminous horizon",
      figure:
        "Keep the figure small within a grand vista, its presence measuring the immensity of the land and suggesting pilgrimage or contemplation",
      nature:
        "Open a panoramic prospect of mountains, valleys, rivers and forest, organised through a strong foreground, middle ground and far distance",
      general:
        "Compose it as an expansive vista with a detailed foreground, a broad middle ground and a luminous, deeply receding distance",
    },
    lighting:
      "Let golden or celestial light break through cloud — storm light, dawn or sunset moving across illuminated and shadowed terrain",
    palette:
      "Use forest green, earthy brown, golden amber, atmospheric blue, storm grey, ivory cloud and autumnal orange",
    treatment:
      "Give the landscape moral weight and grandeur rather than mere scenery; keep human presence secondary, marking scale and transience",
    atmosphere:
      "The mood should be Romantic and contemplative, sublime, majestic and quietly elegiac",
  },
};

/* ------------------------------------------------------------------ */
/* Mood and aspect                                                     */
/* ------------------------------------------------------------------ */

const moodPhrase: Record<string, string> = {
  Radiant:
    "Let the emotional register be radiant and exalted, the light clear and grace-filled without softening the character described above",
  Mysterious:
    "Let the emotional register be mysterious and half-revealed, distances veiled and much withheld in shadow",
  Somber:
    "Let the emotional register be somber and elegiac, hushed and weighted with quiet gravity",
  Terrifying:
    "Let the emotional register be terrifying and oppressive, charged with dread and overwhelming force",
  Majestic:
    "Let the emotional register be majestic and solemn, grand in bearing and splendour",
};

const orientationPhrase: Record<AspectRatioId, string> = {
  portrait:
    "Compose the image vertically in a tall portrait format, emphasising height and a strong upward or downward movement through the frame",
  square:
    "Compose the image in a balanced square format, with the visual weight distributed deliberately around the central subject",
  landscape:
    "Compose the image horizontally in a wide landscape format, letting the environment and its spatial relationships extend across a broad field of view",
};

/* ------------------------------------------------------------------ */

export function buildPrompt({
  master,
  description,
  mood,
  ratio,
}: {
  master: Master;
  description: string;
  mood: string;
  ratio: AspectRatioId;
}): string {
  const scene = description.trim().replace(/\s+/g, " ");
  const sceneSentence = /[.!?]$/.test(scene) ? scene : `${scene}.`;

  const profile = profiles[master.id];

  if (!profile) {
    return [
      sceneSentence,
      `${orientationPhrase[ratio]}.`,
    ].join(" ");
  }

  const kind = senseSubject(scene);

  const parts = [
    sceneSentence,
    `${profile.tradition}.`,
    `${profile.technique}.`,
    `${profile.composition[kind]}.`,
    `${profile.lighting}.`,
    `${profile.palette}.`,
    `${profile.treatment}.`,
    `${profile.atmosphere}.`,
  ];

  if (mood !== "Let the Master Decide" && moodPhrase[mood]) {
    parts.push(`${moodPhrase[mood]}.`);
  }

  parts.push(`${orientationPhrase[ratio]}.`);

  return parts.join(" ");
}
