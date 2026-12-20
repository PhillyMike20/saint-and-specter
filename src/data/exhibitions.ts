export const exhibitionBanner = {
  eyebrow: "Current Exhibition",
  title: "A Journey Through Valhalla",
  subtitle: "Beyond the golden doors of Odin's hall.",
  quote:
    "A visual journey through the realm of the Einherjar—from the gates of Valhalla to Odin's throne, the nightly feast, and the warriors preparing for Ragnarök.",
  cta: "Enter Valhalla",
  href: "/exhibitions/a-journey-through-valhalla",
  image: "/media/exhibitions/valhalla1-upscaled.jpeg",
};

export interface Exhibition {
  no: string;
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  image: string;
  plates: number;
  videos: number;
  status: "Now on View" | "Continuing" | "In Preparation";
  plateTwo: string;
  plateThree: string;
  walkVideo: string;
  toastVideo: string;
}

export const exhibitions: Exhibition[] = [
  {
    no: "I",
    slug: "a-journey-through-valhalla",
    title: "A Journey Through Valhalla",
    subtitle: "Norse Mythology",
    blurb:
      "From the golden doors of Odin's hall to the nightly feast of the Einherjar and the long rehearsal for Ragnarök.",
    image: "/media/exhibitions/valhalla1-upscaled.jpeg",
    plates: 3,
    videos: 2,
    status: "Now on View",
    plateTwo: "/media/exhibitions/valhalla2-upscaled.jpeg",
    plateThree: "/media/exhibitions/valkyrie1-upscaled.jpeg",
    walkVideo: "/media/exhibitions/a-walk-through-odins-hall.mp4",
    toastVideo: "/media/exhibitions/a-toast-in-odins-hall-2.mp4",
  },
];

export function getExhibition(slug: string): Exhibition | undefined {
  return exhibitions.find((exhibition) => exhibition.slug === slug);
}
