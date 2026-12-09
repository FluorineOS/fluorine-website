"use client";

import { useState } from "react";
import Link from "next/link";
import { Section } from "./Section";


async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(area);
    return succeeded;
  } catch {
    return false;
  }
}

function CodeBlock({ command }: { command: string }) {
  const [state, setState] = useState("idle");
  const handleCopy = async () => {
    const succeeded = await copyText(command);
    setState(succeeded ? "copied" : "failed");
    setTimeout(() => setState("idle"), 2400);
  };
  return (
    <div className="border-t-[1.5px] border-hairline bg-surface px-3 py-2">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
        <span className="mr-2">Terminal</span>
        <button
          type="button"
          onClick={handleCopy}
          className="border-[1.5px] border-hairline bg-canvas px-2 text-[11px] transition-colors hover:border-accent hover:text-accent"
        >
          {state === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-[11px] leading-[1.65] text-primary sm:text-xs">
        <code>{command}</code>
      </pre>
    </div>
  );
}

const releaseInfo = {
  version: "0.4.0",
  name: "FluorineOS-0.4.0-amd64.iso",
  size: "1.83 GiB (1966788608 bytes)",
  digest: "bce11aaaa52c8da7b63501b743b28687ed9bd04c856ea9ad615cd20dc1d6682a",
};

const installSteps = [
  {
    title: "Verify the download",
    description:
      "Compare the image against the published checksum before writing it to removable media.",
    command: "sha256sum -c FluorineOS-0.4.0-amd64.iso.sha256",
  },
  {
    title: "Prepare bootable installation media",
    description:
      "Write the ISO image to a USB drive using a tool like Flint (Windows) or dd (Linux/macOS).",
    command: "sudo dd if=FluorineOS-0.4.0-amd64.iso of=/dev/sdX bs=4M status=progress oflag=sync",
  },
  {
    title: "Boot the live environment",
    description:
      "Insert the USB drive and boot from it. Select UEFI or BIOS.",
    command: "Boot from FluorineOS USB drive",
  },
  {
    title: "Start the installer",
    description:
      "Open the installer from the desktop tile, the welcome window, or the system menu (SUPER + Escape). Calamares does not start on its own.",
    command: "SUPER + Escape, then Install FluorineOS",
  },
  {
    title: "Complete installation",
    description:
      "The system reboots into the newly installed FluorineOS workstation.",
    command: "Remove USB and login to FluorineOS",
  },
  {
    title: "First boot",
    description:
      "Set up your user account, time zone, and verify the system is functioning.",
    command: "Complete initial setup and explore the desktop",
  },
];

const flintInfo = {
  note: "Flint is a separate open-source Windows utility, not maintained by the FluorineOS project.",
  steps: [
    { title: "Download Flint", description: "Get flint.exe or open flintweb.vercel.app." },
    { title: "Drop the image onto Flint", description: "Drag the ISO into the window. Flint computes its SHA-256 checksum." },
    { title: "Pick the drive and flash", description: "Select the USB drive and type its serial to confirm." },
  ],
  source: "flintweb.vercel.app / github.com/flintusb/Flint",
};

export function ArchitectureInstall() {
  return (
    <Section
      id="architecture"
      eyebrow="Installation"
      title="Install FluorineOS"
      description="A clear path from downloaded image to running workstation."
    >
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="bg-canvas p-6 sm:p-8">
          <h2 className="mt-4 text-[2rem] font-semibold text-primary sm:text-3xl mb-6">
            Verified release {" "}
            {releaseInfo.version}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border-[1.5px] border-hairline bg-surface p-4">
              <p className="font-mono text-[12px] text-accent">
                {releaseInfo.name}
              </p>
              <p className="mt-1 text-[13px]">{releaseInfo.size}</p>
              <p className="mt-1 break-all text-[13px]">
                SHA-256{" "}{releaseInfo.digest}
              </p>
            </div>
            <div className="border-[1.5px] border-hairline bg-surface p-4">
              <p className="font-mono text-[12px] text-accent">Architecture</p>
              <p className="mt-1 text-[13px]">x86_64 (amd64)</p>
            </div>
            <div className="border-[1.5px] border-hairline bg-surface p-4">
              <p className="font-mono text-[12px] text-accent">Download</p>
              <Link
                href="https://github.com/FluorineOS/fluorine/releases/tag/v0.4.0"
                className="mt-2 inline-flex items-center gap-2 bg-accent px-3 py-2 text-sm font-semibold text-canvas transition-colors hover:bg-accented"
              >
                <span className="mr-1" />
                ISO 0.4.0
              </Link>
            </div>
          </div>

          <h3 id="install" className="mt-8 scroll-mt-20 text-[1.5rem] font-medium text-primary border-b border-[1.5px] border-hairline pb-3">
            Installation steps
          </h3>

          <ol className="mt-6 space-y-4">
            {installSteps.map((step, i) => (
              <li key={i} className="border-[1.5px] border-hairline bg-surface p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[1.5px] border-hairline bg-canvas font-mono text-[12px] text-accent">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-primary">{step.title}</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      {step.description}
                    </p>
                    {step.command && <CodeBlock command={step.command} />}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 pt-8 border-t border-[1.5px] border-hairline bg-surface">
            <h4 className="font-medium text-primary">Flint (Windows writer)</h4>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              {flintInfo.note} It is a PyQt6 application that talks to the drive through
              Win32 disk I/O with unbuffered writes, then reads it back and compares
              every byte against a SHA-256 digest of the image. It runs as a portable
              executable, needs no installation, and refuses to touch a drive until you
              type the serial of the one you selected.
            </p>
            <ol className="mt-4 space-y-3">
              {flintInfo.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[1.5px] border-hairline bg-canvas font-mono text-[10px] text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-primary">{s.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.6] text-muted">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://flintweb.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent px-3 py-2 text-[12px] font-semibold text-canvas transition-colors hover:bg-accented"
              >
                Get Flint
              </a>
              <a
                href="https://github.com/flintusb/Flint"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[1.5px] border-hairline bg-canvas px-3 py-2 text-[12px] font-normal text-primary transition-colors hover:border-accent"
              >
                Source on GitHub
              </a>
            </div>
            <p className="mt-3 font-mono text-[10px] leading-[1.6] text-muted">
              {flintInfo.source}
            </p>
          </div>

          <div className="mt-8 border-t border-[1.5px] border-hairline pt-8">
            <h4 className="font-medium text-primary">
              Already running FluorineOS: install from the archive
            </h4>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              The signed APT archive carries the desktop and artwork packages.
              Import the archive key once, then install or upgrade the desktop
              without waiting for a new image.
            </p>
            <CodeBlock
              command={`sudo install -d -m 0755 /usr/share/keyrings
curl -fsSL https://fluorineos.github.io/apt-repo/fluorineos-archive-keyring.asc | sudo tee /usr/share/keyrings/fluorineos-archive-keyring.asc > /dev/null
sudo tee /etc/apt/sources.list.d/fluorineos-bootstrap.sources > /dev/null <<'EOF'
Types: deb
URIs: https://fluorineos.github.io/apt-repo
Suites: trixie
Components: main
Architectures: amd64
Signed-By: /usr/share/keyrings/fluorineos-archive-keyring.asc
EOF
sudo apt-get update
sudo apt-get install -y fluorine-keyring
sudo rm -f /etc/apt/sources.list.d/fluorineos-bootstrap.sources
sudo apt-get update
sudo apt-get install -y fluorine-desktop`}
            />
            <p className="mt-3 text-[12px] leading-[1.6] text-muted">
              The keyring package installs the archive key and the permanent
              deb822 source, so the second update reads the signed index. Run{" "}
              <code className="text-primary">flr-update</code> afterwards for the
              normal upgrade path.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}