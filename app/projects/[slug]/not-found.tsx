import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="moon-surface rounded-[32px] p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
          404 · Projects
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#F4F0E8] sm:text-4xl">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#C2BEB6] sm:text-base">
          The project you&apos;re looking for doesn&apos;t exist or has been archived.
        </p>
        <div className="mt-8 flex justify-center">
          <GlassButton
            asChild
            material="tinted"
            size="md"
            className="bg-[#E2D8C7] text-[#222836]"
          >
            <Link href="/projects">Back to Projects</Link>
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
