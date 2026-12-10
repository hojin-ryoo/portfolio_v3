import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass";

export default function GlobalNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="moon-surface rounded-[32px] p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#F4F0E8] sm:text-4xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-3 text-sm text-[#C2BEB6] sm:text-base">
          Return to the Personal Hub or jump directly into the Press Kit &amp; Dossier.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <GlassButton
            asChild
            material="tinted"
            size="md"
            className="bg-[#E2D8C7] text-[#222836]"
          >
            <Link href="/">Go to Hub</Link>
          </GlassButton>
          <GlassButton
            asChild
            material="clear"
            size="md"
            tint={0.45}
            className="border border-[#E2D8C7]/25 bg-[#222836]/55 text-[#F4F0E8]"
          >
            <Link href="/press">Open Press Kit</Link>
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
