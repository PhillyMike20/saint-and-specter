export interface CraftNote {
  filmId: string;
  logline: string;
  visualDirection: string;
  cinematography: string;
  sound: string;
  editing: string;
  directorNote: string;
}

export const craftNotes: CraftNote[] = [
  {
    filmId: "2126543295140503657",
    logline:
      "A 1928 scholar begins a record of encounters beyond human understanding.",
    visualDirection:
      "The launch trailer establishes Field Notes as recovered cinema: aged paper, solitary rooms, and a world that feels documented rather than invented. The frame stays close to the scholar’s point of view so the unknown arrives as evidence.",
    cinematography:
      "AI-assisted shots are directed toward period texture, low practical light, and a restrained camera that behaves like a witness. Scale is withheld until the last beats, when the veil itself becomes the subject.",
    sound:
      "The cut is built for sound-on viewing. Room tone, paper, and distant pressure sit under the narration so the trailer feels like a found recording.",
    editing:
      "Short, accumulating images lead from the scholar’s desk to the first breach. The series title lands only after the premise is already in motion.",
    directorNote:
      "I wanted the audience to feel they had opened a private archive, not a trailer reel. The horror is in the record-keeping.",
  },
  {
    filmId: "2128297704686281001",
    logline:
      "Before the first empires, humanity dreamed of dragons — worshipped, feared, and remembered.",
    visualDirection:
      "Codex Draconis treats the dragon as a sacred image. Fire, scale, and a human silhouette are composed like an illuminated plate that has learned to move.",
    cinematography:
      "The camera favors monumental close-ups and reflected worlds — an eye, a ridge, a figure small against heat. AI generation is guided toward engraved density rather than glossy fantasy.",
    sound:
      "Low brass-like weight and fire texture carry the launch. The mix is ceremonial: the chronicle begins before the creature fully appears.",
    editing:
      "The film moves from mythic statement to image, then to title. Each shot is allowed to hold so the series can feel like a book opening.",
    directorNote:
      "Dragons reveal as much about us as about the creatures. The launch had to feel like a chronicle, not a creature feature.",
  },
  {
    filmId: "2129355556972298546",
    logline:
      "A forbidden play opens a door that no key could unlock.",
    visualDirection:
      "Entry II is literary horror. Pages, yellowed light, and a shoreline that should not exist are staged as a reading that becomes a place.",
    cinematography:
      "The visual language stays intimate until Lake Hali. Then the frame widens and the scholar becomes a small figure inside a painted nightmare.",
    sound:
      "Whisper, page-turn, and a thin musical line carry the sense that words themselves are the threat.",
    editing:
      "The cut follows the act of reading: turn, pause, recognition, aftermath. The title card arrives as a case note.",
    directorNote:
      "The King in Yellow is dangerous because it is a text. I directed the film as a reading that cannot be closed.",
  },
  {
    filmId: "2130379458498502881",
    logline:
      "Under moonlight, the Doors of Durin reveal the lost kingdom beyond.",
    visualDirection:
      "A vertical tribute to Tolkien’s threshold. Moon-silver stone, inscription, and the promise of a hall beyond the gate.",
    cinematography:
      "The portrait frame is used as architecture. The camera approaches the doors as a pilgrim would, then lets the inscription do the work.",
    sound:
      "A familiar musical memory sits under the image — recognition is part of the tribute.",
    editing:
      "The short is built as a single approach: night, door, invitation. Eleven seconds, one gesture.",
    directorNote:
      "Speak, friend, and enter. The film is a threshold, and the cut refuses to rush the welcome.",
  },
  {
    filmId: "2130759182970470462",
    logline:
      "In ancient Persia, darkness took the form of a dragon that even chains could not end.",
    visualDirection:
      "Aži Dahāka is staged as tyranny made flesh: serpent crown, mountain prison, and a darkness that survives defeat.",
    cinematography:
      "AI-assisted frames are pushed toward mythic portraiture and volcanic landscape. The dragon is never merely a monster; it is a political weather.",
    sound:
      "The mix favors weight and aftermath — chains, wind, and a low ceremonial pulse.",
    editing:
      "Legend, embodiment, imprisonment, and the warning that darkness does not die. Four movements, one chronicle.",
    directorNote:
      "This entry had to feel older than cinema. The dragon is a memory of ruin, not a spectacle for its own sake.",
  },
  {
    filmId: "2131456325938827716",
    logline:
      "An expedition reaches R’lyeh, and a scholar’s understanding of humanity collapses.",
    visualDirection:
      "Entry III is maritime cosmic horror: wet stone, impossible geometry, and a presence too large for the frame.",
    cinematography:
      "The camera stays human-scaled until the city appears. Then architecture itself becomes the antagonist.",
    sound:
      "Water, hull, and a submerged pressure tone carry the sense of something dreaming beneath.",
    editing:
      "Approach, arrival, encounter, account. The film is cut as a field report that fails to remain rational.",
    directorNote:
      "Cthulhu is most frightening when the scholar still tries to write it down.",
  },
  {
    filmId: "2131964140017135807",
    logline:
      "Gotham’s night belongs to its most dangerous icons.",
    visualDirection:
      "A portrait-format night piece: rain, neon-adjacent gold, and comic-book glamour treated as cinema rather than cosplay.",
    cinematography:
      "Close faces, wet surfaces, and a city that never fully lights. The AI frames are directed toward fashion, menace, and stillness.",
    sound:
      "The short rides a nocturnal pulse. Music and atmosphere do the narrative work the caption leaves unsaid.",
    editing:
      "A montage of presence. Each figure is given a beat, then the night closes.",
    directorNote:
      "I wanted the villains to feel composed, not cartooned — icons walking through weather.",
  },
  {
    filmId: "2133591086480183674",
    logline:
      "One more hunt: the Daywalker faces not another vampire, but the Devil himself.",
    visualDirection:
      "The Black Sun is fan cinema with cathedral stakes. Rain, leather, stained glass, and a hunter who has already outlived the night.",
    cinematography:
      "Portrait close-ups and gothic interiors. The AI work is directed toward wet texture, hard rim light, and a red window that functions as a moral weather system.",
    sound:
      "Dialogue is spare and mythic. Rain and a low score hold the confrontation.",
    editing:
      "The film is cut as a last stand: arrival, recognition, challenge, refusal. Forty-seven seconds, one hunt.",
    directorNote:
      "This is a tribute made with admiration. The Devil is late; the hunter is not.",
  },
  {
    filmId: "2134718061714522405",
    logline:
      "Forty-six years after the fall, something beneath the well is still feeding.",
    visualDirection:
      "Entry No. 004 returns Field Notes to rural cosmic horror: blighted soil, a well, and a colour that should not exist in nature.",
    cinematography:
      "Landscape first, then contamination. The camera treats the farm as a crime scene whose evidence is light itself.",
    sound:
      "Wind, insects that should be gone, and a thin unnatural tone under the narration.",
    editing:
      "The cut withholds the colour, then lets it stain the frame. The case number closes the account.",
    directorNote:
      "Lovecraft’s colour is a contamination of perception. The film had to make the land look wrong before anything rose from the well.",
  },
];

export function getCraftNote(filmId: string): CraftNote | undefined {
  return craftNotes.find((note) => note.filmId === filmId);
}

export const howItsMade = [
  {
    step: "I",
    title: "Visual Direction",
    body: "Every film begins as a written image: a myth, a page, a threshold, a weather. Composition, period, and what must remain unseen are decided before a generator is asked for a frame. The work is directed toward engraving, oil, and cinema — Doré’s scale, Blake’s radiance, the hush of a gothic interior — rather than toward a generic AI look.",
  },
  {
    step: "II",
    title: "AI-Assisted Cinematography",
    body: "Generative tools function as a camera department. Shots are prompted, rejected, and regenerated until light, lensing, and figure placement serve the scene. Continuity of costume, architecture, and atmosphere is treated as a directing problem. The model proposes; the director selects.",
  },
  {
    step: "III",
    title: "Sound Design",
    body: "The films are made to be heard. Room tone, weather, paper, fire, and score are used to give generated images a body. Captions ask for sound on because the soundtrack is part of the storytelling, not an afterthought.",
  },
  {
    step: "IV",
    title: "Editing",
    body: "Assembly is where the film becomes a film. Shots are cut for rhythm, withheld information, and the moment a title should arrive. Series work — Field Notes, Codex Draconis — is edited as chapters: launch, entry, case number, aftermath.",
  },
];
