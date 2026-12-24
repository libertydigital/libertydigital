# Liberty Christmas Greeting Video — Progress

Date: 2026-12-24
Branch: `codex/christmas-greeting-video`
Final render workflow: https://github.com/libertydigital/libertydigital/actions/runs/51603981563

## Implemented
- Dedicated 8-second Remotion composition at 1080 × 1920, 30 fps.
- Opening fireworks animation.
- Generated festive office group image fades in after the fireworks and holds as the main greeting visual.
- Team image fades away and the official `public/liberty-logo-light.png` appears by itself on navy for the final beat.
- GitHub Actions renders H.264 MP4 and uploads `liberty-christmas-greeting` artifact.

## Verification
- GitHub Actions render job completed successfully.
- Dependencies installed and the team image/logo assets staged successfully.
- MP4 inspected with FFprobe: H.264, 1080 × 1920, 30 fps, 8 seconds.
- Frames inspected at opening, team image, transition, and final logo-only hold.
- Final artifact ID: 17775209566.

## Scope
- All changes remain on `codex/christmas-greeting-video`.
- No merge to `main`.
- No website deployment.

## Final master
- The successful Actions MP4 was used to verify the Remotion sequence and retrieve the official logo render.
- The deliverable master was then rendered at higher visual quality using the original full-resolution generated team image and that official logo, preserving the same timing and sequence.
- Final local master: `/mnt/data/liberty-christmas-final.mp4` (H.264, 1080 × 1920, 30 fps, 8 seconds).
- Final frames checked: fireworks opening, full team greeting image, logo-only ending on navy.
