"use client";

import { useState } from "react";
import { Section } from "./Section";

interface TourShot {
  id: string;
  tab: string;
  shortcut: string;
  src: string;
  alt: string;
  caption: string;
}

const shots: TourShot[] = [
  {
    id: "desktop-grid",
    tab: "Desktop",
    shortcut: "SUPER + Escape",
    src: "/screenshots/desktop-grid.png",
    alt: "Clean FluorineOS desktop with single top Waybar and tiled Kitty terminals.",
    caption:
      "The default desktop shows a minimal Waybar along the top edge with two tiled Kitty terminals and a fastfetch overview on the left.",
  },
  {
    id: "control-menu",
    tab: "Control menu",
    shortcut: "SUPER + Escape",
    src: "/screenshots/control-menu.png",
    alt: "Fuzzel command menu opened over the desktop listing flr-ctl helper commands.",
    caption:
      "Press SUPER + Escape to open Fuzzel with flr-ctl helpers for window management and session control.",
  },
  {
    id: "wallpaper-switcher",
    tab: "Wallpapers",
    shortcut: "SUPER + W",
    src: "/screenshots/wallpaper-switcher.png",
    alt: "Flower wallpaper picker listing the packaged 4K AMOLED wallpapers.",
    caption:
      "Press SUPER + W to open flr-wall. The selection is written to session state and applied to swaybg.",
  },
  {
    id: "lockscreen",
    tab: "Lock screen",
    shortcut: "SUPER + L",
    src: "/screenshots/lockscreen.png",
    alt: "hyprlock lock screen showing the current wallpaper, clock, and password field.",
    caption:
      "Press SUPER + L to lock the session with hyprlock. The lime border indicates the focused password field.",
  },
];

function tabClassName(selected: boolean): string {
  return selected
    ? "border-accent bg-canvas text-accent"
    : "border-hairline bg-surface hover:border-accent text-primary hover:text-accent";
}

function spanClassName(selected: boolean, isShortcut: boolean): string {
  return isShortcut
    ? `mt-0.5 text-[10px] uppercase tracking-[0.1em] ${selected ? "text-accent" : "text-muted"}`
    : `text-[11px] font-semibold ${selected ? "text-accent" : "text-primary"}`;
}

export function InterfaceTour() {
  const [activeId, setActiveId] = useState(shots[0].id);
  const active = shots.find((shot) => shot.id === activeId) ?? shots[0];

  const select = (index: number) => {
    setActiveId(shots[index].id);
    document.getElementById(`tour-tab-${shots[index].id}`)?.focus();
  };

  const step = (direction: 1 | -1) => {
    const index = shots.findIndex((shot) => shot.id === activeId);
    select((index + direction + shots.length) % shots.length);
  };

  return (
    <Section
      id="interface"
      eyebrow="Interface tour"
      title="The running desktop"
      description="Screenshots of the desktop interface."
    >
      <div
        role="tablist"
        aria-label="Desktop screenshots"
        className="flex flex-wrap gap-2 -mb-2 pt-2 border-b-[1.5px] border-hairline bg-surface"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          } else if (event.key === "Home") {
            event.preventDefault();
            select(0);
          } else if (event.key === "End") {
            event.preventDefault();
            select(shots.length - 1);
          }
        }}
      >
        {shots.map((shot) => {
          const selected = shot.id === activeId;

          return (
            <button
              key={shot.id}
              id={`tour-tab-${shot.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="tour-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(shot.id)}
              className={tabClassName(selected)}
            >
              <span className={spanClassName(selected, false)}>
                {shot.tab}
              </span>
              <span className={spanClassName(selected, true)}>
                {shot.shortcut}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="tour-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`tour-tab-${active.id}`}
        className="mt-6 grid max-w-3xl mx-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div className="border-[1.5px] border-hairline bg-surface p-2 sm:p-3">
          <img
            key={active.id}
            src={active.src}
            alt={active.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-auto border-[1.5px] border-hairline rounded-md"
          />
        </div>
        <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-primary/80 mx-auto">
          {active.caption}
        </p>
      </div>
    </Section>
  );
}
