# New Week Document Preparation Advert — Design

## Intent
Create a short vertical Monday advert for Liberty Digital Consulting. It should prompt viewers to prepare documentation before starting applications and encourage them to confirm the requirements with the business.

## Goals
- Open with a direct new-week hook.
- Explain checking requirements, matching personal details, preparing clear copies and checking expiry dates.
- Position Liberty Digital Consulting as a source of document-preparation guidance.
- End with a direct contact CTA and canonical website.
- Use one natural Nigerian English neural voice.
- Captions must reproduce the spoken script exactly and appear for the measured duration of the corresponding speech.
- Narration clips must be concatenated without artificial scene padding or silent gaps.

## Non-goals
- No website changes, application submissions, customer-specific document advice, social publishing, merge or deployment.
- No promises of approval, fixed processing time or guaranteed outcomes.

## Approaches
1. Fixed scene durations with padded voice clips: easiest to storyboard, but introduces artificial pauses and approximate caption timing.
2. One continuous narration with approximate scene timing: fewer audio gaps, but captions and scene cuts can drift.
3. Generate one TTS clip per scene, trim only leading/trailing encoder silence, concatenate clips gaplessly, and use each measured clip duration for both its scene and caption. **Selected** because it makes the audio timeline the source of truth.

## Implementation
- Add a campaign JSON file containing six scenes and verbatim narration/caption pairs.
- Add a dedicated Edge TTS helper that produces trimmed, gapless speech segments and returns measured per-scene durations.
- Add a dedicated Remotion composition. Each scene and its exact caption share a sequence whose duration comes from the measured speech segment.
- Add a renderer that validates campaign copy, narration audio, final video duration, dimensions and audio.
- Add isolated tests and a GitHub Actions workflow that renders and uploads the MP4 as an artifact.
- Keep the existing NIN and document-tracking compositions unchanged.

## Visual direction
A polished dark-navy and warm-gold motion design: a Monday hook, clear document checklist, matching-details comparison, organized document stack, consultation/support scene and strong website end card. Use moving camera-like framing, animated checkmarks, highlighted fields and continuous low-volume original instrumental music under the voice.

## Constraints
- 1080 × 1920 vertical, 30 fps.
- Voice: `en-NG-AbeoNeural`.
- No third-party music samples.
- No preview or production deployment; no merge; no social publishing.
