# ASSETS.md — LIMBUZZ media

## Public assets retained

The official `public/brand/icon.png` (1254 × 1254) and `favicon.png` (64 × 64) remain unchanged. The icon is used in navigation/footer and Apple metadata; next/image optimizes its rendered sizes. No new logo was created. `public/opengraph-image.png` (1200 × 630) remains the existing truthful branded social image; absolute sharing metadata is emitted only when an approved site origin is configured. Inter and Space Grotesk remain the brand typefaces, loaded with next/font/google as described in SYSTEM.md.

`references/LIMBUZZ_Brand_Guide.pdf` is the unchanged eight-page identity source, outside public assets.

## Existing visuals evaluated and archived

All seven former public illustrations now live unchanged in `references/legacy-visuals/`. They are design references, not served by the redesigned website. Do not move them back into public merely to fill a media gap.

| Archived file                         | Dimensions        | Evaluation and decision                                                                                                                                               |
| ------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `signal-journey.webp`                 | 1440 × 1080       | Dense, grainy city/phone illustration carried the old hero but did not show the actual SOS mechanism. Replaced in the composition by a custom SVG connection diagram. |
| `trusted-people.webp`                 | 1280 × 853        | Human editorial illustration, not a real person or app capture. Its generic scene added less clarity than the new chosen-contact diagram and workflow.                |
| `prepare-ahead.webp`                  | 1080 × 540        | Desk/phone preparation illustration added atmosphere but no installation information. Replaced by a clear ordered installation guide.                                 |
| `limbuzz-emergency-view-concept.webp` | 941 × 1672        | AI-generated/refined recreation based on a screenshot. Its active/recovered statuses are not verified product evidence. Removed from the public gallery.              |
| `limbuzz-notification-concept.webp`   | 941 × 1672        | Recreated Android notification alongside example OS notices. Not an unedited device capture; removed from the public experience.                                      |
| `outgoing-alert.svg`                  | viewBox 320 × 480 | Honest neutral SMS diagram, but redundant beside the new custom workflow. Retained privately for reference.                                                           |
| `contact-alerts.svg`                  | viewBox 320 × 480 | Honest chosen-contact attempt diagram, redundant alongside the simulated workflow and smaller hero connection motif. Retained privately for reference.                |

The earlier kit also warned about simulated SMS thread/inbox images with blue checks or “Delivered” despite the original example showing “Not sent”, third-party branding and a generated avatar. Those files are absent here. Do not import them into public assets. Never imply actual delivery, answered calls or successful recovery through illustrative media.

## The single genuine-media placement

The page works through typography, the connection motif and an explicitly simulated walkthrough. One quiet portrait placement in the factual chapter is reserved for genuine Android footage. It is secondary to the product explanation while missing. No screenshot gallery, lifestyle photography or hero film is required.

| Item          | Requirement                                                                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ID            | VIDEO-WALKTHROUGH                                                                                                                                                                                                                                                         |
| Purpose       | Let visitors see real Android setup, the complete three-second SOS hold, observed text/call outcomes, then ending/history. Show location and recording only when actually observed.                                                                                       |
| Source        | Original portrait screen recording at the device’s native dimensions and proportions. Prefer around 1080px on the short edge, or the native lower resolution; do not upscale. A device may be 9:16, 9:19.5 or 9:20. Keep that original aspect ratio.                      |
| Delivery      | Optimized H.264 MP4, approximately 30–60 seconds. Retain an unaltered source separately; edit only for clarity, privacy and file size. A landscape website film may be composed from genuine footage later, but is not requested for this design.                         |
| Display       | A stable 9:16 portrait area with object-fit:contain preserves taller native footage without cropping or stretching. Ready video is up to 300px wide; the pending placement is smaller, with a concise coming-soon state and no explanatory caption.                       |
| Poster        | One approved genuine frame at the same native aspect ratio as the recording, ideally at the original short-edge resolution. No recreated interface or invented outcome.                                                                                                   |
| Accessibility | Accurate English WebVTT captions and a plain-text transcript, including important non-speech actions/statuses. Native controls, inline playback, no autoplay, preload=none.                                                                                               |
| Capture       | Controlled test with consenting demo contacts. Exclude private phone numbers, identifying locations and private audio. Do not call emergency services. Redaction must not turn a failed/unknown outcome into success.                                                     |
| Replacement   | src/content/media.ts: walkthroughMedia.video, poster, captions and transcript. All four must be supplied before src/components/landing/product-media.tsx renders a video. Add only reviewed public files, then recheck mobile, desktop, captions, transcript and loading. |

The current placeholder says Coming soon and App walkthrough. It has no fake play button, product interface or device bezel. The original landscape capture/composition preference has been removed: request the genuine native portrait recording first.

## Other launch inputs

- Community: the owner confirms an existing community and requests that `COMMUNITY_URL` remain blank for now. Platform, invitation and member count are unspecified. The hero leads to the real community chapter; its join control is disabled with visible pending-invitation copy. A verified HTTPS invitation activates the real link through existing configuration.
- Release: no approved public APK destination or independently verified release bundle. Requirements and internal-build protections belong to SYSTEM.md. The external APK is not a website asset.
- Support/legal: confirmed official support contact, legal entity, approved policies and related wording are still needed before public launch.
- Domain: no custom origin is confirmed. Do not generate QR codes or public URLs from a guess.

No additional photographs, lifestyle art, hero loops, app screenshot sets or vector logo variants are required by the selected composition. They may be considered in a later authorized direction change, not treated as blockers or filled speculatively.

## Media integrity

Do not generate or source substitute photos, videos, fake product screens or testimonials. Abstract CSS/SVG and truthful diagrams are allowed. Review all future media for rights, consent, privacy, truthful status and accessibility before public use. Keep APKs, signing material, raw private recordings, real contact data and coordinates out of the repository.
