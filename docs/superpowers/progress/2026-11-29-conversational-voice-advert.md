# Liberty Digital: Revised 60-second service advert with conversational narration

Date: 2026-11-29

## Request
Restore voiceover on the previous 60-second realistic-visual advert, write a fresh script, and use a more natural-sounding voice.

## Implementation
- Created a new, 135-word conversational advert script at `video-worker/campaigns/2026-11-29-natural-voice-script.txt`.
- Added isolated, free Kokoro synthesis job `.github/workflows/liberty-natural-voice.yml` plus script `video-worker/scripts/render-natural-voice.mjs`.
- Used Kokoro `bf_emma` (British female) at speed 0.98, with conversational punctuation.
- GitHub Actions run 46248825555 completed successfully: https://github.com/libertydigital/libertydigital/actions/runs/46248825555
- Downloaded and validated 51.240-second MP3.
- Reused the prior user-approved 60-second video with generated realistic images and captions. Mixed in the new narration over the instrumental bed (30% original music level; narrated audio 125%).
- Rendered standalone MP4: `liberty-digital-natural-voice-advert-60s.mp4`. 1080x1920, 60.000 seconds, H.264 video + AAC audio, 8,786,098 bytes.
- Audio quality automated check: -19.3 dB mean, -0.4 dB max. Final 7 seconds of music/call-to-action remain without narration.
- No Vercel deployment, website publication, social posting or production data changes.

## Notes
- Runway-connected workspace cannot synthesize speech; free GitHub/Kokoro pipeline was used instead.
- Naturalness of synthesised voices is subjective. The generated voice is not a human recording or cloning of a real speaker.
- The user-facing MP4 is a review artifact in the chat, rather than a stored website media asset.
