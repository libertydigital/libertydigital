# Liberty Digital Christmas Greeting Video

## Intent
Produce a short vertical Christmas greeting for social posting, with animated fireworks, an office/team image, the greeting, and the official Liberty Digital logo.

## Approaches
- Existing queued content-video worker: unsuitable for a one-off because it depends on production API credentials and queued database jobs.
- Dedicated GitHub Actions render: selected because it uses the existing Remotion project, runs on GitHub-hosted compute, and exports a downloadable workflow artifact without deploying the website.

## Design
- Remotion composition: 1080x1920, 30 fps, 8 seconds.
- Visuals: animated fireworks open, the existing office hero image fades in with a gentle zoom, then the greeting and official logo finish the video.
- Copy: “Merry Christmas”; “From all of us at Liberty Digital Consulting Services”; “Wishing you joy, peace and a wonderful festive season.”
- Export: H.264 MP4 as a GitHub Actions artifact.
- No website deployment, merge, or changes to main.
