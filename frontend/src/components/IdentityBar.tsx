import { portfolio } from "@/content/portfolio";

interface Props {
  /** Whether the desktop sidebar is currently expanded. */
  desktopOpen: boolean;
  /** Re-expand the sidebar (opens the drawer on mobile, the column on desktop). */
  onExpand: () => void;
}

/**
 * A slim "running header" — like the header line on a book's page that stays put
 * even when the table of contents is closed. Always visible on mobile; on desktop
 * it appears only when the sidebar is collapsed.
 */
export default function IdentityBar({ desktopOpen, onExpand }: Props) {
  const { profile } = portfolio;

  return (
    <div
      className={`sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-cream/90 px-4 py-3 backdrop-blur md:px-6 ${
        desktopOpen ? "md:hidden" : "md:flex"
      }`}
    >
      <button
        type="button"
        onClick={onExpand}
        aria-label="Expand sidebar"
        className="shrink-0 rounded-md p-1.5 text-charcoal transition-colors hover:text-sage-dark"
      >
        <MenuIcon />
      </button>

      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5">
        <span className="truncate font-serif text-base leading-tight text-charcoal">
          {profile.name}
        </span>
        <span className="hidden truncate text-sm text-charcoal-soft sm:inline">
          {profile.title}
        </span>
        <span className="hidden text-xs text-charcoal-soft md:inline">
          · {profile.location}
        </span>
      </div>
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}
