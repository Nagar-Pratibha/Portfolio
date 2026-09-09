import { CHAPTERS, type ChapterId } from "@/lib/chapters";

interface Props {
  id: ChapterId;
  title: string;
  subtitle?: string;
}

export default function ChapterHeader({ id, title, subtitle }: Props) {
  const index = CHAPTERS.findIndex((c) => c.id === id);
  const number = String(index + 1).padStart(2, "0");

  return (
    <header className="mb-8">
      <p className="mb-2 font-serif text-xs uppercase tracking-[0.2em] text-sage-dark">
        Chapter {number}
      </p>
      <h2 className="font-serif text-3xl leading-tight text-charcoal md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-prose text-charcoal-soft">{subtitle}</p>
      )}
      <div className="mt-6 h-px w-16 bg-sage" />
    </header>
  );
}
