# NIN Two-Person Conversation Video — Design

## Intent
Create a vertical social video for Liberty Digital Consulting built around a natural conversation: one person asks how to obtain or sort out a Nigerian NIN; a second person recommends Liberty Digital and mentions its other document-support services.

## Audience and message
Nigerians living in Italy who need help understanding document processes. The conversation should feel like a genuine recommendation between two acquaintances, not a scripted corporate announcement.

## Goals
- Give the two speakers clearly distinct voices and visible speaker turns.
- Keep every spoken line synchronized with the matching speaker and on-screen dialogue.
- Mention NIN, Nigerian passport assistance, BVN, eVisa, affidavits, document legalisation and document preparation.
- Use the existing Remotion 1080x1920 renderer, existing Kokoro local TTS and original generated music.
- Produce one downloadable MP4 artifact and a written production record.

## Non-goals
- No website changes, Vercel deployment, preview deployment, or social-platform publishing.
- No claims of government affiliation, guaranteed approval, or fixed official processing times.
- No claim of true lip-sync. The visual treatment uses speaker-focused conversational shots and speech bubbles rather than synthetic lip animation.

## Creative direction
A 40–50 second, 9:16 scene-led conversation in a modest, welcoming Italian café. Two fictional Nigerian adults in their late 20s/30s talk naturally across a small table. Alternate medium shots, speaker-focused framing, and brief two-shot reactions. Dialogue captions identify the active speaker; each voice uses a different supported Kokoro voice. Music remains subtle beneath dialogue.

## Dialogue
Person 1: “Please, do you know how I can get my NIN sorted out? I’m not sure where to begin.”
Person 2: “You can speak to Liberty Digital Consulting. They help Nigerians in Italy with NIN-related document support and guidance.”
Person 1: “Oh, is that all they do?”
Person 2: “No. They also help with Nigerian passport applications and renewals, BVN, eVisa support, affidavits, document legalisation and getting your paperwork properly prepared.”
Person 1: “That could save me a lot of running around. How do I contact them?”
Person 2: “Just message Liberty Digital Consulting. Explain what document you need, and they’ll guide you on the next steps. Make sure you confirm the current requirements for your case.”

## Implementation approach
Extend the existing video-worker with a campaign-specific Remotion composition and script. Generate each dialogue turn separately with one of two existing Kokoro voices, pad each clip to its scene boundary, concatenate the audio, and play it against the matching scene. Keep the current generic LibertyShort renderer unchanged to avoid regressions. A manual GitHub Actions workflow renders the campaign and uploads the MP4 as a downloadable artifact.

## Constraints
- Reuse the existing video-worker dependencies and Remotion version 4.0.534.
- No paid voice/video APIs.
- Render through GitHub Actions; no Vercel or site deployment.
- Keep the generated media fictional and avoid real customer likenesses.
