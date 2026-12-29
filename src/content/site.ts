import type {
  EducationEntry,
  ExperienceEntry,
  FocusDiscipline,
  NowData,
  SiteProfile,
  SkillGroup,
} from "@/lib/types";

/**
 * Local, version-controlled site content.
 * Replace entries only with verified facts supplied by Maharnish.
 */
export const SITE_PROFILE: SiteProfile = {
  name: "Maharnish",
  fullName: "Karanam Maharnish",
  monogram: "Karanam Maharnish",
  specLabel: "Spec-01",
  role: "Cybersecurity Engineering Student",
  positioningHeadline: "security is an engineering problem.",
  statement:
    "I'm Karanam Maharnish, a cybersecurity student driven by curiosity about how systems work, why they fail, and how they can be engineered to withstand failure. I explore security through software development, systems architecture, networks, open source, and emerging technologies.",
  availability:
    "Open to internships, open-source collaborations, and research collaborations",
  email: "iammaharnish@gmail.com",
  resumeSummary:
    "Cybersecurity engineering student interested in security engineering, software development, systems architecture, and AI security. Engaged in independent software projects exploring defensive security, threat intelligence, and software reliability.",
  // Add resumePdfUrl once a verified PDF is placed in /public/
  socialLinks: [
    {
      label: "GitHub",
      value: "github.com/Maharnishk",
      href: "https://github.com/Maharnishk",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/maharnish13",
      href: "https://www.linkedin.com/in/maharnish13/",
    },
  ],
};

export const FOCUS_DISCIPLINES: readonly FocusDiscipline[] = [
  {
    index: "01",
    name: "Security Engineering",
    note: "An area of active exploration: designing systems with trust boundaries and failure modes in mind.",
  },
  {
    index: "02",
    name: "Software Engineering",
    note: "Building software through independent projects, with attention to architecture and maintainability.",
  },
  {
    index: "03",
    name: "Systems Architecture",
    note: "Understanding how components, data, and infrastructure fit together — and where they break.",
  },
  {
    index: "04",
    name: "AI Security & Research",
    note: "Exploring the reliability and security questions raised by AI-assisted development and agents.",
  },
  {
    index: "05",
    name: "Network Security",
    note: "Studying how networks behave and how they can be defended, alongside defensive tooling projects.",
  },
  {
    index: "06",
    name: "Open Source",
    note: "Building in public and collaborating on software designed to be inspected.",
  },
];

export const ABOUT_CONTENT = {
  intro:
    "I'm Karanam Maharnish, a cybersecurity engineering student pursuing a B.Tech in Cyber Security at S.R.M University, with an expected graduation in 2028.",
  whyCybersecurity: [
    "We live in a world that is constantly building. New software, products, and technologies are emerging at an extraordinary pace. But alongside the people building these systems, we need people who take responsibility for securing them.",
    "I believe technological progress should never come at the expense of individual privacy, security, or trust. Protecting the people behind the technology should be a fundamental engineering responsibility, not an afterthought.",
    "That belief is what draws me to cybersecurity.",
  ],
  howIThink: [
    "Security is an engineering problem.",
    "I believe building secure systems begins with understanding how they work, questioning their assumptions, and recognizing where they can fail.",
    "I'm interested in understanding technology beyond its surface — from software and network infrastructure to system architecture and emerging technologies.",
    "For me, engineering is not simply about making something work. It is also about understanding its limitations, evaluating its consequences, and taking responsibility for what we build.",
  ],
  exploring:
    "My interests span security engineering, software engineering, systems architecture, network security, artificial intelligence security, and open-source development. Through independent projects, experimentation, and continuous learning, I'm working towards a deeper understanding of these interconnected disciplines.",
  lookingForward: [
    "My ambition is not defined by a particular job title.",
    "I want to develop exceptional technical depth, solve meaningful engineering problems, contribute to technological progress, and build systems that deserve the trust people place in them.",
    "This portfolio is a living record of that journey — what I build, what I investigate, what I learn, and how my thinking evolves.",
  ],
  principles: [
    {
      index: "01",
      title: "People before products",
      body: "Technology should serve people without compromising their privacy, security or trust.",
    },
    {
      index: "02",
      title: "Understand before building",
      body: "Develop a fundamental understanding of systems rather than relying solely on abstractions and tools.",
    },
    {
      index: "03",
      title: "Security by design",
      body: "Security belongs within the engineering process, not as an afterthought.",
    },
    {
      index: "04",
      title: "Question assumptions",
      body: "Investigate limitations, trust boundaries and unexpected behavior.",
    },
    {
      index: "05",
      title: "Evidence over assumptions",
      body: "Validate technical decisions through testing, experimentation and critical evaluation.",
    },
    {
      index: "06",
      title: "Excellence beyond titles",
      body: "Pursue technical depth, meaningful contributions and continuous intellectual growth.",
    },
  ],
} as const;

/**
 * Self-assessed technical toolkit. "Independent" means used without routine
 * assistance; "assisted" technologies appear in project stacks without implying
 * independent proficiency; "learning" areas are currently being studied.
 */
export const SKILLS: readonly SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    independent: ["C", "C++", "Python", "SQL", "Bash"],
    assisted: ["JavaScript"],
    learning: ["TypeScript"],
  },
  {
    index: "02",
    title: "Development",
    independent: ["HTML and CSS", "FastAPI", "Tailwind CSS"],
    assisted: ["Next.js", "Node.js"],
    learning: ["React", "REST APIs"],
  },
  {
    index: "03",
    title: "Infrastructure & Data",
    independent: ["Linux", "Docker", "SQLite", "PostgreSQL", "Git and GitHub"],
    assisted: [],
    learning: [],
  },
  {
    index: "04",
    title: "Foundations",
    independent: ["Computer Networking", "Operating Systems", "Security Fundamentals"],
    assisted: [],
    learning: [
      "Application Security",
      "Network Security",
      "Cryptography",
      "Malware Analysis",
      "Digital Forensics",
      "Security Architecture",
      "System Design",
    ],
  },
  {
    index: "05",
    title: "Engineering Practice",
    independent: ["Threat Intelligence", "AI-assisted Development", "Open-source Development"],
    assisted: ["Technical Documentation"],
    learning: ["AI Security", "Automated Testing"],
  },
];

export const EDUCATION: readonly EducationEntry[] = [
  {
    period: "Expected graduation: 2028",
    degree: "B.Tech — Cyber Security",
    institution: "S.R.M University",
    cgpa: "8.71 / 10",
  },
];

/** No professional experience has been supplied; sections render only when non-empty. */
export const EXPERIENCE: readonly ExperienceEntry[] = [];

export const NOW_DATA: NowData = {
  updatedAt: "2026-12-29",
  summary: "A snapshot of what occupies my time and curiosity.",
  items: [
    {
      category: "Building",
      detail:
        "ORBITAL — making cybersecurity intelligence accessible. reclaim — evidence-driven recovery infrastructure for AI coding agents.",
    },
    {
      category: "Learning",
      detail:
        "Programming and software engineering. Cybersecurity. System design and architecture.",
    },
    {
      category: "Exploring",
      detail: "Artificial intelligence security. Binary exploitation. Reverse engineering.",
    },
    {
      category: "Goals",
      detail:
        "Strengthening my technical foundations, developing deeper engineering capabilities, and preparing for internship and placement opportunities.",
    },
  ],
};
