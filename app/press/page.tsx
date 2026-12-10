import type { Metadata } from "next";
import PressKitClient from "./press-kit-client";

export const metadata: Metadata = {
  title: "Press Kit & Career Dossier | Hojin Ryoo",
  description:
    "Approved bios, speaking and workshop topics, quantified career dossier, and downloadable media assets for Hojin Ryoo, Lead AI Engineer at PwC.",
};

export default function PressPage() {
  return <PressKitClient />;
}
