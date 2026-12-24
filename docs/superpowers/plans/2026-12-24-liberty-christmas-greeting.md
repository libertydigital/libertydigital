# Christmas Greeting Video Implementation Plan

> **For agentic workers:** execute inline; tasks use checkbox tracking.

**Goal:** Render an 8-second vertical Christmas greeting MP4 using the existing Remotion worker and GitHub Actions.
**Architecture:** Add a dedicated Remotion composition and a workflow that renders it on the feature branch and uploads the MP4 as an artifact.
**Tech Stack:** Remotion 4, React, GitHub Actions.
**Spec:** docs/superpowers/specs/2026-12-24-liberty-christmas-greeting-design.md

## Global Constraints
- Do not deploy the website or merge to main.
- Use the official repository logo asset.
- Keep output vertical 1080x1920 at 30 fps.
- Provide the rendered MP4 as a downloadable artifact.

## Review Focus
- Official logo asset exists at the configured path.
- Office image path exists and loads in Remotion.
- Composition duration remains 8 seconds.
- Workflow artifact upload fails if no MP4 is produced.

### Task 1: Add Remotion composition
- [x] Create video-worker/src/christmas.tsx with animated fireworks, office image reveal, greeting and official logo.
- [x] Update video-worker/src/root.tsx to register LibertyChristmas.

### Task 2: Add GitHub Actions render
- [x] Create .github/workflows/render-liberty-christmas.yml to install dependencies, render and upload MP4.
- [x] Document progress and verification results.

### Task 3: Verify
- [x] Confirm source assets and composition registration.
- [x] Run the workflow and verify the successful MP4 artifact.
- [x] Keep changes on feature branch; no deployment or merge.
