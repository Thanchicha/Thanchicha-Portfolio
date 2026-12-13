"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";

type Status = "idle" | "copied" | "error";

const messages: Record<Exclude<Status, "idle">, string> = {
  copied: "Email copied to clipboard",
  error: "Couldn't copy. Please select the address instead.",
};

/** Fallback for browsers/contexts without the async Clipboard API. */
function legacyCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

/**
 * Copies the email address and confirms with a toast.
 * The confirmation is announced through a persistent polite live region.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      ok = legacyCopy(email);
    }
    setStatus(ok ? "copied" : "error");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), ok ? 2200 : 4000);
  };

  const copied = status === "copied";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
          copied ? "border-violet bg-purple/20 text-lavender" : "border-fg/20 text-fg hover:border-violet hover:text-lavender"
        }`}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" strokeWidth={1.5} />
        ) : (
          <Copy aria-hidden="true" className="size-4" strokeWidth={1.5} />
        )}
        {copied ? "Copied" : "Copy email"}
      </button>

      {/* Screen-reader announcement (always mounted so changes are read). */}
      <p role="status" aria-live="polite" className="sr-only">
        {status === "idle" ? "" : messages[status]}
      </p>

      {/* Visual toast */}
      <AnimatePresence>
        {status !== "idle" && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-[60] w-max max-w-[calc(100vw-2.5rem)] -translate-x-1/2"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-fg/12 bg-surface/90 px-5 py-3 sm:rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-md">
              <span
                className={`size-1.5 shrink-0 rounded-full ${status === "copied" ? "bg-violet shadow-[0_0_8px_rgba(155,109,255,0.9)]" : "bg-fg/60"}`}
              />
              <span className="text-sm text-fg">{messages[status]}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
