"use client";

import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import IdentityBar from "./IdentityBar";
import type { Theme } from "./ThemeToggle";
import { DEFAULT_CHAPTER, type ChapterId } from "@/lib/chapters";

export default function BookShell() {
  const [active, setActive] = useState<ChapterId>(DEFAULT_CHAPTER);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Theme is kept purely in React state and defaults to light on every load.
  const [theme, setTheme] = useState<Theme>("light");

  // Reflect the theme onto <html> so the CSS variables (and body) cascade site-wide.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function selectChapter(id: ChapterId) {
    setActive(id);
    setMobileOpen(false); // close the drawer after choosing on mobile
  }

  // Re-expand from the identity bar: the sidebar is a static column on desktop
  // but an overlay drawer on mobile, so open whichever applies to this viewport.
  function expandSidebar() {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setDesktopOpen(true);
    } else {
      setMobileOpen(true);
    }
  }

  return (
    <div className="min-h-screen">
      <div className="flex">
        <Sidebar
          active={active}
          onSelect={selectChapter}
          desktopOpen={desktopOpen}
          onToggleDesktop={() => setDesktopOpen((v) => !v)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <IdentityBar desktopOpen={desktopOpen} onExpand={expandSidebar} />
          <MainContent active={active} />
        </div>
      </div>
    </div>
  );
}
