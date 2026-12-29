export type ProjectDomain =
  | "software-engineering"
  | "cybersecurity"
  | "systems"
  | "open-source";

export type ProjectStatus = "active" | "completed" | "archived" | "draft";

export interface ProjectCaseStudy {
  slug: string;
  id: string;
  title: string;
  summary: string;
  domains: ProjectDomain[];
  stack: string[];
  year: string;
  status: ProjectStatus;
  repoUrl?: string;
  liveUrl?: string;
  sections: {
    problem: string;
    motivation: string;
    architecture: string;
    decisions: string;
    challenges: string;
    securityConsiderations: string;
    testingAndVerification: string;
    outcomes: string;
    lessonsLearned: string;
  };
}

export interface WritingEntry {
  slug: string;
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
  topics: string[];
  status: "published" | "draft";
}

export interface PlaceholderSiteProfile {
  name: string;
  degree: string;
  location: string;
  positioning: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}
