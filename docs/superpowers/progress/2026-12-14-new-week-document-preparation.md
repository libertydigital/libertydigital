# Progress — New Week Document Preparation Advert

- 2026-12-14: Implementation started from the user's approved Monday campaign direction.
- Existing branch reused: `video/nin-two-person-conversation`; existing PR #10 remains the integration vehicle. No additional branch created.
- Design: `docs/superpowers/specs/2026-12-14-new-week-document-preparation-design.md`.
- Plan: `docs/superpowers/plans/2026-12-14-new-week-document-preparation.md`.
- Campaign: `video-worker/campaigns/2026-12-14-new-week-documents.json`.
- New composition: `video-worker/src/NewWeekDocuments.tsx`; registered as `NewWeekDocuments` in `video-worker/src/root.tsx`.
- Narration: one `en-NG-AbeoNeural` clip per scene. The dedicated helper trims only leading/trailing clip silence and concatenates clips directly, without padding between scenes. It returns measured durations used for the scene sequences and caption lifetimes.
- Captions: exact copies of the narration; each appears at the same sequence frame as its corresponding voice clip.
- Renderer: `video-worker/scripts/render-new-week-documents.mjs`; checks campaign consistency, audio, measured duration, vertical 1080×1920 dimensions and final MP4 audio.
- CI: `.github/workflows/liberty-new-week-documents.yml`; runs tests, TypeScript, Remotion render and uploads the MP4 artifact.
- Scope controls: no website edits, preview/production deployments, merge or social publishing.
- Verification status: awaiting GitHub Actions result. Do not claim the MP4 is ready until CI render and artifact checks pass.
