export interface ContentLink {
  label: string;
  href: string;
}

export interface HeroContent {
  availability: string;
  /** Each word is one line on mobile; the first word is its own line on desktop. */
  headline: readonly string[];
  introduction: string;
  image: { src: string; alt: string; width: number; height: number };
}

export type SectionId = "home" | "music" | "journey" | "about" | "contact";

export interface Section {
  id: SectionId;
  navLabel: string;
  title: string;
}

export interface Portfolio {
  name: string;
  role: string;
  siteUrl: string;
  description: string;
  resumeUrl: string;
  hero: HeroContent;
  links: readonly ContentLink[];
}

export type JourneyCategoryId =
  | "software-engineering"
  | "floramorie"
  | "women-in-tech";

export interface JourneyEntry {
  title: string;
  organization?: string;
  client?: string;
  /** Display text such as "2½ years" or "2019–2020". */
  period?: string;
  summary?: string;
}

export interface JourneyCategory {
  id: JourneyCategoryId;
  title: string;
  entries: readonly JourneyEntry[];
  focusAreas?: readonly string[];
}

export interface GameProject {
  title: string;
  url: string;
  /** The itch.io id used by its embeddable widget. */
  itchId: number;
  collaborators?: readonly string[];
}

export interface EducationEntry {
  degree: string;
  honors: string;
  year: number;
}
