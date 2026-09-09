"use client";

import { AnimatePresence, motion } from "framer-motion";
import { type ChapterId } from "@/lib/chapters";
import About from "./chapters/About";
import Skills from "./chapters/Skills";
import Experience from "./chapters/Experience";
import Projects from "./chapters/Projects";
import Certifications from "./chapters/Certifications";
import Resume from "./chapters/Resume";
import Contact from "./chapters/Contact";

const CHAPTER_COMPONENTS: Record<ChapterId, React.ComponentType> = {
  about: About,
  skills: Skills,
  experience: Experience,
  projects: Projects,
  certifications: Certifications,
  resume: Resume,
  contact: Contact,
};

export default function MainContent({ active }: { active: ChapterId }) {
  const Chapter = CHAPTER_COMPONENTS[active];

  return (
    <main className="min-w-0 flex-1">
      <div className="mx-auto max-w-3xl px-6 py-12 md:px-12 md:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Chapter />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
