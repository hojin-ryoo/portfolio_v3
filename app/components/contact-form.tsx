"use client";

import { useState, FormEvent } from "react";
import { GlassButton } from "@/components/liquid-glass";

const FORM_ENDPOINT = "https://formspree.io/f/xrezwejn";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        const data = await response.json();
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Name <span className="text-[#E2D8C7]">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          disabled={status === "loading"}
          className="mt-2 block w-full rounded-2xl border border-[#E2D8C7]/18 bg-[#1C212D]/75 px-4 py-3 text-sm text-[#F4F0E8] placeholder-[#8F94A0] transition-colors focus:border-[#E2D8C7]/55 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Your name"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Email <span className="text-[#E2D8C7]">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          disabled={status === "loading"}
          className="mt-2 block w-full rounded-2xl border border-[#E2D8C7]/18 bg-[#1C212D]/75 px-4 py-3 text-sm text-[#F4F0E8] placeholder-[#8F94A0] transition-colors focus:border-[#E2D8C7]/55 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Message <span className="text-[#E2D8C7]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={status === "loading"}
          className="mt-2 block w-full rounded-2xl border border-[#E2D8C7]/18 bg-[#1C212D]/75 px-4 py-3 text-sm text-[#F4F0E8] placeholder-[#8F94A0] transition-colors focus:border-[#E2D8C7]/55 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Interview loop details, speaking inquiry, or collaboration note..."
        />
      </div>

      {status === "error" && (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/40 p-4">
          <p className="text-sm text-red-200">{errorMessage}</p>
        </div>
      )}

      {status === "success" && (
        <div className="rounded-2xl border border-[#E2D8C7]/35 bg-[#E2D8C7]/10 p-4">
          <p className="text-sm text-[#E2D8C7]">
            Thank you for reaching out! I&apos;ll get back to you as soon as possible.
          </p>
        </div>
      )}

      <div className="pt-1">
        <GlassButton
          type="submit"
          material="tinted"
          size="lg"
          disabled={status === "loading"}
          className="w-full bg-[#E2D8C7] text-[#222836]"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </GlassButton>
      </div>
    </form>
  );
}
