import type {
  EducationEntry,
  ExperienceEntry,
  FocusDiscipline,
  NowData,
  SiteProfile,
} from "@/lib/types";

/**
 * Local, version-controlled site content.
 * Replace [PLACEHOLDER] markers only with verified facts provided by Maharnish.
 */
export const SITE_PROFILE: SiteProfile = {
  name: "Maharnish",
  monogram: "Maharnish",
  specLabel: "Spec-01",
  role: "B.Tech Cyber Security · [PLACEHOLDER: Year / University]",
  location: "[PLACEHOLDER: City, Country]",
  positioningHeadline: "software built to withstand scrutiny.",
  statement:
    "Engineering resilient software, studying threat boundaries, and building open-source systems designed to be inspected.",
  availability: "[PLACEHOLDER: Open to internships & research collaboration]",
  email: "[PLACEHOLDER: email@domain]",
  // Add resumePdfUrl once a verified PDF is placed in /public/
  socialLinks: [
    {
      label: "GitHub",
      value: "[PLACEHOLDER: github.com/username]",
    },
    {
      label: "LinkedIn",
      value: "[PLACEHOLDER: linkedin.com/in/username]",
    },
  ],
};

export const FOCUS_DISCIPLINES: readonly FocusDiscipline[] = [
  {
    index: "01",
    name: "Software Engineering",
    note: "Full-stack architecture, strict typing, maintainable interfaces, and disciplined delivery.",
  },
  {
    index: "02",
    name: "Cybersecurity",
    note: "Threat modeling, input validation, web security fundamentals, and defensive design.",
  },
  {
    index: "03",
    name: "Secure Systems",
    note: "Understanding trust boundaries, failure modes, and predictable runtime behavior.",
  },
  {
    index: "04",
    name: "Open Source",
    note: "Clear technical writing, reproducible tooling, and public engineering collaboration.",
  },
];

export const ABOUT_CONTENT = {
  intro:
    "[PLACEHOLDER: Personal introduction written in your own voice—what drew you to cybersecurity and software engineering, how you like to work, and what problems keep you curious.]",
  values: [
    {
      index: "01",
      title: "Clarity over cleverness",
      body: "Readable systems are easier to audit, debug, and maintain than intricate abstractions.",
    },
    {
      index: "02",
      title: "Security as structure",
      body: "Trust boundaries, validation, and failure modes belong in the architecture from day one.",
    },
    {
      index: "03",
      title: "Verifiable engineering",
      body: "Claims should be backed by concrete tests, measurements, or reproducible artifacts.",
    },
  ],
  goals:
    "[PLACEHOLDER: Near-term career, research, or open-source goals for the next 12–24 months.]",
} as const;

export const EDUCATION: readonly EducationEntry[] = [
  {
    period: "[PLACEHOLDER: Start – Expected End]",
    degree: "B.Tech in Cyber Security",
    institution: "[PLACEHOLDER: University / College Name]",
    notes:
      "[PLACEHOLDER: Relevant coursework, lab work, or areas of academic focus.]",
  },
];

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    period: "[PLACEHOLDER: Dates]",
    role: "[PLACEHOLDER: Role / Internship / Contributor Title]",
    organization: "[PLACEHOLDER: Organization or Open-Source Project]",
    summary:
      "[PLACEHOLDER: Verified responsibilities, engineering work, and outcomes. Omit or add entries as needed.]",
  },
];

export const NOW_DATA: NowData = {
  updatedAt: "[PLACEHOLDER: Month Year]",
  summary:
    "A concise snapshot of current projects, active study areas, and ongoing engineering notes.",
  items: [
    {
      category: "Building",
      detail:
        "[PLACEHOLDER: Primary project or open-source contribution currently in active development.]",
    },
    {
      category: "Studying",
      detail:
        "[PLACEHOLDER: Current cybersecurity, systems, or software engineering topics under study.]",
    },
    {
      category: "Writing",
      detail:
        "[PLACEHOLDER: Upcoming technical note, case study, or research digest.]",
    },
  ],
};
