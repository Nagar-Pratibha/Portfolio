import { portfolio } from "@/content/portfolio";
import ChapterHeader from "./ChapterHeader";

export default function Certifications() {
  const { certifications } = portfolio;

  return (
    <article>
      <ChapterHeader
        id="certifications"
        title="Certifications"
        subtitle="Credentials I've earned along the way."
      />
      <ul className="space-y-4">
        {certifications.map((cert, i) => (
          <li
            key={i}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-lg border border-line bg-cream-deep/40 p-4"
          >
            <div>
              <h3 className="font-serif text-base text-charcoal">
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-sage-dark"
                  >
                    {cert.name}
                  </a>
                ) : (
                  cert.name
                )}
              </h3>
              <p className="mt-0.5 text-sm text-charcoal-soft">
                {cert.issuer}
                {cert.credentialId && (
                  <span className="text-charcoal-soft/70">
                    {" "}
                    · ID {cert.credentialId}
                  </span>
                )}
              </p>
            </div>
            <span className="text-sm text-sage-dark">{cert.year}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
