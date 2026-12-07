# NIN Two-Person Conversation Video — Progress

Date: 7 December 2026
Repository: `libertydigital/libertydigital`
Branch: `video/nin-two-person-conversation`
Pull request: #10

## Requested outcome
A vertical video structured as a natural conversation. Person 1 asks how to sort out their Nigerian NIN. Person 2 recommends Liberty Digital Consulting and lists its additional document services.

## Dialogue and structure
- Six alternating dialogue turns, approximately 43 seconds total.
- Person 1 voice: Kokoro `af_heart`.
- Person 2 voice: Kokoro `am_michael`.
- Every dialogue turn is synthesized independently and padded to its own scene duration so speaker changes and visuals remain aligned.
- The video composition presents a speaker label, dialogue caption and speaker-focused treatment for each turn.
- Other services mentioned: Nigerian passport applications/renewals, BVN, eVisa support, affidavits, document legalisation and document preparation.
- Final line asks viewers to message Liberty Digital and confirm current requirements for their case.

## Implemented
- Added per-scene Kokoro voice selection with validation while retaining the existing default voice for legacy jobs.
- Added tests for correct speaker voice routing and rejection of unsupported voice IDs.
- Added the `NinConversation` Remotion composition and campaign storyboard.
- Added a campaign renderer that stages approved repository media, generates two voices and an original music bed, renders a 1080x1920 MP4, and checks duration, dimensions and audible audio.
- Added a GitHub Actions workflow that runs tests, type-checks, renders the video and uploads the MP4 artifact. It runs on feature-branch pushes and also supports manual dispatch; it has no deployment or social-publishing steps.
- Added design and implementation plan documents.

## Safety and release boundaries
- No Vercel deployment or preview deployment.
- No website content or application changes.
- No social publishing.
- No government affiliation or guaranteed outcome claims.
- The video uses a speaker-focused conversational treatment; it does not claim frame-accurate lip-sync.

## Verification
- The connected GitHub Actions status lookup returned no workflow runs for the latest feature-branch commit. The workflow file is present, but its test/render job has not been independently observed running.
- The renderer tests, TypeScript check, Remotion composition discovery and MP4 artifact validation remain unverified.
- Do not merge until the workflow has run successfully and the MP4 artifact is inspected.
- After merge, delete the feature branch. Do not deploy the website without separate owner approval.

## Artifact
Expected GitHub Actions artifact: `liberty-nin-conversation-2026-12-07` (MP4, 30-day retention).
