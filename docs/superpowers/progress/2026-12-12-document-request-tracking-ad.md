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
