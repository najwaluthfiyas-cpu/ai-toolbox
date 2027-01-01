# Changelog — recursive-web-interaction-audit
## v0.3.2
- Docs-only clarification after an extension-only image interception rule caused legitimate page-selected image optimizer resources to be denied, leaving a partially impaired visual audit. Extensionless and encoded site-selected optimizer/CDN GETs must be assessed by image request context, trusted decoded source provenance and actual safe image type/MIME, not by filename extension or arbitrary CDN host/count cap.
- Preserve the no-proxy/SSRF/private-target, safe redirect, signed-query redaction, protected AV no-fetch, privacy and no-write gates. Log sanitized denial and image outcomes; one bounded retest after the demonstrated permission-safe fix, remaining impairments explicitly PARTIAL/BLOCKED. No new validator changes or regression execution; prior exact validator evidence remains separate from live readiness and motion.
## v0.3.1
- Independent review of v0.3.0 found NO_MOTION_OBSERVED could pass a late-start interval and contradictory NONE/static/rigid flags; raw duration boundary also not enforced. Preserve failures; corrected no-motion interval must start at observed trigger and cover predeclared duration, kind/flags must agree, both positive observation claims require finite positive raw duration bounding all frame PTS.
- Added ten authored synthetic regression/boundary cases, including the three independently identified counterexamples; actual Node v24.24.0 31/31 motion cases and unchanged coverage 16/16 pass. Independent re-review of repaired bytes and actual live evidence pending.
## v0.3.0
- Added independent axes for static visibility, functional interaction and motion proof; mandatory contiguous raw pre/trigger/settled windows, target-linked intermediate frames, actual action trace, reduced-motion context and bounded retest. Rigid scroll, black cuts, static plateau and nominal fps do not prove motion.
- Removed arbitrary site-linked legitimate static image CDN host/count gates; retain safe resource type/response/MIME, confirmed static SVG, rights/privacy, no protected audiovisual fetch, no external writes, measured budget limits and honest partial statuses.
- Added optional offline single-window motion metadata validator and 21 authored synthetic cases; actual Node v24.24.0 21/21 PASS, existing unchanged coverage suite 16/16 PASS. Independent review of new motion validator and live visual behavior remain pending. Tool validates metadata, not actual frames, rights, triggers or movement.
## v0.2.4
- Added native desktop capture preference (1280×720 if stable, 1440×900/1920×1080 only when supported), explicit viewport/stream dimensions/DPR and scaling provenance; no upscaled output labeled native HD.
- Added route-level render readiness and key visible-image readiness evidence, adaptive bounded dwell/retry, safe diagnosis of slow/blocked/failed/unknown assets, and PARTIAL/BLOCKED closure when visuals remain unreadable. No relaxation of protected-media, privacy, no-write or spending safeguards.
- Documentation/registry/router only; validator and test bytes unchanged from independently tested code. Live visual readiness/capture behavior remains untested for this amendment.
## v0.2.3
- Independent exact-byte Node v24.24.0 replay at dbaac7a…: 16/16 authored + 5/5 independent boundary tests, exits 0. Metadata validator accepted within scope, live browser/capture proof separate.
## v0.2.2
- Independent reviewer detected absent or string-valued recording declaration could falsely complete. Previous exact commit combination failed on new regression (13 passed then failure). Strict boolean required, add 2 regression tests, no false promotion. Repaired exact core replay 16/16; later independent Node run verified fix.
## v0.2.1
- Observation: key gallery images may be slow or broken due resource interception. Added adaptive 10–15s visual-readiness window, extension only if actual loading progresses, distinction between failed/blocked and slow. Gentle 80–150px wheel pulses and pauses, no arbitrary runtime padding.
- Rule remains: never fetch protected music; do not relax media restrictions to obtain a recording. Label altered environment and partial evidence.
- Registry and SHA-256 updated, actual live browser experience still needs independent validation.
## v0.2.0
- Three independent reviewers expanded capture timing and QA, nested state/sample coverage, visual/UX and business impact, locale, accessibility, field/lab performance, safe forms, SEO/passive header checks, rights/permissions, provenance and feedback loop.
- Added offline Node coverage manifest validator and 14 authored regression cases. Core logic was replayed in a JavaScript isolate 14/14; not an independent blind benchmark and not proof of browser/CLI integration. No paid service, network actions, browser clicks, consent changes or external uploads performed by the validator.
## v0.1.0
- Initial human-readable recursive interaction procedure and minimum three representative items per repeated equivalent group; unique-state coverage and explicit safety/evidence gates.
## Update policy
Record material user/reviewer feedback and source version, actual observed failure and affected scope, one targeted change, test against frozen regressions plus new independent fixtures, and pin new hashes; preserve previous versions. Do not change rubric retroactively or mark a site complete when applicable untested states remain. Never expose owner-specific video/source data in this public package.
