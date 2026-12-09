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
  attribution: string;
}

const shots: TourShot[] = [
  {
    id: "desktop",
    tab: "Desktop",
    shortcut: "SUPER + Escape",
    src: "/screenshots/desktop.png",
    alt: "FluorineOS default desktop with Waybar and tiled terminals.",
    caption:
      "Clean desktop with a single top-only Waybar and two tiled Kitty terminals on the left.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
  {
    id: "control-centre",
    tab: "Control centre",
    shortcut: "SUPER + W",
    src: "/screenshots/control-centre.png",
    alt: "FluorineOS control centre opened with flr-ctl helpers.",
    caption:
      "Press SUPER + W to open the control centre. Shows flr-ctl helpers for window management.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
  {
    id: "wallpapers",
    tab: "Wallpapers",
    shortcut: "SUPER + W",
    src: "/screenshots/wallpapers.png",
    alt: "FluorineOS 4K AMOLED wallpaper selector.",
    caption:
      "Four 3840x2160 AMOLED wallpapers available via flr-wall. Colors match the #B4F03A accent.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
  {
    id: "lockscreen",
    tab: "Lock screen",
    shortcut: "SUPER + L",
    src: "/screenshots/lockscreen.png",
    alt: "FluorineOS hyprlock lock screen.",
    caption:
      "Press SUPER + L to lock. Lime-bordered password field indicates focus state.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
  {
    id: "developer",
    tab: "Developer workspace",
    shortcut: "SUPER + D then SUPER + E",
    src: "/screenshots/developer-workspace.png",
    alt: "FluorineOS developer workspace with tiled applications.",
    caption:
      "Two tiled Kitty terminals with fastfetch on the left. Waybar runs along the top edge.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
  {
    id: "settings",
    tab: "Settings",
    shortcut: "SUPER + Shift + S",
    src: "/screenshots/settings.png",
    alt: "FluorineOS settings application.",
    caption:
      "The settings app lets you configure appearance, hardware, and system preferences.",
    attribution: "© Gowtham G.K / FluorineOS",
  },
]

function getTabClassName(selected: boolean): string {
  return selected
    ? "border-accent bg-canvas text-accent"
    : "border-hairline bg-surface hover:border-accent text-primary hover:text-accent";
}

function getSpanClassName(selected: boolean, isShortcut: boolean): string {
  if (isShortcut) {
    return "mt-0.5 text-[10px] uppercase tracking-[0.1em] text-muted";
  }
  return "text-[11px] font-semibold text-primary";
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
      eyebrow="Interface showcase"
      title="The actual product"
      description="Verified screenshots of the FluorineOS desktop interface."
    >
      <div
        role="tablist"
        aria-label="Interface screenshots"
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
              className={getTabClassName(selected)}
            >
              <span className={getSpanClassName(selected, false)}>
                {shot.tab}
              </span>
              <span className={getSpanClassName(selected, true)}>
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
        className="mt-6 grid max-w-5xl mx-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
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
          <p className="mt-2 text-[10px] uppercase tracking-[0.1em] text-muted/60">
            © Gowtham G.K / FluorineOS
          </p>
        </div>
        <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-primary/80 mx-auto">
          {active.caption}
        </p>
      </div>
    </Section>
  );
}
