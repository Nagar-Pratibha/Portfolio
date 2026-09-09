import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function Skills() {
  const { skills } = portfolio;

  return (
    <article>
      <ChapterHeader
        id="skills"
        title="Skills"
        subtitle="The tools and practices I reach for most often."
      />
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <section key={group.category}>
            <h3 className="mb-3 font-serif text-lg text-charcoal">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-cream-deep/50 px-3 py-1 text-sm text-charcoal/90 transition-colors hover:border-sage hover:text-sage-dark"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
