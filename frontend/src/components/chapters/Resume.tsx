import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function Resume() {
  const { resume, experience, skills } = portfolio;

  return (
    <article>
      <ChapterHeader
        id="resume"
        title="Resume"
        subtitle={resume.summary}
      />

      <a
        href={resume.pdfPath}
        download
        className="inline-flex items-center gap-2 rounded-md bg-sage px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-sage-dark"
      >
        <DownloadIcon />
        Download Resume (PDF)
      </a>

      <section className="mt-10">
        <h3 className="mb-3 font-serif text-lg text-charcoal">Highlights</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-charcoal/90 marker:text-sage">
          {resume.keyPoints.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h3 className="mb-4 font-serif text-lg text-charcoal">Experience</h3>
        <div className="space-y-5">
          {experience.map((item, i) => (
            <div key={i} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="text-[15px] text-charcoal">
                <span className="font-medium">{item.role}</span>
                <span className="text-charcoal-soft"> · {item.company}</span>
              </p>
              <span className="text-sm text-charcoal-soft">{item.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h3 className="mb-3 font-serif text-lg text-charcoal">Core skills</h3>
        <p className="text-[15px] leading-relaxed text-charcoal/90">
          {skills.flatMap((g) => g.items).join(" · ")}
        </p>
      </section>
    </article>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}
