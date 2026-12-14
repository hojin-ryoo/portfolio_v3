import Link from "next/link";
import ContactForm from "../components/contact-form";
import { GlassCard } from "@/components/liquid-glass";
import { MOON_CARD_OPTICS, PROFILE } from "@/lib/profile";
import { LearnMoreChevron, RevealText } from "../components/motion/primitives";

export const metadata = {
  title: "Contact | Hojin Ryoo",
  description:
    "Reach out regarding AI engineering roles, interviews, workshops, speaking, or collaborations.",
};

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <RevealText
          immediate
          staggerMs={60}
          className="space-y-3"
          lines={[
            <p
              key="eyebrow"
              className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
            >
              Direct Channels
            </p>,
            <h1
              key="h1"
              className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="moon-text-gradient">Get In Touch</span>
            </h1>,
            <p key="desc" className="text-base leading-relaxed text-[#D2CEC6]">
              Whether you&apos;re coordinating an interview loop, inviting a
              speaker/facilitator, or exploring an AI engineering collaboration,
              send a note below.
            </p>,
          ]}
        />
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="moon-surface rounded-[28px] p-6 sm:p-8 lg:col-span-7">
          <h2 className="mb-6 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
            Send a Message
          </h2>
          <ContactForm />
        </div>

        <div className="space-y-6 lg:col-span-5">
          {/* Direct Appointment Scheduling Card */}
          <GlassCard
            blur={5}
            tint={0.58}
            optics={MOON_CARD_OPTICS}
            className="rounded-[28px] p-6 sm:p-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2D8C7]/85">
              Direct Scheduling
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
              Prefer a live conversation?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
              Pick an open 15-minute slot directly on my Proton Calendar for
              intro calls, interviews, or speaking &amp; workshop inquiries.
            </p>
            <a
              href={PROFILE.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 flex w-full items-center justify-between rounded-2xl bg-[#E2D8C7] px-4 py-3.5 font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#222836] shadow-[0_12px_28px_rgba(226,216,199,0.2)] transition-all hover:bg-[#F4F0E8]"
            >
              <span>Book a 15-min call</span>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#222836]/80">
                <span>Proton Calendar</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </span>
            </a>
          </GlassCard>

          <GlassCard
            blur={5}
            tint={0.58}
            optics={MOON_CARD_OPTICS}
            className="rounded-[28px] p-6 sm:p-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
              Verified Profiles
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
              Connect Elsewhere
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#E2D8C7]/14 bg-[#222836]/55 px-4 py-3 transition-colors hover:border-[#E2D8C7]/35"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 font-medium text-[#F4F0E8]">
                    linkedin.com/in/hojinryoo
                  </p>
                </div>
                <span className="text-[#E2D8C7]">↗</span>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#E2D8C7]/14 bg-[#222836]/55 px-4 py-3 transition-colors hover:border-[#E2D8C7]/35"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                    GitHub
                  </p>
                  <p className="mt-0.5 font-medium text-[#F4F0E8]">
                    github.com/hojin-ryoo
                  </p>
                </div>
                <span className="text-[#E2D8C7]">↗</span>
              </a>

              <a
                href={PROFILE.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#E2D8C7]/14 bg-[#222836]/55 px-4 py-3 transition-colors hover:border-[#E2D8C7]/35"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                    X (Twitter)
                  </p>
                  <p className="mt-0.5 font-medium text-[#F4F0E8]">
                    x.com/hojinryoo
                  </p>
                </div>
                <span className="text-[#E2D8C7]">↗</span>
              </a>
            </div>

            <div className="mt-6 border-t border-[#E2D8C7]/14 pt-4">
              <Link
                href="/press"
                className="t-learn text-xs font-medium text-[#E2D8C7] transition-colors hover:text-white"
              >
                <span>Need bios or press assets? Open Press Kit</span>
                <LearnMoreChevron />
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
