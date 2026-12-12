# NIN Two-Person Conversation Video — Progress

Date: 7 December 2026
Repository: `libertydigital/libertydigital`
Branch: `video/nin-two-person-conversation`
Pull request: #10

## Requested outcome
A vertical video structured as a natural conversation. Person 1 asks how to sort out their Nigerian NIN. Person 2 recommends Liberty Digital Consulting and lists its additional document services.

## Dialogue and production
- Six alternating dialogue turns, 44 seconds total.
- Speaker A uses Microsoft Edge Neural voice `en-NG-EzinneNeural` (Nigerian English, female).
- Speaker B uses Microsoft Edge Neural voice `en-NG-AbeoNeural` (Nigerian English, male).
- Spoken dialogue spells out N-I-N and B-V-N; on-screen captions retain standard abbreviations.
- Each turn is synthesized separately and padded to its scene duration.
- Other services mentioned: Nigerian passport applications/renewals, BVN, eVisa, affidavits, document legalisation and document preparation.
- Final line asks viewers to message Liberty Digital and confirm current requirements for their case.

## Implemented
- Added the `NinConversation` Remotion composition and campaign storyboard.
- Added scene-aligned speech generation with two distinct Nigerian English neural voices.
- Added original background music, captions, speaker labels and a 1080x1920 renderer.
- Added validation for scene durations, supported voices, MP4 dimensions, duration and audible audio.
- Added a GitHub Actions workflow that tests, type-checks, renders and uploads the MP4 artifact. No deployment or social publishing steps exist.
- Replaced Kokoro after its phonemizer runtime repeatedly exited with code 7 on Node 20 and 22.
- Shortened and retimed the service-list dialogue after the first Edge TTS render correctly rejected speech that exceeded its scene.

## Safety and release boundaries
- No Vercel deployment or preview deployment.
- No website content or application changes.
- No social publishing.
- No government affiliation or guaranteed outcome claims.
- Speaker-focused conversational visuals are used; no claim of frame-accurate lip-sync.

## Verification
- The separate NIN video CI workflow passed after the Edge TTS migration.
- The first Edge TTS render generated speech successfully but rejected one overlong scene; scene text and timing have now been adjusted.
- Final MP4 rendering and artifact inspection are pending.
- Do not merge until the MP4 workflow completes successfully and the artifact is inspected.
- After merge, delete the feature branch. Do not deploy the website without separate owner approval.

## Artifact
Expected GitHub Actions artifact: `liberty-nin-conversation-2026-12-07` (MP4, 30-day retention).
