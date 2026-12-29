import type { GameProject } from "@/types/content";

/** From the "Introduction to Game Programming (2020)" section of the legacy site. */
export const gameProjects: readonly GameProject[] = [
  { title: "MeowMeowClick", url: "https://angelabonsol.itch.io/meowmeowclick", itchId: 570345 },
  { title: "FallingSnowman", url: "https://angelabonsol.itch.io/fallingsnowman", itchId: 579834 },
  { title: "BunnyTheAngel", url: "https://angelabonsol.itch.io/bunnytheangel", itchId: 587633 },
  { title: "RedEScape", url: "https://angelabonsol.itch.io/redescape", itchId: 615432 },
  {
    title: "Sound(E)scape",
    url: "https://angelabonsol.itch.io/soundescape",
    itchId: 643504,
    collaborators: ["Laurie Delinois"],
  },
];
