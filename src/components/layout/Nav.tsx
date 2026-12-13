"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import {
  navItems,
  navItemForPath,
  sectionIds,
  sectionToNavItem,
  type NavItem,
  type NavItemId,
  type SectionId,
} from "@/content/navigation";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";
import { localeFromPath, localePath, sectionPath, stripLocale, type Locale } from "@/lib/i18n";

const SECTION_ORDER = Object.values(sectionIds) as SectionId[];

/** Fraction of the viewport height used as the "reading line" for active-section detection. */
const READING_LINE = 0.4;

function hrefFor(item: NavItem, isHome: boolean, locale: Locale): string {
  if (item.href) return localePath(locale, item.href);
  if (item.section === "home") return isHome ? "#home" : localePath(locale, "/");
  return isHome ? `#${item.section}` : sectionPath(locale, item.section!);
}

/** Hash links on the homepage stay plain <a> so native smooth scrolling is used. */
function NavLink({
  item,
  isHome,
  locale,
  className,
  onClick,
  children,
  current,
}: {
  item: NavItem;
  isHome: boolean;
  locale: Locale;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
  current: boolean;
}) {
  const href = hrefFor(item, isHome, locale);
  const ariaCurrent = current ? (item.href ? "page" : "location") : undefined;
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} onClick={onClick} aria-current={ariaCurrent}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const isHome = stripLocale(pathname) === "/";
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Scrolled state + active section (homepage only), rAF-throttled.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 40);
      if (!isHome) return;
      const line = window.innerHeight * READING_LINE;
      let current: SectionId = "home";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = SECTION_ORDER[SECTION_ORDER.length - 1];
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  const activeItem: NavItemId | null = isHome ? sectionToNavItem[activeSection] : navItemForPath(stripLocale(pathname));

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => dialogRef.current?.close();

  // Restore page scrolling whenever the dialog closes (link click, ✕ button or Esc).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Close the mobile menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && dialogRef.current?.open && closeMenu();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const homeHref = isHome ? "#home" : localePath(locale, "/");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="container-x pointer-events-auto flex h-[var(--nav-height)] items-center justify-between gap-6">
        {/* Monogram */}
        {isHome ? (
          <a href={homeHref} className="group flex items-center gap-3">
            <Monogram />
          </a>
        ) : (
          <Link href={homeHref} className="group flex items-center gap-3">
            <Monogram />
          </Link>
        )}

        {/* Desktop capsule */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul
            className={`flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-500 ${
              scrolled ? "border-fg/12 bg-surface/80" : "border-fg/8 bg-surface/35"
            }`}
          >
            {navItems.map((item) => {
              const current = activeItem === item.id;
              return (
                <li key={item.id} className="relative">
                  {current && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-lavender shadow-[0_0_18px_rgba(155,109,255,0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <NavLink
                    item={item}
                    isHome={isHome}
                    locale={locale}
                    current={current}
                    className={`relative block rounded-full px-5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                      current ? "text-bg" : "text-fg/85 hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle scrolled={scrolled} />
          <LanguageSwitch pathname={pathname} locale={locale} scrolled={scrolled} />

          {/* Mobile menu button */}
          <button
          type="button"
          onClick={openMenu}
          className={`flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] backdrop-blur-md transition-colors md:hidden ${
            scrolled ? "border-fg/12 bg-surface/80" : "border-fg/8 bg-surface/35"
          }`}
          aria-haspopup="dialog"
        >
          Menu
          <Menu aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile menu (native modal dialog: focus trap + Esc for free) */}
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="pointer-events-auto fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-bg/95 text-fg backdrop-blur-xl backdrop:bg-transparent open:flex open:flex-col"
      >
        <div className="container-x flex h-[var(--nav-height)] shrink-0 items-center justify-between">
          <span className="label">Menu</span>
          <button
            type="button"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em]"
          >
            Close
            <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Primary mobile" className="container-x flex flex-1 flex-col justify-center">
          <ul className="flex flex-col gap-2">
            {navItems.map((item, i) => {
              const current = activeItem === item.id;
              return (
                <li key={item.id}>
                  <NavLink
                    item={item}
                    isHome={isHome}
                    locale={locale}
                    current={current}
                    onClick={closeMenu}
                    className={`display flex items-baseline gap-4 py-1 text-[clamp(3.5rem,16vw,6rem)] transition-colors ${
                      current ? "text-lavender" : "text-fg hover:text-lavender"
                    }`}
                  >
                    <span className="font-mono text-xs tracking-[0.16em] text-muted">0{i + 1}</span>
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="container-x flex shrink-0 justify-between py-8">
          <span className="label">{profile.location}</span>
          <a href={`mailto:${profile.email}`} className="label text-fg hover:text-lavender">
            Email
          </a>
        </div>
      </dialog>
    </header>
  );
}

/**
 * EN / TH switch. Links to the same page in the other language (English at "/", Thai under "/th").
 * The current language is marked with aria-current and a filled pill, not colour alone.
 */
function LanguageSwitch({ pathname, locale, scrolled }: { pathname: string; locale: Locale; scrolled: boolean }) {
  const path = stripLocale(pathname);
  const options: { id: Locale; label: string; name: string }[] = [
    { id: "en", label: "EN", name: "English" },
    { id: "th", label: "TH", name: "ภาษาไทย" },
  ];
  return (
    <nav
      aria-label="Language"
      className={`flex items-center rounded-full border p-1 backdrop-blur-md transition-colors duration-500 ${
        scrolled ? "border-fg/12 bg-surface/80" : "border-fg/8 bg-surface/35"
      }`}
    >
      {options.map((o) => {
        const current = o.id === locale;
        return (
          <Link
            key={o.id}
            href={localePath(o.id, path)}
            hrefLang={o.id}
            lang={o.id}
            aria-current={current ? "true" : undefined}
            className={`rounded-full px-2.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.12em] transition-colors ${
              current ? "bg-fg text-bg" : "text-fg/70 hover:text-fg"
            }`}
          >
            {o.label}
            <span className="sr-only"> {o.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function Monogram() {
  return (
    <>
      <span aria-hidden="true" className="display flex size-10 items-center justify-center rounded-full border border-fg/20 bg-surface/60 text-lg leading-none backdrop-blur-md transition-colors duration-300 group-hover:border-violet group-hover:text-lavender">
        {profile.monogram}
      </span>
      <span className="label sr-only text-fg sm:not-sr-only">
        {profile.firstName} <span className="text-muted">{profile.lastName.charAt(0)}.</span>
        <span className="sr-only"> — home</span>
      </span>
    </>
  );
}
