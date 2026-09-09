// The ordered list of "chapters" shown in the sidebar. Pure metadata so it can be
// imported anywhere; the id -> component mapping lives in MainContent.tsx.

export const CHAPTERS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export const DEFAULT_CHAPTER: ChapterId = "about";
