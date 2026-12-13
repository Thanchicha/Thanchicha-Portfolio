"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { site } from "@/content/site";

export type Theme = "dark" | "light";
export const THEME_KEY = "theme";

/*
 * The theme lives on <html data-theme>. The inline script in layout.tsx sets it before paint
 * (saved choice, default dark), so this component only reads and flips it.
 */
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      theme === "light" ? site.themeColorLight : site.themeColor,
    );
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the choice just isn't remembered */
  }
  listeners.forEach((l) => l());
}

export function ThemeToggle({ scrolled }: { scrolled: boolean }) {
  // Server render assumes dark; the real value is read right after hydration.
  const theme = useSyncExternalStore(
    subscribe,
    getTheme,
    () => "dark" as Theme,
  );
  const next: Theme = theme === "light" ? "dark" : "light";
  const Icon = theme === "light" ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={
        next === "light" ? "Switch to light theme" : "Switch to dark theme"
      }
      title={next === "light" ? "Light theme" : "Dark theme"}
      className={`flex size-10 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-500 hover:text-lavender ${
        scrolled ? "border-fg/12 bg-surface/80" : "border-fg/8 bg-surface/35"
      }`}
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />
    </button>
  );
}

/** Runs in <head> before first paint so the page never flashes the wrong theme. */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="${site.themeColorLight}"}}catch(e){}`;
