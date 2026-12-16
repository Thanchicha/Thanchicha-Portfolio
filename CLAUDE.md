# CLAUDE.md — Thanchicha Hempichit Portfolio

Portfolio for **THANCHICHA HEMPICHIT** (Digital Service Innovation, KMUTT), used for job applications.
Positioning: **Business × Technology** (BA / SA / Product / Data Analyst). **Not** a programmer.
Live: https://thanchicha-portfolio.vercel.app (GitHub `Thanchicha/Thanchicha-Portfolio`, `main` auto-deploys).

Owner's words in chat win over everything; then this file; then `docs/MASTER_PROMPT.md` (original brief).
Full history and every past decision: [docs/PROJECT_LOG.md](docs/PROJECT_LOG.md). **Grep it for the part you need; never read it whole.**

## 1. Token rules (owner, 2026-12-13)
- Keep this file short (rules only, under ~10 KB). Decisions and history go to `docs/PROJECT_LOG.md` §8 (one short bullet each).
- Don't read big files whole: `projects.ts`, `th.ts`, `PROJECT_LOG.md`, `docs/old-portfolio.md`, `MASTER_PROMPT.md`. Use grep / `sed -n` on the lines you need.
- Contact sheets (`grid.cjs`) instead of opening slides one by one. Screenshots at `scale: 0.6` or less. Prefer `javascript_tool` / `read_page` checks over screenshots.
- Check one desktop (1440) and one phone (390) width unless the change is layout-heavy.
- Short replies to the owner. No repeating what the box/recap already says.

## 2. Content rules (most important)
- **Never invent** facts, numbers, dates, roles, links, awards. Missing → `TODO(owner)` and leave the field undefined (UI hides it). Claude-written copy the owner hasn't approved → `DRAFT(owner-review)`.
- Cosaki = a startup concept, never "live/launched". SmartProcure title = Software Developer Intern, described as BA/SA/product work + "AI-assisted" MVP build. SmartProcure company documents stay private (no PDFs, screenshots, formulas, field names, prices, product names).
- **Privacy:** never publish teammates' names, student IDs, e-mails, ID photos; cover or drop slides that show them. Leave out photos where non-team people's faces are clear (employees, strangers), stock/AI faces, shipping labels, phone numbers, addresses. Alt text describes the scene, never says who is who. Never an AI/stock face as the owner.
- Skills link only to projects whose case study shows the skill (owner 2026-12-14: rebuilt from all projects); every skill needs at least one project. No skill bars, %, levels.
- `liveUrl` and social URLs only from the owner.
- Homepage = exactly 5 sections: Hero → Education → Projects → Skills → Contact. No dead UI. No lorem.
- Case studies: readable in ~2 minutes; one sentence or ≤ 5 short bullets per section.

## 3. Working with the owner
- Talk in **Thai**. Site copy is English; Thai overrides go in `src/content/th.ts`.
- Commit + push **only** when the owner says so ("Push ขึ้นเว็บเลย"). Then watch the Vercel status (`gh api repos/Thanchicha/Thanchicha-Portfolio/commits/<sha>/status`) and `curl` the live pages.
- Commit trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- When a decision changes, add one bullet to `docs/PROJECT_LOG.md` §8 in the same turn (and fix this file only if a rule changed).

## 4. Stack + gotchas
- Next **16.5** App Router, static export (`output: "export"`), React 19, Tailwind **v4** (tokens in `src/app/globals.css` `@theme inline`, no tailwind.config), `motion`, Embla, lucide-react, `next/image` unoptimized (pre-size images, WebP). Read `node_modules/next/dist/docs/` before using a Next API you're unsure of. No new libraries without a reason.
- `npm run dev` (preview name `dev`, port 3000) · `npm run build` (postbuild flattens segment files — keep it) · `npm run lint` · `npx tsc --noEmit`.
- New project slug → **restart the dev preview** (preview_stop + preview_start) or the page 404s.
- Sections with focusable content use `overflow-clip`, not `overflow-hidden`.
- No hard-coded colours (light/dark theme): use tokens or `color-mix(... var(--lavender) ...)`.
- Vercel: `vercel.json` (`framework: null`, `outputDirectory: out`, `cleanUrls: true`, site URL in `build.env`).
- Project is in OneDrive under a Thai folder name; if builds act strange, suspect sync/file locks first.
- Scratch tools (not in the project): `mupdf` PDF rendering + `grid.cjs` contact sheets in the session scratchpad `pdf/` folder; `sharp` from the project's `node_modules`.

## 5. Where things live
- **Copy:** `src/content/*` (`profile.ts`, `education.ts`, `projects.ts`, `skills.ts`, `pages.ts`, `site.ts`); Thai overrides in `th.ts`, merged by `content/index.ts` `getContent(locale)`. Components never hardcode copy.
- **Types:** `src/lib/types.ts`. `ProjectSlug` is a closed union → add new slugs there.
- **Pages:** views in `src/components/pages/*View.tsx`; routes under `app/` and `app/th/` are thin wrappers. Internal links go through `localePath`.
- **Images:** `public/images/projects/<slug>/` (cover, photos, `deck/NN.webp` 1600×900). Videos in `public/videos/`.

## 6. Project data conventions
- **Order** (projects.ts sorts at export): Startup → Internship → Experience → Hackathon → Academic → Personal; newest first by `date` ("YYYY-MM"/"YYYY"); Academic by `academicRank` (1 = biggest). Current Academic ranks (12 cut 2026-12-14, see §8 log): Brownie 1 · TSB Go Plus 2 · Tangmod 3 · Requisio 4 · Suan Thonburi 5 · Starbucks 6 · Noodle+ 7 · Focus Room 8 · Sticker Line 9 · Road accidents 10 · SITSUM 11 · Rubber AI pipeline 12 · Café dashboard 13 · Getaway lab 14 · STEM dashboard 15 · Natural sites dashboard 16 · Thailand Post 17 · Blockbuster vs Netflix 18 · AI agriculture 19 · UJM travel 21 · UJM healthy food 22 · SKYBUS 26 · Tham Fun Clinic 28 · PM2.5 30.
- Hidden (kept in projects.ts, listed in `hiddenSlugs`): buildit-rental-bpmn, internet-for-learning, mai-bin-karaoke, opportunity-list, kepa-karaoke, song-wat, inthanin, ujm-fruit-market, humanica, tech-trends, water-order-bpmn. Each project has a field (`fieldBySlug`): Business & Strategy · Product & UX · Systems & Process · Data & AI → second filter row on /work.
- One project per assignment, not one per course (owner, 2026-12-14). `categories[1]` names the type of work (Data Visualization, UX Research, Process Modeling, Business Case Study, Data Analytics).
- New projects: tier 2 with a cover, `where` line + `period`, `kind`, summary, short `caseStudy`, Thai entry in `th.ts` (summary, statusNote, thumbnailAlt, photoSets by id `{note, images:[{alt}]}`, deck `{note, slideTitles}`, sections by id).
- **Photo sets:** never crop or squash photos (owner 2026-12-15). Default = justified rows (every image needs `width`/`height`); `span`/`position` are no longer used.
- **Decks:** `xxxDeckTitles` array + `ProjectImage[]` map in projects.ts; `deck.title` "Presentation slides" for class work; `deck.aspect` for non-16:9 pages (A4 = "1131 / 1600"). Case-study order: sections → photo sets → deck → `afterDeck` photo sets → prev/next.
- Titles: max 2 lines on case studies and cards (`twoLineLength()` in `src/lib/twoLine.ts`); keep titles short.
- Case-study page height (owner 2026-12-14): ~3 laptop screens (900px) per project, up to 4–5 for Startup/Hackathon/Internship; cover left, framed section cards. Measure on the production build, not the dev preview (stale CSS).

## 7. Design (short)
Black × purple accents (`--bg #09090D`, `--purple #7544D8`, `--violet #9B6DFF`, `--lavender #C8B5FF`, `--fg #F5F2FA`, `--muted #A5A0B0`). Fonts: Anton (display), Inter (body), JetBrains Mono (labels), Instrument Serif (rare accent), Noto Sans Thai fallback. No background column-guide lines. Respect reduced motion. Accessible: one h1, focus rings, keyboard carousel/tabs, alt text. No horizontal overflow at any width. Details: `docs/PROJECT_LOG.md` §4, §6.

## 8. Open TODO(owner)
- Roles: Kepa Karaoke (also team/individual, year, course code), Humanica (her part, month), Tham Fun Clinic (her part, period, may the workforce video be linked?).
- Months: Mai Bin, Opportunity List, Suan Thonburi.
- New 2026-12-14 projects (SITSUM, Song Wat, Inthanin, Foi Thong): her part, period, course (Inthanin), Foi Thong period; Focus Room her part + period; Sticker Line period/year + course code. Third batch: Digital Art course code; her part + period for Starbucks, road accidents; period + course for SKYBUS and PM2.5 (her part = English pitch). LNG220 "My part" = topic intro (her name on slide 2) — confirm.
- Requisio + Getaway: review the new demo captions + statusNotes (2026-12-16); approve Thai copy (`th.ts`) and `DRAFT(owner-review)` texts; confirm where each tool skill was used.
- SIT Camp TA: camp month. SIT Festival booth: month/year (brief deadlines say 17-18 Feb). UniCost + Project SIGNAL: confirm role wording (solo, AI-assisted). "Open to internship" wording? Paw Guardian spelling? Show "RealS Management" for SmartProcure?
