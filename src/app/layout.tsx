import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const title = "FluorineOS - Debian 13 and Hyprland Wayland Workstation";
const description =
  "FluorineOS documentation and downloads. Debian 13 Trixie, Hyprland 0.55+, and amd64.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "FluorineOS",
  metadataBase: new URL("https://fluorineos.pages.dev"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/fluorine-logo.png", type: "image/png" }],
    apple: [{ url: "/fluorine-logo.png", type: "image/png" }],
  },
  openGraph: {
    title,
    description:
      "FluorineOS documentation and downloads. Debian 13 Trixie, Hyprland 0.55+, and amd64.",
    url: "https://fluorineos.pages.dev",
    siteName: "FluorineOS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/fluorine-banner.png",
        width: 3780,
        height: 1890,
        alt: "FluorineOS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "FluorineOS documentation and downloads. Debian 13 Trixie, Hyprland 0.55+, and amd64.",
    images: ["/fluorine-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "jbb3LWNWXbxsVzqhl_pN1d8YMdcv1SQ-WIASjjBGakc",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-primary">
        {children}
      </body>
    </html>
  );
}
