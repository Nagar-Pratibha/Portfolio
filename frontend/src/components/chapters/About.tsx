import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function About() {
  const { profile, about } = portfolio;

  return (
    <article>
      <ChapterHeader id="about" title="About" subtitle={profile.tagline} />
      <div className="space-y-5 text-[15px] leading-relaxed text-charcoal/90">
        {about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
