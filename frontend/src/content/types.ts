// Types for the portfolio content. Edit the data in `portfolio.ts`.

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  title: string;
  /** Short availability label shown in the sidebar badge, e.g. "Available for work". */
  availability: string;
  /** Whether the availability badge shows as active (green) or muted. */
  available: boolean;
  location: string;
  /** One-line tagline shown under the name on the About chapter. */
  tagline: string;
  socials: SocialLink[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  link?: string;
}

export interface ResumeSummary {
  /** Path to the downloadable PDF placed in /public. */
  pdfPath: string;
  summary: string;
  keyPoints: string[];
}

export interface PortfolioContent {
  profile: Profile;
  about: string[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  resume: ResumeSummary;
}
