# Christmas + New Year Greetings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a two-phase seasonal greeting to Liberty Digital's public pages — a Christmas announcement bar + hero tree pop-ups (Dec 20–31), switching automatically at midnight Jan 1 to a Happy New Year bar + gold firework bursts (through Jan 6).

**Architecture:** A pure `src/lib/holiday.ts` season resolver (deterministic UTC+1 instants) feeds two components: the announcement bar (server-baked `initialSeason` prop for zero layout shift + a mount-time client correction so static pages switch/hide at midnight without a redeploy) and the hero particle pop-ups (client component, self-evaluating on mount).

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, CSS keyframes in `globals.css`, `node:test`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-21-christmas-greetings-design.md`

## Global Constraints

- No new npm dependencies. No colors outside the existing palette: `#0e3527` (bar bg), `#ead7a4` (champagne), `#d9bd7c` (gold), `#fff9ed` (warm white), `#10211c` (hero bg).
- Animation restricted to `transform` and `opacity` only (motion policy in CLAUDE.md). No spin, no flashy effects, one particle at a time.
- `prefers-reduced-motion: reduce` → hero pop-ups never run; the bar has no animation so it still renders.
- Public marketing pages only (`src/app/(site)/`). Admin, login, API routes untouched.
- Existing hero rotation, header, footer, service cards: zero behavioral or layout changes.
- Bar copy is fixed (verbatim):
  - Christmas: `Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome.`
  - New Year: `Happy New Year from all of us at Liberty Digital, Rome.`
- Season instants (fixed; Rome and Lagos are both UTC+1 across the window):
  - Christmas starts `2026-12-20T00:00:00+01:00`
  - New Year starts `2027-01-01T00:00:00+01:00` (owner's "by 00:00 january 1st 2027")
  - Season ends `2027-01-07T00:00:00+01:00` (through end of Jan 6)
- Test convention: `node --test tests/<file>.test.mjs` (no npm test script; Node v26 strips TS types, existing tests import `src/lib/*.ts` directly — see `tests/blog-curated.test.mjs`). Source-pattern assertions follow `tests/header-channel-ticker.test.mjs`.
- Marketing pages are statically prerendered (`next build` output shows home/services/contact as `○ Static`). Therefore any season-dependent server render is frozen at build time; the bar must self-correct on the client after hydration.

---

### Task 1: Season resolver (`holiday.ts`) + tests

**Files:**
- Create: `src/lib/holiday.ts`
- Test: `tests/holiday-season.test.mjs`

**Interfaces:**
- Produces: `export type HolidaySeason = "christmas" | "new-year";` and `export function getHolidaySeason(date: Date): HolidaySeason | null`. Tasks 2 and 3 import both.

- [ ] **Step 1: Write the failing test**

Create `tests/holiday-season.test.mjs`:

```js
import test from "node:test";
import assert from "node:assert/strict";
import { getHolidaySeason } from "../src/lib/holiday.ts";

test("null before the season", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-19T23:59:59+01:00")), null);
  assert.equal(getHolidaySeason(new Date("2026-06-15T12:00:00Z")), null);
});

test("christmas from Dec 20 00:00 Rome/Lagos", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-20T00:00:00+01:00")), "christmas");
  assert.equal(getHolidaySeason(new Date("2026-12-25T11:00:00Z")), "christmas");
});

test("switches to new-year at 2027-01-01T00:00:00+01:00", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-31T23:59:59+01:00")), "christmas");
  assert.equal(getHolidaySeason(new Date("2027-01-01T00:00:00+01:00")), "new-year");
});

test("new-year through end of Jan 6, null after", () => {
  assert.equal(getHolidaySeason(new Date("2027-01-06T23:59:59+01:00")), "new-year");
  assert.equal(getHolidaySeason(new Date("2027-01-07T00:00:00+01:00")), null);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/holiday-season.test.mjs`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `src/lib/holiday.ts`**

Three module-level instant constants parsed once (`Date.parse` of the ISO strings from Global Constraints), one function comparing `date.getTime()`: `< christmasStart` → null, `< newYearStart` → `"christmas"`, `< seasonEnd` → `"new-year"`, else null. Type-only exports, no React, no side effects. Add a short comment noting Rome/Lagos share UTC+1 across the window so one pair of instants covers both audiences.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/holiday-season.test.mjs`
Expected: 4 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/holiday.ts tests/holiday-season.test.mjs
git commit -m "feat(holiday): add season resolver with Christmas/New Year instants"
```

---

### Task 2: Holiday announcement bar + site layout integration

**Files:**
- Create: `src/components/layout/holiday-announcement-bar.tsx`
- Modify: `src/app/(site)/layout.tsx` (import + render above `<Header />`)
- Test: `tests/holiday-season.test.mjs` (append source-pattern assertions)

**Interfaces:**
- Consumes: `getHolidaySeason`, `HolidaySeason` (Task 1).
- Produces: `<HolidayAnnouncementBar initialSeason={HolidaySeason | null} />` — a `"use client"` component. Server layout computes the baked season and passes it; the component seeds `useState(initialSeason)` then re-evaluates `getHolidaySeason(new Date())` in a mount effect, updating or unmounting itself (handles the midnight switch on prerendered pages and removal after Jan 7 without a redeploy).

- [ ] **Step 1: Append source-pattern assertions to `tests/holiday-season.test.mjs`**

```js
import { readFileSync } from "node:fs";
const bar = readFileSync("src/components/layout/holiday-announcement-bar.tsx", "utf8");
const layout = readFileSync("src/app/(site)/layout.tsx", "utf8");

test("bar renders above the header and is copy-driven by season", () => {
  assert.match(layout, /<HolidayAnnouncementBar/);
  assert.ok(layout.indexOf("<HolidayAnnouncementBar") < layout.indexOf("<Header"));
  assert.match(bar, /Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome\./);
  assert.match(bar, /Happy New Year from all of us at Liberty Digital, Rome\./);
});

test("bar uses palette colors and no animation", () => {
  assert.match(bar, /bg-\[#0e3527\]/);
  assert.match(bar, /text-\[#ead7a4\]/);
  assert.doesNotMatch(bar, /animate-|@keyframes|transition/);
});
```

- [ ] **Step 2: Run tests to verify the new assertions fail**

Run: `node --test tests/holiday-season.test.mjs`
Expected: Task 1 logic tests still PASS; the two new bar tests FAIL (component file missing / layout lacks the bar).

- [ ] **Step 3: Implement the bar component**

`"use client"`. Props `{ initialSeason: HolidaySeason | null }`. `useState` seeded from the prop; mount effect sets state from `getHolidaySeason(new Date())`; render `null` when season is null. Markup: full-width `<div>` with `bg-[#0e3527]`, `border-b border-[#d9bd7c]/20`, `px-4 py-2.5`, centered `<p>` with `text-xs sm:text-sm font-medium tracking-wide text-[#ead7a4]`. Copy from a `Record<HolidaySeason, string>` using the verbatim strings from Global Constraints. No animation, no transition, no dismiss button (not required — YAGNI).

- [ ] **Step 4: Wire into `src/app/(site)/layout.tsx`**

In the server layout: `const season = getHolidaySeason(new Date());` then render `<HolidayAnnouncementBar initialSeason={season} />` as the first child of the `<div className="site-stage min-h-screen">`, immediately above `<Header />`. No other changes.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/holiday-season.test.mjs`
Expected: all 6 tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/holiday-announcement-bar.tsx "src/app/(site)/layout.tsx" tests/holiday-season.test.mjs
git commit -m "feat(holiday): seasonal announcement bar above site header"
```

---

### Task 3: Hero festive pop-ups (trees → fireworks) + keyframes

**Files:**
- Create: `src/components/sections/hero-festive-popups.tsx`
- Modify: `src/app/globals.css` (append keyframes + helper classes)
- Modify: `src/components/sections/premium-hero.tsx` (import + mount overlay)
- Test: `tests/holiday-season.test.mjs` (append source-pattern assertions)

**Interfaces:**
- Consumes: `getHolidaySeason`, `HolidaySeason` (Task 1).
- Produces: `<HeroFestivePopups />` — `"use client"`, no props. Renders an absolutely positioned overlay (`inset-0 z-10 pointer-events-none`, `aria-hidden="true"`) inside the hero section, or nothing at all outside the season / under reduced motion. Hero content sits at `z-20`, so particles stay behind text, imagery, and CTAs.

- [ ] **Step 1: Append source-pattern assertions to `tests/holiday-season.test.mjs`**

```js
const popups = readFileSync("src/components/sections/hero-festive-popups.tsx", "utf8");
const hero = readFileSync("src/components/sections/premium-hero.tsx", "utf8");
const styles = readFileSync("src/app/globals.css", "utf8");

test("hero mounts the popups overlay behind content, click-through and a11y-safe", () => {
  assert.match(hero, /<HeroFestivePopups/);
  assert.match(popups, /pointer-events-none/);
  assert.match(popups, /aria-hidden="true"/);
  assert.match(popups, /z-10/);
});

test("pop-ups respect reduced motion and pause when the tab is hidden", () => {
  assert.match(popups, /prefers-reduced-motion/);
  assert.match(popups, /visibilitychange/);
  assert.match(styles, /@keyframes holiday-festive-in/);
  assert.match(styles, /@keyframes holiday-festive-out/);
  assert.match(styles, /@keyframes holiday-firework-dot/);
});
```

- [ ] **Step 2: Run tests to verify the new assertions fail**

Run: `node --test tests/holiday-season.test.mjs`
Expected: prior tests PASS; the two new tests FAIL.

- [ ] **Step 3: Append keyframes to `src/app/globals.css`**

Follow the existing `channel-ticker` pattern (top-level `@keyframes`, transform/opacity only). Use CSS custom properties so each firework dot travels its own vector:

```css
.holiday-festive-in { animation: holiday-festive-in 450ms ease-out both; }
.holiday-festive-out { animation: holiday-festive-out 450ms ease-in both; }
.holiday-firework-dot { animation: holiday-firework-dot 700ms ease-out both; }

@keyframes holiday-festive-in {
  from { opacity: 0; transform: scale(0.55) rotate(var(--holiday-rot, 0deg)); }
  to { opacity: 0.7; transform: scale(1) rotate(var(--holiday-rot, 0deg)); }
}
@keyframes holiday-festive-out {
  to { opacity: 0; transform: scale(0.8) rotate(var(--holiday-rot, 0deg)); }
}
@keyframes holiday-firework-dot {
  from { opacity: 0.9; transform: translate(0, 0) scale(1); }
  to { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0.35); }
}
```

(The file's existing global `@media (prefers-reduced-motion: reduce)` block already collapses animation durations; the component-level `matchMedia` check is the real guard.)

- [ ] **Step 4: Implement the popups component**

`"use client"`, no props. State: one particle descriptor (`season`, `xPct`, `yPct`, `sizePx`, `rotDeg`, `phase: "in" | "out"`) or null. Mount effect:
1. Bail if `window.matchMedia("(prefers-reduced-motion: reduce)").matches`.
2. Bail if `getHolidaySeason(new Date())` is null.
3. Otherwise run a timer chain (store all `setTimeout` handles for cleanup):
   - spawn: `xPct` 4–88, `yPct` 6–82, `rotDeg` −14…14; size: tree 24–56px, firework burst 44–80px; phase `"in"`.
   - after `450 + holdMs` set phase `"out"` (hold: tree 1200–2200ms, firework 350ms).
   - after 450ms clear the particle; after `gapMs` (tree 1800–3600ms, firework 1200–2800ms) spawn again — loop forever.
4. `visibilitychange` listener: hidden → clear timers + clear particle; visible → restart the chain (mirrors the vanilla rotation script's pattern in `premium-hero.tsx`).
5. Unmount cleanup: clear timers and listener.

Rendering: overlay div `absolute inset-0 z-10 pointer-events-none` + `aria-hidden="true"`. The particle is absolutely positioned via inline `left`/`top` percentages with `--holiday-rot` set; class `holiday-festive-in` or `holiday-festive-out` by phase.

Art (inline SVG / spans, gold tones only — no raster assets exist):
- Tree: 3-tier pine silhouette (`#d9bd7c`), 5-point star on top (`#ead7a4`), small trunk (`#b18a51`).
- Firework: container `relative` with ~10 small round dots (3px, colors cycling `#d9bd7c`/`#ead7a4`/`#fff9ed`), each with `--tx`/`--ty` computed from evenly-spread angles plus small random jitter and a distance of 50–68% of the burst size, all running `holiday-firework-dot` simultaneously.

No framer-motion: plain CSS animations + timers keep the bundle untouched (matches the hero's existing vanilla-script spirit and the CLAUDE.md rule that animations live in lightweight CSS/GSAP only).

- [ ] **Step 5: Mount in `src/components/sections/premium-hero.tsx`**

Import `HeroFestivePopups` and render `<HeroFestivePopups />` inside the `<section className="relative overflow-hidden bg-[#10211c] ...">`, immediately after the existing background-layers `<div className="absolute inset-0">...</div>` block and before the `container-premium` grid. Zero changes to existing hero code.

- [ ] **Step 6: Run tests to verify they pass**

Run: `node --test tests/holiday-season.test.mjs`
Expected: all 8 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/hero-festive-popups.tsx src/app/globals.css src/components/sections/premium-hero.tsx tests/holiday-season.test.mjs
git commit -m "feat(holiday): hero tree pop-ups switching to fireworks after midnight"
```

---

### Task 4: Full verification

**Files:** none new (verification only; fixes go back through the owning task's steps).

- [ ] **Step 1: Lint + build**

Run: `npm run lint` then `npm run build`
Expected: both pass; no new warnings referencing holiday files. Build output still shows home/services/contact as static (`○`) — the client correction in Task 2 is what makes the midnight switch work without a redeploy.

- [ ] **Step 2: Full test suite**

Run: `node --test tests/`
Expected: all test files pass (no regressions in the 34 pre-existing tests).

- [ ] **Step 3: Manual smoke on `npm run dev`**

- Homepage + one service page: bar visible above header with Christmas copy; trees pop up at random hero positions, behind text and CTAs; clicking hero CTAs still works (pointer-events pass through).
- Season switch simulation: temporarily edit `src/lib/holiday.ts` instants so "now" falls in the new-year window (or shift `seasonEnd`), reload → bar shows New Year copy, hero shows firework bursts; then `git checkout src/lib/holiday.ts` to revert.
- Reduced motion: DevTools → Rendering → emulate `prefers-reduced-motion: reduce` → reload → no pop-ups; bar still renders.
- Admin: `/login` (or any admin route) shows no bar.
- Console: no hydration mismatch warnings on the homepage (initial state comes from the SSR'd prop).

- [ ] **Step 4: Final commit (only if Step 3 produced fixes)**

```bash
git add -A && git commit -m "fix(holiday): verification fixes from manual smoke"
```