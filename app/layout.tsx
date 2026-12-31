import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import LayoutClient from "./components/layout-client";
import { getFinderEntries } from "@/lib/article";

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
  title: "Hojin Ryoo — Personal Hub | Lead AI Engineer",
  description:
    "Personal hub and portfolio for Hojin Ryoo — Lead AI Engineer at PwC building production AI systems, agentic workflows, and workshops.",
  openGraph: {
    title: "Hojin Ryoo — Personal Hub",
    description:
      "Lead AI Engineer at PwC. Explore selected AI projects, quantified engineering impact, and speaking & facilitation highlights.",
    type: "website",
    url: "https://hojin-ryoo.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hojin Ryoo — Personal Hub",
    description:
      "Lead AI Engineer at PwC. Selected AI projects, engineering impact, and speaking highlights.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const finderEntries = getFinderEntries();

  return (
    <html lang="en" className="dark" data-motion="force" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} antialiased bg-[#222836] text-[#F4F0E8]`}
      >
        <LayoutClient finderEntries={finderEntries}>{children}</LayoutClient>
      </body>
    </html>
  );
}
