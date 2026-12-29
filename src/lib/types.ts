export type ProjectDomain = string;

export type ProjectStatus = string;

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  boundary: "pre" | "post";
}

export interface ArchitectureDiagramData {
  figureLabel: string;
  leftZoneLabel: string;
  rightZoneLabel: string;
  nodes: readonly [
    ArchitectureNode,
    ArchitectureNode,
    ArchitectureNode,
    ArchitectureNode,
  ];
}

export interface ProjectCaseStudySections {
  overview?: string;
  problem?: string;
  motivation?: string;
  architecture?: string;
  decisions?: string;
  challenges?: string;
  securityConsiderations?: string;
  testingAndVerification?: string;
  outcomes?: string;
  lessonsLearned?: string;
}

export interface ProjectEntry {
  slug: string;
  code: string;
  title: string;
  domain: ProjectDomain;
  domains: readonly ProjectDomain[];
  year?: string;
  status: ProjectStatus;
  featured: boolean;
  thesis: string;
  annotation: string;
  stack: readonly string[];
  repoUrl?: string;
  liveUrl?: string;
  diagram?: ArchitectureDiagramData;
  sections: ProjectCaseStudySections;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "code"; language: string; caption?: string; content: string }
  | { type: "figure"; label: string; caption: string; note: string };

export interface WritingEntry {
  slug: string;
  code: string;
  title: string;
  description: string;
  publishedAt: string;
  topic: string;
  status: "Draft Template" | "Published";
  blocks: readonly ArticleBlock[];
  references: readonly string[];
}

export interface FocusDiscipline {
  index: string;
  name: string;
  note: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  notes?: string;
  cgpa?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  independent: readonly string[];
  assisted: readonly string[];
  learning: readonly string[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  value: string;
  href?: string;
}

export interface SiteProfile {
  name: string;
  fullName: string;
  monogram: string;
  specLabel: string;
  role: string;
  location?: string;
  positioningHeadline: string;
  statement: string;
  availability: string;
  email: string;
  resumeSummary: string;
  resumePdfUrl?: string;
  socialLinks: readonly SocialLink[];
}

export interface NowData {
  updatedAt: string;
  summary: string;
  items: readonly {
    category: string;
    detail: string;
  }[];
}
