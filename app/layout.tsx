import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import LayoutClient from "./components/layout-client";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hojin-ryoo.dev"),
  title: "Hojin Ryoo — Personal Hub & Press Kit | Lead AI Engineer",
  description:
    "Personal hub, career dossier, and press kit for Hojin Ryoo — Lead AI Engineer at PwC building production AI systems, agentic workflows, and workshops.",
  openGraph: {
    title: "Hojin Ryoo — Personal Hub & Press Kit",
    description:
      "Lead AI Engineer at PwC. Explore selected AI projects, quantified engineering impact, speaking & facilitation highlights, and copy-ready bios.",
    type: "website",
    url: "https://hojin-ryoo.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hojin Ryoo — Personal Hub & Press Kit",
    description:
      "Lead AI Engineer at PwC. Career dossier, speaking highlights, projects, and downloadable press assets.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-motion="force" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} antialiased bg-[#222836] text-[#F4F0E8]`}
      >
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
