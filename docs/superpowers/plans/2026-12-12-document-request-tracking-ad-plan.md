# Document Request and Tracking Advert — Implementation Plan

Spec: docs/superpowers/specs/2026-12-12-document-request-tracking-ad-design.md
Branch: video/nin-two-person-conversation
Base: 7855ec684077da75ebe9f4a1935cbf98f483678b
Execution: inline, GitHub-backed edits; no local worktree/runtime is attached in this session.

## Global constraints
- 60 seconds, 1080x1920, 30fps; Edge TTS voice en-NG-AbeoNeural.
- Caption text must exactly match speech and be aligned to phrase audio.
- Use verified website behavior and illustrative/non-customer tracking data only.
- No website code, Vercel deployment, preview deployment, social publishing, merge, or new branch.
- Keep the existing NIN campaign intact; isolate workflow triggers to the new campaign's files and shared renderer/composition files only where required.
- Update progress documentation during implementation.

## Task 1 — Campaign contract and regression tests
Interfaces: campaign JSON is consumed by renderer and Remotion composition; tests validate campaign content before renderer changes.
1. Add campaign JSON with exact 60-second scene timeline and phrase-level narration/captions.
2. Add tests first for duration sum, scene count/timing, single supported voice, exact caption/narration equality, verified WhatsApp channel URL, canonical website URL, and forbidden unsupported claims/customer data.
3. Run the existing Node test suite and new tests in GitHub Actions.
Expected: all campaign contract tests pass; existing NIN tests remain green.

## Task 2 — Remotion composition and caption timing
Interfaces: Task 1 campaign JSON schema; existing root.tsx composition registry and Remotion dependencies.
1. Add a dedicated composition showing the request form, LDC reference confirmation, tracking lookup/result, ticker click and URL end card.
2. Render captions from the same phrase-level narration records used by TTS. Use segment start/end timing derived from actual speech duration, not guessed independent caption timing.
3. Keep UI labels and illustrative tracking state faithful to the design spec.
4. Register composition without changing existing compositions.
Expected: TypeScript passes; composition duration is exactly 1800 frames.

## Task 3 — TTS renderer, validation and dedicated workflow
Interfaces: campaign JSON, composition ID, existing edge-tts.mjs/audio.mjs/media.mjs helpers.
1. Add a renderer that synthesizes the approved Nigerian English voice per phrase, concatenates exact 60-second narration, creates original low-volume music, and renders MP4.
2. Captions use phrase segments with actual audio segment timings; validate caption coverage and no speech/caption text drift.
3. Validate ffprobe duration, 1080x1920 dimensions, video/audio streams, audio presence, and output file.
4. Add workflow path filters so this new workflow runs for its campaign and related video implementation files; avoid accidental duplicate NIN renders.
Expected: workflow tests and type-check pass; artifact MP4 is exactly 60 seconds and valid.

## Task 4 — Render review, docs and PR update
1. Inspect workflow job logs and artifact metadata; download artifact and inspect representative frames/audio if available.
2. Fix any failures using tests-first and rerun the workflow.
3. Update progress log with commits, workflow run, render metadata, artifact reference, and limitations.
4. Update PR #10 title/body to include both video campaigns.
Expected: PR contains complete implementation and a verified downloadable render artifact. Do not merge or deploy.

## Review focus
- TTS and captions are phrase-aligned to the actual synthesized speech.
- No clipped narration, over-speed voice, incorrect timing, or missing audio.
- Tracking result is clearly marked illustrative and does not imply a real request.
- Top announcement banner is clearly shown and the “Join channel” action is legible.
- Existing NIN campaign and workflow remain unaffected.
