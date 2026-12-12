# Liberty Digital: Document Request and Tracking Advert — Design

Date: 2026-12-12
Branch: `video/nin-two-person-conversation`
Duration: 60 seconds
Format: 1080x1920 vertical MP4
Deployment: **Not authorized. No website or preview deployment.**

## Intent
Create a clear 60-second advert showing prospective customers that they can submit a document-assistance request on the Liberty Digital Consulting website, receive a unique tracking reference, and check public progress online. Also show that the scrolling announcement banner at the top of the website opens the official WhatsApp channel.

## Verified website behaviour
- Canonical website: https://www.libertydigitalconsulting.com
- The homepage contains a request-support form. Successful submission returns an `LDC-…` tracking reference and instructs the customer to keep it safe.
- The tracker is at `/track-request`; lookup requires the request reference and the phone number used on the original request.
- Public tracking shows service, request type, status, estimated timeline, last update and a short note. It does not expose private documents, internal notes, payment details or full application records.
- The scrolling announcement at the top of the header says “Follow the Liberty Digital Consulting Services channel on WhatsApp” and its “Join channel” link points to https://whatsapp.com/channel/0029Vb8z5273gvWbQFIfCA1E.

## Approaches considered
1. **Faithful animated recreation of the real website UI (selected).** Rebuild the actual request form, reference confirmation, tracking lookup/result and top ticker as clean Remotion scenes. This keeps small interface text legible, avoids exposing real customer information and gives precise control over the story.
2. Live screen recording of the production website. Rejected because it risks showing real or stale data, is less controllable in a vertical 60-second edit, and may expose customer details.
3. Generic stock footage with voiceover. Rejected because it does not prove the website flow or visually teach viewers where to click.

## Story and voice
- 0–7s: Hook — “Need help with a document? You can request assistance and follow your request online.”
- 7–17s: Show the homepage request form; explain that the visitor enters their contact details, selects the service and briefly explains what they need.
- 17–25s: Show successful submission and the generated LDC tracking reference; tell viewers to keep it safe.
- 25–39s: Show the Track Request page; enter the reference and the same phone number used on the request; show an illustrative public status result.
- 39–48s: Explain that the tracker displays the latest public update while keeping private documents and internal details private.
- 48–55s: Show the moving announcement at the very top of the website and visually click “Join channel” to open the official WhatsApp channel.
- 55–60s: Final brand card with the canonical URL: www.libertydigitalconsulting.com.

Use one consistent Microsoft Edge Nigerian English neural voice (`en-NG-AbeoNeural`) for the full narration. The voiceover text is the caption source of truth: split the narration into short phrase-level audio segments, align each caption to its corresponding segment, and validate the final MP4 audio and duration. No unsourced service guarantees, invented turnaround promises, or real customer records.

## Visual and audio direction
- Premium, restrained navy/cream/gold visual language consistent with Liberty Digital branding.
- 1080x1920, 30fps, 60 seconds.
- Faithful UI elements, readable phone-sized text, subtle transitions, clear cursor/tap indicator for the top ticker link.
- Natural voiceover at foreground level; original low-volume instrumental bed only.
- Captions must exactly match the spoken narration and remain visible for the corresponding spoken phrase.

## Scope and exclusions
- Add a new campaign, Remotion composition, renderer, tests and a dedicated GitHub Actions render workflow.
- Reuse the existing video branch and PR #10 to avoid creating another feature branch.
- Do not change website application code, deploy to Vercel, create preview deployments, publish to social channels, or merge the PR without owner approval.
- Render and inspect the downloadable MP4 before calling the work complete.
