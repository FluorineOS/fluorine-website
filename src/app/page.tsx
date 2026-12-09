import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InterfaceTour } from "@/components/InterfaceTour";
import { Keybindings } from "@/components/Keybindings";
import { ArchitectureInstall } from "@/components/ArchitectureInstall";
import { Repositories } from "@/components/Repositories";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "FluorineOS - Debian 13 and Hyprland Wayland Workstation",
  description:
    "Native Lua configuration and an offline Calamares installer for a Debian 13 desktop. Release 0.4.0.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FluorineOS - Debian 13 and Hyprland Wayland Workstation",
    description:
      "Native Lua configuration and an offline Calamares installer for a Debian 13 desktop.",
    url: "https://fluorineos.pages.dev/",
    siteName: "FluorineOS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://fluorineos.pages.dev/fluorine-banner.png",
        width: 3780,
        height: 1890,
        alt: "FluorineOS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FluorineOS - Debian 13 and Hyprland Wayland Workstation",
    description:
      "Native Lua configuration and an offline Calamares installer for a Debian 13 desktop.",
    images: ["/fluorine-banner.png"],
  },
};

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-canvas text-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:border-[1.5px] focus:border-accent focus:bg-canvas focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-primary"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <InterfaceTour />
        <Keybindings />
        <ArchitectureInstall />
        <Repositories />
      </main>
      <Footer />
    </div>
  );
}