# PRODUCT.md — LIMBUZZ

## Product essence

LIMBUZZ is an Android-first, offline-first personal-safety application designed to make it easier to get critical information to people who can help. A person experiencing danger may not have the time, composure or connectivity to compose messages, explain a location and call several people. LIMBUZZ coordinates emergency communication through one deliberate SOS activation. Its role is to help someone reach trusted people, not to eliminate danger or guarantee rescue.

**Core value:** fewer steps between needing help and attempting to notify someone who can respond. The product combines emergency SMS, a primary-contact call, conditional location sharing and local incident recording/history. It is not just a panic button, tracking service, messaging app or emergency-dispatch network.

**Brand promise:** Getting help shouldn't be complicated. Make critical information easier to share when it matters. The brand should communicate calm preparedness, practical action and human relationships, not fear or a guarantee of protection.

## Problem, audience and context

LIMBUZZ's public messaging is rooted in everyday insecurity in Nigeria: changed routes, cancelled plans, regular check-ins and anxiety about getting assistance. Technology cannot solve insecurity alone; it can reduce the friction of reaching out. Connectivity can be variable, and emergency communication must not depend on mobile data or a cloud service. Do not claim research statistics or market validation that have not been supplied.

Primary audience: everyday Android users who want a practical way to contact trusted people, including students, commuters, travellers, workers and people concerned about personal safety. Secondary audience: friends, family and other chosen emergency contacts; they do not need the app to receive ordinary SMS. These are plausible audience groups, not independently validated market segments. Write for a layperson before an engineer.

The desired user journey: discover the product, understand what it does and does not do, see its workflow, trust the information, and take an appropriate Android installation or pilot action when available. Preparation happens before an emergency: choose contacts, set permissions and discuss how to respond. Never frame the website itself as a way to request emergency help.

## MVP behavior (documented mobile V1)

This is the documented product, not proof every feature has been validated on the exact existing APK. Refer to mobile source and actual test evidence before making release-specific claims.

| Capability | Accurate description                                                                                                                                                                                                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Setup      | Choose trusted emergency contacts and a primary contact; grant applicable permissions in the Android app. No account is required for the core SOS flow.                                                                                                                                                    |
| Activation | Hold SOS for three seconds. Releasing early has no side effects. The app creates an active emergency session.                                                                                                                                                                                              |
| SMS        | The device attempts initial SMS alerts to configured contacts before initiating the primary-contact call. No mobile data is needed for core SMS, but working cellular/SMS service and permissions are required; carrier charges may apply.                                                                 |
| Call       | Attempts a call to the designated primary contact after SMS dispatch begins. Does not prove that SMS was delivered or someone answered the call.                                                                                                                                                           |
| Location   | Location collection runs in parallel; first alert does not wait for GPS. With permission and a usable current fix, a separate location message can be sent once per original contact. It is not continuous streaming or always-on tracking. A recipient generally needs connectivity to open the map link. |
| Audio      | With microphone permission, audio can be recorded during an active emergency and stored privately on the device. It is not automatically uploaded or sent to contacts. Do not claim forensic protection or verified encryption.                                                                            |
| History    | Stores emergency sessions and available action outcomes locally; available saved audio may be reviewed/played according to the documented implementation.                                                                                                                                                  |
| Recovery   | Persists open session state for recovery after an interruption. Capabilities may be deferred or unavailable; no guarantee of uninterrupted operation or recovery on every device.                                                                                                                          |
| Ending     | Attempts to close the session safely and send an all-clear to contacts already alerted. An all-clear is a message, not independent proof of safety.                                                                                                                                                        |

SMS states matter: submitted, sent (delivery unconfirmed), delivered (where a carrier reports it), failed and unknown are distinct. Do not conflate attempts with success. Permissions, device capabilities, SIM, coverage, carrier behavior and available balance can affect outcomes. Multipart SMS and retries can incur charges. Offline-first does not mean no cellular signal is needed for communication. Local activation and recording are different from external delivery.

## Current milestone and website scope

- Android MVP exists; the owner reports a debug-signed APK outside this website repository. The website records expected internal-build metadata, but this foundation task does not inspect the binary or independently validate its signing/features. On 2026-12-04 the owner supplied https://downloads.limbuzztech.com/LIMBUZZ-v1.0.1.apk. Read-only inspection of those bytes found version 1.0.1 (build 2), minimum SDK 24 (Android 7.0), arm64-v8a and a 48,380,192-byte APK; its SHA-256 is recorded in src/config/mvp-build.ts. The APK was inspected in memory, without saving it in the repository. The owner attested standalone launch, release signing and approval for public distribution, and confirmed 2026-12-04 as the release date. Subsequent certificate inspection contradicted the signing claim: the hosted APK carries an Android Debug certificate and exactly matches the known internal artifact by SHA-256. On 2026-12-05 the owner explicitly requested distribution as an MVP for testers. The website now offers the externally hosted artifact with debug-signed MVP and controlled-testing labels, not as a verified public release. The supplied availability date remains 2026-12-04. No physical-device test or full cryptographic signature verification was independently performed. SYSTEM.md owns release and internal-build controls.
- This website is a marketing and distribution-information landing page, not the mobile app. No product API, authentication, database, emergency web service or user dashboard. No iOS install option unless a real release is supplied.
- No confirmed public domain or deployment; configuration and hosting constraints live in SYSTEM.md.
- Instagram `@limbuzz_sos` previously invited Android Founding Members for a 10-day MVP testing programme. The owner supplied the active Founding Members Google Form on 2026-12-04: a 10-day Android programme using controlled simulations and consenting test contacts. Registration does not guarantee selection; selected testers receive instructions and private access.
- Future features (continuous tracking, responder partnerships, cloud, iOS) are not current capabilities; no roadmap promises without authorization.

## Community

LIMBUZZ has an existing community, confirmed by the owner. Community participation is a meaningful secondary conversion goal alongside Android access, particularly during the MVP stage. The platform, invitation URL, member count and specific benefits are not confirmed. The owner has asked to leave the invitation URL blank for now.

Use the existing COMMUNITY_URL configuration once a verified invitation is supplied. Until then, the community join control stays disabled. The separate Become a tester action uses the owner-supplied Google Form in src/content/testing.ts, available in the hero, navigation and community chapter. The community is not an emergency response channel. Do not invent social proof, guaranteed access or community benefits.

## Messaging and conversion

Lead with the established brand headline, “Getting help shouldn’t be complicated.” Follow with a plain description: an Android personal-safety app that helps alert trusted contacts during emergencies. The community uses “Safety shouldn’t be a privilege”, the existing Instagram message confirmed by the owner. This expresses the brand’s aspiration; it does not establish pricing, universal availability or a guarantee of safety. Use short, concrete language with no engineering jargon in the hero. Explain offline SMS, conditional location and local audio in context. Make the product understandable without app screenshots or video.

The main action should match availability. The current primary hero action is Try the Android MVP, opening the clearly labeled testing download and guidance. Become a tester opens the programme application form. The debug-signed MVP must not be presented as a verified public release or relied upon during a real emergency. A suitable verified release restores the production download action. Before public release: offer release information, a real product walkthrough or an approved pilot link. Once authorized and verified: a straightforward Android download. Do not display a fake download, pretend an unavailable build is ready, or suggest Play Store/App Store distribution without evidence. Contacts need not install the app to receive SMS. Encourage preparedness, not dependence on a single tool. Make it clear LIMBUZZ does not replace local emergency services; people should contact emergency services directly when needed.

Avoid: “You’re protected”, “Help is on the way”, “Guaranteed delivery”, “Works anywhere without a network”, “Continuous live tracking”, “Police are alerted”, fabricated testimonials, downloads, partner logos, prices, awards or security certifications. No collection of emergency contacts, live location or other sensitive details by the website. Do not promise a response, delivery, rescue or safety. Use truthful status copy even when that is less dramatic.

## Evidence and source references

The descriptions above are supplied product context, not a new audit of the mobile code or external services. This website foundation task stays within the local web checkout. Consult these references during an authorized product-validation task before making stronger release claims.

- Mobile project (read-only, private): https://github.com/onerandomd3v/limbuzz — `dev`, README, `docs/architecture.md`, relevant implementation and validation; merged PR https://github.com/onerandomd3v/limbuzz/pull/71 documents shutdown/status work and remaining physical-device/carrier caveats.
- Website: https://github.com/coded-devs/limbuzz-web — current release controls, FAQs and routes. These are implementation evidence, not independent APK verification.
- Public identity: `references/LIMBUZZ_Brand_Guide.pdf`, especially pp. 1–2; Instagram https://www.instagram.com/limbuzz_sos/ and accessible campaign captions https://www.instagram.com/limbuzz_sos/reel/DfUTPIYMB1Y/ and https://www.instagram.com/limbuzz_sos/reel/DegzPpVTYac/.
