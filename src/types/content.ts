import type { PhotoAlbum } from "./gallery";

export interface ContentLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position: which part to keep where the image is cropped. */
  position?: string;
  /** The same for screens from 768px, when it differs. */
  widePosition?: string;
}

/** A place for an image. Without one, a labeled placeholder shows in development only. */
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
  /** Shown in the masthead. */
  location: { label: string; timeZone: string };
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
  /** How long, or from when to when. */
  duration: string;
  /** Clients and training within the job, newest first. */
  assignments?: readonly TimelineEntry[];
  description?: string;
  technologies?: readonly string[];
  press?: readonly PressItem[];
}

export type ProjectStatus = "Live" | "Released" | "In development";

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
  role?: string;
  place?: string;
  description?: string;
  album?: PhotoAlbum;
}

export interface LeadershipGroup {
  title: string;
  entries: readonly TimelineEntry[];
  note?: string;
  /** Photos of the whole group. Those of one entry belong to that entry. */
  album?: PhotoAlbum;
}

export interface LeadershipContent {
  introduction: string;
  groups: readonly LeadershipGroup[];
  press: readonly PressItem[];
}

export interface AboutContent {
  lead: string;
  paragraphs: readonly string[];
  languages: readonly string[];
  signature: string;
  /** Replaces the text in the script font. */
  signatureImage?: ImageAsset;
  photo: ImageSlot;
}

export interface EducationEntry {
  degree: string;
  honors: string;
  school: string;
  year: number;
}

export interface ContactContent {
  introduction: string;
  email: string;
  links: readonly ContentLink[];
}
