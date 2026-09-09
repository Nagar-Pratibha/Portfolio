import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function Projects() {
  const { projects } = portfolio;

  return (
    <article>
      <ChapterHeader
        id="projects"
        title="Projects"
        subtitle="A few things I've built and enjoyed working on."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col rounded-lg border border-line bg-cream-deep/40 p-5 transition-colors hover:border-sage"
          >
            <h3 className="font-serif text-lg text-charcoal">{project.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/90">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs text-sage-dark"
                >
                  {tag}
                </li>
              ))}
            </ul>
            {(project.link || project.repo) && (
              <div className="mt-4 flex gap-4 text-sm">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-sage-dark transition-colors hover:text-charcoal"
                  >
                    Live →
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-charcoal-soft transition-colors hover:text-sage-dark"
                  >
                    Code →
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </article>
  );
}
