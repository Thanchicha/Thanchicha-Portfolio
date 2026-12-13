"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { RoleFilter } from "@/lib/types";

export interface RoleTab {
  id: RoleFilter;
  label: string;
  count: number;
}

interface RoleTabsProps {
  tabs: RoleTab[];
  active: RoleFilter;
  onChange: (id: RoleFilter) => void;
  panelId: string;
}

export const tabId = (id: RoleFilter) => `skills-tab-${id}`;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Large typographic role tabs (WAI-ARIA tabs pattern, automatic activation).
 * ←/→ move between tabs, Home/End jump to the ends. On narrow screens the
 * strip scrolls horizontally and keeps the active tab in view.
 */
export function RoleTabs({ tabs, active, onChange, panelId }: RoleTabsProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<RoleFilter, HTMLButtonElement>());
  const reduceMotion = useReducedMotion();

  // Keep the active tab visible inside the horizontal strip (mobile).
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current.get(active);
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    const left = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }, [active, reduceMotion]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    const id = tabs[next].id;
    onChange(id);
    tabRefs.current.get(id)?.focus();
  };

  return (
    <div
      ref={stripRef}
      className="relative -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div
        role="tablist"
        aria-label="Filter skills by role"
        onKeyDown={onKeyDown}
        className="flex w-max min-w-full gap-7 border-b border-line md:gap-8 xl:gap-10"
      >
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) tabRefs.current.set(tab.id, el);
                else tabRefs.current.delete(tab.id);
              }}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={`display relative flex shrink-0 items-start gap-1.5 pt-1 pb-4 text-[clamp(1.5rem,2.15vw,2.35rem)] leading-none whitespace-nowrap transition-colors duration-300 ${
                selected ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {tab.label}
              <span aria-hidden="true" className={`font-mono text-[0.6875rem] tracking-[0.1em] ${selected ? "text-lavender" : "text-muted/70"}`}>
                {pad(tab.count)}
              </span>
              <span className="sr-only">, {tab.count} skills</span>
              {selected && (
                <motion.span
                  layoutId="role-tab-indicator"
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-violet shadow-[0_0_12px_rgba(155,109,255,0.8)]"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
