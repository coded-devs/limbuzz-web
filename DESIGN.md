# DESIGN.md — LIMBUZZ website

## Design challenge

Make an early personal-safety app immediately understandable, human and credible. A focused MVP deserves a distinctive, polished experience, with a coherent narrative and deliberate visual rhythm. The brief is not a fixed wireframe or section count. Explore genuinely different directions, select the strongest, and explain the choice. PRODUCT.md owns factual claims; ASSETS.md owns media constraints.

## Official identity

The original `references/LIMBUZZ_Brand_Guide.pdf` (all eight pages) governs public identity: calm, clear, modern, human, prepared. Lead with a real human problem, then explain the technology. Use short, specific sentences, one dominant message per composition and generous negative space. Express preparedness and connection without fear or promises of protection.

| Token          | Hex     | Role                                      |
| -------------- | ------- | ----------------------------------------- |
| Midnight Navy  | #061A33 | Dark anchor and headline ink              |
| Deep Navy      | #0B2747 | Secondary dark surfaces                   |
| Emergency Blue | #2196F3 | Primary accent, actions and links         |
| Electric Cyan  | #38BDF8 | Active details and fine-line highlights   |
| Soft White     | #F8FAFC | Light canvas                              |
| Blue-Gray      | #A9C4DA | Supporting text on suitable dark surfaces |
| Alert Red      | #FF3B4D | SOS/emergency semantics only              |

The guide suggests 60–70% light space, 20–30% navy, 5–10% blue/cyan and ~2% red. Treat this as composition guidance, not a pixel quota. Derive accessible variants when needed; blue-gray is unsuitable for body text on white. Check actual WCAG AA pairs: 4.5:1 for normal text; 3:1 for large text and relevant controls. The mobile app's warm neutral tokens are not the web palette.

Use Space Grotesk for headlines and numbers, Inter for body and labels. Guide sizes (H1 42–58px, H2 28–36px, body 16–20px) are starting points for fluid web scales, not ceilings. Keep mobile text readable and actions obvious. Retain the official mark, small and intentional.

The graphic language favors thin contour/path lines, minimal maps, location pins with radar rings, and consistent outline/soft-rounded icons. Selective African representation can bring everyday context and calm human presence. Avoid police/hospital clichés, disaster imagery, excessive shields, random glossy 3D and crowded collages. Page 6 describes social carousels; it does not prescribe the website structure. The identity uses the name LIMBUZZ consistently here.

## Creative latitude

Build an original editorial or product narrative, with a strong focal point, intentional grid, varied compositions and carefully paced transitions. Consider typography-led storytelling, a genuine device-media chapter, or a journey from one person to their trusted contacts. A quiet signal/path motif is a useful seed, not a mandatory campaign. Select one cohesive idea based on clarity, brand fit, mobile usability, media readiness and memorable execution.

The implemented direction leads with the established brand headline, “Getting help shouldn’t be complicated.” Oversized Space Grotesk opens a light canvas, with blue emphasis on “complicated.” The phrase uses two lines on larger screens and three on phones, with fluid sizing and spacing tuned to the longer wording. Short supporting copy names the three-second hold, trusted-contact texts and primary-contact call. A smaller abstract path connects one person to their chosen contacts. The detailed mechanism belongs to the navy, explicitly simulated three-second walkthrough. A widescreen product film, a text-led factual chapter, a presenter invitation alongside tester registration, a quiet community invitation and native FAQ complete the narrative. The hero does not repeat the SOS control or present a delivery result. The concept demonstrates behavior without inventing app screens.

The community headline is “Safety shouldn’t be a privilege”, the existing Instagram brand message supplied by the owner. Supporting copy invites conversation about personal safety, preparedness and looking out for one another. Treat the statement as a brand aspiration, not a claim of free service, universal availability or guaranteed safety. Keep the pending community invitation and emergency-channel qualification visible. The owner-supplied portrait invitation sits beside the Founding Members application, distinct from the conceptual device and future actual app recording. Keep the film native 9:16, with user-initiated playback, a genuine poster, captions and transcript.

The rendered audit of the earlier split hero found repeated mechanism graphics and excessive mobile length. The refinement replaces the giant hero diagram, uses three direct step selectors and one current explanation across screen sizes, and removes the oversized decorative community artwork. Retain useful detail rather than padding the page with repeated copy. Avoid repetitive cards/bento grids, excessive pills, default gradients/glass and engineering jargon. Use media only where it contributes evidence or a human invitation; no empty media slot is needed.

## Reference principles

Research on 2026-11-28 included actual rendered desktop experiences at [Instrument](https://www.instrument.com/), [Noonlight](https://www.noonlight.com/noonlight-app) and [Apple iPhone](https://www.apple.com/iphone/), including a scrolled studio work reel and Noonlight’s activation-step control. These observations informed the following original interpretation; they are not comparative accessibility or performance audits.

| Rendered observation                                                                                               | Interpretation for LIMBUZZ                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Instrument gives typography substantial compositional weight, with restrained navigation and a focal work surface. | Let a human headline carry the hero; keep the official mark small. Do not import its loading/intro treatment or media cost.                                                              |
| Noonlight makes its activation sequence short and easy to follow through direct step controls.                     | Explain the real LIMBUZZ sequence with a compact, explicitly simulated walkthrough. Its hold/release/PIN and dispatch behavior are different and must not become LIMBUZZ claims.         |
| Apple separates a clear product anchor, focused chapters and direct primary/secondary actions.                     | Name the Android product immediately, give each section a distinct purpose, and separate release information from community participation. Do not copy product imagery or commercial UI. |

Earlier official-content references included Linear, Stripe, Life360, Light Phone and Essential for workflow clarity and human-centered storytelling. Their layouts, product claims, testimonials and media are not assets or specifications for this site. Motion/media principles follow [web.dev motion](https://web.dev/learn/accessibility/motion) and [video performance](https://web.dev/learn/performance/video-performance/).

## Critical refinement

The complete desktop, tablet and mobile review retained the human headline, official palette, typefaces and connection motif. It exposed a release-information CTA leading to an unavailable APK, repeated qualifications, a narrow documentation-like workflow sidebar, tablet feature columns and a prominent empty landscape frame. The prelaunch primary action is now “See how SOS works”, with Become a tester beside it and release status still directly accessible. A verified public release restores the Android action through the existing gate.

The simulated walkthrough uses a restrained matte Android-style frame on larger screens, with the changing explanation and interaction inside it. Three direct selectors and a short preparation note sit beside the device. On phones, the hardware surround disappears and the concept becomes a full-width panel. A segmented three-second dial and countdown respond to the hold; the next scene shows SMS before the call and conditional location collected in parallel. Closure keeps the all-clear qualification explicit. Brief transitions follow user input, with no automatic step changes beyond the completed hold. Completion moves keyboard focus to Next. A visible disclosure identifies this as an interactive concept, not the app interface; nothing is sent, called or recorded. Redundant captions and eyebrows are removed, and the former portrait coming-soon slot is removed now that two supplied films carry the media narrative.

A further rendered review of [Signal](https://signal.org/) reinforced the distinction between a concise human benefit, an immediately named product category and separate explanatory chapters. Only those narrative principles were used; its product interfaces, privacy claims, media and commercial actions do not describe LIMBUZZ.

A focused follow-up review of the rendered [Apple iPhone](https://www.apple.com/iphone/) and [Headspace](https://www.headspace.com/) pages informed the device emphasis: give the product a clear focal surface, keep nearby copy brief and offer direct exploration controls. Their interfaces, imagery, commercial features and product claims are not LIMBUZZ assets or specifications.

## Interaction and responsive quality

Use motion only to clarify a user action or connection. No scroll hijacking, mandatory intro, flashing siren, autoplay audio or hidden CTA. The page remains readable with animation disabled. Respect prefers-reduced-motion for line traces, scene entrances, transitions and smooth scrolling; the deliberate hold still takes three seconds.

Mobile is a primary experience: readable line lengths, stable media dimensions, meaningful touch targets, visible focus and semantic navigation/FAQ. Keep the simulation separate from genuine app footage. Its three-step static guide remains available without JavaScript. SYSTEM.md owns the quality commands and viewport checks; ASSETS.md owns the native portrait capture and replacement requirements.

The owner-supplied landscape product film follows the interactive concept as a quiet, full-width 16:9 chapter, “A closer look.” It preserves its original proportions and uses a genuine poster and native user-initiated controls. Keep the product-demonstration qualification beside the player and distinguish this composed film from the still-pending native Android recording. The presenter invitation remains with tester registration.

The factual chapter pairs its headline and privacy link with three open rows for communication, conditional location and local history/audio. On mobile these stack without an empty frame. The tester application remains the community chapter’s primary action; the community invitation follows both copy and film in a separate, quieter full-width row. Avoid competing disabled controls beside the active application.

The owner-approved testing download uses Try the Android MVP in the hero and Download MVP test build on the download page. Keep its debug-signed and controlled-testing qualifications visible, and distinguish direct MVP access from application to the 10-day tester programme. A verified production release remains a separate state.
