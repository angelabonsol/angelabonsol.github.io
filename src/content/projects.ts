import type { Project } from "@/types/content";

/** For the games, descriptions, status and engine come from itch.io, and previews are the covers. */
export const projects: readonly Project[] = [
  {
    title: "Interactive Audio Mixer",
    description:
      "The DJ console on this page. Your browser synthesizes both tracks and keeps them on one clock, while a flower drawn from a mathematical curve responds to the music. Grab a record to scratch it.",
    preview: {
      placeholder: "Interactive Audio Mixer",
      image: {
        src: "/images/hobbies/music/interactive-mixer.webp",
        alt: "A rose-gold DJ console with two vinyl records and a glowing pink flower on its screen",
        width: 1728,
        height: 921,
      },
    },
    technologies: ["TypeScript", "React", "Web Audio API", "Canvas"],
    status: "Live",
    featured: true,
    demo: { label: "Play the mixer", href: "/#music" },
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
