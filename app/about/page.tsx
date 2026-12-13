"use client";

import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass";
import { SKILLS } from "../constants/skills";
import { PROFILE } from "@/lib/profile";
import { RevealText } from "../components/motion/primitives";

export default function About() {
  return (
    <div className="mx-auto max-w-4xl space-y-14 px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <header className="space-y-4">
        <RevealText
          immediate
          staggerMs={60}
          className="space-y-3"
          lines={[
            <p
              key="eyebrow"
              className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
            >
              Background &amp; Story
            </p>,
            <h1
              key="h1"
              className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="moon-text-gradient">About {PROFILE.name}</span>
            </h1>,
            <p key="sub" className="font-mono text-sm text-[#E2D8C7]/90">
              {PROFILE.titleLine}
            </p>,
          ]}
        />
        <div className="pt-2">
          <GlassButton
            asChild
            material="tinted"
            size="md"
            className="bg-[#E2D8C7] text-[#222836]"
          >
            <Link href="/press">Open Full Press Kit &amp; Bios →</Link>
          </GlassButton>
        </div>
      </header>

      <section className="moon-surface space-y-4 rounded-3xl p-6 text-base leading-relaxed text-[#D2CEC6] sm:p-8">
        {PROFILE.bios.full.split("\n\n").map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
          Experience
        </h2>
        <div className="space-y-6">
          {PROFILE.experience.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="moon-surface rounded-3xl p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
                  {exp.role}
                </h3>
                <span className="font-mono text-xs text-[#A19E99]">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 font-mono text-sm text-[#E2D8C7]">
                {exp.company}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#D2CEC6]">
                {exp.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#E2D8C7]/70" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
          Skills
        </h2>
        <div className="moon-surface flex flex-wrap gap-2.5 rounded-3xl p-6">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/50 px-3.5 py-1.5 text-xs font-medium text-[#E9E4DB]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
