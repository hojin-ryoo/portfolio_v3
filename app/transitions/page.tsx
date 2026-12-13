import type { Metadata } from "next";
import TransitionsWorkshopClient from "./transitions-workshop-client";

export const metadata: Metadata = {
  title: "Transitions Workshop | Hojin Ryoo",
  description:
    "Interactive workshop showcasing 6 site-wide animation streams adapted from transitions.dev for the Moon Haze portfolio.",
};

export default function TransitionsPage() {
  return <TransitionsWorkshopClient />;
}
