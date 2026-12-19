# Progress — Document Request and Tracking Advert

- 2026-12-12: Design approved by user.
- Design spec committed at `docs/superpowers/specs/2026-12-12-document-request-tracking-ad-design.md`.
- Existing branch: `video/nin-two-person-conversation`; base/head before plan: `7855ec684077da75ebe9f4a1935cbf98f483678b`.
- Existing PR #10 reused. No new branch.
- Current status: implementation plan recorded; no code implementation, render, merge or deployment performed yet.
- Constraints: no production or preview deployment; no merge; no social publishing; preserve NIN campaign.
- Planned work: campaign contract/tests; Remotion composition/captions; Edge TTS renderer and isolated workflow; render verification and PR documentation.

- Campaign contract added: seven scenes, exactly 60 seconds; one en-NG-AbeoNeural voice; each caption is identical to its narration.
- Automated checks added for scene order/duration, voice consistency, official WhatsApp link, canonical site URL, tracker requirements, privacy and unsupported claims.
- Remotion composition, composition registration, Edge TTS renderer and isolated GitHub Actions workflow authored. The renderer validates exact duration, dimensions, audio stream and audible output.
- Timing adjustment: 8 / 10 / 8 / 14 / 9 / 6 / 5 seconds = 60 seconds; WhatsApp line shortened to fit its six-second scene.
- Verification status: remote CI/render still pending. No local project runtime is attached, so no local test or render is claimed.

- Regression review: initial test for the WhatsApp banner animation failed because the ticker motion and CTA pointer positioning were not implemented. The source was updated; an intermediate TypeScript syntax issue from an escaped newline was caught by CI and corrected.
- Final verification on commit `3708aa834c9957367c68b8fed574e8b69d38e527`:
  - Document advert GitHub Actions run `48980414186`: success.
  - Node test suite: 37 passed, 0 failed.
  - TypeScript check: success.
  - Remotion render: success; duration 60.011 seconds; 1080x1920 H.264 video with AAC audio.
  - Edge TTS voice: `en-NG-AbeoNeural`; measured speech segment durations: 7.344, 8.712, 7.536, 8.352, 8.544, 5.448 and 3.312 seconds. Caption visibility is tied to these measured speech durations.
  - MP4 artifact: `liberty-document-request-tracking-2026-12-12`, artifact ID `16618894910`, 3,722,261-byte MP4, retained until 2027-01-11.
  - Downloadable artifact: https://github.com/libertydigital/libertydigital/actions/runs/48980414186/artifacts/16618894910
  - Downloaded artifact and independently checked with ffprobe; contact sheet inspected across all seven story scenes, including the final WhatsApp pointer placement.
- Final review: self-review (no subagent tool available). Read the complete new composition, campaign, renderer, workflow, tests and plan; compare range `7855ec684077da75ebe9f4a1935cbf98f483678b..3708aa834c9957367c68b8fed574e8b69d38e527`.
- Minor deferred: `video-worker/src/DocumentRequestTracking.tsx` uses dense one-line JSX for several visual scenes; rendering and type checks pass, but formatting it into smaller components would improve future editability. No functional blocker identified.
- PR #10 remains open and unmerged. No production deployment, preview deployment, website change or social publishing occurred.
