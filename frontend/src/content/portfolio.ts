import type { PortfolioContent } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to put in your real details.
 *  Everything below is placeholder content.
 * ─────────────────────────────────────────────────────────────
 */
export const portfolio: PortfolioContent = {
  profile: {
    name: "Pratibha Nagar",
    title: "Full-Stack Software Engineer",
    availability: "Available for work",
    available: true,
    location: "Bengaluru, India",
    tagline:
      "I build reliable software and the tests that keep it that way — from automated UI checks to clean API validation.",
    socials: [
      { label: "Email", href: "mailto:pratibha.nagar31@gmail.com" },
      { label: "LinkedIn", href: "www.linkedin.com/in/pratibha-nagar-743a69269" },
      { label: "GitHub", href: "https://github.com/Nagar-Pratibha" },
    ],
  },

  about: [
    "Hello — I'm Pratibha, a Programming Analyst at Cognizant with a strong foundation in SDET practices. I care about the small details: consistent test design, reusable components, and catching issues before they reach production.",
    "My comfort zone spans automation and development: Selenium, TestNG, and Robot Framework for UI testing, Rest Assured and Postman for APIs, and BDD frameworks like Cucumber to keep test scenarios readable and collaborative. On the development side, I work with Core Java, Python, Spring Boot, and Angular.",
    "When I'm not automating tests, I'm usually exploring GenAI tools like GitHub Copilot and Gemini, digging into CI/CD pipelines with Jenkins, or sharpening my problem-solving with SQL and clean architecture.",
  ],

  skills: [
    {
      category: "Languages",
      items: ["Core Java", "Python", "C/C++", "SQL"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML & CSS"],
    },
    {
      category: "Backend",
      items: ["Java", "Spring Boot", "Spring Data JPA", "REST APIs", "Node.js"],
    },
    {
      category: "Automation & Testing",
      items: ["Selenium WebDriver", "TestNG", "Robot Framework", "Cucumber (BDD)", "Rest Assured", "Postman"],
    },
    {
      category: "Data & Infra",
      items: ["PostgreSQL", "H2", "Docker", "Git", "CI/CD"],
    },
    {
      category: "Tools & CI/CD",
      items: ["Jira", "GitHub", "Jenkins", "Maven"],
    },
    {
      category: "GenAI Tools",
      items: ["GitHub Copilot", "Gemini", "Claude"],
    },
  ],

  experience: [
    {
      role: "Automated Test Engineer",
      company: "Cognizant Technology Solutions",
      period: "2021 — 2023",
      location: "Remote",
      highlights: [
        "Developed and maintained automated test scenarios for a complex enterprise web application using Robot Framework.",
        "Built reusable keywords to improve script consistency, efficiency, and maintainability.",
        "Contributed to utility development for identifying automation failures and speeding up root cause analysis.",
        "Supported execution stability by analyzing and troubleshooting Jenkins build issues."
      ],
    },
    {
      role: "Programming Analyst",
      company: "Cognizant Technology Solutions",
      period: "Jul 2025 — Present",
      location: "Bengaluru, India",
      highlights: [
        "Trained in Software Development in Test (SDET) methodologies.",
        "Built a full-stack training project using Angular, Spring Boot, and MySQL, with automated testing via Selenium.",
        "Completed the Gen-C Next Training Path, strengthening hands-on skills across the Java/Spring/Angular stack.",
      ],
    },
  ],

  projects: [
    {
      name: "Digital Book Portfolio",
      description:
        "This very site — a portfolio styled as a digital book, with a Spring Boot backend powering the contact form.",
      tags: ["Next.js", "TypeScript", "Spring Boot"],
      repo: "https://github.com/",
    },
    {
      name: "Curecart",
      description:
        "A medicine inventory store where users can place orders and admins can manage inventory end-to-end. Implemented UI and API automation testing using Selenium, TestNG, and Rest Assured within a BDD (Cucumber) framework.",
      tags: ["Spring Boot", "Angular", "Selenium", "TestNG", "Cucumber"],
      repo: "https://github.com/",
    },
    {
      name: "Security Report Generator",
      description:
        "A Python-based utility that fetches test execution data from JIRA and XRay APIs to generate security reports — handling authentication, retries, and rate-limiting while formatting Excel output.",
      tags: ["Python", "JIRA API", "XRay API", "openpyxl"],
      repo: "https://github.com/",
    },
  ],

  certifications: [
    {
      name: "Claude Certified Architect – Foundations (CCA-F)",
      issuer: "Oracle",
      year: "2026",
      credentialId: "PLACEHOLDER-1234",
      link: "https://example.com/",
    },
    {
      name: "Cloud Computing Fundamentals",
      issuer: "IBM Cloud",
      year: "2024",
      credentialId: "PLACEHOLDER-5678",
      link: "https://example.com/",
    },
    {
      name: "Database Programming with SQL",
      issuer: "Oracle Academy",
      year: "2023",
      credentialId: "PLACEHOLDER-5678",
      link: "https://example.com/",
    },
  ],

  resume: {
    pdfPath: "/resume.pdf",
    summary:
      "Detail-oriented Programmer Analyst specializing in SDET methodologies and full-stack development.",
    keyPoints: [
      "Hands-on experience in UI automation using Selenium, TestNG, and Robot Framework.",
      "Skilled in API testing with Rest Assured and BDD frameworks using Cucumber.",
      "Experienced in building automation utilities, reusable test components, and CI/CD integration via Jenkins",
    ],
  },
};
