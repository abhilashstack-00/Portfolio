# Abhilash's portfolio

One-page personal portfolio for Kukkapalli Abhilash (Abhilash K), a CSE student applying for frontend and full-stack internships.

## Source of facts
- `docs/portfolio-context.md` holds the plan, the profile doc (Part 3) and the resume facts (Part 4). It is **git-ignored on purpose**: it contains private notes (self-assessment, chat export). Never commit it, and never copy its private parts onto the site.
- Every fact shown on the site lives in `src/data/profile.ts`. Components only decide how things look.
- Use only facts from the profile doc or the project's own README. No invented numbers, projects or skills. If something is missing, leave a TODO comment and ask.
- No phone number anywhere on the site. Contact = email, resume, LinkedIn, GitHub. `public/Abhilash_K_Resume.pdf` is a copy of the resume without the phone number; keep it that way when you replace it.
- The owner rates themself a beginner. Only claim what they can explain in an interview (see the "Interview-readiness check" in the context doc).

## Stack
React 19 + Vite + TypeScript + Tailwind CSS 4 (`@tailwindcss/vite`, no tailwind.config file) + Motion (`motion/react`) + lucide-react. Fonts bundled via Fontsource. Deploy target: Vercel.
- `npm run dev` runs it locally; `npm run build` type-checks and builds to `dist/`.
- lucide 1.x has no brand logos; GitHub and LinkedIn marks are in `src/components/BrandIcons.tsx`.

## SEO and sharing
- `.env` holds `VITE_SITE_URL` (no trailing slash; the build fails otherwise). It is public and committed. Change it when the real Vercel address or a custom domain is known.
- `index.html`: title, description, canonical, Open Graph and Twitter tags (`%VITE_SITE_URL%` is filled in at build), theme-color, a `<noscript>` summary.
- `seo.ts` (a Vite plugin used in `vite.config.ts`) generates `robots.txt`, `sitemap.xml` and `llms.txt` from `src/data/profile.ts`, and injects the JSON-LD Person block. Served in dev too, emitted into `dist/` on build. Don't hand-write these files in `public/`.
- `npm run images` makes `public/og.png` (1200x630) and `public/apple-touch-icon.png` (180x180) by screenshotting `scripts/og-card.html` and `scripts/icon.html` with headless Edge (Windows only; no extra dependency). The PNGs are committed, so Vercel's Linux build never runs it. Re-run after changing those HTML files or the screenshots they use.

## Design: "Day / Night" with electric lime (replaced "Scorebook" on 1 Dec 2026; the owner found it dull)
Two references, credited in `Footer.tsx`:
- **Hero = attiq.design idea:** centred avatar ("AK" in a lime circle), name, a row of pill buttons (Get in touch, Resume, LinkedIn, GitHub, theme), one big typed sentence (`TypedText.tsx`), and the owner's own project screenshots scattered around the edges like objects on a desk (`DeskObjects.tsx`, drift with the mouse). Never copy Attiq's images.
- **Rest of the page = brittanychiang.com idea:** two columns on large screens. `Sidebar.tsx` is sticky on the left (name, role, tagline, section menu with a growing line for the active section, socials and theme toggle at the bottom). Sections scroll on the right; on phones each has a sticky heading (`Section.tsx`). List rows lift onto a card on hover and the others fade. A faint lime spotlight follows the mouse (`Spotlight.tsx`).
- Light = "day": off-white `paper`, white `surface`, near-black ink. Dark = "night": deep navy-black, soft white text.
- Accent: electric lime. `lime` is the bright fill (always with `text-on-lime`); `accent` is lime for text and thin lines (olive by day for contrast, bright at night). Tags: `bg-lime/25 text-accent` (`dark:bg-lime/10`).
- Font: Geist Variable for everything, including dates and labels (`tabular-nums` for dates). No monospace font: it is a common "template" tell and was removed on 2 Dec 2026.
- Tokens are CSS variables in `src/index.css` (`--c-*`), exposed to Tailwind as `paper`, `surface`, `line`, `ink`, `ink-2`, `muted`, `accent`, `lime`, `on-lime`. Use the token classes, never raw hex in components (the favicon SVG is the one exception).
- Theme is `data-theme` on `<html>`: set before paint by the script in `index.html`, toggled via `useTheme()` (keeps both toggles in step), saved in localStorage.
- Screenshots: full-size originals in `assets-src/shots/` (IPL and Envault ones copied from each repo's `docs/screenshots/`, Krikbuzz ones taken from the live match; not published). `npm run shots` (sharp, dev-only) writes small WebP copies to `public/shots/` (`<name>-560/-1080.webp`, phones `-300.webp`), used with `srcset`/`sizes`. Hero items hidden on phones use `loading="lazy"` so phones never download them. The Restaurant card uses a drawing (`TableArt.tsx`) because its live site only shows a login page.
- The hero `<h1>` (name) must not fade in: it is the Largest Contentful Paint element on mobile.
- Motion is subtle and fast, and happens once: the hero (typed sentence, desk objects). Sections do not fade or slide in on scroll, and buttons and cards do not jump up on hover (colour and border changes only). The Brittany-style row dimming in Experience and Projects stays. No 3D, no smooth-scroll libraries. `<MotionConfig reducedMotion="user">` in `App.tsx` plus `useReducedMotion()` in the typed text and desk objects respect reduced motion.
- No IPL, team or player logos, no betting language. No emoji (icons from lucide). Sentence case, not ALL CAPS.
- Avoid template chrome: no middle dots as separators (put the second item on its own line or use a comma), no icon tiles on cards, no decorative glows. Achievements are rows like Experience, not cards.

## Checks before calling a step done
- `npm run build` passes with no errors.
- Both themes look right; layout works at 375px, 768px and 1280px with no horizontal scroll.
- Keyboard: every link and button reachable, visible focus ring.

## Build plan (one step at a time)
1. [x] Setup: Vite, Tailwind, fonts, themes, toggle
2. [x] Hero (attiq.design idea) and two-column layout (brittanychiang.com idea)
3. [x] About, Experience (with education), Projects
4. [x] Skills, Achievements, Contact (email with copy button, resume, LinkedIn, GitHub; no form yet). New sections go in `sections` in `Sidebar.tsx`.
5. [x] SEO: meta, Open Graph image 1200x630, robots.txt, sitemap.xml, llms.txt, JSON-LD Person
6. [x] Checks (1 Dec 2026, production build): Lighthouse mobile 95 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100 (performance, accessibility, best practices, SEO). Keyboard order and focus rings fine; 375 / 768 / 1280 px fine. Possible later gain: Motion's `LazyMotion` to cut ~60 KB of unused JS.
7. [x] Deployed (1 Dec 2026): live at https://abhilash-k.vercel.app/, repo https://github.com/abhilashstack-00/Portfolio (branch `main`). Vercel rebuilds on every push. Live Lighthouse: mobile 99 / 100 / 100 / 100, desktop 100 across the board.

Open decisions: photo (using the "AK" monogram until the owner adds one).

## Conventions
- 2-space indent, single quotes, no semicolons (TypeScript/React).
- Commits carry no AI attribution (no `Co-Authored-By` lines). The owner is the only author. Commit or push only when asked.
- Explain changes in plain language. The owner is learning and wants to understand each file.
