"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { GlassButton } from "@/components/liquid-glass";
import {
  DissolveInput,
  ShimmerText,
  SuccessCheck,
} from "./motion/primitives";
import { useToast } from "./motion/toast-provider";

const FORM_ENDPOINT = "https://formspree.io/f/xrezwejn";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [shakeCount, setShakeCount] = useState({
    name: 0,
    email: 0,
    message: 0,
  });

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Trigger shake on textarea when message validation fails
  useEffect(() => {
    if (shakeCount.message <= 0) return;
    const el = textareaRef.current;
    if (!el) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
    const timer = window.setTimeout(() => {
      el.classList.remove("is-shaking");
    }, 310);
    return () => window.clearTimeout(timer);
  }, [shakeCount.message]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    const nextShake = { ...shakeCount };

    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
      nextShake.name += 1;
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
      nextShake.email += 1;
    }
    if (!message.trim() || message.trim().length < 6) {
      nextErrors.message = "Please add a short note before sending.";
      nextShake.message += 1;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setShakeCount(nextShake);
      return;
    }

    setFieldErrors({});
    setStatus("loading");

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("message", message.trim());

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
        setName("");
        setEmail("");
        setMessage("");
        showToast({
          title: "Message sent",
          description: "Thanks for reaching out — I'll reply soon.",
        });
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
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Name <span className="text-[#E2D8C7]">*</span>
        </label>
        <DissolveInput
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(val) => {
            setName(val);
            if (fieldErrors.name) {
              setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          placeholder="Your name"
          disabled={status === "loading"}
          error={fieldErrors.name}
          shakeNonce={shakeCount.name}
          required
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Email <span className="text-[#E2D8C7]">*</span>
        </label>
        <DissolveInput
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(val) => {
            setEmail(val);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
          placeholder="you@company.com"
          disabled={status === "loading"}
          error={fieldErrors.email}
          shakeNonce={shakeCount.email}
          required
        />
      </div>

      <div className={`t-input-wrap ${fieldErrors.message ? "is-error" : ""}`}>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
        >
          Message <span className="text-[#E2D8C7]">*</span>
        </label>
        <textarea
          ref={textareaRef}
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) {
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          disabled={status === "loading"}
          className={`t-input mt-2 block w-full rounded-2xl border border-[#E2D8C7]/18 bg-[#1C212D]/75 px-4 py-3 text-sm text-[#F4F0E8] placeholder-[#8F94A0] transition-colors focus:border-[#E2D8C7]/55 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
            fieldErrors.message ? "is-error" : ""
          }`}
          placeholder="Interview loop details, speaking inquiry, or collaboration note..."
        />
        <p className="t-error-msg mt-1.5 font-mono text-[11px] text-red-300">
          {fieldErrors.message ?? "\u00A0"}
        </p>
      </div>

      {status === "error" && (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/40 p-4">
          <p className="text-sm text-red-200">{errorMessage}</p>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-center gap-3 rounded-2xl border border-[#E2D8C7]/35 bg-[#E2D8C7]/10 p-4">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#E2D8C7]/30 bg-[#E2D8C7]/15 text-[#E2D8C7]">
            <SuccessCheck active className="size-4" />
          </span>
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
          {status === "loading" ? (
            <ShimmerText
              text="Sending message..."
              className="[--shimmer-base:#3A404E] [--shimmer-highlight:#222836]"
            />
          ) : (
            "Send Message"
          )}
        </GlassButton>
      </div>
    </form>
  );
}
