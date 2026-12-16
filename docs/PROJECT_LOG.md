# Project log — Thanchicha Hempichit Portfolio (full history, moved out of CLAUDE.md on 2026-12-13)

> Read only the section you need (grep it). The short rules live in CLAUDE.md.

Personal portfolio for **THANCHICHA HEMPICHIT** — Digital Service Innovation student, KMUTT.
Positioning: **Business × Technology Innovator** (BA / SA / Product Development / Data Analyst).
NOT positioned as a programmer.

- Full creative brief (source of truth): [docs/MASTER_PROMPT.md](docs/MASTER_PROMPT.md)
- Visual references: [docs/references/](docs/references/)
- Status / progress: the **Build Plan** checklist at the bottom of this file — tick boxes as phases finish.

If this file and the brief disagree, the brief wins. If the owner says something different in chat, the owner wins — then update this file.

---

## 1. Non-negotiable rules

### Content accuracy (most important — this site is used for job applications)
- **Never invent** achievements, metrics, revenue, users, clients, testimonials, dates, links or responsibilities.
- Only use facts from `docs/MASTER_PROMPT.md` or facts the owner gives in chat. Anything else → leave a `TODO(owner)` and render a tasteful "coming soon" state, never filler text that reads as real.
- Cosaki: a startup *concept/exploration*. Never imply it is live, launched, or commercially successful.
- SmartProcure: official title is **Software Developer Intern** — show it as the title, but describe the actual work (needs, requirements, info structure, workflow mapping, prototypes, testing, documentation). Never imply full-stack engineering experience.
- Smart Adviser: only "AXTRA MILE Hackathon — Top 10 / 113 teams" is verified. Nothing else until the owner provides it.
- Skills: **no** progress bars, percentages, stars or levels. A skill links to a project **only** if the owner confirmed it was used there (see §5).
- Social links: do not invent LinkedIn / GitHub URLs. Hide the link (or show disabled "coming soon") until real URLs exist.
- Portrait: **never** generate or use an AI face / stock person as the owner. Use the designed placeholder until the real photo arrives.
- Lorem ipsum is forbidden in committed code.

### Homepage scope
Exactly five sections, in this order — nothing else on `/`:
1. Hero → 2. Education → 3. Selected Projects → 4. Skills / Toolkit → 5. Contact (+ minimal footer)

No "core values", "how I work", timelines, roadmaps, quotes, long about paragraphs. Extra depth goes to `/work`, `/work/[slug]`, `/about`.

### No dead UI
Every element that looks clickable must do something. No placeholder buttons that go nowhere.

---

## 2. Tech stack (decided)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript**, static export (`output: 'export'`) | Real routes for case studies, SEO metadata per page, deploys anywhere as static files |
| Styling | **Tailwind CSS** + CSS variables for tokens | Fast iteration, design tokens in one place |
| Motion | **motion** (Framer Motion) | Layout animations for skill filtering, `useReducedMotion` |
| Carousel | **Embla Carousel** | Small, drag/touch/keyboard friendly, no styling opinions |
| Fonts | `next/font/google` (self-hosted at build) | No layout shift, no runtime requests |
| Icons | `lucide-react` (only where needed) | Lightweight, consistent stroke |
| 3D-ish visuals | CSS gradients, blur, SVG (orbits, grids, outline shapes) — **no three.js** | Performance budget; "3D-inspired", not real 3D |
| Deploy | Vercel (or any static host) | Static export |

Installed versions: Next **16.5** (Turbopack), React 19.3, Tailwind **v4.3**, motion 14, embla-carousel-react 8, lucide-react 1.x.

**Next 16 / Tailwind v4 specifics (read before coding):**
- Next 16 differs from older training data. Read the relevant guide in `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`, which `next dev` regenerates — leave it).
- `cacheComponents` and `partialPrefetching` are **off** — not supported with `output: 'export'`.
- No `tailwind.config.*`: tokens live in `src/app/globals.css` under `@theme inline` → utilities like `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-lavender`, `border-line`, `font-display`, `font-mono`, `font-serif`. Helper classes: `.label`, `.display`, `.text-outline`.
- Layout props use the global `LayoutProps<"/">` type.
- Build prints a harmless warning about a stray `package-lock.json` in the user's home folder (outside this repo); it is ignored.

Do not add libraries beyond this list without a clear reason (and note it here). No smooth-scroll hijacking libs (Lenis etc.) — native `scroll-behavior: smooth`, disabled under reduced motion.

### Commands (once scaffolded)
```
npm run dev      # local dev server (http://localhost:3000)
npm run build    # production build + static export to /out (postbuild: scripts/flatten-segment-files.mjs)
npm run lint     # eslint
```

### Environment notes
- Project lives in **OneDrive** under a Thai-named folder (`เอกสาร`). Watch for: OneDrive syncing `node_modules`/`.next` (slow, file locks) and tools choking on non-ASCII paths. If builds behave strangely, check this first; consider pausing OneDrive sync for this folder.
- Not a git repo yet → `git init` in Phase 0. Commit only when the owner asks.

---

## 3. Project structure (target)

```
src/
  app/
    layout.tsx              # fonts, metadata defaults, <Nav/>, grain overlay, skip link
    page.tsx                # Home: Hero, Education, Projects, Skills, Contact
    work/page.tsx           # All projects + category filter
    work/[slug]/page.tsx    # Case study (generateStaticParams from content)
    about/page.tsx          # Short professional intro (optional content)
    not-found.tsx
    globals.css             # tokens, base styles, focus styles, reduced-motion
  components/
    layout/   Nav, MobileMenu, Footer, GrainOverlay, SectionHeader
    hero/     Hero, Portrait, RotatingBadge, OrbitLines
    education/Education
    projects/ ProjectCarousel, ProjectCard (variants: feature | split | compact), ProjectTags
    skills/   SkillExplorer, RoleTabs, SkillCategoryGroup, SkillChip, SkillDetailPanel
    contact/  Contact
    case-study/ CaseStudyHero, CaseStudySection, MetaGrid, ComingSoon
    ui/       Button, Tag, Reveal (scroll reveal wrapper), GlowOrb, OutlineShape
  content/                  # ALL editable copy lives here — components never hardcode copy
    profile.ts              # name, tagline, intro, roles, location, email, socials
    education.ts
    projects.ts
    skills.ts               # skills, categories, roles
  lib/
    types.ts                # Project, Skill, Role, Category types
    skills.ts               # filtering/grouping helpers (pure functions)
public/
  images/portrait/          # real portrait goes here (portrait.jpg) — placeholder until then
  images/projects/<slug>/   # thumbnails, screenshots, diagrams
docs/
  MASTER_PROMPT.md
  references/
```

Rule: **copy lives in `src/content/*`**, so the owner can edit text without touching components.

---

## 4. Design system

### Color tokens (CSS variables in `globals.css`, exposed to Tailwind)
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#09090D` | page background |
| `--surface` | `#14131B` | panels, cards |
| `--purple` | `#7544D8` | primary accent, active states |
| `--violet` | `#9B6DFF` | glows, highlights, focus ring |
| `--lavender` | `#C8B5FF` | small accent text, labels on dark |
| `--fg` | `#F5F2FA` | primary text |
| `--muted` | `#A5A0B0` | secondary text, metadata |
| `--line` | `rgba(245,242,250,0.08)` | hairline dividers, column guides |

Purple is an **accent**, not a fill. Most of each viewport should be near-black. Check contrast: body text ≥ 4.5:1 (muted gray on `--bg` passes; do not put muted gray on purple).

### Typography
- **Display**: `Anton` (condensed, heavy) — name, section titles, oversized numbers. Uppercase, tight leading (0.85–0.9), fluid sizes with `clamp()`.
- **Body / UI**: `Inter` — paragraphs, buttons, chips.
- **Metadata / labels**: `JetBrains Mono` — tiny uppercase labels (`01 — EDUCATION`, `BANGKOK, TH`), letter-spacing 0.12em+.
- **Editorial accent (sparingly)**: `Instrument Serif` italic — one or two words per page max (e.g. "*portfolio*", "*case study*").
- Hero name: ~`clamp(4rem, 14vw, 13rem)`. Body ≥ 16px. Labels 11–12px (never below 11px).

### Graphic language (what we take from each reference)
| Reference | Take | Leave behind |
|---|---|---|
| `01-cyber-of-x` | Name layered **behind and in front of** the portrait (depth); thin vertical side rail with socials + "scroll"; corner metadata; glass stats strip | Neon pink, gamer HUD clutter, lorem ipsum |
| `02-creative-developer` | Condensed giant type (one line purple-gradient, one line white); **rotating circular text badge**; numbered labels `01–04`; arch-shaped portrait crop in contact | Too many sections; equal-weight card grids |
| `03-raze` | **Visible column guide lines** across the page; floating **capsule nav**; purple light bloom from behind subject; large drop-cap letter | Typos, low-contrast tiny text |
| `04-dracarys` | **Outlined giant letters** in background; vertical text; outline asterisk/× shapes; one glass panel | Duotone over-processing, visual noise |

Recurring motifs (use consistently, not randomly):
- ~~12-col grid with 3–4 faint vertical guide lines~~ — **removed site-wide by the owner (2026-12-13)**; `ColumnGuides` deleted from `Atmosphere.tsx`/`layout.tsx`. Do not add background guide lines back. Hairline borders that belong to content (Education facts, lists) stay.
- Oversized outlined section numbers (`01`…`05`) as background layer.
- Soft violet glow orbs (blurred radial gradients) — max 1–2 per viewport.
- Orbital SVG lines around the portrait / badge.
- Global film-grain overlay (SVG noise, ~4–6% opacity, `pointer-events: none`).
- Glass panels: `backdrop-filter: blur` + 1px `--line` border, used sparingly (nav, skill detail panel).
- Corners: mostly sharp or small radius; capsules only for nav and chips. Avoid "rounded card everywhere".

### Motion rules
- Library: `motion`. Every animated component checks `useReducedMotion()` → no transforms, opacity only or none.
- Entrance: fade + 24–40px slide-up, 0.6–0.9s, ease `[0.22, 1, 0.36, 1]`, stagger 0.06–0.1s.
- Hero load sequence ≤ 1.2s total; content is readable immediately (no blocking intro/preloader).
- Ambient loops (badge rotation, orb drift) slow (20s+), subtle, paused under reduced motion.
- No scroll-jacking, no heavy parallax, no flashing.

### Accessibility checklist (apply everywhere)
- Semantic landmarks: `header/nav/main/section/footer`, one `h1` per page, ordered headings.
- Skip-to-content link. Visible focus ring (violet, 2px offset) on all interactive elements.
- Role tabs = proper `role="tablist"` / `tab` / `tabpanel` with arrow-key support.
- Carousel: prev/next buttons with `aria-label`, keyboard arrows, slide count "02 / 08", works without drag.
- Skill detail panel: focus moves into it when opened, `Esc` closes, focus returns to the chip.
- Don't rely on color or hover alone (active tab also gets underline/marker; hover info also on focus/tap).
- `alt` text on all images; decorative graphics `aria-hidden`.

### Responsive
Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`).
Recompose, don't shrink:
- Hero mobile: name stacked over portrait, portrait full-width with crop, labels as a wrap row, rotating badge smaller and repositioned.
- Column guides hidden < `lg`.
- Carousel: one card + peek of next on mobile, swipe.
- Role tabs: horizontal scroll strip (snap) on mobile, or select-like sheet; skill detail opens as bottom sheet on mobile, side panel on desktop.
- Test at 360, 390, 768, 1024, 1440, 1920. No horizontal overflow at any width.

---

## 5. Content model

### Types — source of truth is [src/lib/types.ts](src/lib/types.ts)
Key points (read the file for full shapes):
- `Profile`, `Education` — single objects in `src/content/profile.ts`, `education.ts`.
- `Project` — `slug: ProjectSlug` (a closed union, so a skill can't link to a project that doesn't exist), `tier` 1/2/3, optional `kind` (`Startup | Internship | Hackathon | Academic`, drives the `/work` filter; undefined → "Other"), optional `role` / `summary` / `period` / `thumbnail` (undefined → UI shows "coming soon", never filler), `stats` (verified numbers only), `statusNote` (honest status, e.g. Cosaki "not a live platform"), `caseStudy: CaseStudySection[]` in display order (`{ id, title, body?, items? }`; empty array → "case study in progress").
- `Skill` — `categories: [primary, ...secondary]`, `roles: RoleId[]` (empty → only under "All Skills"), `projects: ProjectSlug[]` (brief-stated / owner-confirmed only). There is no "hidden/unconfirmed" flag: to drop a skill, delete it from `content/skills.ts`.
- `Role` has a one-line `blurb` per tab (draft, needs owner review).
- Markers in content files: `TODO(owner)` = missing fact; `DRAFT(owner-review)` = text Claude wrote that the owner must approve.

### Skill rendering logic — helpers in [src/lib/skills.ts](src/lib/skills.ts)
- `skillGroupsForRole(skills, categories, role)` = filter by role, then group by **primary** category → only non-empty categories, in order `01…06`. Also `secondaryCategories(skill, categories)` for the detail panel.
- Role tabs map exactly to the brief's lists: BA 9 · DA 8 · Product 10 · SA 10 skills; All = 45.
- A skill appears **once** per view (no duplicates). Secondary categories appear as small tags inside its detail panel.
- "Tools & Technology" holds concrete tools (Figma, Excel, Power BI, SQL/MySQL, Draw.io, Postman, JavaScript, React); where a tool also fits another category, its *primary* is Tools and the other is secondary.

### Skill → project links (only what the brief states; everything else needs owner confirmation)
| Skill | Linked projects (from brief) |
|---|---|
| Requirement Definition | Cosaki, SmartProcure |
| User Research | Cosaki (user interviews), SmartProcure (researching user requirements) |
| User Interviews | Cosaki |
| Problem Discovery | Cosaki |
| Business Model Exploration | Cosaki |
| Product Strategy | Cosaki (brief: "product direction", category "Product Strategy") |
| Workflow Mapping | Cosaki (workflow design), SmartProcure (mapping workflows) |
| Team Collaboration | Cosaki (coordination with dev team) |
| Prototyping | SmartProcure |
| Testing | SmartProcure |
| Documentation | SmartProcure |

Not linked yet (plausible but not stated — ask owner): System Workflow (Cosaki/SmartProcure?), Wireframing (SmartProcure "structuring website information"?).

All other skills: render with **no project links** until the owner confirms. Tools (Excel, Power BI, SQL, Postman, JS, React, Draw.io, Figma, Agile, Financial Modeling, KPI Analysis…) especially need confirmation of *where* they were used.

---

## 6. Section specs (homepage)

### 01 — Hero (`#home`)
- Layout (desktop): left vertical rail (socials + "SCROLL" indicator), giant name in two lines `THANCHICHA` / `HEMPICHIT` (Anton; line 1 lavender→violet gradient, line 2 soft white), portrait right-of-center **overlapping** the name (portrait sits between the two type layers for depth), violet light bloom behind portrait, orbit lines.
- Statement: `BUSINESS CURIOSITY. / TECHNOLOGICAL PERSPECTIVE.` (medium size, below/beside name).
- Supporting: "Connecting Business, People, Data & Technology."
- Intro (one short paragraph, from brief, verbatim).
- Role labels: `Business Analyst` · `Data Analyst` · `Product Development` (owner changed System Analyst → Data Analyst on 2026-12-13).
- Metadata corners: `BANGKOK, THAILAND` · `DIGITAL SERVICE INNOVATION` · `KMUTT`.
- Rotating circular badge: "BUSINESS × TECHNOLOGY × DATA × PRODUCT ×" around a "TH" monogram.
- CTA: `EXPLORE MY WORK →` → smooth-scroll to `#projects`.
- Portrait placeholder: dark gradient frame + orbit lines + mono label "PORTRAIT — COMING SOON"; component accepts `src` and applies a subtle purple duotone/gradient overlay so the real photo blends in.

### 02 — Education (`#education`)
- Compact editorial block, not a card. Big outlined `02` behind.
- Row 1: `KING MONGKUT'S UNIVERSITY OF TECHNOLOGY THONBURI` (display, medium), `(KMUTT)`.
- Meta grid with hairline dividers: SCHOOL — School of Information Technology · DEGREE — Bachelor of Arts, Digital Service Innovation · PERIOD — 2024–2028.
- Highlight: oversized `3.78` + mono `/ 4.00 GPAX`.
- Highlight: `ACADEMIC EXCELLENCE SCHOLARSHIP — 2025–2026` with a small violet marker.
- Must stay visually quieter than Hero and Projects.

### 03 — My Projects and Experience (`#projects`)
- **Renamed by the owner (2026-12-13)** from "Selected Projects": heading `My Projects and Experience`, small label `Projects & Experience` (`SelectedProjects.tsx`). Fits one line at 1440, two lines at 1024 and on phones.
- Section header: `03 — SELECTED PROJECTS` + `VIEW ALL PROJECTS →` (`/work`).
- Embla carousel, drag + buttons + keyboard, progress indicator `01 / 08`, next card peeks to signal more.
- Card variants (not identical):
  - **Tier 1 — Cosaki**: widest card, large visual area, highlight stats row (25 interviews — owner updated from 5 on 2026-12-13 · 7 rental-shop partners · 470+ costume items · Top 5 / 18 SIT Innoventure), role "Co-Founder & Business Lead".
  - **Tier 2 — SmartProcure, Smart Adviser**: split layout (text column + visual), achievement badge for Smart Adviser (Top 10 / 113).
  - **Tier 3 — others**: compact typographic cards (big number + title + one line), fewer visuals.
- Each card: name, category, role, one-sentence summary, tags, thumbnail/placeholder, `VIEW CASE STUDY` (whole card is one link; inner elements not separately focusable).
- **"Where" line (owner, 2026-12-13):** every card shows `project.where` (competition / company / course + year, e.g. "AXTRA MILE Hackathon 2025 · CP AXTRA") in lavender with a kind icon (Rocket startup, Briefcase internship, Trophy hackathon, GraduationCap academic, Flask personal) **directly above the title**, so visitors see where a project happened without opening it. Proper names → English in both languages. The role sits under the title; compact cards also show the achievement as an accent tag.
- Hover: subtle scale (1.02), glow edge, thumbnail shift. Not on touch.

### 04 — Skills / Toolkit (`#skills`)
- Role tabs: `ALL SKILLS` · `BUSINESS ANALYST` · `DATA ANALYST` · `PRODUCT DEVELOPMENT` · `SYSTEM ANALYST` — large, typographic, with animated active indicator (`layoutId`).
- Body: category groups `01 BUSINESS & PRODUCT` … `06 TOOLS & TECHNOLOGY` with typographic skill chips; filtered via `AnimatePresence` + `layout` animations.
- Click skill → detail panel (desktop: sticky side panel; mobile: bottom sheet): name, one-line description, categories, "Applied in" project links (or "Project examples coming soon" if none confirmed), back/close.
- Short role intro line per tab (one sentence, e.g. what that role emphasizes) — optional, owner-approved.
- No bars, no %, no levels.

### 05 — Contact (`#contact`)
- Huge `LET'S CONNECT.` (display, maybe with one outlined word).
- Supporting line from brief (verbatim).
- Email link (`mailto:thanchicha.hemp@gmail.com`) + copy-to-clipboard button with confirmation toast.
- LinkedIn / GitHub — only when real URLs exist in `content/profile.ts`.
- Location: Bangkok, Thailand.
- Optional arch-cropped portrait (same placeholder rules).
- Footer: `© 2026 Thanchicha Hempichit` · back-to-top · tiny mono line.

### Navigation
- Floating translucent **capsule** top-center (desktop), logo/monogram left. Items: `HOME` (`#home`) · `WORK` (`#projects`) · `ABOUT` (`/about`) · `CONTACT` (`#contact`).
- On sub-pages, section links route to `/#section`.
- Active section via `IntersectionObserver`; moving pill indicator.
- Background becomes more opaque after scrolling 40px.
- Mobile: compact capsule with menu button → full-screen overlay menu (focus-trapped, `Esc` closes).
- Add `scroll-margin-top` to sections so the nav never covers headings.

---

## 7. Secondary pages

- **`/work`** — page title + category filter chips (Startup · Internship · Hackathon · Academic …, derived from data) + grid/list of all projects; Cosaki still visually first.
- **`/work/[slug]`** — editorial case study: hero (title, role, org/event, period, tags, achievement) → Problem → Research → Insights → Approach → My contribution → Solution → Outcomes (verified only) → next-project link. Sections with no content are **hidden**, not filled. If a project has almost nothing yet, show a clean "Case study in progress" state with the verified facts only.
- **`/about`** — short, owner-written intro. Until provided: show positioning statement + education summary + links, nothing invented.
- **`not-found`** — on-brand 404 with link home.
- Per-page `metadata` (title template `%s — Thanchicha Hempichit`), Open Graph image (static, branded), `sitemap.xml`, `robots.txt`.

---

## 8. Open questions / content needed from the owner

Track here; remove when resolved.
- [x] Portrait photo — added 2026-12-13 as `public/images/portrait/portrait.webp`, set in `profile.portrait` (used in Hero and Contact). Optional: a second photo for Contact / a studio shot with a darker background.
- [x] LinkedIn + GitHub URLs (owner, 2026-12-13) in `profile.socials`: https://www.linkedin.com/in/thanchicha-hempichit-6bba1233b/ and https://github.com/Thanchicha. They show in the hero rail, the hero icon row bottom-right (round icons next to email; brand SVGs in `components/ui/BrandIcons.tsx` because lucide 1.x has no brand logos), Contact and About. All open in a new tab.
- [ ] Cosaki: period/year, team size, more visuals (workflows, wireframes, pitch slides), confirmed problem/insight statements. **Event photos added 2026-12-13** (SIT Innoventure 2026): `public/images/projects/cosaki/{pitch-slide,booth,pitch-stage,booth-visitors}.webp` — pitch-slide = thumbnail (card + case-study lead), the other 3 = photo set "Event photos" (after the deck). Captions do not say who is who in the photos. The booth poster shows 370+ costumes / 6 shops; owner confirmed (2026-12-13) the site keeps **470+ / 7** — do not change to the poster numbers.
- **Cosaki pitch deck (owner-supplied 2026-12-13, final pitch at SIT Innoventure 2026):** 33 slides (27–33 = backup) rendered from the PDF with the `mupdf` npm package (installed in a scratch folder, not in the project) to `public/images/projects/cosaki/deck/NN.webp` (1600×900, ≈2.5 MB total). Data: `project.deck` (`ProjectDeck`: context, note, slides) — slide titles in `cosakiDeckTitles` (projects.ts) and Thai in `th.ts` `deck.slideTitles`. Shown by `components/case-study/PitchDeck.tsx` (Embla, one slide per view, ←/→, counter + caption, width capped at 72svh×16/9 so slide + controls fit one screen) in a "Pitch deck" section before the gallery. Opens on slide 12 by default (`deck.startSlide`, owner request 2026-12-13); prev/next still reach slides 1–33. The PDF itself (51 MB) is not published. Interviews updated to 25 to match the deck (owner, 2026-12-13). Deck numbers that still differ from the site: 6 shops / 370+ costumes (site keeps 470+ / 7 per owner).
- **Cosaki case study = short version (owner 2026-12-13: too much text for a portfolio, "อ่านง่าย ไม่ต้องลึก"):** 6 sections only — Overview (1 sentence) → Problem (`groups`: Cosplayers 3 numbered points, Rental shops 2) → Research & insight (one paragraph: 25 interviews at 2 events + Facebook complaints; discovery → trust/booking reliability) → Solution (1 sentence + 4 short features) → My role (brief list) → Outcome (Top 5/18 + MVP features built, payments/KYC next). Detail (business model, go-to-market, market sizing, financials) lives only in the pitch deck section — keep it that way. Target for any case study: readable in ~2 minutes; one sentence or ≤5 short bullets per section. `CaseStudySection.groups` = labelled numbered lists side by side (sm+).
- **Cosaki poster + brochures (owner-supplied 2026-12-13):** `public/images/projects/cosaki/print/{poster,brochure-renters,brochure-shops}.webp` (original sizes, ≈0.75 MB total) → photo set "Poster & brochures" (id `print`, `afterDeck`, before Event photos) with the new `layout: "print"`: never cropped, poster left + spreads stacked right (`sm:grid-cols-[0.96fr_1fr]` makes both sides equally tall), each image links to the full-size file in a new tab ("Full size ↗"). Print images need `width`/`height`. The material itself shows a QR/demo URL, a team phone number, a 2.5M THB seed ask and "live MVP demo" — shown as the owner's own artwork; the site copy still says Cosaki is not a live platform.
- **Cosaki field-research photos (owner-supplied 2026-12-13, customer interviews at cosplay events):** 10 photos in `public/images/projects/cosaki/research/NN.webp`, photo set "Field research" (before the pitch deck; the flyer group photo is featured). Alt text describes the scene only, never who is who.
- **Cosaki intro video (owner-supplied 2026-12-13):** `public/videos/cosaki-intro.mp4` (2:44, 960×540 H.264, 18 MB, moov first so it streams). Self-hosted rather than YouTube: no third-party scripts/cookies/ads, no Lighthouse hit, and nothing loads before play (`preload="none"`, poster = deck slide 01). Data: `project.video` (`ProjectVideo`); section "Intro video" right after the case-study sections. No captions file yet. If the owner later uploads it to YouTube, swap to a click-to-load embed (youtube-nocookie) and delete the MP4.
- **Photo sets:** `project.photoSets: PhotoSet[]` (id, title, context, note, images, `afterDeck`) replaced `gallery`. Rendered by `components/case-study/PhotoSetSection.tsx`: with a `tall` image → 2 columns, portrait spans 2 rows; otherwise an even grid: 2 columns on phones, from lg two rows (n/2 columns, 5 for the 10 research photos), width capped at `(100svh-15rem)*cols/1.5` so the whole set fits one screen (owner request 2026-12-13; the earlier featured-photo layout was too big). Case-study order: sections → photo sets → pitch deck → `afterDeck` photo sets → prev/next. Thai notes/alts: `th.ts` `photoSets[id]`.
- Images: `ProjectImage` has optional `position` (object-position for crops) and `tall` (portrait, spans 2 rows in the case-study gallery). Thai alt/captions go in `th.ts` (`thumbnailAlt`, `photoSets`, same order).
- [ ] SmartProcure: ~~internship period~~ (June – August 2026), screenshots/prototypes allowed to show (NDA?), confirmed tasks. **Added 2026-12-13 (owner):** before the internship the owner completed **Innovator Journey**, a 5-day training on the STEAM4INNOVATOR framework by NIA (National Innovation Agency), to prepare for working with the business owner at Pakarang Supply → section "Before the internship" (id `approach`) + photo set "Innovator Journey" (12 photos in `public/images/projects/smartprocure/innovator-journey/`; one duplicate NIA-framed stage photo left out). **Mosaic layout + cover (owner: "จัดเลย์เอาต์ภาพสวยๆ แล้วเอาภาพมาใส่ปก", 2026-12-13):** images with `span` (`feature` 2×2, `wide` 2×1, `tall` 1×2) make `PhotoSetSection` render a dense mosaic (2 cols on phones, 4 from lg, fixed row height); the array order is chosen so the cells pack into full rows — re-check packing if photos are added or reordered. SmartProcure thumbnail = `public/images/projects/smartprocure/cover.webp` (mentor feedback at a team table), shown on the home carousel card, /work and the case-study lead. Training dates not given yet. **Certificate (owner, 2026-12-13):** owner completed the internship programme and received a certificate from NIA → section "Outcome" (one item) + photo set "Certificate ceremony" (4 photos in `public/images/projects/smartprocure/certificate/`, 2×2 even grid, after the Innovator Journey set). Certificate date not stated. **Case study rewritten from the owner's own internship documents (2026-12-13; owner: "เอกสารที่ส่งให้คือสิ่งที่ฉันทำเองทั้งหมด" — user flow, system flowchart + data structure + calculation logic, user manual):** sections Context → Before the internship → Problem (groups Hotels 2 / Pakarang Supply 1) → Solution (body + 4 features) → How it works (plain-language formula + groups Hotel 3 steps / Pakarang Supply 3) → My role (6 items) → Outcome. New section id `how-it-works`. **Kept private on purpose** (documents were delivered to the company): the PDFs themselves, screenshots, demo credentials, exact formulas/example numbers, field names, prices, MOQ values, product names. **She also built the MVP web app herself with AI-assisted coding, no other developer (owner, 2026-12-13)** → My role item "Built and tested the MVP web app myself, with AI-assisted coding". Keep the "AI-assisted" wording; still frame her as BA/SA/product, not a programmer. **From the owner's previous portfolio (owner-supplied text, 2026-12-13; only a few facts taken so the page stays short):** period June – August 2026 (3 months), event NIA Innovator Journey, team of 3 (software development, mechanical engineering, marketing), remote with weekly mentor reviews, new summary line, honest statusNote (internship MVP, not in production, impact not measured), food-waste + demand-visibility problems, Gemini-for-suggestions vs rule-based quantities (human-in-the-loop), deployed MVP, cross-functional data-format alignment, section "What I learned" (id `learnings`). Skills now linked to SmartProcure: System Workflow, Database Concepts, Data Flow, JavaScript, Communication, Team Collaboration. Not used: the old placeholder/media list, the hard-skill hashtags not in skills.ts (HTML/CSS, Node.js, Gemini API, Git/GitHub, Deployment), "RealS Management" as organization (ask the owner if it should appear).
- **Old portfolio (owner-supplied 2026-12-13, full text saved in [docs/old-portfolio.md](docs/old-portfolio.md)):** owner: the site felt thin, take what fits "without too much". Used: short case studies (≤5 bullets per section) + role/period/event/summary/statusNote/kind for Smart Adviser, Paw Guardian, Hello World HIPPO, SUN SOLA, Suan Thonburi Rom Park Safety, AI Investment News Automation (Thai in `th.ts`); Cosaki period "May 2026 – present"; SmartProcure training April – May 2026; the old About paragraph (owner's own words) as the `/about` intro (`aboutPage.intro`, Thai `pagesTh.aboutIntro`); skill → project links where the old text names the skill (user research, interviews, prototyping, testing, journey mapping, presentation, team collaboration, communication, project planning, product strategy, financial planning, data analysis, research synthesis, problem analysis → Smart Adviser / Suan Thonburi / Paw Guardian; React, JavaScript, SQL, database concepts, API concepts → HIPPO / SUN SOLA / AI news). **Not used on purpose:** core values, how-I-work, capability matrix, experience timeline, "Available for internships", the old project-level hashtag lists, Cosaki details beyond the period (Cosaki stays short). Kinds: Suan Thonburi = Academic, SUN SOLA = Hackathon (owner moved it 2026-12-13), HIPPO = Hackathon, AI news = undefined ("Other", a personal project).
- Owner confirmed (2026-12-13) where the old text differed: Cosaki = **25 interviews** (not "25 tested the MVP"), Cosaki role **Co-Founder & Business Lead**, Smart Adviser period **July – August 2025**, HIPPO and SUN SOLA role **Front-end Developer** (keep).
- **Smart Adviser photos (owner-supplied 2026-12-13, AXTRA MILE Hackathon 2025 workshop day):** `public/images/projects/smart-adviser/01–05.webp`; 03 (team at the table) = thumbnail and the 2×2 feature of the photo set "Event photos" (id `event`, mosaic: feature + 4 singles = 2 full rows on lg). The photos carry the organizer's own CP AXTRA / Makro / Lotus's watermark (event photography), left as is.
- **Paw Guardian (owner, 2026-12-13):** role **Product & Interaction Designer**; 5 event photos in `public/images/projects/paw-guardian/01–05.webp` (01 = presenting the game = cover + 2×2 feature of photo set "Event photos", id `event`). Moved to **tier 2** so the cover shows on cards (tier-3 cards have no image area). The group photo shows another team's 1st-prize sign — alt text must not imply Paw Guardian won 1st place. The game title screen in photo 01 reads "PALL GUARDIAN" — site keeps "Paw Guardian" (ask the owner if unsure).
- **Hello World HIPPO (owner, 2026-12-13):** 9 photos in `public/images/projects/hello-world-hippo/01–09.webp`; 01 (team presenting) = cover. Moved to **tier 2**. Mosaic order (feature, tall ×3, wide, 4 singles) packs into 4 full rows at lg and full rows on phones — re-check if reordered. 02/03 are screenshots of a social-media post (with its stickers/caption) showing the **Popular Vote** and **Best Website** awards. Owner confirmed: achievement = **1st Place (Best Website) + Popular Vote**. Name badges in some photos show nicknames — alt text never names anyone.
- **SUN SOLA (owner, 2026-12-13):** 4 SIT Hackathon 2025 photos in `public/images/projects/sun-sola/01–04.webp` (01 = cover + feature, 02 tall, 03/04 singles → 2 full rows on lg). Moved to **tier 2**. Live site from the owner: `project.liveUrl` = https://sun-sola-marketplace.vercel.app/ → "Visit the live site ↗" ghost button under the tags on the case study (new tab, sr-only "(opens in a new tab)"). Only on the case study, because the card is already one big link. `liveUrl` is owner-supplied only — never invent one. Photo 02 shows a terminal with a few lines of server output (tiny, hard to read). **Website screens (owner: "แบบเลื่อนได้ แสดงเป็นภาพเดียว ภาพขนาดเท่ากัน"):** 6 screenshots of the final version in `public/images/projects/sun-sola/screens/01–06.webp` (Home, Login, All shops, Shop page, Shop details & products, Reviews), all cropped to the same 1712×943 from the top and resized to **1600×881**. Data: `project.screens` (`ProjectScreens`: context, note, slides with caption, `aspect: "1600 / 881"`; Thai captions/alts in `th.ts` `screens.slides`). Rendered with the pitch-deck slider (`PitchDeck` now takes an `aspect` prop, default 16 / 9) in a "Website screens" section **right after the case-study sections, before the photo sets**. Note says shops/reviews/prices are sample data (the shop names are placeholder text). New screenshots for the set must be cropped to the same size.
- **Suan Thonburi slides (owner-supplied 2026-12-13, `DSI101 _ 2024_ProjectGroup8.pdf`, 24 slides):** rendered with `mupdf` (scratch folder) to `public/images/projects/suan-thonburi-rom-park-safety/deck/01–24.webp` (1600×900, ≈2.2 MB). **Slide 01 lists the 5 members' full names + student IDs → covered with a green block reading "5 team members" before publishing; never publish the original cover.** Data: `project.deck` with the new optional `title` ("Presentation slides"; Cosaki keeps the default "Pitch deck"), titles in `suanThonburiDeckTitles` (projects.ts), Thai in `th.ts` `deck.slideTitles`. Slides confirm the scores already on the site (4.53 / 4.00 / 3.63, 73.68%). The deck's app mock-ups are dated November 2024 and the file says 2024, so the owner confirmed the period is **2024** (the old portfolio said 2025). **Cover (owner):** the 3D Emergency Alarm Box model from slide 14, cropped to `cover.webp` (1520×760, white padding, title underline and cloud edge painted out) → moved to **tier 2**. **Team video in slide 2 (owner: "เอาคลิปไปใส่แทนหน้า2"):** `DSI101 _ 2024_ProjectGroup8.mp4` (2:00, 47 MB) re-encoded with `ffmpeg-static` (scratch folder) to `public/videos/suan-thonburi-user-video.mp4` (1280×720 H.264 CRF 27, AAC 96k, faststart, ≈13 MB). `ProjectImage.video` (slide viewers only): the slide renders a `<video controls preload="none">` with the slide image as poster, so nothing loads before play; `PitchDeck` pauses every video when the slide changes.
- **AI Investment News Automation removed from the site (owner, 2026-12-13: "เอาออกไปก่อน")**: project entry, Thai copy, `ProjectSlug` member and its API Concepts skill link deleted. The site then had 7 projects (8 after Brownie Business: All 08 · Startup 01 · Internship 01 · Hackathon 03 · Academic 03; "Other" hides itself). Old URL `/work/ai-investment-news-automation` → 404. To bring it back, restore it from git (last in commit 3d10f2a).
- **Brownie Business Challenge (owner, 2026-12-13; slug `brownie-business`, Academic, tier 2):** Introduction to Business, KMUTT: start a business from **120 baht** (owner confirmed 2026-12-13, matches the slides); the team earned the **highest revenue in the class** in two weeks (owner). Numbers from the team slides: 118 boxes in 12 days (29 Aug – 11 Sep 2024), sales 14,160 / cost 7,080 / profit 7,080 baht, busking show 1,757.95, total 8,957.95; price 10 baht a piece / 120 a box of 12, bought from a factory at half price. Her role (slide 14): online + face-to-face sales, MC of the busking show. Deck = slides 2–13 only (`brownieDeckTitles`): slide 1 (names + student IDs), 14 (full names), 15 (collage with shipping labels showing addresses/phones, TikTok usernames) and 16 are left out. Photos cropped from slide 15: 01 group selfie (cover + feature), 02 product, 03 busking show (mosaic: feature + 2 tall). Improvements section from the team’s own reflection doc. No skill links yet.
- **Mai Bin Karaoke (owner, 2026-12-13; slug `mai-bin-karaoke`, Academic, tier 2):** second Introduction to Business project, same team: a business idea for a self-service karaoke booth near KMUTT with a booking app. From the slides: 12 KMUTT student interviews, all 12 would use it, 160 baht/hour for 4 people accepted, revenue 80% booth fees / 20% song ads, promotion 20 baht off per hour up to hour 3. statusNote: not built. Her role (owner, 2026-12-13): field interviews, insight summary and the Business Model Canvas (owner wrote "DMC", read as BMC) → role line + "My role" section; skills User Interviews, User Research, Research Synthesis, Business Model Exploration now link here. **TODO(owner): exact period (shown as 2024).** Deck = slides 1, 4, 6, 7, 8 only: slide 2 (names + full student IDs), 3 (stock photo of strangers), 5 (persona with an AI-generated face) and 9 left out. Cover = crop of slide 4 (booth sketch + app mock-up).
- **Opportunity List (owner, 2026-12-13; slug `opportunity-list`, Academic, tier 2):** her individual assignment in the same course (course code **DSI204** from her cover slide; Brownie Business and Mai Bin now show "DSI204 Introduction to Business" too). Two news stories (Phrae floods; clear-air turbulence) → 10 business opportunities each; the case study lists 5 of each in `groups`, all 20 are in the slides. Deck = slides 1–9; her student ID on slide 1 is covered with white (cover.webp = the same slide). Period shown as 2024.
- **Kepa Karaoke (owner, 2026-12-13; slug `kepa-karaoke`, Academic, tier 2):** Digital Marketing class plan for a made-up karaoke shop near Siam. Owner: the class slides looked messy → **no slides published**; the case study is written from them (Context → Customers → Competitors → The shop → Price and channels → Campaign, ≤5 bullets each) plus a photo set "Brand and concept" (logo + mascot composed into `brand.webp` = cover; AI-generated concept images: storefront, battle room, princess room). Left out: personas (stock/AI faces), the birthday-room image (AI people), the BUS band photo, the full price tables. statusNote says it is not a real shop and the pictures are AI concept images. **TODO(owner): her role, team or individual, period, course code.**
- **HR Strategy for Gen Z at Humanica (owner, 2026-12-13; slug `humanica-gen-z-hr`, Academic, tier 2):** Personnel Management group report (7 students): in-depth interview with Humanica HR management, office observation, findings (strengths / challenges) and 3 recommendations. Period shown as 2025 (report: data collected in B.E. 2568; cover says B.E. 2567). Left out: teammates' names, student IDs, e-mails, ID photos, the lecturer's name, and the "Office" photos (employees visible). Photo sets: "The visit" (owner-supplied 2026-12-13: group photo at the logo wall = cover + feature, interview, lobby) → deck "Presentation slides" (owner-supplied PDF, 18 of 29 slides in `humanica/deck/`, titles in `humanicaDeckTitles`; left out: slide 2 (company executive's photo), section dividers, 15 + 28 (employees' faces), 29 (team names, IDs, photos)) → "Human Space" (`afterDeck`, crops of the team's own collage, no people). Alt text never says who is who. **TODO(owner): her part in the study, exact month.**
- **Tham Fun Clinic HR System (owner, 2026-12-13; slug `tham-fun-clinic-hr`, Academic, tier 2, rank 4):** Personnel Management group assignments on a made-up dental clinic near KMUTT: workforce analysis, 5 job posts, benefits poster, 6-step talent management, HRD plan, OKRs + KPI levels. Deck "Assignment pages" = 12 A4 pages (`deck.aspect` "1131 / 1600", new optional field). Left out: job posters + benefits poster (stock photos of people, made-up phone/e-mail) and the workforce-analysis YouTube link. Cover = page header crop. **TODO(owner): her part, period, OK to link the video.**
- **Project order + dates (owner, 2026-12-13):** `projects` (projects.ts) is sorted once at export: by type **Startup → Internship → Hackathon → Academic**, then **newest first** by `project.date` — except **Academic, which goes biggest project first** (`academicRank`, owner changed this later on 2026-12-13: 1 Brownie Business (real sales, #1 in class) · 2 Suan Thonburi · 3 Humanica Gen Z HR · 4 Tham Fun Clinic · 5 Kepa Karaoke · 6 Mai Bin Karaoke · 7 Opportunity List) ("YYYY-MM" or "YYYY"; undefined = last in its type). Applies to the home carousel, /work (All and every filter), prev/next links and the sitemap, so the card numbers follow this order. Every card shows `period` in small mono text under the "where" line. The DSI204 "where" lines no longer end in "· 2024". Sort dates without a confirmed month: Suan Thonburi `2024-11` (from the slides; shown as "2024"), Mai Bin + Opportunity List `2024`. **TODO(owner): months for Mai Bin, Opportunity List, Suan Thonburi; year + month for Kepa Karaoke (no date → last).**
- [ ] Skills: confirm each skill is genuinely supported + where it was used (esp. tools: Excel, Power BI, SQL/MySQL, Postman, JS, React, Draw.io, Figma, Agile, Financial Modeling, KPI Analysis).
- [ ] Approve drafted one-line skill descriptions + role blurbs + the "All Skills" blurb in `src/content/skills.ts`, and the `/work` intro in `src/content/pages.ts` (marked `DRAFT(owner-review)`).
- [ ] OK to say "Open to internship opportunities" in hero/contact? (not stated in brief)
- [ ] Domain / hosting preference → then set `NEXT_PUBLIC_SITE_URL` on the host and deploy (Phase 10).
- [x] Thai-language version — built 2026-12-13 (see **Bilingual EN / TH** below). Owner still needs to approve the Thai copy in `src/content/th.ts` (`DRAFT(owner-review)`).

---

## 9. Build plan

Work phase by phase. After each phase: run the dev server, check in the browser preview at mobile (390) + desktop (1440), then tick the box. Don't start polish before structure works.

### Phase 0 — Setup ✅ (2026-12-03)
- [x] `create-next-app` (TS, App Router, Tailwind, ESLint, `src/`), static export config
- [x] Install `motion`, `embla-carousel-react`, `lucide-react`
- [x] `git init` (branch `main`, nothing committed yet), `.gitignore` (node_modules, .next, out)
- [x] Fonts via `next/font`, tokens in `globals.css` (`@theme inline`)
- [x] `.claude/launch.json` for the dev server preview (`dev`, port 3000)
- Note: `src/app/page.tsx` is a temporary token-check page — replace it in Phase 2/3.

### Phase 1 — Content & types ✅ (2026-12-03)
- [x] `lib/types.ts`
- [x] `content/profile.ts`, `education.ts`, `projects.ts`, `skills.ts` filled with **brief facts only** + `TODO(owner)` markers
- [x] `lib/skills.ts` helpers — verified with a one-off script: no duplicate skills, every skill→project slug exists, Cosaki first & only tier 1, each role view has no duplicates

### Phase 2 — Layout shell ✅ (2026-12-03)
- [x] Root layout, skip link, grain overlay, column guides (`components/layout/Atmosphere.tsx`)
- [x] Nav (desktop capsule + mobile overlay, active section)
- [x] Footer, `SectionHeader`, `Reveal`, `ButtonLink`, `Tag`, `GlowOrb`, `OutlineShape`
- [x] Home page = 5 section shells with real ids (`home`, `education`, `projects`, `skills`, `contact`) + minimal `/about` from verified content
- Verified in browser: 1440 + 390, no horizontal overflow, nav scroll lands section under the nav, active pill, mobile menu (focus → Close, Esc/link closes, scroll lock restored), skip link first Tab stop, no console errors.

**Shell conventions (built in Phase 2):**
- Width/padding: `container-x` utility (max 1440px, `--gutter` 20/32/48px). Column guides align to it.
- Nav config: `src/content/navigation.ts` (`navItems`, `sectionToNavItem`: education→HOME, skills→WORK). Active section = last section whose top passed 40% of viewport.
- Homepage hash links are plain `<a href="#id">` (native smooth scroll); other routes use `next/link` with `/#id`. `ButtonLink` picks automatically.
- Mobile menu = native `<dialog>` with `showModal()` (focus trap + Esc built in).
- `MotionConfig reducedMotion="user"` wraps the app (`Providers.tsx`) — every `motion` animation respects reduced motion automatically.
- `SectionHeader` without `index` → no number/outlined backdrop (for standalone pages).
- Placeholder bits to replace later: hero stub (Phase 3), `PhaseNote` labels, Projects header aside temporarily links to `/about` → becomes `VIEW ALL PROJECTS` → `/work` in Phase 5.

### Phase 3 — Hero ✅ (2026-12-03)
- [x] Layered name + portrait placeholder + glow + orbit lines
- [x] Statement, intro, role labels, metadata, rotating badge, CTA
- [x] Entrance animation (reduced-motion safe); mobile recomposition
- Verified: 390×844, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, with no horizontal overflow. On desktop the hero fits exactly in the viewport. On mobile and tablet the CTA is above the fold.

**Hero update (2026-12-13, owner request):** rotating badge, orbit lines and the asterisk/cross outline shapes were removed from the Hero to reduce clutter (the `RotatingBadge` component file remains, unused). Hero now = one glow + portrait + type. Ignore badge/orbit mentions below.

**Hero v2 — "evening portrait" (2026-12-13, owner reference image; overrides the brief's hero type/layout and the Phase 3 notes below):**
- **Update (owner, later on 2026-12-13): background is plain black — all purple haze/glow layers removed (`HeroBackdrop` deleted, no glow on the name). The desktop portrait is anchored `bottom-0` with no fade, so its bottom edge sits exactly on the bottom of the hero/screen.** Orbit lines + sparkles stay.
- **Font + location update (owner, later on 2026-12-13; overrides the Playfair notes below):** the hero name and the statement now use **Anton** (`.display`, upright, no italic) to match the other sections, on every screen size. Name size: phones `clamp(3rem,17vw,7rem)`, md `13vw`, lg `min(9.5vw,17.5vh)`. "Bangkok, Thailand" is shown on phones too (above the photo). Name colours are fully opaque (no drop-shadow, no see-through). Below lg the photo box ends one name-line above the stage bottom (`bottom-[calc(<font-size>*0.96)]`), so the **first name overlaps the bottom of the photo and the last name sits just below it**, both lines touching, right-aligned. Playfair (`font-didone`) is no longer used in the hero, but the font is still loaded in `layout.tsx`.
- **CTA spacing + name fill (owner):** on lg+ the CTA row sits close under the roles row (`lg:mt-[1.8vh]`) and the name starts **3vh below the CTAs** (same gap as intro → roles). The hero column is `lg:h-dvh` (a definite height is required — with only min-height Chrome resolves `cqh` to 0). The h1 sits in a wrapper that takes the remaining height (`lg:flex-1 lg:min-h-0 [container-type:size]`), and the name size is `max(3.5rem, min(<photo-safe width bound>, 100cqh/1.9))`: it grows to fill the space down to the screen bottom, but never past the photo (width bound = `(65vw - min(26.42vh,14.86vw) - 2.5rem) / 4.586`, i.e. ≥ 2.5rem before the cut-out subject; 4.586 = THANCHICHA width ÷ font size in Anton, 1.9 = h1 height ÷ font size). Verified 1024×768 … 2560×1440: no overflow, name→photo gap ≥ 40px.
- **Phone orbit ring (owner):** the phone/tablet photo has the same orbit ring as desktop (`HeroOrbit id="hero-orbit-mobile" stroke={2}`). Each `HeroOrbit` needs a **unique gradient `id`** — with a shared id the visible phone SVG pointed at the gradient inside the hidden (display:none) desktop SVG and the main ring did not render.
- **Phone/tablet photo + tagline (owner):** below lg the photo is shifted left (`-translate-x-[12%]`, md `10%`) and the tagline "Connecting Business, People, Data & Technology." sits on the right beside it (`w-[27%]`, serif italic + short rule, top 34% / md 40% of the photo stage). Verified 360, 390, 768: no overlap with the photo, no overflow.
- **Phone/tablet hero (< lg, owner request):** first screen = photo (fills the free height, `object-contain object-bottom`) with the name over its **bottom-right corner** (right-aligned, dark drop-shadow for legibility), then "Interested in" + role chips, then Explore my work / Get in touch (full-width, stacked on phones). Location, statement, intro and tagline are **hidden below lg** on purpose. Implemented with a "photo stage" div that is `lg:contents` on desktop so the single h1 moves back into the text column. Verified 360×740, 390×844 (everything fits in one screen), 768×1024.
  - **Rejected by the owner ("ไม่สวย", reverted):** a skill-driven refinement with an edge-to-edge photo fading into black, name on the fade, and side-by-side compact CTAs. Keep the current phone layout (contained photo, no fade, full-width stacked buttons). `Button` keeps the unused `size="compact"` option.
- **Portrait size/position (owner):** the top of the head lines up with the "Bangkok, Thailand" label (cut-out's head starts at 5.49% of the image height) → width `min(72vh,40.5vw)` (≈90vh tall), centred at 74vw so there is a clear gap after the name. Tagline moved to 90.5vw (8vw wide, `min(1.45vw,2.8vh)`). Measured at 1717×916: head top 137 = label top 137, photo bottom 916, name→photo gap 65px.
- Owner-chosen direction (first pass): purple-lit background (since removed), **Playfair Display** (`font-didone`, added for this) for the name (uppercase italic, line 1 lavender gradient + glow, line 2 white, slight indent) and the statement (roman line + italic lavender line). Instrument Serif stays for the tagline. Anton is no longer used in the hero.
- **lg+ is laid out in viewport units measured from the owner's 1717×916 reference** (text from 9vw, portrait centred at 69.5vw with width `min(38.5vw,72vh)`, tagline at 86vw, name `min(7.5vw,14.2vh)`, statement `min(3.05vw,5.7vh)`). The roles row has a `calc` max-width so it wraps before reaching the photo on 16:9 screens. Verified at 1024, 1280×720, 1440, 1717×916, 1920 and 360/390/768.
- Nav active pill is now filled lavender with dark text (site-wide). Hero rail = 6vw panel with a hairline border.
- Reference differences kept on purpose: correct spelling "PERSPECTIVE" (the mock says "PESPECTIVE"); only the email icon bottom-right until real LinkedIn/GitHub URLs exist.
- lg+: text column left (location → statement → intro → "Interested in | chips" → glow CTA + ghost CTA → name at the bottom); portrait right (~34–40% wide, full height) with a static orbit ellipse + sparkles (`HeroBackdrop.tsx`); tagline far right (xl) with a short rule; email circle bottom-right (socials join it once real URLs exist). Below lg: location → name → portrait → statement → intro → roles → CTAs → tagline (flex `order-*`).
- `Button` has a new `glow` variant (lavender fill + violet glow). Rail scroll cue = mouse outline + "Scroll down".
- Photo: `profile.portraitCutout` = `public/images/portrait/portrait-cutout.webp` (owner-supplied, transparent background, 1122×1402) — desktop `object-cover object-top` + bottom fade, mobile `object-contain`. `profile.portrait` (original with studio background) is now only the hero fallback (soft radial mask).
- Earlier attempts the owner rejected: side-by-side with no overlap; small portrait with ≤1/3 overlap; Anton name over a tall arch was kept briefly, then replaced by this v2.

**Hero decisions (built in Phase 3):**
- Files: `components/hero/{Hero,Portrait,RotatingBadge,HeroRail}.tsx`.
- 3 layouts: **mobile** (stacked: meta → name → wide arch portrait → statement/roles/CTA → intro), **md 768–1279** (name across, portrait left column, text right column), **xl ≥1280** (magazine cover: meta strip, statement left, intro right, arch portrait centre-right with badge on its edge, giant name across the bottom).
- Name is always **in front of** the portrait (readability beats the "letters behind subject" effect from ref 01).
- Name size on desktop is capped by viewport height (`min(15.5vw, 23vh)`) so the hero fits short laptop screens.
- Entrance motion is **pure CSS** (`anim-rise`, `anim-fade-up`, `anim-reveal-up` utilities in `globals.css`, delays via `--d`), so content never waits for JS. Reduced motion removes durations **and delays**.
- Rotating badge: font size/spacing tuned to wrap the circle (Chrome ignores `textLength` on `textPath`). Callers must set its position class.
- Portrait: `profile.portrait` undefined → placeholder (`role="img"`, "Portrait coming soon"). When the real photo arrives: drop it in `public/images/portrait/`, set `profile.portrait`, and re-check crops, especially the wide mobile crop (3:2 / 16:9) and the arch crop on desktop (`object-top`).
- The rail shows email + only socials with real URLs; "Scroll" links to `#education`.

### Phase 4 — Education ✅ (2026-12-03)
- [x] Editorial block, GPAX + scholarship highlights, responsive (`components/education/Education.tsx`)
- Layout: header (`SectionHeader size="md"`) in cols 1–4; right cols 5–12 = institution (h3) + KMUTT tag → hairline `dl` (School / Degree / Period, 3 columns ≥ sm, stacked on mobile) → highlights row (GPAX `3.78 / 4.00` in gradient display type | scholarship with glowing violet dot). Below `lg` everything stacks.
- Verified at 390, 1024, 1440 — no overflow, build passes.
- Also: nav monogram now has a blurred backdrop so scrolling text doesn't show through it on mobile.

### Phase 5 — Selected Projects ✅ (2026-12-03)
- [x] Embla carousel with drag, buttons, keyboard, counter
- [x] Card variants tier 1/2/3, placeholders for missing thumbnails
- [x] Links to `/work/[slug]`, `VIEW ALL PROJECTS`

**Projects decisions (built in Phase 5):**
- Files: `components/projects/{SelectedProjects,ProjectCarousel,ProjectCard,ProjectVisual}.tsx`.
- Cards: **tier 1** `FeatureCard` (visual + text side by side ≥ lg, stats `dl` 2×2 → 4 across, tags hidden below `sm`), **tier 2** `SplitCard` (2:1 visual on top, achievement tag on the visual, max 3 tags), **tier 3** `CompactCard` (outlined number + kind + title, "Details coming soon" if no summary). Cards show at most 2 categories; the full tag list lives on the case-study page.
- Whole card = one link (stretched title link, `after:inset-0`); focus ring drawn on the card via `has-[a:focus-visible]`. Footer label: "View case study" if `caseStudy` has sections, else "View project".
- `ProjectVisual`: real `thumbnail` if set, otherwise an abstract, `aria-hidden` composition (glow + outlined shape + cropped outlined title + "Visuals in progress") — 4 presets rotate by index.
- Carousel: slide widths per tier (`slideWidths`), viewport bleeds into the right gutter so the next card peeks; `align: start`, `containScroll: trimSnaps`, Embla `watchFocus` scrolls tabbed cards into view; ←/→ keys while focus is inside; counter `01 / 08` (`aria-live`), progress bar, "Drag to explore" / "End of list", 44px prev/next buttons (disabled at the ends). Region/slide ARIA roles (`aria-roledescription`).
- Minimal `/work` (grid of all cards) and `/work/[slug]` (facts, status note, stats, case-study sections or a "Case study in progress" block, next-project link) were built **now** so card links aren't dead. Phase 8 adds the category filter and polishes them. After adding a route, run `npx next typegen` so `PageProps<"/work/[slug]">` exists.
- Verified at 390, 768, 1024, 1440: no overflow, button states, counter, links, static export of all 8 slugs. Slide animation, drag and arrow keys verified in Phase 9.

### Phase 6 — Skills Explorer ✅ (2026-12-03)
- [x] Accessible role tabs with animated indicator
- [x] Grouped, animated filtering (no duplicates)
- [x] Skill detail panel / bottom sheet with project links + focus management
- [x] Touch + keyboard verified

**Skills decisions (built in Phase 6):**
- Files: `components/skills/{Skills,SkillExplorer,RoleTabs,SkillGroups,SkillDetail}.tsx`. Section copy (intro, "All Skills" blurb, legend, empty/no-project text) lives in `skillsSection` in `content/skills.ts`; the All blurb is `DRAFT(owner-review)`.
- Role tabs: WAI-ARIA tabs with automatic activation, roving tabindex, ←/→/Home/End; count per tab (`45 / 09 / 08 / 10 / 10`); active = white text + violet underline (`layoutId`). Strip scrolls horizontally when it doesn't fit (< ~1000px) and centres the active tab. Font `clamp(1.5rem,2.15vw,2.35rem)` so all 5 fit from 1024 up.
- Groups: `AnimatePresence mode="popLayout"` + `layout` on groups and chips. Category label column left (`sm:grid-cols-[11rem_1fr]`), chips right.
- Chips: `aria-pressed`; selected = inverted (white fill, dark text), not colour alone. A violet dot marks skills with a confirmed project link, with a legend ("Applied in a project") and sr-only text.
- Details: **≥ lg** sticky glass side panel (empty state when nothing is selected); opening moves focus to the skill heading, Esc / ✕ closes and returns focus to the chip, clicking the selected chip toggles it off. **< lg** native `<dialog>` bottom sheet (`anim-sheet-up`), Esc / ✕ / backdrop tap closes, page scroll locked while open, focus returns to the chip. Content: category, description, role focus, secondary categories, "Applied in" project links → `/work/[slug]` or "Project examples coming soon".
- A selected skill hidden by a role filter just isn't shown; it returns with its tab.
- Verified at 390, 768, 1024, 1280, 1440: no overflow, keyboard tabs, panel focus + Esc, sheet open/close/backdrop, scroll lock restored.

### Phase 7 — Contact + footer ✅ (2026-12-03)
- [x] Headline, email + copy button, conditional socials, location

**Contact decisions (built in Phase 7):**
- Files: `components/contact/{Contact,CopyEmailButton}.tsx`; `page.tsx` is now just the 5 section components (no more phase stubs).
- Headline from `profile.contact.headline`: first word outlined, rest lavender→purple gradient, `SectionHeader size="xl" backdrop={false}` (the outlined "05" clashed with the outlined word, so `SectionHeader` got a `backdrop` prop).
- Layout: supporting text (verbatim) left; right = hairline rows **Email** (mailto link + Copy button) · socials (only those with a real `href`, open in a new tab) · **Based in**. Labels sit above values on mobile, beside them ≥ sm.
- Copy button: async Clipboard API with `execCommand` fallback; button turns "Copied"; a toast appears bottom-centre; the message is announced via a persistent `role="status"` region; failure shows "Couldn't copy…" for 4s.
- **No portrait in Contact** (owner removed it 2026-12-13); decorative spinning asterisk + glow only.
- Footer: © year + name · location + tagline (md+) · back to top.
- **Gotcha:** sections that contain focusable elements must use `overflow-clip`, not `overflow-hidden` — an `overflow-hidden` box is programmatically scrollable, and focus/scroll could shift its content (seen as a 240px gap in Contact). Changed Hero, Contact and the compact project card to `overflow-clip`; the Embla viewport stays `overflow-hidden`.
- Verified at 390 and 1440: no overflow, copy success + failure states, toast wraps on mobile, footer.

### Phase 8 — Secondary pages ✅ (2026-12-03)
- [x] `/work` with category filter
- [x] `/work/[slug]` case study template (hides empty sections)
- [x] `/about`, `not-found`

**Secondary-page decisions (built in Phase 8):**
- Copy for these pages lives in `src/content/pages.ts` (`workPage`, `caseStudyPage`, `aboutPage`, `notFoundPage`); the `/work` intro is `DRAFT(owner-review)`.
- `/work` (`components/projects/WorkGrid.tsx`): filter = `aria-pressed` buttons in a labelled group, built from the data (`All 08 · Startup 01 · Internship 01 · Hackathon 02 · Other 04`); kind `undefined` → "Other"; filters with 0 projects are hidden. "Showing n of 8 projects" is a `role="status"` line. Cards keep their number from the full list; Cosaki spans the full row. Filter state is local (not in the URL).
- **Case-study title (owner, 2026-12-13, all project pages):** at most **2 lines**, line-height **1.02** (was 0.85, too tight). `twoLineLength()` in `CaseStudyView.tsx` finds the most even 2-line split; the font is `min(clamp(3.25rem,9vw,8rem), 100cqw / (that line length × 0.6))` + `text-balance`. Verified all 8 at 360/390/1024/1440: 1–2 lines, no overflow.
- `/work/[slug]`: sections with no body/items are skipped; no sections → "Case study in progress" with only the verified facts. Facts list (Role / Type / Organization / Event / Recognition / Period) shows only defined values. Lead visual = real thumbnail (16:9 / 21:9) or a slim abstract band (2:1 / 4:1). `gallery` images render when the owner adds them. Previous + next project links (wrap around).
- `/about`: verified content only — positioning statement, supporting line, intro, areas of interest (the 4 roles), education facts (incl. GPAX + scholarship), email / socials-with-URL / location, link to `/work`. Owner-written intro still `TODO(owner)`.
- `not-found.tsx`: outlined "404" backdrop, Home + Work buttons, `robots: noindex`; exported as `out/404.html`.
- Verified at 390 and 1440: filter + status, case study with sections and in-progress state, prev/next, About, 404 — no overflow.

### Phase 9 — Polish & QA ✅ (2026-12-03)
- [x] Motion pass (consistency, timing, reduced motion)
- [x] Responsive pass at 360 / 390 / 768 / 1024 / 1440 / 1920, no overflow
- [x] Keyboard-only walkthrough of every page
- [x] Contrast check on all text/bg pairs
- [x] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- [x] Content accuracy audit: every claim on the site traces to the brief or owner chat; no lorem, no dead buttons

**QA results & fixes (Phase 9):**
- **Lighthouse** (static build, Lighthouse 13): home mobile 98/100/100/100, home desktop 98/100/100/100, `/work` 99, `/work/cosaki` 100, `/work/sun-sola` 99, `/about` 100 (perf/a11y/BP/SEO; all non-perf = 100). CLS 0 everywhere.
- Perf fixes: home mobile was 71 (TBT 1.5s). Causes and fixes:
  - grain overlay used `mix-blend-overlay` on a fixed full-screen layer → plain low opacity
  - rotating badge had `backdrop-blur` over a spinning SVG → solid centre
  - scroll cue animated `transform-origin` → transform-only keyframes
  - secondary-page headers waited for JS (`Reveal` starts at opacity 0) → LCP 7s. New `components/ui/FadeIn.tsx` (CSS-only) for above-the-fold content; `Reveal` only for content below the fold.
- **Static-host gotcha:** Next 16.5 export writes segment prefetch files nested (`about/__next.about/__PAGE__.txt`) while the client requests flat names (`about/__next.about.__PAGE__.txt`) → 404s in the console on every page. `scripts/flatten-segment-files.mjs` runs as **`postbuild`** and copies them to the flat names. Keep it until Next fixes this.
- **Responsive:** 7 page types × 6 widths checked via same-origin iframes — no horizontal overflow.
- **Keyboard:**
  - Homepage tab order audited (70 stops, all named and visible); carousel ←/→ keys, buttons and drag verified (drag doesn't trigger card links).
  - Global `:focus-visible` moved into `@layer base` so cards can draw their ring on the card (inset, so Embla can't clip it) instead of the title link.
  - Small targets enlarged to ≥ 24px (rail email icon, scroll cue, back to top).
  - Monogram link name now includes its visible text (Lighthouse label-in-name).
- **Contrast:** all text colours pass (fg ≈ 18:1, muted ≈ 7:1 on bg/surface, lavender ≈ 11:1, muted/80 ≈ 5:1).
- **Reduced motion:** checked by code review, not by emulating the OS setting. CSS animations are neutralised in `globals.css`; motion components follow `MotionConfig reducedMotion="user"`; Embla and the role-tab strip use shorter or instant scrolling.
- **Content:** no lorem; every button has a handler; no empty `href`s. The 19 `TODO(owner)` / `DRAFT(owner-review)` markers remain for owner input (§8).

### Phase 10 — SEO & deploy ✅ (deployed 2026-12-13)
- [x] Metadata, OG image, favicon/monogram, sitemap, robots
- [x] `npm run build` clean, static export works
- [x] Deploy — live at https://thanchicha-portfolio.vercel.app (GitHub `Thanchicha/Thanchicha-Portfolio`, branch `main`; every push to main auto-deploys; old Vite site kept on branch `old-portfolio-backup`)

**SEO decisions (built in Phase 10):**
- `src/content/site.ts`:
  - `site` = url, name, default title, description, theme colour, `ogImage`.
  - `pageMetadata({ title, description, path })` returns title, description, canonical, Open Graph and Twitter fields. Every page uses it; the layout spreads it for `/`.
  - Open Graph images are set **explicitly** in `pageMetadata`, because a page's `openGraph` object replaces the parent's, images included. With the file convention only `/` got an image.
- **Domain:** `NEXT_PUBLIC_SITE_URL` (see `.env.example`, which is un-ignored in `.gitignore`).
  - Unset → URLs fall back to `http://localhost:3000`, and `next.config.ts` prints a warning on every production build.
  - **Must be set on the host before deploying.**
- `sitemap.ts` / `robots.ts` use `dynamic = "force-static"` and are exported as `out/sitemap.xml` and `out/robots.txt`. The sitemap lists `/`, `/work`, all 8 project pages (in-progress ones at lower priority) and `/about`.
- **Images:**
  - `public/og.png` (1200×630) and `src/app/icon.png` / `apple-icon.png` (512×512 "TH" monogram) were rendered with the site's real fonts in temporary routes, captured with headless Chrome, and the routes deleted. To regenerate, recreate a route the same way.
  - The default `favicon.ico` was removed.
- `viewport` export: `themeColor #09090d`, `colorScheme dark`.
- Verified in `out/`: canonical, og:* and twitter:* on every page (tested with `NEXT_PUBLIC_SITE_URL=https://example.com`), icons linked, sitemap and robots correct.

**Vercel setup (`vercel.json`, learned the hard way):** the Vercel project predates this site (it was the old Vite portfolio), so `vercel.json` overrides it: `framework: null` (the Next.js preset looks for `.next/routes-manifest.json` and fails on a static export), `outputDirectory: "out"`, `installCommand: npm ci`, `buildCommand: npm run build`, `cleanUrls: true` (without it `/about`, `/th`, `/work/cosaki` return 404 because Next exports `about.html` etc.), and `NEXT_PUBLIC_SITE_URL` via `build.env`. If a custom domain is added, change that URL. Verified live: all pages 200 (EN + TH), `/nope` → branded 404, images/video/sitemap/robots/OG/icons 200, hreflang + canonical correct.

**Deploy notes (general):**
- Any static host works: build command `npm run build`, output folder `out`, env var `NEXT_PUBLIC_SITE_URL=https://<domain>`.
- Vercel, Netlify and Cloudflare Pages serve `/about` → `about.html` and `404.html` automatically. For nginx, see `node_modules/next/dist/docs/app/guides/static-exports.md`.
- Keep the `postbuild` flatten script (see Phase 9).
- Needs a git commit + remote first (nothing committed yet — commit only when the owner asks).

### Light / dark theme (2026-12-13, owner request)
- **Default = dark** (the brand look). A sun/moon button in the nav (left of EN/TH, all screen sizes) switches; the choice is saved in `localStorage.theme` and applies on every page.
- Mechanism: `<html data-theme="light">`. Light tokens live in `globals.css` under `:root[data-theme="light"]` (bg #f6f4fa, surface #fff, fg #16141d, muted #5b5668, lavender → deep purple #5a2cc4 so accent text keeps ≥ 4.5:1, line rgba(22,20,29,.1)). `color-scheme` follows the theme.
- No flash: `themeInitScript` (in `components/layout/ThemeToggle.tsx`) runs inline in `<head>` before paint; `<html suppressHydrationWarning>`. The toggle also updates `meta[name=theme-color]` (`site.themeColor` / `themeColorLight`).
- **Rule for new code: no hard-coded colours.** Use the tokens (`bg-bg`, `text-fg`, `text-lavender`…) or `color-mix(in srgb, var(--lavender) N%, transparent)`; SVG colours via `style={{ stroke: "var(--lavender)" }}` (presentation attributes can't read CSS variables). Violet glow shadows (rgba(155,109,255,…)) are fine in both themes.
- Verified: home (all 5 sections), /work/smartprocure, 1440 + 360, no overflow; text-contrast scan in light mode found no failures.

### Bilingual EN / TH (2026-12-13, owner request)
- **URLs:** English at `/` (default), Thai under `/th` (`/th`, `/th/work`, `/th/work/[slug]`, `/th/about`). Helpers in `src/lib/i18n.ts` (`localePath`, `sectionPath`, `localeFromPath`, `stripLocale`). 404 stays English.
- **What is Thai (owner: "ไทยคำอังกฤษคำ"):** descriptive sentences only — hero intro, contact text, project summaries / status notes / achievements / stat labels / case-study body + sentence items, skill descriptions, role blurbs, skills-section helper text, /work intro, in-progress + 404 text, Thai meta descriptions. Written mixed Thai-English (keep work terms like requirements, workflow, prototype in English).
- **Stays English in both:** Anton headings, the name, hero statement, the hero tagline (slogan — Thai version was tried and looked broken beside the photo), buttons, mono labels, tags, skill / role / category names, case-study section titles, nav items.
- **Content:** `src/content/th.ts` holds ONLY Thai overrides (all `DRAFT(owner-review)`); `src/content/index.ts` `getContent(locale)` merges them over the English content, so facts, ids, order and links can never drift. New descriptive copy → add the English in the normal content file and the Thai in `th.ts`.
- **Components:** section components and page views take `locale` (default `"en"`). Page bodies live in `src/components/pages/{HomeView,WorkView,CaseStudyView,AboutView}.tsx`; route files under `app/` and `app/th/` are thin wrappers. Internal links must go through `localePath` (project cards, skill "Applied in" links carry a locale-aware `href`).
- **Language:** root `<html lang="en">` (single root layout); `app/th/layout.tsx` wraps Thai pages in `<div lang="th">`.
- **Font:** Noto Sans Thai (`--font-noto-thai`, owner choice) is listed after every Latin font in the `@theme` stacks, so Thai glyphs fall back to it automatically. Unlayered rule in `globals.css`: `:lang(th) :is(p, li, dd):not(.display, .label)` → `line-height: 1.75`. Elements marked `lang="en"` are skipped (`:not(:lang(en))`): the hero tagline carries `lang="en"` so it stays tight on /th like on / (owner, 2026-12-13). Mark any other English-only paragraph on Thai pages the same way.
- **Switcher:** EN / TH pill in the nav (all sizes, replaced the decorative "BKK · TH" label); links to the same page in the other language, current one marked with `aria-current` + filled pill.
- **SEO:** `pageMetadata({ path, locale })` sets canonical, `alternates.languages` (en / th / x-default) and `og:locale` (th_TH). Sitemap lists all 22 URLs (11 per language) with alternates.
- Verified: build exports 28 routes; /th at 390 (fits one screen) and 1440 (no overflow); Thai links stay under /th; TH → EN switch keeps the page; hreflang + canonical in `out/`.

---

## 10. Working conventions for Claude

- **Design skill:** `.claude/skills/frontend-design/` (Anthropic's official `frontend-design`, from github.com/anthropics/skills, Apache-2.0, installed 2026-12-13 at the owner's request). Use it for UI/UX design work. It flags dark + one accent, mono labels, numbered markers, "→" on buttons, etc. as generic defaults — but this site's look (black × purple, Anton/Inter/JetBrains Mono, `01–05` section numbers) comes from the owner's brief, and the skill itself says the brief wins. Do not restyle away from §4 because of the skill; use it for new decisions the brief leaves open.

- Read this file + the relevant section of `docs/MASTER_PROMPT.md` before starting a phase.
- Keep components small and presentational; data comes from `src/content`.
- Prefer server components; mark `"use client"` only on interactive pieces (nav, carousel, skill explorer, reveal, copy button).
- Use `next/image` for all raster images (static export → `images.unoptimized: true`, so pre-size images and use WebP/AVIF).
- When unsure about a fact, ask the owner or leave `TODO(owner)` — never guess.
- When a decision here changes, update this file in the same turn.
- Communicate with the owner in Thai (user's language); site copy stays in English.
- 2026-12-14: 7 owner PDFs → Smart Adviser pitch deck (12 slides; team slide 13 + stock-photo slide 14 left out), SUN SOLA "Hackathon slides" (2–8; cover with names/IDs out), and 5 new Academic projects: SITSUM sheet marketplace (Web Tech & DB), Song Wat tourist research (Digital Marketing), Inthanin business study, Reborn as Foi Thong (interactive story, 12 of 134 slides), Using the Internet to Learn (LNG220, Nov 2025; name strip cropped, aspect 1600/792). Slides with names, IDs, e-mails in sample data, staff/stranger/interview faces left out. Academic ranks re-numbered 1–12 (see CLAUDE.md §6).
- 2026-12-14: Owner: Reborn as Foi Thong is a personal project — she wrote the whole story herself and plans to make it a game. New kind "Personal" (sorted after Academic, own filter chip); role Writer.
- 2026-12-14: Added Focus Room (DSI109 UX/UI, 22 slides) and SIT Sticker Line (Project Management closure report, 15 slides; role Concept Development Lead from the member slide). Left out member slides, vote/chat screenshots, questionnaire QR. Academic ranks shifted (+2 from rank 3).
- 2026-12-14: Third batch: Trust Provenance (National ITMX Fintech Bootcamp 2026 final round, Hackathon, role Financial Strategy from team slide), Starbucks 55+ app adoption (DSI121/INT540; Goal 1 + Goal 2 merged in one 26-slide deck), Noodle+, New Year road accidents (DSI107), SKYBUS Bangkok 2100, Air Guardian PM2.5. Left out member slides, the Canva link slide, and stock/AI face slides. Noodle+ NPV/IRR differ between slides 29 and 36, so the copy says only "NPV positive, IRR above WACC". Academic ranks renumbered 1–18.
- 2026-12-14: Trust Provenance: owner's NITMX photos → team group photo (name badges blurred) + Krungsri site visit; left out the workshop-room and registration photos (strangers' faces) and the certificate (third-party signature). Period Sep–Oct 2026 from the site-visit screen (17 Sep) and certificate (9 Oct); certificate is participation, not an award.
- 2026-12-14: Owner: Trust Provenance (NITMX Fintech Bootcamp 2026) = Top 15 out of 122 teams.
- 2026-12-14: Owner: Trust Provenance cover = team group photo (badges blurred).
- 2026-12-14: Owner overrides: Trust Provenance shows all 7 NITMX photos (incl. workshop, registration, certificate) and badges are NOT blurred.
- 2026-12-14: Owner: Trust Provenance photos = 1 team photo + site visit + workshop; registration photo dropped; certificate in its own set (print layout, uncropped). Deck opens on slide 5. My part rewritten from her Excel financial model (11 sheets, 60 months); the Excel file itself is not published.
- 2026-12-14: Added Tangmod (KMUTT campus chatbot, Algorithm and Web API, team of 2, liveUrl from owner). Her part = knowledge base + test questions (from her commits in the tangmod repo). Academic rank 2; ranks 2+ shifted by one. Screenshots taken from the live site with headless Edge.
- 2026-12-14: Added My Bubble Tea Journey (Personal; solo: character design + AI-written web game, repo business-man, Oct 2026). Screens captured from the local dev build with headless Edge; character sheets from the repo's reference folders. No live link yet.
- 2026-12-14: Owner: removed the character design sheets (and the 3D model shot) from My Bubble Tea Journey.
- 2026-12-14: Added Dashboards and Journey Maps (Digital Art class): 2 Looker Studio dashboards, 5 UJM slides as a deck, BPMN after the deck. Persona + storyboard pages left out (AI-generated people). Academic rank 10; ranks 10+ shifted by one.
- 2026-12-14: Owner: Dashboards and Journey Maps was solo work, August – November 2025.
- 2026-12-14: Added Digital Transformation: Cases, Processes and Data (DSI111). 4 reports summarised (Netflix one with a classmate), 3 BPMN diagrams as a deck, AI-pipeline rubber dashboard (rendered from her dashboard.html). Teacher briefs and the Gartner report not used; student IDs never shown. Academic rank 11; ranks 11+ shifted.
- 2026-12-14: Owner: one project per assignment, not one per course. Digital Art split into 6 (2 dashboards, 3 journey maps, 1 BPMN); DSI111 split into 7 (AI data pipeline, Thailand Post, Blockbuster vs Netflix, AI agriculture, 2026 tech trends, 2 BPMN). Reports shown as A4 page decks; her name + student ID covered. categories now name the type of work (Data Visualization, UX Research, Process Modeling, Business Case Study, Data Analytics) to help grouping later.
- 2026-12-14: Owner: no text-page covers. The 4 report projects have no thumbnail (abstract placeholder). Internet images not used (licensing; no stock faces).
- 2026-12-14: Added Atelier Crema café sales dashboard (Algorithm and Web API, Nov 2026). Its Vercel deployment (404) and Supabase project (no DNS) are gone; screenshots made locally by running her SQL in PGlite and serving the 4 views to her app. No liveUrl. Academic rank 11; 11+ shifted.
- 2026-12-14: Added TSB Go Plus (systems analysis and design report, Feb–Apr 2025) as Academic rank 2 (owner: very important; she wrote most of it, but asked not to say solo/team). Cover page with 11 names/IDs/photos and screen captions (names + IDs) cropped out; deck = report pages 2–10; 8 screen designs.
- 2026-12-14: Owner: card titles max 2 lines. Cards now shrink the title font to fit 2 lines (same rule as case-study h1, shared src/lib/twoLine.ts), and 15 long titles were shortened (e.g. Blockbuster vs Netflix, Journey Map: Fruit Market, Starbucks: Customers 55+).
- 2026-12-14: Owner: app screen designs must show whole, not cropped. New photo-set layout "screens" (4 per row, 2 on phones, natural height); used for TSB Go Plus. Also fixed 2 broken TSB screen images (file numbering).
- 2026-12-14: Owner: all screen designs the same size. TSB screens re-cut from each image's exact frame in the PDF (not auto-trim) and set to 540×1170.
- 2026-12-14: Owner: show the analysis work clearly, not only the redesign. TSB Go Plus now has separate sections (fishbone; context, WBS, DFD, ERD; 4 database tables; dialogue chart) cut from the report, in a new "diagrams" photo-set layout (uncropped, captions, open full size).
- 2026-12-14: TSB Go Plus: cover rebuilt so 4 full screens fit every crop (16:9, 21:9, 2:1); screen designs shown as one row of 8 on desktop; diagrams and tables given a white margin (baked into the images).
- 2026-12-14: Owner facts: TSB Go Plus = DSI108 Digital Application Program, Feb–Apr 2025. Café dashboard solo, DSI122 Algorithm and Web API (Tangmod also DSI122). DSI111 = Sep–Nov 2026. Office-supplies BPMN: her process, AI helped draw; she built the app from the brief.
- 2026-12-14: Owner facts applied (DSI108 / DSI122 / DSI111 dates, café solo). Office-supplies BPMN entry became "Requisio" (DSI111 term project: BPMN 2.0 + working web app), Academic rank 4. Added "Getaway" leave-request lab (built with Claude), rank 14. Both apps live only on the KMUTT server (campus/VPN), so no liveUrl and no screenshots yet.
- 2026-12-14: Owner: no explanatory notes under slide decks ("... left out", "(in Thai)", "name covered"). Deck notes removed everywhere (EN + TH); class decks/reports titled "Presentation slides"; "images are left out" removed from journey-map status notes.
- 2026-12-14: Owner: case studies must fit ~3 screens at laptop size (startup/hackathon/internship up to 4–5), less scrolling, but not cramped. New case-study layout: cover on the LEFT (half width on PC, full width on phones), title/summary/tags/facts on the right; sections as framed cards in 3 columns; stats and facts in framed grids; smaller deck/video/photo sizes. TSB Go Plus analysis diagrams merged into one "Analysis and system models" set. Dev server serves stale Tailwind CSS (HMR socket fails) — measure heights on the production build (npm run build + static server), not on the dev preview.
- 2026-12-14: Owner: removed previous/next project links at the bottom of case studies; replaced with one "All work" link back to /work.
- 2026-12-14: Owner: Academic was too many. Hid 12 low-relevance projects via hiddenSlugs in projects.ts (content kept; 44 → 32) and added a field filter on /work: Business & Strategy · Product & UX · Systems & Process · Data & AI (fieldBySlug). Claude chose the cuts and field mapping — owner may swap any.
- 2026-12-14: Owner: BuildIT Rental Process also hidden (hiddenSlugs); site now 31 projects.
- 2026-12-14: Owner applies to banks → added "Finance & Banking" field (multi-tag: projects can have several fields): Trust Provenance, Noodle+, Cosaki, Brownie (all have real finance content: financials, P&L, WACC, profit). Ask owner for any real finance coursework to add.
- 2026-12-14: Owner: Noodle+ is for the Financial Management course (where line + category updated). Course code still unknown.
- 2026-12-14: Owner: Bubble Tea live link (business-man-eight.vercel.app). New Personal projects: UniCost Thailand (uni-cost-eight.vercel.app; fields Finance & Banking + Product & UX) and Project SIGNAL English story game (eng-with-project-signal.vercel.app). Facts from their repos/live sites; screenshots from the live sites; role + "AI-assisted" wording DRAFT(owner-review).
- 2026-12-14: Owner supplied AI-generated covers (her own) for Blockbuster vs Netflix, AI in Agriculture and Thailand Post; used as thumbnails (owner request overrides the no-AI-faces rule for these covers).
- 2026-12-14: Owner: rebuild Skills from all projects. New skills.ts: 41 skills, every one linked to visible projects (hidden ones filtered out); new "Finance" role tab; category 01 renamed Business & Finance; dropped skills no project shows (Excel, Power BI, Postman, Draw.io, Agile, SDLC); added Looker Studio, AI-assisted Development, Financial Modeling, Fraud & Risk, etc. Chips show a project count instead of a dot. DRAFT(owner-review) — Claude chose the links.
- 2026-12-14: Owner: contact email must stay on one line. Email font now sizes to the row width (container query, max 2rem) with no wrapping.
- 2026-12-15: Owner: new kind "Experience" (sorted after Internship, Users icon) + entry sit-camp-ta (SIT Camp 2026 Teaching Assistant, from her own words). New skill Teaching & Mentoring; also linked to Cross-functional Teamwork. TODO(owner): camp month and photos.
- 2026-12-15: SIT Camp TA photos from the owner, used uncropped at her request ("ไม่ต้องครอปรูป เอารูปต้นฉบับ"), even though campers are visible: cover = TA helping a camper, photo set = TA standing in a session.
- 2026-12-15: Owner: new Experience entry sit-festival-booth (SIT Festival 30th anniversary, Booth Lead & Treasurer, drawing photo booth). Fields Business & Strategy + Finance & Banking. New skill Budgeting & Financial Records (Finance tab); also linked to Project Planning, Team Leadership, Teamwork. TODO(owner): month/year, budget, photos.
- 2026-12-15: Owner correction: SIT Festival design team was late, but her schedule had buffer time, so the print shop finished just in time with no extra cost (no rush fee).
- 2026-12-15: SIT Festival photos from the owner, uncropped: cover = SIT 30 DSI booth, "On the day" = a team member drawing a portrait card.
- 2026-12-15: Owner: "no cropping" for her event photos. Case-study cover uses the image own ratio when thumbnail has width/height; SIT Festival + SIT Camp photo sets use the whole-image "diagrams" layout.
- 2026-12-15: SIT Festival: added her purchasing work as treasurer (chose materials, found and dealt with the print shop, paid shops, shopped with each team so receipts were valid, collected receipts to claim reimbursement). Tag "Purchasing"; Budgeting skill description updated.
- 2026-12-15: SIT Festival: owner sent her design-brief deck (5 slides: sticker pack, acrylic keyring, packaging sticker, photo-booth frame, deadlines 17/02-18/02). Only the photo-booth frame slide is shown ("Design brief" set): the other slides carry shop price sheets / other brands product photos and a lecturer name. Approach bullet 2 now mentions writing the brief.
- 2026-12-15: SIT Festival: owner sent her class-wide slides (4) + cost sheet "SIT 30 ปี.xlsx" (21 items, planned ฿5,199 vs ฿5,000 budget). Added stat ฿5,000 Booth budget, "costed 21 items" in the treasurer bullet, and slide 1 (booth mock-up) to a "Planning slides" set with the frame brief. Skipped slides 2-4 (other shops photos with faces, reference products, lecturer caricatures) and shop links/prices.
- 2026-12-15: Owner: SIT Festival reimbursement claimed = ฿5,200. Stat now "฿5,200 Spent and claimed back"; dropped the ฿5,000 planning budget figure.
- 2026-12-15: Owner: she used Postman to test the Sun Sola back-end. Re-added the Postman skill (linked to sun-sola only), Postman tag + "My role" bullet on Sun Sola (EN + TH).
- 2026-12-15: Owner: Sun Sola event photos looked squashed in the mosaic. New photo-set layout "row" (whole photos, equal height, widths by ratio; one row on lg, pairs below) used for Sun Sola.
- 2026-12-15: Owner: photos across projects looked squashed. All photo sets without a special layout (old mosaic / even grid / tall) now use justified rows of whole photos (own ratio, equal height per row; up to 4 per row on lg, 2 below; lone photo capped). width/height added to 55 images; span/position/tall now unused.
- 2026-12-15: NITMX (Trust Provenance): owner was also the main pitcher -> role "Financial Strategy & Main Pitcher" + first line of My part (EN/TH). Certificate moved into the "At the bootcamp" row (separate centred set looked out of place). Also: Smart Procure Innovator Journey + Cosaki research photos got width/height (multi-line objects) so no photo set crops anything.
- 2026-12-15: Cosaki: owner was the main pitcher (pitched in every startup class before the stage pitch). Role "Co-Founder, Business Lead & Main Pitcher", Pitching tag, first My role item.
- 2026-12-15: Owner: she pitched SKYBUS (Bangkok 2100) and Air Guardian (PM2.5) in English in class. Both un-hidden; "My part" + English Pitching tag; linked to Presentation & Pitching. Fields: SKYBUS Product & UX, PM2.5 Business & Strategy (Claude pick).
- 2026-12-16: Owner: put Requisio and Getaway in the portfolio as working apps. The real apps (PHP + MySQL) live only on the KMUTT server, so Claude ported both to browser-only demos with the same rules and screens (sample data in localStorage, "Demo" pill + reset): public/demos/requisio/ and public/demos/getaway/ (`?as=<demo user>` opens a role directly, `?shot` hides the pill for screenshots). liveUrl set to /demos/... on the live domain; "The working app" photo sets (3 screens each) and a Getaway cover taken from the demos; statusNotes now say original = KMUTT server, demo = browser. Captions/status DRAFT(owner-review).
- 2026-12-16: Owner: Getaway colours were too loud → restyled plain: white + one muted sea-blue accent (#2B6A86), status colours muted, no gradient top bar / waves / sunset login, boarding pass kept but single-colour, team-calendar people as small colour stripes. Same CSS in the real app (leave_request_app/) and the demo; cover + 3 screens re-shot; cover alt text updated (EN + TH).
- 2026-12-16: Tham Fun Clinic HR: owner-supplied AI illustration replaces the cover (owner asked).
- 2026-12-16: Owner asked for plain colours: the 3 journey-map slides (digital-art/deck/01-03, used as covers + decks of UJM healthy food and UJM travel) were redrawn by Claude with the same Thai text: light grey background, white table, purple stage dots, pain points in dark purple. Source HTML in the session scratchpad ujm/.
- 2026-12-16: Requisio cover = the web app sign-in page (screenshot of the live demo, 1600x900), was the BPMN diagram. Owner asked.
