# New Week Document Preparation Advert Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a polished vertical Monday advert with continuous narration and captions timed to the actual synthesized speech.

**Architecture:** A campaign JSON drives a dedicated Remotion composition. A dedicated Edge TTS helper trims only clip-boundary silence, concatenates the voice clips without padding, and returns measured scene durations used by the Remotion sequences.

**Tech Stack:** Remotion 4, React, TypeScript, Node.js, Microsoft Edge TTS, FFmpeg/ffprobe, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-14-new-week-document-preparation-design.md`

## Global Constraints
- 1080 × 1920 at 30 fps.
- Use `en-NG-AbeoNeural`.
- Every displayed caption must exactly match the narration for that scene.
- Scene start/end times must derive from measured speech durations.
- Do not insert silence padding between narration clips.
- Include continuous low-volume original instrumental music; no third-party samples.
- No deployment, merge, website changes or social publishing.

## Review Focus
- Empty/invalid speech clip: fail the render before creating an MP4.
- Narration longer than expected: derive total duration from actual measured speech, not a hard-coded runtime.
- Caption mismatch: reject campaign data before TTS.
- Missing audio or effectively silent MP4: fail final verification.
- Long silence at a scene boundary: concatenate trimmed clips without padding and assert the renderer uses measured contiguous durations.

---

### Task 1: Campaign contract and regression tests

**Files:**
- Create: `video-worker/campaigns/2026-12-14-new-week-documents.json`
- Test: `video-worker/tests/new-week-documents.test.mjs`

- [ ] Define six ordered scenes: hook, requirements, verify-details, organize, support, CTA.
- [ ] Require Nigerian English voice, verbatim caption/narration pairs, website URL and no unsupported promises.
- [ ] Verify test expectations against campaign content.

### Task 2: Continuous narration generation

**Files:**
- Create: `video-worker/edge-tts-continuous.mjs`
- Test: existing campaign test checks trimming, measured durations and absence of silence padding.

- [ ] Generate each scene with Edge TTS.
- [ ] Trim leading/trailing encoder silence only; convert clips to consistent WAV format.
- [ ] Concatenate the trimmed clips with no inserted silence or padding.
- [ ] Return measured per-scene durations and total duration.

### Task 3: Remotion composition and renderer

**Files:**
- Create: `video-worker/src/NewWeekDocuments.tsx`
- Modify: `video-worker/src/root.tsx`
- Create: `video-worker/scripts/render-new-week-documents.mjs`

- [ ] Create six distinct animated scenes in the existing navy/gold brand style.
- [ ] Use measured speech durations for both scene sequences and captions.
- [ ] Add original continuous background music beneath narration.
- [ ] Verify exact audio/video duration, vertical dimensions, and audible audio.

### Task 4: CI render and progress documentation

**Files:**
- Create: `.github/workflows/liberty-new-week-documents.yml`
- Create: `docs/superpowers/progress/2026-12-14-new-week-document-preparation.md`

- [ ] Run tests, TypeScript checks and Remotion render in GitHub Actions.
- [ ] Upload the MP4 artifact.
- [ ] Record commit, run, test, render and artifact evidence.
- [ ] Update the existing PR #10 description; do not merge or deploy.
