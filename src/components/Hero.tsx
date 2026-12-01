import Link from "next/link";
import { IconDownload, IconExternal } from "./Icons";
import LightRays from "./LightRays";
import { WorkstationPreview } from "./WorkstationPreview";

const platformMeta = [
  { label: "Base", value: "Debian 13 Trixie" },
  { label: "Desktop", value: "Hyprland 0.55+" },
  { label: "Architecture", value: "amd64 (x86_64)" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000000 0%, #000000 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000000 0%, #000000 55%, transparent 100%)",
        }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#b4f03a"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          glow={0.6}
          haze={0.25}
          followMouse
          mouseInfluence={0.1}
          opacity={0.5}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.65fr)] lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 border-[1.5px] border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
              Release 0.3.0
            </p>

            <h1
              id="hero-title"
              className="mt-7 max-w-[13ch] text-balance text-[2.5rem] leading-[1.08] text-primary sm:text-6xl sm:leading-[1.05] lg:text-7xl"
            >
              FluorineOS Workstation
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-[15px] leading-[1.6] text-muted sm:text-base">
              Debian 13 Trixie with Hyprland 0.55+, native Lua configuration,
              and an offline Calamares installer.
            </p>

            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="https://github.com/FluorineOS/fluorine/releases/tag/v0.3.0"
                className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent-hover"
              >
                <IconDownload className="h-4 w-4" />
                <span>Download ISO 0.3.0</span>
              </Link>

              <Link
                href="https://github.com/FluorineOS/fluorine"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 border-[1.5px] border-hairline bg-surface px-5 py-3 text-sm font-medium text-primary transition-colors hover:border-accent"
              >
                <span>Explore source</span>
                <IconExternal className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-hairline border-[1.5px] border-hairline bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
            {platformMeta.map((item) => (
              <div key={item.label} className="px-4 py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-primary">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <WorkstationPreview />
      </div>
    </section>
  );
}
