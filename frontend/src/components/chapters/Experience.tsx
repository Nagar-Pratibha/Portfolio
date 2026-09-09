import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function Experience() {
  const { experience } = portfolio;

  return (
    <article>
      <ChapterHeader
        id="experience"
        title="Experience"
        subtitle="Where I've worked and what I helped build."
      />
      <div className="space-y-10">
        {experience.map((item, i) => (
          <section key={i} className="relative border-l border-line pl-6">
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-sage" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-serif text-lg text-charcoal">
                {item.role}{" "}
                <span className="text-charcoal-soft">· {item.company}</span>
              </h3>
              <span className="text-sm text-charcoal-soft">{item.period}</span>
            </div>
            {item.location && (
              <p className="mt-0.5 text-sm text-charcoal-soft">{item.location}</p>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-charcoal/90 marker:text-sage">
              {item.highlights.map((h, j) => (
                <li key={j}>{h}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
