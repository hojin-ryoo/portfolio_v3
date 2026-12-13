import type { Metadata } from "next";
import MotionLabClient from "./motion-lab-client";

export const metadata: Metadata = {
  title: "Motion Lab — Liquid Glass Animation Proposals | Hojin Ryoo",
  description:
    "Interactive showcase of 6 Hub load and page-transition animation proposals built on Liquid Glass WebGL2 primitives and the Moon Haze design system.",
};

export default function MotionLabPage() {
  return <MotionLabClient />;
}
