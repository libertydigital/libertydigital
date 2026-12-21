# Christmas + New Year greetings — design

Date: 2026-12-21 · Status: approved (owner: "do it in two ways… Happy New Year with fireworks") · Size: small

## Intent

Two-phase festive touch for the holiday season on public marketing pages only.
Greetings only — no availability claims, no new colors, no changes to existing
layouts, sections, or service cards. The forest-green + champagne-gold palette is
already festive; everything ships in those tones.

## Two phases

**Phase 1 — Christmas: Dec 20 → Dec 31, 23:59 (Rome/Lagos local)**
- Bar: forest green `#0e3527`, champagne gold `#ead7a4`, one line:
  "Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome."
- Hero pop-ups: small gold Christmas trees, one at a time — pop in (scale + fade,
  ~450ms), hold (~1.2–2.2s), fade out (~450ms), random gap (~1.8–3.6s), repeat.
  Sizes 24–56px, slight random rotation, peak opacity ~0.7, behind hero content
  (z-10 under the z-20 text/CTA column) so nothing covers a CTA.

**Phase 2 — New Year: Jan 1, 00:00 → end of Jan 6 (Rome/Lagos local)**
- Bar swaps to: "Happy New Year from all of us at Liberty Digital, Rome."
- Hero pop-ups swap from trees to gold firework bursts — same mechanism
  (random position in hero, one at a time): burst of ~10 gold particles expanding
  outward + fading (~700ms), random gap, repeat. Same z-10/aria-hidden/reduced-motion
  guarantees.

## Key mechanics (owner-confirmed instant)

- **Switch instant**: 2027-01-01T00:00+01:00 — midnight for both Rome (CET) and
  Lagos (WAT), which are both UTC+1 in January. Deterministic instants in
  `src/lib/holiday.ts`; `getHolidaySeason(date)` returns `'christmas' | 'new-year' | null`.
  SSR and client agree by construction — no hydration mismatch, no layout shift.
- **Bar**: server component in `(site)/layout.tsx`, above the sticky `<Header />`
  (scrolls away naturally; admin/login untouched).
- **Pop-ups**: client component inside `PremiumHero`; season computed server-side and
  passed as a prop (baked into SSR HTML). `aria-hidden`, `pointer-events-none`,
  transform/opacity-only keyframes, timers paused on `visibilitychange`, disabled
  entirely under `prefers-reduced-motion`.
- **Tree/firework art**: custom inline SVG in gold tones (`#d9bd7c`, `#ead7a4`,
  `#fff9ed`) — zero new assets, crisp, on-palette.
- **Season end**: Jan 7, 00:00+01:00 (through Jan 6) — adjustable by owner.

## Approaches considered

- **Snowfall overlay** — rejected: flashy, violates the site's motion rules.
- **Static ornaments only** — rejected by owner: wants the bar plus playful pop-ups.
- **Fireworks literally inside the sticky nav bar** — not chosen: the bar is slim and
  scrolls; fireworks read better in the hero where the trees were. Easy to move if
  owner insists.

## Non-goals

No hero rotation changes, no new dependencies, no admin-page changes, no
hours/availability text, no changes to service cards or footer structure.

## Testing

- `tests/holiday-season.test.mjs` (existing .mjs pattern) covering
  `getHolidaySeason` boundaries: Dec 19 off, Dec 20 christmas, Dec 31 23:59 christmas,
  Jan 1 00:00+01:00 new-year, Jan 6 new-year, Jan 7 off.
- Manual: `npm run dev` — both phases (via clock override or temp boundary), pop-ups
  cycling, none under reduced-motion emulation, nothing on admin pages;
  `npm run build` and `npm run lint` pass.