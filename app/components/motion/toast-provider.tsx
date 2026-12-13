"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SuccessCheck } from "./primitives";

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: "success" | "info";
  duration?: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  dismissToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: () => {},
      dismissToast: () => {},
    };
  }
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastOptions | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [checkRunId, setCheckRunId] = useState(0);
  const timerRef = useRef<number | null>(null);

  const dismissToast = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsOpen(false);
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setToast(options);
    setCheckRunId((prev) => prev + 1);
    setIsOpen(true);

    const hold = options.duration ?? 2800;
    timerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      timerRef.current = null;
    }, hold);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}

      {/* Global Moon Haze Toast Portal (transitions.dev `toast` + `success-check`) */}
      <div
        aria-live="polite"
        aria-atomic="true"
        data-glass-skip=""
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[70] flex justify-center sm:inset-x-auto sm:left-6 sm:justify-start"
      >
        <div
          role="status"
          className={`t-toast ${isOpen ? "is-open" : ""} flex max-w-sm items-center gap-3 rounded-2xl border border-[#E2D8C7]/24 bg-[#181D28]/92 px-4 py-3 text-left shadow-[0_20px_50px_rgba(8,10,16,0.7)] backdrop-blur-xl`}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#E2D8C7]/28 bg-[#E2D8C7]/12 text-[#E2D8C7]">
            <SuccessCheck
              key={checkRunId}
              active={isOpen}
              className="size-4"
            />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#F4F0E8]">
              {toast?.title ?? "Action completed"}
            </p>
            {toast?.description && (
              <p className="mt-0.5 truncate font-mono text-[11px] text-[#C2BEB6]">
                {toast.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-1 rounded-lg p-1 text-[#A19E99] transition-colors hover:bg-white/5 hover:text-[#F4F0E8]"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-3.5">
              <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </ToastContext.Provider>
  );
}
