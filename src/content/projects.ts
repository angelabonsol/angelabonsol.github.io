import type { Project } from "@/types/content";

/** Descriptions, status and engine come from each game's itch.io page; previews are its cover. */
export const projects: readonly Project[] = [
  {
    title: "Portfolio DJ mixer",
    description:
      "An interactive DJ console for this website, with two turntables, a crossfader and a flower drawn from mathematics that responds to the music.",
    preview: { placeholder: "Preview to come" },
    technologies: ["TypeScript", "React", "Web Audio API", "Canvas"],
    status: "In development",
    featured: true,
  },
  {
    title: "Sound(E)scape",
    description:
      "You’re grounded, but there’s a party tonight. Escape the house without making a sound, or you’ll wake your parents.",
    preview: {
      placeholder: "Sound(E)scape",
      image: {
        src: "/images/projects/soundescape.webp",
        alt: "First-person view of a dark blue bedroom with a door, a bed and a view of the parents’ room",
        width: 960,
        height: 720,
      },
    },
    technologies: ["Unity"],
    status: "Released",
    credit: "Made with Laurie Delinois",
    demo: { label: "Play on itch.io", href: "https://angelabonsol.itch.io/soundescape" },
  },
  {
    title: "RedEScape",
    description:
      "Steer and jump past the walls without falling off the platform, collecting stars for extra points.",
    preview: {
      placeholder: "RedEScape",
      image: {
        src: "/images/projects/redescape.webp",
        alt: "A red ball on a blue track in space, heading toward a dark blue wall",
        width: 960,
        height: 720,
      },
    },
    technologies: ["Unity"],
    status: "Released",
    demo: { label: "Play on itch.io", href: "https://angelabonsol.itch.io/redescape" },
  },
  {
    title: "BunnyTheAngel",
    description:
      "Get Bunny to the halo on each level while avoiding falls and spikes, with three lives in total.",
    preview: {
      placeholder: "BunnyTheAngel",
      image: {
        src: "/images/projects/bunnytheangel.webp",
        alt: "A brown bunny standing on a floating platform under a smiling sun",
        width: 960,
        height: 720,
      },
    },
    technologies: ["Unity"],
    status: "Released",
    demo: { label: "Play on itch.io", href: "https://angelabonsol.itch.io/bunnytheangel" },
  },
  {
    title: "FallingSnowman",
    preview: {
      placeholder: "FallingSnowman",
      image: {
        src: "/images/projects/fallingsnowman.webp",
        alt: "A snowman in the air above uneven brown ground, with a fuel counter",
        width: 960,
        height: 720,
      },
    },
    technologies: ["Unity"],
    status: "Released",
    demo: { label: "Play on itch.io", href: "https://angelabonsol.itch.io/fallingsnowman" },
  },
  {
    title: "MeowMeowClick",
    preview: {
      placeholder: "MeowMeowClick",
      image: {
        src: "/images/projects/meowmeowclick.webp",
        alt: "A gray cat and an orange striped cat on a yellow background, with a score counter",
        width: 960,
        height: 720,
      },
    },
    technologies: ["Unity"],
    status: "Released",
    demo: { label: "Play on itch.io", href: "https://angelabonsol.itch.io/meowmeowclick" },
  },
];
