# v1.0.0 Release Go / No-Go Checklist

Use this document as the release-facing sign-off sheet for `1.0.0`.

The goal is to confirm that the production contract and public-facing copy describe the same browser-first `v1.0.0` release. Screenshot updates are optional and are not a release gate.

## Canonical Release Contract

- Version: `1.0.0`
- Stable input scope: exported OneNote `.mht` and `.mhtml` only
- Output scope: cleaned HTML by default, experimental Markdown through advanced export controls, and ZIP export for batches
- Optional features: externalized CSS for ZIP workflows, converted-page theme toggle, toolbar injection, and UI theme support
- Native formats: `.one` section recovery is experimental and may be incomplete; `.onepkg` conversion remains unsupported
- Out of scope for this release: `.docx` export and a stable native OneNote fidelity guarantee
- Accessibility baseline: accessibility audits are required; exported HTML should include one page-level `h1` and a `<main>` landmark

## Release Sign-Off Checklist

- [x] Confirm `README.md`, `RELEASE_NOTES.md`, and `TODO.md` describe the same browser-first `v1.0.0` scope.
- [x] Confirm public docs describe Markdown as experimental and toolbar injection, converted-page theme toggles, and externalized CSS as optional.
- [x] Confirm public docs distinguish experimental `.one` recovery from unsupported `.onepkg` conversion.
- [x] Public docs avoid broader browser-compatibility claims than the recorded verification supports.
- [x] Service-worker update guidance is present: reload first, then unregister and reload only if stale assets persist.
- [x] Screenshot asset filenames in `assets/release/` match the active release docs.
- [x] Confirm v1.0 screenshot captions and alt text remain accurate.
- [ ] Final `v1.0.0` RC verification results are recorded after the release-facing docs are locked.
- [ ] Create the `v1.0.0` tag only after `main` is green and all release checks are complete.

## Browser And Runtime Verification Notes

- Record the exact browser/version combinations exercised in the final RC pass.
- Do not broaden support wording beyond the browsers actually exercised during final validation.
- Confirm offline reopening and conversion after an online load and successful service-worker installation.
- Confirm that a fresh reload picks up the current service-worker-managed assets.
- Re-check that opt-in converted-page features remain off by default in the shipped HTML path.

## Screenshot Inventory

The v1.0 screenshot set is optional release collateral and is not required for `v1.0.0`.

Use [the screenshot inventory](Release-Screenshot-Shot-List.md) for the complete set and exact filenames, captions, and alt text.

### 1. Main import workflow

- Scene: homepage with three queued `.mht` files and the manual convert action visible
- Caption: With automatic conversion disabled, queue files and start conversion manually.
- Alt text: Homepage showing three queued MHTML files and an enabled Convert queued files button.

### 2. Converted page output

- Scene: converted page showing headings, a table, and a handwriting raster
- Caption: Converted HTML preserves headings, a table, and handwriting as a raster image.
- Alt text: Converted page showing headings, a table, and handwritten text.

### 3. Advanced options

- Scene: Advanced options expanded with Markdown and the Obsidian-compatible flavor selected
- Caption: Advanced options include experimental Markdown and optional HTML export controls.
- Alt text: Advanced options with Markdown and the Obsidian-compatible flavor selected; HTML-only theme and toolbar options are disabled.

### 4. ZIP export

- Scene: ZIP export result showing readable filenames
- Caption: Batch ZIP downloads contain converted HTML files with readable filenames.
- Alt text: Four successfully converted files beside a ZIP archive showing their HTML filenames.

### 5. Accessibility note asset

- Scene: exported HTML structure showing a page-level `h1` and a `<main>` landmark
- Caption: Converted HTML includes a main landmark and a page-level heading.
- Alt text: Browser developer tools showing a page-level h1 inside a main landmark.

## Final RC Verification Record

Complete this section only after the release-facing docs are locked and the final `v1.0.0` validation pass has run.

- [x] `npm ci`
- [x] `npm run typecheck`
- [x] `npm run test:gate:native` (existing MHTML regression gate; this does not establish native support)
- [x] `npm run test:smoke:release` (focused Chromium coverage for MHTML import, output options, ZIP export, unsupported-format messaging, and responsive UI)
- [x] Accessibility audits
- [x] Manual acceptance recorded for `.mht` / `.mhtml` import, experimental `.one` recovery and unsupported `.onepkg` messaging, HTML and experimental Markdown output, ZIP contents, externalized CSS links, offline reopen and conversion, and responsive/accessibility-critical UI states
- [ ] Confirm CI is green on `main` (the Smoke Tests run for `589b840` failed: [run 46472577367](https://github.com/J-Tynan/OneNote-HTML-Cleaner/actions/runs/46472577367)).

Manual acceptance: maintainer reported all items passed using a clean profile in Microsoft Edge v158 on a Windows 11 laptop on 2026-11-29.

Recorded on `TBD`.

## Release Decision

- Go if every checklist item above is complete and `main` is green.
- No-go if scope wording drifts or the final RC pass finds a release-path regression.
