# NIN Two-Person Conversation Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a downloadable vertical Liberty Digital NIN conversation advert with two distinct speakers, scene-synchronized speech, captions, and original background music.

**Architecture:** Add a campaign-only Remotion composition and a campaign render script. Extend Kokoro scene synthesis to allow a validated voice per scene while preserving the existing default voice behavior. A manual GitHub Actions workflow runs TTS and Remotion, validates audio/video output, and uploads one MP4 artifact.

**Tech Stack:** Node.js 22, Remotion 4.0.534, React 19, Kokoro JS, FFmpeg, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-07-nin-two-person-conversation-design.md`

## Global Constraints
- Use the existing `video-worker` package and Remotion 4.0.534.
- Keep the current `LibertyShort` composition behavior unchanged.
- Use only supported Kokoro voices already in `kokoro.mjs`.
- Render 9:16 at 1080x1920 and 30 fps.
- Do not trigger any Vercel deployment, preview deployment, or social publishing.
- Do not claim lip-sync; use speaker-focused visual scenes and timed dialogue captions.

## Review Focus
- Unknown speaker voice: reject unsupported voice names rather than silently falling back.
- Scene durations: reject invalid or too-short scene timings.
- Speech overflow: fail rather than cut dialogue off at a scene boundary.
- Missing audio: fail render validation if the final MP4 has no audible dialogue or music.
- Workflow trigger: manual dispatch only; never deploy the website.

---

### Task 1: Add per-scene Kokoro voice selection

**Files:**
- Modify: `video-worker/kokoro.mjs`
- Test: `video-worker/tests/kokoro.test.mjs`

**Interfaces:**
- Consumes existing `generateTimedSceneNarration({scenes, outputPath, env, loadModel})`.
- Produces support for optional `scene.voice` validated against the existing voices set. When omitted, preserve `selectVoice(env)`.

- [ ] Add tests for distinct supported voices across adjacent scenes and rejection of an unsupported scene voice.
- [ ] Run the focused test and confirm the new assertions fail before implementation.
- [ ] Select each scene's requested voice through the existing validation helper, leaving environment default behavior unchanged.
- [ ] Run focused and full video-worker tests.

### Task 2: Add the conversation composition and campaign data

**Files:**
- Create: `video-worker/src/NinConversation.tsx`
- Create: `video-worker/campaigns/2026-12-07-nin-conversation.json`
- Modify: `video-worker/src/root.tsx`

**Interfaces:**
- Composition ID: `NinConversation`.
- Scene fields: `speaker: "A" | "B"`, `dialogue: string`, `seconds: number`, `visual: "two-shot" | "speaker-a" | "speaker-b"`, `voice: string`.
- Six alternating dialogue scenes; total duration between 40 and 50 seconds.

- [ ] Implement a speaker-aware vertical conversation layout with distinct speaker focus, dialogue cards, speaker labels, brand footer and readable captions.
- [ ] Register the new composition without changing the existing `LibertyShort` registration.
- [ ] Validate scene order, total duration and all required service mentions.

### Task 3: Add the render script and workflow

**Files:**
- Create: `video-worker/scripts/render-nin-conversation.mjs`
- Create: `.github/workflows/liberty-nin-conversation.yml`

**Interfaces:**
- Script reads the campaign JSON, calls `generateTimedSceneNarration`, creates the original music bed, writes Remotion props, renders `NinConversation`, and verifies the MP4 audio.
- Workflow is `workflow_dispatch` only and uploads `liberty-nin-conversation.mp4` as a 30-day artifact.

- [ ] Add validation for script, scene durations, output size, video duration and audible audio.
- [ ] Add a manual-only GitHub Actions workflow using Node 22, FFmpeg, npm dependencies and artifact upload.
- [ ] Ensure no deploy command or Vercel action exists in the workflow.

### Task 4: Document and verify

**Files:**
- Create: `docs/superpowers/progress/2026-12-07-nin-two-person-conversation.md`

- [ ] Document dialogue, implementation, workflow usage, limitations and artifact location.
- [ ] Run `npm test` in `video-worker`.
- [ ] Run TypeScript/Remotion composition discovery and a full render through GitHub Actions.
- [ ] Inspect workflow logs, artifact metadata, MP4 duration, video stream, audio stream and non-silent audio.
- [ ] Create a PR, merge only after checks pass, and delete the feature branch after merge.
- [ ] Do not deploy the website.
