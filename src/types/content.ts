export interface ContentLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A place for an image. Until `image` is set, a labeled placeholder is shown. */
export interface ImageSlot {
  placeholder: string;
  image?: ImageAsset;
}

export interface HeroContent {
  availability: string;
  /** Each word is one line on mobile; the first word is its own line on desktop. */
  headline: readonly string[];
  introduction: string;
  image: ImageAsset;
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

export interface JourneyCategory {
  id: JourneyCategoryId;
  title: string;
  subtitle: string;
}

export interface PressItem {
  title: string;
  publication: string;
  url: string;
}

export interface Experience {
  position: string;
  organization: { label: "Employer" | "Company" | "Organization"; name: string };
  client?: string;
  duration: string;
  description?: string;
  technologies?: readonly string[];
  press?: readonly PressItem[];
}

export type ProjectStatus = "Released" | "In development";

export interface Project {
  title: string;
  description?: string;
  preview: ImageSlot;
  technologies: readonly string[];
  status: ProjectStatus;
  /** Shown larger, above the other projects. */
  featured?: boolean;
  credit?: string;
  githubUrl?: string;
  demo?: ContentLink;
  caseStudyUrl?: string;
}

export interface FloramorieContent {
  role: string;
  introduction: string;
  status: string;
  preview: ImageSlot;
  technologies: readonly string[];
  divisions: readonly { name: string; description: string; status: string }[];
  website: ContentLink;
}

export interface TimelineEntry {
  period: string;
  title: string;
}

export interface LeadershipContent {
  introduction: string;
  presidency: { organization: string; school: string; role: string; period: string };
  hackathon: { organization: string; role: string; timeline: readonly TimelineEntry[] };
  photos: readonly ImageSlot[];
  press: readonly PressItem[];
}

export interface AboutContent {
  lead: string;
  paragraphs: readonly string[];
  signature: string;
  photo: ImageSlot;
}

export interface EducationEntry {
  degree: string;
  honors: string;
  school: string;
  year: number;
}
