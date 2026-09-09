import { CHAPTERS, type ChapterId } from "@/lib/chapters";

interface Props {
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}

export default function ChapterNav({ active, onSelect }: Props) {
  return (
    <nav aria-label="Chapters">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-charcoal-soft">
        Chapters
      </p>
      <ul className="space-y-1">
        {CHAPTERS.map((chapter, index) => {
          const isActive = chapter.id === active;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onSelect(chapter.id)}
                aria-current={isActive ? "page" : undefined}
                className={`group flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-sage-soft font-medium text-sage-dark"
                    : "text-charcoal hover:text-sage-dark"
                }`}
              >
                <span
                  className={`w-5 text-right font-serif text-xs tabular-nums ${
                    isActive ? "text-sage-dark" : "text-charcoal-soft"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {chapter.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
