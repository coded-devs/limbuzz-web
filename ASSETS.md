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

## Media placement and future app captures

The page now uses two owner-supplied films: a landscape product presentation after the interactive SOS concept, and a portrait presenter invitation beside tester registration. Both have native controls, stable aspect ratios, genuine posters and no autoplay. The privacy/product facts stand on their own, without an empty media box. The old coming-soon component and unused null media configuration were removed. Do not add stock imagery to fill that space.

A genuine Android recording or screenshot can be considered when supplied and when it adds specific evidence. It has no reserved public placeholder. Preserve the device’s native proportions, use only observed behavior and consented test data, remove private contacts/coordinates/audio, and provide a genuine poster, accurate English captions and a descriptive transcript for video. Prefer H.264 MP4, about 30–60 seconds, at native resolution without upscaling. Keep the original separately. No fake interface, delivery status or replacement footage.

## Other launch inputs

- Community: the owner confirms an existing community and requests that `COMMUNITY_URL` remain blank for now. Platform, invitation and member count are unspecified. The hero leads to the real community chapter; its join control is disabled with visible pending-invitation copy. A verified HTTPS invitation activates the real link through existing configuration.
- Release: the owner supplied the downloads.limbuzztech.com v1.0.1 APK URL, recorded with observed version, compatibility, byte size and checksum in src/config/mvp-build.ts. The owner confirmed 2026-12-04 as the release date and attested public approval and standalone phone launch. Signing-certificate inspection found Android Debug and a byte-for-byte match to the internal artifact, so the verified public-release gate remains disabled. On 2026-12-05 the owner authorized a separate, openly accessible external MVP download for controlled testers, explicitly labeled debug-signed. The binary was inspected in memory and remains outside the website repository. Requirements and internal-build protections belong to SYSTEM.md. The external APK is not a website asset.
- Support/legal: confirmed official support contact, legal entity, approved policies and related wording are still needed before public launch.
- Domain: no custom origin is confirmed. Do not generate QR codes or public URLs from a guess.

No additional photographs, lifestyle art, hero loops, app screenshot sets or vector logo variants are required by the selected composition. They may be considered in a later authorized direction change, not treated as blockers or filled speculatively.

## Media integrity

Do not generate or source substitute photos, videos, fake product screens or testimonials. Abstract CSS/SVG and truthful diagrams are allowed. Review all future media for rights, consent, privacy, truthful status and accessibility before public use. Keep APKs, signing material, raw private recordings, real contact data and coordinates out of the repository.

## Films supplied on 2026-12-04

- IMG_3448.MOV: 86.37 seconds, 1080×1920. This presenter invitation belongs beside tester registration. The 720×1280 H.264/AAC derivative is public/videos/founding-members.mp4 with a genuine poster and English WebVTT captions transcribed from the source’s burned-in captions. Its written transcript describes the brief Instagram overlay; the nearby tester link replaces the social “link in bio” instruction. Native controls, playsInline, preload=none, no autoplay. Original remains outside Git; source metadata is stripped. Review caption timing and speaker/footage consent before launch. The email in the film does not establish an approved website origin or verified support contact.
- VIDEO-2026-11-01-23-20-24 2.mp4: 73.57 seconds, 1920×1080. The owner explicitly requested its inclusion after review. The website serves a 1280×720 H.264/AAC derivative as public/videos/product-film.mp4, retaining the original outside Git. Number-field and map/SMS coordinate regions are blurred in the derivative and source metadata stripped. A genuine film frame is its poster. This is labeled a product demonstration, not a verified Android screen recording. Visible adjacent copy and the written visual guide clarify SMS-before-call order, conditional location, cellular requirements and unguaranteed outcomes. The selectable English visual guide describes on-screen actions; it is not a verbatim audio transcript. Full audio caption review remains a launch input. Uses native controls, playsInline, preload=none, no autoplay. The actual native portrait app recording remains pending.

The active Founding Members form is owned in src/content/testing.ts, separate from COMMUNITY_URL. It opens Google Forms directly; this website does not embed the form or collect responses.
