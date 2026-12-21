# Christmas + New Year Greetings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a two-phase seasonal greeting to Liberty Digital's public pages — a Christmas announcement bar + hero tree pop-ups (Dec 20–31), switching automatically at midnight Jan 1 to a Happy New Year bar + gold firework bursts (through Jan 6).

**Architecture:** A pure `src/lib/holiday.ts` season resolver (deterministic UTC+1 instants) feeds two components: the announcement bar (client component; server bakes `initialSeason` prop for zero layout shift, a client effect corrects/switches/hides after mount so static pages transition without a redeploy) and hero particle pop-ups (client component, purely client-side, renders nothing outside the season or under reduced motion).

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS (existing), CSS keyframes in `globals.css`, `node:test`. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-21-christmas-greetings-design.md`

## Global Constraints

- No new npm dependencies. No colors outside the existing palette: `#0e3527` (forest bar bg), `#ead7a4` (champagne text), `#d9bd7c` (gold), `#fff9ed` (warm white).
- Animation restricted to `transform` and `opacity` only (AGENTS.md motion rules). No spinning, no flashy effects.
- `prefers-reduced-motion: reduce` → hero pop-ups disabled entirely; the bar has no animation so it may render.
- Public marketing pages only (`src/app/(site)/`). Admin, login, API routes untouched.
- Existing hero rotation, header, footer, service cards: zero behavioral or layout changes.
- Bar copy is fixed (verbatim):
  - Christmas: `Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome.`
  - New Year: `Happy New Year from all of us at Liberty Digital, Rome.`
- Season instants (fixed, Rome/Lagos are both UTC+1 in these months):
  - `christmasStart = 2026-12-20T00:00:00+01:00`
  - `newYearStart = 2027-01-01T00:00:00+01:00` (the owner's "by 00:00 january 1st 2027" instant)
  - `seasonEnd = 2027-01-07T00:00:00+01:00` (through end of Jan 6; owner-adjustable)
- Tests run with `node --test tests/<file>` (no npm test script exists; Node v26 strips TS types from `.ts` imports natively — existing tests already do this, see `tests/blog-curated.test.mjs`).

## Review Focus

Failure modes the spec implies but component-level tests can't fully cover; each is pinned by a named test or a manual step in its owning task:

1. **Exact midnight switch** (Jan 1 00:00+01:00): a visitor at 23:59 Dec 31 must see Christmas; at 00:00 Jan 1, New Year. → Pinned by boundary tests in Task 1.
2. **Static pages must switch without a redeploy** (home/services are statically prerendered; a build-time date would freeze the bar). → Pinned by the client-correction effect in Task 2 + manual clock-shift step in Task 4.
3. **Reduced motion must kill pop-ups completely.** → Pinned by source test in Task 3 + manual DevTools emulation in Task 4.
4. **Pop-ups must never block clicks** (hero has the primary CTA). → `pointer-events-none` pinned by source test in Task 3; manual click-through in Task 4.
5. **No hydration mismatch** from the season prop. → Initial state comes from the SSR'd prop; manual console check in Task 4.
6. **Nothing on admin pages.** → Structural ((site) group only); manual spot check in Task 4.

---

### Task 1: Season resolver (`holiday.ts`) + tests

**Files:**
- Create: `src/lib/holiday.ts`
- Test: `tests/holiday-season.test.mjs`

**Interfaces:**
- Consumes: nothing (leaf module).
- Produces: `export type HolidaySeason = "christmas" | "new-year";` and `export function getHolidaySeason(date: Date): HolidaySeason | null`. Later tasks import both.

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
Expected: FAIL — cannot resolve `../src/lib/holiday.ts`.

- [ ] **Step 3: Implement `src/lib/holiday.ts`**

Signature: `export function getHolidaySeason(date: Date): HolidaySeason | null`.
Approach: three module-level instant constants (ISO strings with `+01:00` offsets, parsed once with `new Date(...)` or via `Date.parse` at module load); compare `date.getTime()` against them: `< christmasStart` → null, `< newYearStart` → `"christmas"`, `< seasonEnd` → `"new-year"`, else null. Plain type exports only — no enums or parameter properties (Node type-stripping constraint). No React, no side effects.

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
- Modify: `src/app/(site)/layout.tsx` (add import; render bar above `<Header />`)
- Test: `tests/holiday-season.test.mjs` (append source-pattern assertions, repo style from `tests/header-channel-ticker.test.mjs`)

**Interfaces:**
- Consumes: `getHolidaySeason`, `HolidaySeason` from Task 1.
- Produces: `<HolidayAnnouncementBar initialSeason={HolidaySeason | null} />` — a `"use client"` component. The site layout (server component) computes the season at render time and passes it; the component initializes state from the prop, then re-evaluates `getHolidaySeason(new Date())` in a mount effect and updates or hides accordingly.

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
Expected: Task 1 logic tests PASS; the two new bar tests FAIL (files don't exist / layout lacks the bar).

- [ ] **Step 3: Implement the bar component**

`src/components/layout/holiday-announcement-bar.tsx`, `"use client"`:
- Props: `{ initialSeason: HolidaySeason | null }`.
- `useState<HolidaySeason | null>(initialSeason)`; `useEffect` on mount re-runs `getHolidaySeason(new Date())` and `setSeason(...)` with the fresh value (covers: static-baked swap at midnight, hiding after Jan 6, and reviving if the bake was stale).
- Render `null` when season is null.
- Markup: `<div className="bg-[#0e3527] ..."><p className="text-center ...">{copy}</p></div>` where copy is the season's verbatim string from Global Constraints.
- Classes: slim — `px-4 py-2.5`, text `text-xs sm:text-sm font-medium tracking-wide text-[#ead7a4]`, subtle bottom edge `border-b border-[#d9bd7c]/20`. No animation, no transition, no interactivity (not dismissible — YAGNI).

- [ ] **Step 4: Wire into `src/app/(site)/layout.tsx`**

In the server layout: `const season = getHolidaySeason(new Date());` at the top of the component body; render `<HolidayAnnouncementBar initialSeason={season} />` as the first child inside `<div className="site-stage min-h-screen">`, immediately above `<Header />`. No other changes.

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
- Modify: `src/app/globals.css` (append keyframes + reduced-motion guard)
- Modify: `src/components/sections/premium-hero.tsx` (import + mount overlay inside the `<section data-premium-hero>`)
- Test: `tests/holiday-season.test.mjs` (append source-pattern assertions)

**Interfaces:**
- Consumes: `getHolidaySeason`, `HolidaySeason` from Task 1.
- Produces: `<HeroFestivePopups />` — a `"use client"`, prop-less component rendering an absolutely-positioned overlay (`inset-0 z-10 pointer-events-none`, `aria-hidden="true"`) inside the hero section, or nothing outside the season / under reduced motion.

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
Expected: prior tests PASS; the two new popups tests FAIL.

- [ ] **Step 3: Append keyframes to `src/app/globals.css`**

Follow the existing `channel-ticker` pattern (keyframes at top level, reduced-motion handling). Transform/opacity only:
- `@keyframes holiday-festive-in`: from `{ opacity: 0; transform: scale(0.55) rotate(var(--holiday-rot, 0deg)); }` to `{ opacity: 0.7; transform: scale(1) rotate(var(--holiday-rot, 0deg)); }`.
- `@keyframes holiday-festive-out`: to `{ opacity: 0; transform: scale(0.8) rotate(var(--holiday-rot, 0deg)); }`.
- `@keyframes holiday-firework-dot`: from `{ opacity: 0.9; transform: translate(0, 0) scale(1); }` to `{ opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0.35); }`.
- Helper classes: `.holiday-festive-in { animation: holiday-festive-in 450ms ease-out both; }`, `.holiday-festive-out { animation: holiday-festive-out 450ms ease-in both; }`, `.holiday-firework-dot { animation: holiday-firework-dot 700ms ease-out both; }`.

- [ ] **Step 4: Implement the popups component**

`src/components/sections/hero-festive-popups.tsx`, `"use client"`, no props:
- State: current particle descriptor `{ season, xPct, yPct, sizePx, rotDeg, phase: "in" | "out" } | null`.
- Mount effect: bail if `matchMedia("(prefers-reduced-motion: reduce)").matches`; bail if `getHolidaySeason(new Date())` is null. Otherwise run a timer chain (all `window.setTimeout` handles tracked for cleanup):
  1. spawn: random `xPct` 4–88, `yPct` 6–82, `rotDeg` −14 to 14; size: tree 24–56px, firework 44–80px; phase "in".
  2. after `450 + holdMs` (hold: tree 1200–2200ms, firework 350ms) set phase "out".
  3. after another 450ms clear the particle, then schedule the next spawn after `gapMs` (tree 1800–3600ms, firework 1200–2800ms) and loop.
- `visibilitychange` listener: on hidden, clear all timers and clear the particle; on visible, restart the chain (mirror the existing hero script's pattern in `premium-hero.tsx`).
- Cleanup: clear all timers and listeners on unmount.
- Rendering: overlay div (`absolute inset-0 z-10 pointer-events-none`, `aria-hidden="true"`). When a particle exists, position it with inline `left/top` percentages and set `--holiday-rot` (plus `--tx`/`--ty` for firework dots). Apply `holiday-festive-in`, swapping to `holiday-festive-out` when phase is "out".
- Art (inline SVG, gold tones only):
  - Tree: simple 3-tier pine silhouette filled `#d9bd7c`, small 5-point star on top filled `#ead7a4`, trunk `#b18a51`.
  - Firework: a burst container with ~10 small round dots (3px) in `#d9bd7c` / `#ead7a4` / `#fff9ed`, each with inline `--tx`/`--ty` computed from evenly-spread random angles and a distance scaled to the burst size (28–52px), all running `holiday-firework-dot` simultaneously from burst start.
- No framer-motion needed (plain CSS animations + timers keep the bundle light, matching the hero's vanilla-script spirit).

- [ ] **Step 5: Mount in `src/components/sections/premium-hero.tsx`**

Import `HeroFestivePopups` and render `<HeroFestivePopups />` inside the `<section className="relative overflow-hidden bg-[#10211c] ...">` — immediately after the existing background-layers `<div className="absolute inset-0">...</div>` block, before the `container-premium` grid. The overlay is `z-10`; hero content is `z-20`, so trees/fireworks appear behind text, imagery, and CTAs. No changes to any existing hero code.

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
Expected: both pass with no new warnings referencing holiday files.

- [ ] **Step 2: Full test suite**

Run: `node --test tests/`
Expected: all test files pass (no regressions).

- [ ] **Step 3: Manual smoke on `npm run dev`**

- Homepage + one service page: bar visible above header with Christmas copy; trees pop up in the hero at random positions, behind text, never covering CTAs; clicking through the hero works (pointer-events pass).
- Bar swap without redeploy: temporarily edit `src/lib/holiday.ts` instants so "now" falls in the new-year window (e.g. shift `seasonEnd`), reload → bar shows the New Year copy and hero shows firework bursts; then **revert the edit** (`git checkout src/lib/holiday.ts`) and confirm the file is clean.
- Reduced motion: DevTools → Rendering → emulate `prefers-reduced-motion: reduce` → reload → no pop-ups; bar still renders.
- Admin: `/login` or any admin route shows no bar.
- Console: no hydration mismatch warnings on the homepage.

- [ ] **Step 4: Final commit (only if Step 3 produced fixes)**

```bash
git add -A && git commit -m "fix(holiday): verification fixes from manual smoke"
```
