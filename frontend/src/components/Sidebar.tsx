import { portfolio } from "@/content/portfolio";
import { type ChapterId } from "@/lib/chapters";
import AvailabilityBadge from "./AvailabilityBadge";
import ChapterNav from "./ChapterNav";
import ThemeToggle, { type Theme } from "./ThemeToggle";

interface Props {
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
  desktopOpen: boolean;
  onToggleDesktop: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Sidebar({
  active,
  onSelect,
  desktopOpen,
  onToggleDesktop,
  mobileOpen,
  onCloseMobile,
  theme,
  onToggleTheme,
}: Props) {
  const { profile } = portfolio;

  const inner = (onToggle?: () => void, toggleLabel?: string) => (
    <div className="flex h-full flex-col p-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="font-serif text-xs uppercase tracking-widest text-charcoal-soft">
            Portfolio
          </p>
          <h1 className="mt-1 font-serif text-2xl leading-tight text-charcoal">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">{profile.title}</p>
        </div>
        {onToggle && (
          <button
            type="button"
            aria-label={toggleLabel}
            onClick={onToggle}
            className="rounded-md p-1.5 text-charcoal-soft transition-colors hover:text-sage-dark"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      <div className="mb-5">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <div className="mb-5 space-y-3">
        <AvailabilityBadge label={profile.availability} available={profile.available} />
        <p className="flex items-center gap-1.5 text-sm text-charcoal-soft">
          <PinIcon />
          {profile.location}
        </p>
      </div>

      <div className="mb-6 h-px bg-line" />

      <div className="flex-1 overflow-y-auto">
        <ChapterNav active={active} onSelect={onSelect} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-4 text-sm">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="text-charcoal-soft transition-colors hover:text-sage-dark"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop: static, collapsible column */}
      <aside
        className={`sticky top-0 hidden h-screen w-72 shrink-0 border-r border-line bg-cream-deep/40 ${
          desktopOpen ? "md:block" : "md:hidden"
        }`}
      >
        {inner(onToggleDesktop, "Hide sidebar")}
      </aside>

      {/* Mobile: drawer + overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${
          mobileOpen ? "" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* overlay */}
        <div
          onClick={onCloseMobile}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* drawer */}
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[85%] border-r border-line bg-cream shadow-xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {inner(onCloseMobile, "Close chapters")}
        </aside>
      </div>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}
