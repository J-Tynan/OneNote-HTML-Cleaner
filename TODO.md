# TODO

All project TODO items are tracked here. Please do not leave TODO comments in source files — add or update entries in this file instead.

This file was merged with `TODOs.md` to keep a single canonical task list for the project.

---

## Project status:

The stable production path is browser-first .mht / .mhtml conversion. Native .one section recovery is experimental and heuristic; .onepkg conversion remains unsupported.

---

## Release Roadmap

- `v0.1.0` Stable browser-first release: shipped `.mht` / `.mhtml` conversion with release screenshots, notes, and recorded acceptance on 2026-05-15.
- `v0.2` Browser-first stabilization: published 2026-08-29.
- `v1.0.0` Upcoming production release: stable `.mht` / `.mhtml` input and HTML/ZIP output, experimental Markdown and heuristic `.one` recovery, optional externalized CSS, and accessibility coverage. `.onepkg` remains unsupported.
- `v1.0.x` Post-release maintenance: address verified regressions, security issues, browser compatibility, and support/documentation gaps without expanding the input-format promise by default.
- Future native-format investigation: improved `.one` parsing and `.onepkg` conversion remain unscheduled research. Revisit when time, budget, fixtures, and a narrow support contract are available.

The next release path is to complete the browser-first `v1.0.0` acceptance gate below. Native parsing is not a production-release blocker.

---

## Recent Success

- [x] Update the README and release screenshot inventory with the current v1.0 screenshot set and before/after comparison. (2026-11-30)
- [x] Improve converted-page dark-theme highlight readability and expand Edit Mode to cover note text across headings, quotes, lists, and table cells, with Playwright regression coverage. (2026-11-29)
- [x] Complete the production JavaScript runtime TypeScript migration. (2026-09-01)
- [x] Add explicit file-size messaging for optional toolbar and theme-toggle output. (2026-10-03, PR #12.)
- [x] Complete bounded native `.one` header, transaction-log, and root-fragment structural research with fixture-backed tests; no page or conversion support is claimed. (2026-10-18)
- [x] README comparison copy: added a concise raw OneNote/MHTML vs cleaned modern HTML summary to the before/after section. (2026-07-14)
- [x] Homepage polish pass: aligned the Start/Results cards, normalized Advanced options helper text, and improved Help popup readability and scanability. (2026-05-10)
- [x] Preserve same-tab queue state across unexpected reload/discard and add focused regression coverage in `Tests/queue-reload-restore-playwright.js`. (2026-05-10)
- [x] Fix MHT spacer regression: preserve image-only paragraphs before footer so `DevToys.mht` keeps embedded `data:image/*;base64` icons in cleaned HTML (2026-03-07)
- [x] PWA dark theme: queue status indicators (`Queued` app badge + per-file status pills) now use explicit dark-mode-aware styling (2026-03-07)
- [x] PWA homepage: add subtle spacing around `Import files` card and remove `Conversion method` copy from Advanced options (2026-03-06)
- [x] PWA conversion test with `Test File.mht` passed — ready to commit (2026-02-20)
- [x] In-app Help popup and keyboard shortcut added (2026-02-20)
- [x] Convert-button end-to-end smoke test added: `Tests/convert-button-smoke-playwright.js` (2026-02-24)
- [x] Run local MHT conversion tests and regenerate `Tests/Cleaned` (2026-02-25)
- [x] Populate missing converted fixtures used by native smoke suite (local-only) (2026-02-25)

- [x] Centralize fixture discovery and add `Tests/fixtures.js` (2026-03-02)
- [x] Sanitizer: unwrap malformed list wrappers to prevent synthetic top-level bullets (2026-03-02)
- [x] Sanitizer: align small standalone icon-only paragraphs to dominant table-cell inset (2026-03-02)
- [x] Tests: add `Tests/list-structure-normalization.unit.js` and update `Tests/direction-layout-normalization.unit.js` (2026-03-02)
- [x] Chore: update `.gitignore` to ignore large test binaries/screenshots (2026-03-02)

---

## Fixture Handling Policy

- The `Tests/Cleaned/` directory contains generated HTML and is intentionally **not** checked in.
- Regenerate these files locally using `npm run tools:regen-cleaned` (or `node tools/regenerate-cleaned.js`).
- After regeneration, run smoke/regression tests (`npm run test:gate:native`).
- Update `Tests/expected/native-regression.json` when adding/removing `.mht` inputs.

(This policy keeps large artifacts out of source control and ensures developers rebuild them on demand.)

---

## Rebuild & Change Safety Rules (PWA)

- Apply changes in small, isolated batches.
- After each batch:
  - Convert a known‑good `.mht` fixture.
  - Confirm status reaches “Done” and a download link appears.
- Do not introduce new logging helpers without defining them first.
- Prefer removing optional diagnostics over risking runtime instability.
- Logging must never throw or block worker execution.

---

## Version 0.1 Stable Release Checklist (historical)

This checklist records the completed `v0.1.0` release and is retained as historical evidence. Use the `v1.0.0` browser-first release gate below for the next production release.

- [x] [P1] Lock first stable release scope to `.mht` / `.mhtml` input only, and reject unsupported file types clearly in the UI. (2026-03-10)
- [x] [P1] Run one clean release-candidate verification pass on `main`: `npm ci`, `npm run test:gate:native`, all Playwright smoke scripts, and the accessibility audits. (2026-03-26)
- [x] [P1] Accept locked cleaned-fixture drift for regenerated test outputs and rebaseline the locked fixtures when expected HTML changes are intentional. (2026-03-26)
- [x] [P1] Keep preserved OneNote-authored exported color styling non-blocking in `test:playwright:a11y-exports`; exported-page contrast findings should remain informational when fidelity is the higher priority. (2026-03-26)
- [x] [P1] Implement one small exported-HTML layout tweak on a short-lived branch and validate it against the locked fixtures before final screenshot capture. (2026-03-28)
- [x] [P1] Perform manual PWA acceptance on a clean browser profile using the core fixtures (`Test File.mht`, `DevToys.mht`, `Communicate using Markdown.mht`, `Resolve merge conflicts.mht`) and confirm successful conversion plus working downloads. (2026-05-12)
- [x] [P1] Capture hero screenshot on a clean browser profile: import panel + queued file + convert button visible. (2026-05-13)
- [x] [P1] Capture converted page screenshot on a clean browser profile: show a page with headings, lists, a table, and a handwriting raster (caption: “Handwriting preserved as raster image”). (2026-05-13)
- [x] [P1] Capture Advanced options screenshot on a clean browser profile: show Export format = Markdown and Markdown flavor = Obsidian selected. (2026-05-13)
- [x] [P1] Capture ZIP export screenshot on a clean browser profile: show ZIP contents with readable filenames. (2026-05-13)
- [x] [P1] Add accessibility note screenshot/caption: exported HTML includes `<main>` and a single page-level `h1`. (2026-05-13)
- [x] [P1] Add screenshot captions and alt text for the README and release page assets. (2026-05-13)
- [x] [P1] Add a concise release go/no-go checklist to project docs covering browser support, offline/service-worker update behavior, and known limitations. (2026-05-12)
- [x] [P1] Draft `RELEASE_NOTES.md` for the first stable release with supported scope, known limitations, and upgrade notes. (2026-05-12)
- [x] [P1] Run one final clean release-candidate verification pass on `main` and record the results after release-doc and screenshot-prep changes land. (2026-05-13; `npm ci`, `npm run test:gate:native`, Playwright smoke coverage, `npm run test:playwright:a11y`, `npm run test:playwright:a11y-exports`.)
- [x] [P1] Tag the first stable release only after CI is green on `main` and the manual acceptance pass is recorded. (2026-05-15, tagged as `v0.1.0` after green `main` CI.)

---

## Pre-Release Redundant Code Review (triaged)

This audit pass is complete. Keep this section as historical context for what was reviewed, what was fixed for release, and what was explicitly deferred.

- [x] [P1] Audit app/UI option wiring for stale branches, duplicated state handling, and retired-profile remnants. (2026-03-11)
- [x] [P1] Audit config normalization for legacy aliases and unnecessary single-profile compatibility paths. (2026-03-11)
- [x] [P1] Audit pipeline sanitization/style helpers for duplication, fixture-specific logic, and extractable modules. (2026-03-11)
- [x] [P1] Audit native importer code paths against first stable release scope and log explicit defer/gate decisions. (2026-03-11)
- [x] [P1] Audit Markdown and experimental export paths for redundant logic and coupling to the default HTML path. (2026-03-11)
- [x] [P1] Audit worker diagnostics/initialization for unnecessary complexity and test-driven production branches. (2026-03-11)
- [x] [P1] Audit test infrastructure for fixture coupling, duplicated helpers, and production code that exists only for tests. (2026-03-11)
- [x] [P1] Convert confirmed review findings into prioritized cleanup tasks before the release-candidate verification pass. (2026-03-26, completed through the triage decisions and bucketed follow-up items below.)

### Bucket 1 findings: App/UI option wiring

- [x] [P1] Remove retired UI style-variant/testing scaffolding from `src/ui.js` (`applyUiStyleVariant`, removed-dropdown comments, and no-op restore blocks) so the shipped UI no longer carries dead experiment-era code. (2026-03-11)
- [x] [P1] Consolidate Advanced options state derivation so UI control enable/disable rules and conversion payload generation share one source of truth instead of duplicating export-format/theme-toggle logic across `src/ui.js` and `src/ui-downloads.js`. (2026-03-11)
- [x] [P1] Remove or centralize the fallback conversion-config branch in `src/ui.js` so new Advanced options cannot drift from `runtime.downloadHelpers.getConversionConfig()`. (2026-03-11)

### Bucket 2 findings: Config normalization and single-profile legacy

- [x] [P1] Remove dead single-profile indirection from `src/pipeline/config.js` (`normalizeProfile`, `PROFILE_PRESETS`, and the unused local `profile` path) so config normalization reflects the actual one-profile release design. (2026-03-11)
- [x] [P1] Decide whether camelCase config aliases in `src/pipeline/config.js` are still required for external callers; if not, remove them and simplify tests/docs to the canonical config shape. (2026-03-11)
- [x] [P1] Remove the remaining `generic` profile legacy from tests, docs, and native importer defaults (`Tests/mht-fixtures-playwright.js`, `docs/Contracts.md`, `src/importers/one.js`, `src/importers/onepkg.js`) unless a specific backwards-compatibility requirement is documented. (2026-03-11)

### Bucket 3 findings: Pipeline sanitization and style-helper duplication

- [x] [P1] Extract shared style declaration parsing/serialization and CSS length helpers into `src/pipeline/styleUtils.js`, and rewire `src/pipeline/inlineStyleMigration.js` plus `src/convert/markdownIr.js` to use the shared implementation. (2026-03-11)
- [x] [P1] Finish migrating the remaining style declaration and CSS length call sites in `src/pipeline/sanitize.js` and `src/pipeline/listRepair.js` so the shared utility module becomes the only implementation path. (2026-03-12)
- [x] [P1] Split OneNote-specific layout normalization from general sanitization in `src/pipeline/sanitize.js` so placeholder removal, header/date positioning, handwriting margin logic, and icon-paragraph alignment are easier to review and test independently. (2026-03-12)
- [x] [P1] Reassess `collapseInlineStyleDuplicates()` in `src/pipeline/sanitize.js` versus `migrateInlineStylesToUtilities()` in `src/pipeline/inlineStyleMigration.js` and remove overlapping mapping logic where the two paths duplicate class-derivation behavior. (2026-03-12)

### Bucket 4 findings: Native importer scope drift

- [x] [P1] Decide whether native `.one` / `.onepkg` detection should remain in shared runtime helpers (`src/importers/sourceKind.js`, `src/ui.js`, `src/worker.js`) during the first stable release, or be gated behind an explicit non-release flag. (2026-03-12, decided to keep detection exposed for unsupported-file messaging while conversion remains blocked in the shipped UI/worker path.)
- [x] [P1] Align docs and tests with the actual release behavior for native formats: `README.md`, `docs/Architecture.md`, `docs/Contracts.md`, and native test scripts currently describe a more active native path than the worker now ships. (2026-03-12)
- [x] [P1] Contain native importer implementation debt (`src/importers/one.js`, `src/importers/onepkg.js`, `src/importers/warnings.js`) behind a documented post-release plan so deferred code does not keep leaking into release-facing contracts and defaults. (2026-03-12)

### Bucket 5 findings: Experimental export paths

- [x] [P1] Unify export-format and Markdown-flavor normalization so `src/ui-downloads.js`, `src/pipeline/config.js`, and `src/pipeline/toolbarInjector.js` do not each maintain their own accepted-format logic.
- [x] [P1] Remove duplicate Markdown conversion routing between `src/worker.js` and `src/worker-wrapper.js` so experimental export behavior has one canonical execution path.
- [x] [P1] Quarantine dormant `.docx` runtime branches at the config boundary and update docs (2026-03-12).
- [x] [P1] Refactor toolbar injector to consume an explicit normalized `exportState` and rewire callers (2026-03-12).

- [x] [P1] Simplify diagnostic buffering and dispatch in `src/worker-wrapper.js` so handshake timeout, unmatched-message, duplicate-response, and worker-origin diagnostics all flow through one implementation path instead of partially duplicating push/trim/event logic. (2026-03-12)
- [x] [P1] Decide whether `window.__getWorkerManagerDiagnostics`, `window.__getRuntime`, and other test-facing globals in `src/ui.js` should remain in production builds; if they stay, document them as explicit dev hooks rather than leaving them as ad hoc test affordances. (2026-03-12)
- [x] [P1] Reassess whether the current worker-wrapper fallback/diagnostic surface is testing implementation details rather than product behavior, especially around duplicate-response and unmatched-message handling in `src/worker-wrapper.js` and the corresponding Playwright tests. (2026-03-12)
- [x] [P1] Review handshake and callback timeout policy in `src/worker-wrapper.js` so the 5-second handshake timer, 120-second job timeout, and `maxPendingCallbacks` cap are either documented product decisions or simplified out of the release path. (2026-03-12)
- [x] [P1] Remove remaining deprecated `debugWorker` compatibility scaffolding from `src/worker-globals.js` once no import-time callers rely on it. (2026-03-12)

### Bucket 7 findings: Test infrastructure and fixture coupling

- [x] [P2] Post-release: extract a shared Playwright/static-server helper for the repeated `createStaticServer()` pattern used across the browser smoke tests so server setup changes do not require editing dozens of files. (2026-05-26, added `Tests/playwright-server-helper.js`, migrated the repeated smoke/a11y/export harnesses, and validated the shared server lifecycle across the migrated suite.)
- [x] [P2] Post-release: consolidate fixture discovery on top of `Tests/fixtures.js` and remove ad hoc `fs.readdirSync('Tests')` scans from regression scripts so the suite has one canonical fixture policy. (2026-05-26, routed the remaining regression scripts through `discoverFixtureFiles()` / `resolveFixturePath()`, fixed quoted-printable OneNote marker detection in `Tests/fixtures.js`, and reran the migrated checks.)
- [x] [P2] Post-release: extract shared Node-test setup helpers for logging suppression, JSDOM/DOMParser bootstrapping, and common assertion utilities instead of repeating `setEnabled(false)` and local polyfills across many unit scripts. (2026-05-26, added `Tests/node-test-helper.js`, migrated the repeated Node setup/logging patterns across the unit and regression scripts, and centralized the shared HTML diff helpers used by the regression checks.)
- [x] [P2] Post-release: reduce test dependence on production globals such as `window.__getRuntime` and `window.__getWorkerManagerDiagnostics` by introducing explicit test harness helpers or dev-only adapters. (2026-05-27, added `Tests/playwright-runtime-harness.js`, migrated the diagnostics, worker-id, and markdown-export Playwright flows onto the harness, updated the inline export-format controls harness to use the documented dev hook surface, and verified that the only remaining legacy references under `Tests/` are compatibility fallbacks inside the shared harness.)
- [ ] [P2] Post-release investigate HTML cleaning tools such as "HTML Tidy" to improve your HTML cleanup pipeline.
- [x] [P1] Review browser test coverage for stale assumptions, including the old `generic` profile default in `Tests/mht-fixtures-playwright.js`, so fixture comparisons align with the actual release path. (2026-03-26, triage confirmed `Tests/mht-fixtures-playwright.js` now defaults to `onenote` and no remaining `generic` test defaults were found under `Tests/`.)

### Pre-RC cleanup triage

- [x] [P1] Decide which confirmed findings must be fixed before the clean release-candidate verification pass versus explicitly deferred to post-release. (2026-03-26, decision: previously likely pre-RC candidates were already completed on 2026-03-11/12; remaining open audit items are post-release structural cleanup.)
- [x] [P1] Treat these as likely pre-RC candidates unless new evidence changes priority: native-scope docs/contracts drift, duplicated Markdown routing between `src/worker.js` and `src/worker-wrapper.js`, stale UI/test scaffolding in `src/ui.js`, and single-profile/config legacy that still leaks into tests and release-facing docs. (2026-03-26, confirmed already addressed by completed tasks in Buckets 1, 2, 4, and 5.)
- [x] [P2] Treat these as likely post-RC structural cleanup unless they are tied to a live bug: style-helper consolidation, deep `sanitize.js` extraction, broad worker diagnostics simplification, and test-harness deduplication. (2026-03-26, confirmed deferred; no new release-path bug evidence found.)

### Post-triage next task

- Current next release task is to complete the browser-first `v1.0.0` acceptance gate. Native fixtures and the traceability matrix remain research assets, not release prerequisites.

### Version 0.1 Close-Out Order (historical)

This close-out sequence was completed for `v0.1.0` and remains here as release-process history.

1. Finish release-facing documentation.
2. Capture the release screenshot set and captions.
3. Perform the manual PWA acceptance pass on a clean browser profile using the locked core fixtures.
4. Run the final clean release-candidate verification pass on `main`.
5. Tag `v0.1` only after CI is green on `main` and the manual acceptance pass is recorded.

### Explicit Deferrals Unless New Evidence Appears

- Treat broad worker-diagnostics simplification as post-release unless it fixes a verified release-path bug.
- Treat broad test-harness deduplication as post-release unless it blocks accurate RC verification.
- Keep `.docx` implementation deferred unless it receives a separate scope and release decision; the browser-first `v1.0.0` release does not depend on it.
- Treat further externalized-CSS review follow-up as post-release unless fidelity evidence says otherwise.

---

## Project Scope (release policy)

These are scope guardrails for the next production release, not day-to-day completion tasks.

- [P1] Ship the browser-first `.mht` / `.mhtml` workflow and its HTML, experimental Markdown, and ZIP export options.
- [P1] Preserve extraction fidelity, deterministic output, accessibility, and clear failure behavior as release criteria.
- [P1] Describe `.one` recovery as experimental and heuristic, with output review required; keep `.onepkg` unsupported and avoid a stable native fidelity claim.

Note: The browser-first workflow is implemented and has substantial regression, accessibility, UI, and documentation coverage. The remaining release work is verification and release readiness, not native parsing.

---

## HTML Output Standard Compliance (release‑blocking)

Derived from `docs/HTML-Output-Standard.md`.  
These completed checks record the HTML output baseline to maintain for the upcoming `v1.0.0` release.

### Document structure

- [x] Assert exactly one `<main>` element per exported document.
- [x] Assert exactly one page-level `<h1>` per document.
- [x] Add regression test enforcing valid heading order (`h1 → h2 → h3`).
- [x] Assert lists are represented only with `<ul>/<ol>/<li>` (no glyphs)

- [x] Add CI check asserting no `mso-*` attributes appear in output. (2026-02-25)
- [x] Assert no Office/OneNote namespaces (`xmlns:o`, `xmlns:v`, `xmlns:w`) remain. (2026-02-25)
- [x] Assert no deprecated elements (`font`, `center`, `strike`) are emitted. (2026-02-25)
- [x] Assert no deprecated attributes (`bgcolor`, `align`, `border`, `summary`) remain. (2026-02-25)

### Attributes & styling

- [x] Normalize or remove repetitive inline styles introduced by conversion. (2026-02-26)
- [x] Add regression test asserting sanitizer idempotence. (2026-02-25)
- [x] Ensure visual fidelity does not rely on authoring‑tool‑specific styles. (2026-02-26)

### Encoding & character safety

- [x] Assert exported HTML is UTF‑8 encoded. (2026-02-26)
- [x] Add CI test asserting no C0 control characters appear in output.
- [x] Lock charset fallback behavior behind tests and documentation. (2026-02-26)

### Accessibility baseline

- [x] Assert presence of `<main>` landmark.
- [x] Assert exactly one page-level `<h1>`.
- [x] Add test asserting non-decorative images include `alt` text.

### Stability guarantees

- [x] Assert sanitization is idempotent. (2026-02-25)
- [x] Assert re‑running conversion on the same input produces equivalent output. (2026-02-25)
- [x] Lock cleaned fixtures for regression comparison. (2026-02-25)

---

## Prioritized PWA / Worker Tasks (completed)

- [x] Add explicit worker handshake (`ready` / `init`)
- [x] Move import‑time side‑effects into explicit `init()`
- [x] Remove `debugWorker()` references from codebase
- [x] Add cache‑update / service‑worker unregister automation
- [x] Harden message id / callback handling and diagnostics
- [x] Introduce structured logger and migrate all modules
- [x] Tidy Node test warnings
- [x] Run tests after changes and archive logs

---

## Version 0.2 — Bug Fixes And Polish (post-`v0.1`)

This track records the browser-first stabilization and polish work after `v0.1`. The planned work is substantially complete; remaining optional improvements do not gate the `v1.0.0` production release, and native-file support is not assumed to follow.

Release goal:

- Reduce avoidable bugs and release friction in the current `.mht` / `.mhtml` path.

Success criteria:

- Real-world MHTML regressions are addressed faster because the test harness is easier to trust and maintain.
- High-visibility UI controls feel consistent and screenshot-ready across desktop and mobile displays.
- The current feature set has clearer acceptance gates, sharper docs, and reusable launch material that can carry into later releases.

First-pass tasks:

1. Harden the MHTML-to-HTML pipeline against edge-case fixtures and expand targeted regression coverage for tables, lists, whitespace, and inline resources. Completed 2026-07-09: tightened list deduplication and bullet-marker handling in `src/pipeline/sanitize.js`, narrowed `mergeStyled()` table-cell list merging in `src/pipeline/listRepair.js`, hardened queried-path and unresolved-resource image handling in `src/pipeline/images.js`, added deterministic `imageMapCollision` warnings in `src/pipeline/mht.js`, expanded focused coverage under `Tests/`, added `test:pipeline-edge-cases` to `package.json`, and validated with `npm run test:pipeline-edge-cases`, `node ./Tests/mht-fixtures-playwright.js`, and `npm run test:gate:native` after updating the stale HTML-only toolbar expectation in `Tests/ui-downloads-config.js`.
2. Tackle deferred post-release test-harness cleanup that directly improves confidence and delivery speed, especially repeated static-server setup and shared browser-test helpers. Completed 2026-07-09: finished consolidating browser-test HTTP setup into `Tests/playwright-server-helper.js`, migrated the remaining route-backed toolbar Playwright coverage (`Tests/toolbar-save-playwright.js`, `Tests/converted-page-theme-toggle-playwright.js`, `Tests/toolbar-hide-playwright.js`) plus the exported-page a11y audit onto the shared helpers, confirmed runtime-diagnostics access remains centralized in `Tests/playwright-runtime-harness.js`, and validated with `node ./Tests/toolbar-save-playwright.js`, `node ./Tests/converted-page-theme-toggle-playwright.js`, `node ./Tests/toolbar-hide-playwright.js`, and `node ./Tests/playwright-a11y-exports.js --dir Tests/Cleaned`.
3. Run a consistency pass on high-visibility controls and current features, including primary/secondary button polish, toolbar/config stability, and the clear-results workflow. Completed 2026-07-09: aligned the homepage Browse/Convert CTA sizing in `styles.css`, unified the results-area Clear files / Download ZIP action row in `index.html` and `styles.css`, expanded `Tests/clear-files-playwright.js` to lock desktop height parity plus stacked full-width mobile actions, and revalidated homepage layout plus advanced export/toolbar control stability with `node ./Tests/convert-button-smoke-playwright.js`, `node ./Tests/clear-files-playwright.js`, `node ./Tests/layout-shift-playwright.js`, and `node ./Tests/export-format-controls-playwright.js`.
4. Rewrite or tighten high-traffic product copy where it still feels provisional, including Help content, feature descriptions, and acceptance-gate documentation. Completed 2026-07-09: tightened homepage and Help-modal workflow wording in `index.html`, aligned advanced export/theme helper text in `src/ui.js`, refreshed public-facing feature and workflow descriptions in `README.md`, clarified acceptance-gate wording in `docs/Release-Go-No-Go-Checklist.md`, and validated the in-app copy changes with `node ./Tests/export-format-controls-playwright.js` and `node ./Tests/playwright-a11y.js`.
5. Finish reusable launch assets after the core `v0.2` stabilization work lands.

   - [x] Screenshot assets for the release are already captured in `assets/release/` and no longer need additional `v0.2` capture work.
   - [x] Draft 3-5 short feature blurbs for the current browser-first workflow using `README.md` and `RELEASE_NOTES.md` as the source of truth. (2026-07-14)
   - [x] Write one concise before/after comparison note set for later release posts, covering raw OneNote export friction versus cleaned HTML readability. (2026-08-28, added `docs/Release-Before-After-Notes.md`.)
   - [x] Do one final docs pass to align screenshot captions, alt text, and short launch copy across `README.md`, `RELEASE_NOTES.md`, and release-checklist docs. (2026-08-28, retitled the active release checklist/inventory docs to `v0.2`, aligned the five shared screenshot caption/alt-text strings across the README and release docs, and refreshed the top release-facing README/notes copy to match the current shipped scope.)

6. Reduce repeated code and reduce the file size of the shipped app and exported assets without changing behavior by working through these smaller follow-ups:
   - [x] Audit the current standalone cleaned-HTML contract and list which repeated inline declarations must remain unless a companion stylesheet is shipped beside every output. (2026-07-13, reviewed the new comparison set and confirmed that the remaining repeated `direction:ltr` wrappers, widths, alignment, and sparse emphasis spans are still mostly structural rather than safe standalone CSS candidates.)
   - [x] Measure one representative cleaned HTML file before any further changes and record which remaining inline patterns contribute the most repeated bytes. (2026-07-13, measured the attached comparison set and recorded byte/token reductions across the updated outputs.)
   - [x] Defer reducing the CSS bundled within each converted note to this post-release size-reduction track unless measured evidence shows it must ship in `v0.2`. (2026-08-28, decided to keep standalone cleaned HTML dependency-free and continue any size-reduction work in the ZIP/export-sidecar path.)
   - [x] Prototype one additional size-reduction slice on a single representative fixture, then compare it against the known-good output before widening scope. (2026-07-13, prototyped an extra compaction slice, compared regenerated outputs, and reverted the candidate when real file size did not improve.)
   - [x] Decide explicitly whether future size-reduction work should target ZIP/export-sidecar output only, or whether standalone cleaned HTML can safely adopt a shipped stylesheet contract. (2026-08-28, decided ZIP/export-sidecar only; standalone cleaned HTML should remain dependency-free.)
7. Completed 2026-08-28: confirmed the shipped HTML path keeps both toolbar injection and the converted-page theme toggle explicitly opt-in, tightened release-facing/docs contract wording, and added focused default-off regression coverage for the UI and injector paths.

## Version 1.0 — Browser-First Production Release

Release goal:

- Ship the mature `.mht` / `.mhtml` workflow as a clearly scoped production release, with HTML, experimental Markdown, ZIP, optional externalized CSS, and accessible failure handling.

Success criteria:

- Supported inputs, exports, browser expectations, and known limitations are accurate in the UI and documentation.
- The release gate passes for the existing MHTML pipeline, UI, exports, and accessibility behavior.
- Experimental `.one` recovery and its limitations are clearly identified; `.onepkg` remains unsupported.

First-pass release tasks:

- [x] [P1] Confirm README, in-app messaging, architecture/contracts, and release notes consistently describe experimental `.one` recovery and unsupported `.onepkg` conversion. (2026-11-30)
- [x] [P1] Run the release verification pass: `npm ci`, `npm run typecheck`, `npm run test:gate:native`, relevant Playwright smoke tests, and accessibility audits; record results in the release checklist. (2026-12-02; verified `fa5bd25`, with the exported contrast caveat recorded in `docs/Release-Go-No-Go-Checklist.md`.)
- [x] [P1] Perform clean-profile manual acceptance of MHTML import, experimental `.one` recovery, HTML and Markdown output, ZIP contents, offline use, optional externalized CSS, unsupported `.onepkg` messaging, and responsive/accessibility-critical UI states. (Maintainer reported all items passed on 2026-11-29 on a Windows 11 laptop.)
- [x] [P1] Recheck release notes and support documentation before final sign-off so they still represent the browser-first product and the limitations of experimental native recovery. (2026-12-02; corrected stale tag, workbench, Markdown, and download descriptions.)
- [x] [P3] Capture and document the current release screenshot set. (2026-11-30; see `docs/Release-Screenshot-Shot-List.md`.)
- [x] [P3] Confirm screenshot captions and alt text remain accurate as recorded in the release checklist; further screenshot updates are optional and do not gate `v1.0.0`. (Recorded in `docs/Release-Go-No-Go-Checklist.md`.)
- [x] [P1] Investigate and fix the failing `main` Smoke Tests run ([run 46472577367](https://github.com/J-Tynan/OneNote-HTML-Cleaner/actions/runs/46472577367)): `header-edge-to-edge-playwright` reported that the results header text did not fit at 640px. (2026-12-01; fixed in `de47e69`, and [Smoke Tests run 46701497331](https://github.com/J-Tynan/OneNote-HTML-Cleaner/actions/runs/46701497331) passed.)
- [ ] [P1] Tag `v1.0.0` only after CI, the release verification pass, and manual acceptance are complete.

Verification follow-up (2026-11-25): corrected type errors, sanitizer rerun drift, Markdown smoke-test menu handling, and OneNote `x-none` language markers. Updated vulnerable dependencies and refreshed locked fixtures after confirming their only drift was the existing deferred-style loader change. The automated browser-first checks passed on the working tree; the maintainer subsequently ran `npm ci` in the checkout and reported zero vulnerabilities.

Release checklist follow-up (2026-12-02): the maintainer confirmed clean-profile manual acceptance on 2026-11-29 in Microsoft Edge v158 on Windows 11. The release-docs recheck and final verification record are complete, and CI passed on `fa5bd25`. Reconfirm CI on the commit to be tagged; the tag remains open.

## Native OneNote Research (Deferred, Unscheduled)

This section preserves research for improved native `.one` / `.onepkg` parsing, fixtures, parser contracts, traceability, and acceptance criteria. The existing `.one` heuristic path is experimental, not a stable native fidelity claim. Treat every unchecked research item here as `[P3]`, including older checklist entries without an inline priority label.

Revisit `docs/research/native-onenote/Native-OneNote-Research-Scope-Record.md`, `docs/research/native-onenote/Native-OneNote-Research-Evidence-Index.md`, and `docs/research/native-onenote/Native-OneNote-Research-Fixture-Traceability.md` only when native investigation is explicitly resumed. Keep their research value and historical claims intact; do not imply support in the meantime.

### Native Parser And Package Investigation

- [ ] [P3] When native research resumes, reconcile `test:native-one-conversion` and its fixture expectations with the current heuristic importer: `one-basic-title-paragraph-001` expects `success`, but `importOneSection()` currently reports `partial`. Do not treat this test as evidence of supported native conversion.

<!-- markdownlint-disable MD007 MD029 MD032 -->

1. [ ] Define the direct-parser and browser-only package support boundary.
  - [ ] When investigation resumes, update `docs/research/native-onenote/Native-OneNote-Research-Scope-Record.md` only after an explicitly approved browser-only conversion scope, named compression modes, and per-section outcome policy exist.
  - [ ] When investigation resumes, update `docs/research/native-onenote/Native-OneNote-Research-Evidence-Index.md` for each proposed `.one` feature with its MS-ONE source section, verified byte traversal, positive/negative fixture, expected state, and warning code.
  - [x] Record the MS-ONESTORE 2.3.1 `Header` layout and fixture-prove `fcrFileNodeListRoot` at `0x0AC`; root-fragment structure and transaction-log node counts are now evidenced, while continuation traversal and page discovery remain blocked. (2026-10-18)
  - [ ] Set explicit `.one` and `.onepkg` input, decompressed-byte, entry-count, resource-size, and ZIP-size limits from browser benchmarks.
  - [ ] Keep positioned/overlapping layout, RTL, conflict/history data, sidecars, attachments/media, vector ink/OCR, and unproven hierarchy/order outside any future support claim until directly evidenced.
2. [ ] Build and lock the native fixture corpus before promoting parser features.
  - [x] Classify `Tests/Test section.one` and `Tests/Test notebook.onepkg` as transitional heuristic fixtures until direct traversal proves their contents. (2026-10-16)
  - [x] Add the manifest-backed `one-invalid-signature-001` negative fixture and record the transitional fixtures in the evidence index and traceability matrix. (2026-10-16)
  - [ ] Add valid and negative `.one` fixtures for one normal page, multipage sections, single-level lists, basic tables, and page-owned raster images.
  - [ ] Add valid and negative `.onepkg` fixtures for inventory, each supported compression mode, corrupt headers/tables, invalid paths, size limits, partial section failure, and filename collisions.
  - [ ] Expand `Tests/expected/native-one-fixtures.json` and `docs/research/native-onenote/Native-OneNote-Research-Fixture-Traceability.md` with expected state, output count, warnings, and test owner for each fixture.
3. [ ] Implement bounded direct `.one` section parsing; do not promote printable-string recovery or global binary signature scans as parser output.
  - [x] Add `src/importers/one/binary-reader.js` with bounds-checked integer, GUID, UTF-16, and slice readers plus a read budget. (2026-10-16)
  - [x] Add signature-only `src/importers/one/section-header.js` and bounded `src/importers/onePreflight.js` coverage for missing, oversized, invalid-signature, and invalid-source inputs. (2026-10-16)
  - [x] Add the generic `FileChunkReference64x32` reader and fixture-backed MS-ONESTORE header field/range assertions, including a truncated-root-reference rejection. (2026-10-18)
  - [x] Add bounded transaction-log intake and a single root `FileNodeListFragment` structural reader; derive the exact node count from the latest transaction, reject malformed structural records, and stop before continuation/payload traversal. (2026-10-18)
  - [ ] Extend the header/preflight gate with directly evidenced schema and structural-range checks, plus traversal/allocation budgets.
  - [ ] Extend `src/importers/one/file-node-list.js` with documented continuation traversal, visited-offset, recursion-depth, aggregate-node, and byte limits.
  - [ ] Add `src/importers/one/object-space.js` to resolve required normal-page structures and reject conflict/history or unimplemented required records.
  - [ ] Expand `Tests/native-one-preflight.unit.js` for malformed headers, ranges, schemas, limits, and no-output guarantees.
4. [ ] Parse direct pages and render the minimal v1.0 `.one` content subset.
  - [ ] Add `src/importers/one/page-reader.js` for direct normal-page discovery, title fields, stable page IDs, and collision-safe paths.
  - [ ] Add `src/importers/one/outline-reader.js` for directly associated paragraph text; reject unknown required outline/property variants rather than guessing ownership.
  - [ ] Add `src/importers/one/render.js` to create semantic HTML through existing output/sanitization conventions.
  - [x] Add typed native-renderer infrastructure with escaping, semantic block validation, safe resource paths, and `runPipeline()` integration; it is not yet connected to direct native parsing. (2026-10-16)
  - [ ] Promote paragraphs, explicit single-level lists, rectangular tables, and page-associated raster images one fixture-backed feature at a time.
  - [ ] Replace the release path in `src/importers/one.js` while preserving `importOneSection()` as the worker-facing entry point; isolate or remove heuristic fallback from any successful result.
  - [ ] Extend `src/contracts.ts` with stable page/section IDs, per-unit result state, and warning references while retaining the native hierarchy consumed by the workbench tree.
  - [ ] Add direct-parser tests for exact output, warnings, no silent loss, malformed input, and deterministic repeated conversion.
5. [ ] Add strict browser-only `.onepkg` preflight and deterministic CAB inventory.
  - [x] Add `src/importers/onepkg-preflight.js` for `MSCF`, table bounds, single-volume policy, compression policy, entry names, configured limits, deterministic safe inventory, and no conversion output. (2026-10-17)
  - [ ] Harden `src/importers/onepkg.js` to reject malformed tables instead of silently stopping, and reject absolute/traversal/control-character/colliding entry paths.
  - [x] Add `Tests/native-onepkg-preflight.unit.js` for invalid signatures, truncated headers, out-of-range tables, invalid names, duplicate paths, folder references, compression policy, and limits. (2026-10-17)
  - [x] Assert rejected packages produce no inventory, pages, ZIP, or decompression route. (2026-10-17)
6. [ ] Implement bounded browser-only `.onepkg` extraction by compression mode.
  - [ ] Add `src/importers/onepkg-extract.js` with explicit compression mode, cumulative decompressed-byte budget, cancellation, and structured extraction results.
  - [ ] Promote uncompressed CAB extraction only after CFDATA block, aggregate-size, and entry-range validation passes byte-exact fixtures.
  - [ ] Promote MSZIP only after `CK` signature, declared block length, inflate failure, and deterministic byte-output coverage passes.
  - [ ] Evaluate LZX through bundled browser WASM using `tools/Build-LibmspackWasm.ps1` or another reviewed in-browser decoder; keep it unsupported until integrity, malformed-input, cancellation, memory-limit, and determinism tests pass.
  - [ ] Do not use an opaque `libarchive.js` fallback as a release-support claim or generate placeholder pages when extraction fails.
  - [ ] Add `Tests/native-onepkg-extraction.unit.js` for byte-exact outputs, compression policy, budgets, collision safety, and deterministic results.
7. [ ] Compose extracted sections, enable worker routing, and prove native acceptance UX.
  - [ ] Run every extracted `.one` through `preflightOneSection()` and the direct `importOneSection()` parser.
  - [ ] Build the notebook -> section-group -> section -> page hierarchy from safe package paths; defer `.onetoc2` ordering/hierarchy claims until directly parsed and fixture-backed.
  - [ ] Aggregate package state as success only when all eligible sections succeed; otherwise surface partial, hard-failure, or unsupported status with section-scoped warnings.
  - [ ] Enable lazy `.onepkg` conversion in `src/worker.js` only after parser/extraction gates pass, preserving diagnostics and the MHTML path.
  - [x] Project native notebook/section/page results into the workbench tree, with cascading page selection and page-specific ZIP actions. (2026-10-16)
  - [ ] Add Playwright coverage for native tree expansion, selection, selected-page ZIP contents, partial section visibility, responsive layout, keyboard interaction, and accessible warning text.
  - [ ] Run a locked manual pass for `.one` success/partial and `.onepkg` success/partial/unsupported-compression cases.
8. [ ] Add native release gates and document only proven behavior.
  - [ ] Add focused parser, package preflight/extraction, UI, and aggregate native-release commands to `package.json`.
  - [ ] Require `npm run typecheck`, the native release gate, and existing `npm run test:gate:native` MHTML coverage before native promotion.
  - [ ] Update README, release notes, architecture, contracts, UI copy, and the release checklist with proven parser features, named compression modes, limits, result states, and known limitations.
9. [ ] [P3] Refresh `assets/release/release-converted-output.jpg` for a future native-support launch only after representative `.one` or `.onepkg` conversion is supported and fixture-verified; show headings, lists, tables, and preserved note content.

<!-- markdownlint-enable MD007 MD029 MD032 -->

### Native Support Hardening (Only If Investigation Resumes)

These are future acceptance ideas, not a scheduled `v1.1` release. Reprioritize them only after a supported native workflow ships and real usage evidence exists.

- [ ] [P3] Prioritize native regressions, unsupported-content surprises, and fidelity gaps using real post-release evidence.
- [ ] [P3] Expand native compatibility fixtures and troubleshooting documentation using diverse real samples, not only synthetic happy paths.
- [ ] [P3] Maintain screenshots for the homepage, import flow, converted output, supported native scenarios, and key options after those scenarios pass their support and fixture gates.
- [ ] [P3] Draft feature descriptions, release blurbs, and reusable social-media/thread copy for an approved native release.
- [ ] [P3] Review additional packaging or launch materials if a native release is approved.

## Optional Export Enhancements (Unscheduled)

These ideas improve optional output features but are not required for the browser-first production release. Reprioritize based on user demand and measured benefit.

- [ ] [P3] Explore an external `onc-styles.css` architecture so converted notes can opt into toolbar and theme-toggle support without bundling those assets by default.
- [ ] [P3] If the external stylesheet architecture is adopted, add a small activation hook so a converted note can use `onc-styles.css` placed beside exported notes.
- [ ] [P3] Measure and document the file-size impact of toolbar and theme-toggle support, including per-file cost guidance.
- [ ] [P3] Document how to activate toolbar and theme-toggle support after conversion if the external stylesheet option is implemented.
- [ ] [P3] Continue improving the optional externalized-CSS/export sidecar path where shared readable classes reduce repetition without weakening standalone HTML output.

## Future Product Explorations (Unscheduled)

These ideas are separate from the release gate and should be selected only when they address a clear user need.

- [ ] [P3] Evaluate Google Chrome `Modern Web Guidance` against the PWA UI, exported HTML, accessibility, and performance patterns; adopt only low-risk changes with explicit browser support and fallback behavior.
- [ ] [P3] Research embedded multimedia support in OneNote exports, identify supported formats and behaviors, and collect representative fixtures before proposing implementation.
- [ ] [P3] Reassess `.docx` export, OneNote tag tooling, and richer toolbar variants independently of native `.one` / `.onepkg` support.

### Research embedded multimedia support in OneNote exports

Recent fixture testing used OneNote pages containing embedded audio, embedded video, attached media files, and embedded online content. The same page was exported as `.mht`, `.docx`, `.pdf`, `.xps`, and `.one`.

Observed limitation:

- Native `.one` retained the embedded media in the tested fixture.
- The tested MHT/MHTML exports did not contain the original media payloads. Audio/video references appeared as filenames or placeholders instead.
- Browser-first conversion can preserve only content that is present in the exported MHT/MHTML source file. It cannot restore media that OneNote omitted during export.
- This currently appears to be a OneNote export limitation rather than a defect in the browser-first conversion pipeline.

This finding is separate from native `.one` / `.onepkg` research. It does not add native-parser requirements, change the native research scope, or imply native support in the browser-first roadmap.

Future investigation is research-only, non-release-gating, and remains P3:

- [ ] [P3] Determine which OneNote export formats preserve embedded audio, video, attachments, and online content across representative fixtures; record results without changing the supported input contract.
- [ ] [P3] Catalogue supported embedded-content behaviors, including payload preservation, filename-only references, placeholders, and omitted content.
- [ ] [P3] Identify attachment and media placeholders, filenames, and related markers in exported MHTML files.
- [ ] [P3] Evaluate whether user-facing warnings about export-level media omission could reduce confusion, without committing to implementation.
- [ ] [P3] Document known OneNote export limitations in `README.md` or help content if the findings are stable enough to publish.

---

## General / UI

- [x] Manual review of cleaned HTML output. (2026-02-26)
  - Findings captured in `Tests/reports/manual-review-findings.md`.
- [x] Prevent layout shift when Advanced options open.
- [x] Redesign UI to look professional and accessible.
- [x] Add in‑app Help popup and keyboard shortcut.
- [x] Add Light/Dark theme toggle.
- [x] Add auto‑convert opt‑out and persistence.
- [x] Detect and mark unsupported file types.
- [x] [P1] Add small indentation to lists (bullet, numbered). (2026-03-01)
- [x] [P1] Move to a single OneNote parity-first conversion method (retire profile branching in UI/config). (2026-03-02)
- [x] [P1] Loosen tight left margin on converted-page content for better OneNote visual parity. (completed 2026-03-02)
- [x] [P2] Fix PWA header bar right-edge gap so the header background extends flush to the full viewport width. (2026-03-06)
- [x] [P2] Add responsive Playwright coverage to assert header bar edge-to-edge rendering on desktop and mobile viewports. (2026-03-02)

### UI Redesign Milestones

- [x] Restructure the homepage markup and styling for the approved responsive redesign, including edge-to-edge header behavior. (2026-10-07)
- [x] Complete the first visual styling refinement pass for the redesigned homepage. (2026-10-08)
- [x] Complete the expanded visual refinement pass for the redesigned homepage. (2026-10-08)
- [x] Rework the conversion results card and related results/download interactions. (2026-10-13)
- [x] Complete the homepage alignment pass, including header edge-to-edge styling corrections. (2026-10-13)
- [x] Complete UI Redesign Step 1 acceptance across visual states, responsive layout, themes, import behavior, unsupported-file handling, and accessibility; the final audit reported zero serious or critical violations. (2026-10-15, documented in `docs/UI-Redesign-Step-1-Acceptance-Matrix.md`)

### Outstanding Visual Tasks

- [x] Tune left-margin for handwriting-heavy pages (`Test Handwriting.html`) with follow-on content baseline normalization and regression coverage. (2026-03-06)
- [x] Implement Converted-Page Theme Toggle (HTML only): add UI option, inject toggle into converted pages, support OLED-black option, and add Playwright smoke tests. (2026-03-03)
- [x] Externalized CSS review follow-up: audit generated CSS, consolidate over-generated selectors, and add visual regression checks to ensure parity with embedded-style baseline. (2026-03-07, via `tools/css-audit-report.js`, shared-bundle consolidation in `src/ui-downloads.js`, and `Tests/externalize-css-visual-parity-playwright.js`)
- [x] Polish exported page naming: replace GUID-like titles with a deterministic, readable naming strategy for downloads/archives. (2026-03-07, implemented via `src/export-filenames.js` with coverage in `Tests/exported-page-naming.unit.js`)
- [x] [P1] Polish primary action buttons for screenshot readiness: increase button size, label padding, and contrast so they read clearly across matte laptop, OLED phone, and IPS desktop displays. (2026-05-25)
- [x] [P1] Run a consistency pass on secondary/icon controls so Help, theme, remove, and similar buttons use clearer sizing, spacing, and visibility. (2026-05-25)
- [x] [P1] Refactor the Help pop-up content into easier-to-scan native collapsible sections using built-in browser features where practical (for example, `details` / `summary`). (2026-05-10)
- [x] [P1] Add a README Before/After comparison using the same note in raw OneNote MHTML form and cleaned app output, with concise captions covering warning banner, load delay, layout fixes, and optional dark-mode-friendly viewing. (2026-05-16)
- [x] [P2] Add first-time-user README support sections for scope/trust questions: `What This Tool Is Not`, `Troubleshooting`, `Performance Notes`, and `Security & Privacy`. (2026-05-16)
- [x] [P2] Add a clear-files button so users can quickly empty the queued file list before starting a new conversion batch. (2026-05-15)
- [x] [P2] Keep the Conversion results action row stable so Clear files and Download ZIP do not shift position when the status text above them changes. (2026-05-25)
- [x] [P2] Reduce spacing and visual bulk in the homepage converted-files list so larger batches are easier to scan and navigate. (2026-05-25)
- [x] [P1] Do a cross-display UI polish review as the last pre-screenshot `v0.2` UI task and record any remaining readability or contrast fixes needed for the PWA. (2026-07-08, completed with matte LCD laptop and AMOLED phone evidence, recorded in `docs/Homepage-Review-Checklist.md`, with header alignment, Advanced-options surface cleanup, and homepage card-spacing fixes landed.)
- [x] [P1] Tighten Advanced options after the cross-display review: improve collapsed/expanded affordance, normalize checkbox/dropdown alignment, and reduce dense mobile presentation so the section feels screenshot-ready. (2026-07-08, added explicit expand/collapse hinting in `index.html`, normalized Advanced-options checkbox/select styling in `styles.css`, and validated with `npm run test:layout-shift`, `npm run test:theme`, and `npm run test:playwright:a11y`.)
- [x] [P2] Improve homepage readability follow-ups found during the cross-display review: strengthen light-theme surface separation on matte displays, strengthen dark-theme keyboard focus visibility, and reduce oversized footer weight on mobile. (2026-07-08, tuned light-theme surface tokens and footer spacing in `styles.css`, strengthened dark-mode focus rings for keyboard-visible controls, and validated with `npm run test:theme` and `npm run test:playwright:a11y`.)

---

## Toolbar Edit Controls

- [x] Add Undo button to row of formatting tools (2026-03-03)
- [x] Split heading control into H1–H4 buttons for explicit block styles (2026-03-03)
- [x] Rename Hyperlink button to Link while keeping the dual-prompt flow (2026-03-03)
- [x] Toggle Bold/Italic/Heading buttons on double-clicks and enforce heading exclusivity (2026-03-03)
- [x] [P2] Replace the historical toolbar-style selector with one adaptive toolbar for phone, tablet, and desktop output. (2026-10-16)
- [x] [P2] Add responsive Edit Mode toolbar coverage for narrow phone, tablet, and desktop viewports. (2026-10-16)
- [x] [P2] Investigate minifying the injected toolbar assets after the toolbar feature set is implemented so adding a toolbar does not nearly double exported file size. (2026-05-26, landed a first-pass inline CSS/JS compaction pass with payload-size guardrails in `Tests/toolbar-injector.js`.)
- [x] [P2] Revert inline minification of the injected toolbar CSS/JS so exported HTML keeps readable toolbar assets; the current roughly 10% file-size reduction does not justify the trust/readability tradeoff. (2026-07-08, toolbar CSS and JS now stay readable in inline output while the converted-page theme toggle keeps its existing compact encoding.)
- [ ] [P3] Evaluate a build-time minification path for injected toolbar assets if the current inline compaction still leaves unacceptable export-size overhead on representative exports.

### OneNote Tag Support (post‑release)

#### Phase 1 — Tag Parsing Improvements

- [ ] [P2] Expand MHTML → HTML sanitizer to detect OneNote tag glyphs and map them to semantic tag types.
- [ ] [P2] Define canonical HTML representation for tags (for example, `<span class="onenote-tag" data-tag="todo">`).
- [ ] [P2] Add regression fixtures containing all built‑in OneNote tag types.
- [ ] [P2] Add Markdown export rules for tags (Obsidian-compatible checkboxes, emoji, or text markers).

#### Phase 2 — Edit Mode Tag Insertion

- [ ] [P2] Add tag insertion controls to Edit Mode toolbar (To‑Do, Important, Question, Idea, etc.).
- [ ] [P2] Ensure inserted tags use the same canonical HTML representation as parsed tags.
- [ ] [P2] Add Playwright coverage for tag insertion, toggling, and deletion.
- [ ] [P2] Add visual variants for tag icons depending on toolbar UI style (Office‑97, Ribbon, MacOS, Linux).

#### Phase 3 — Tag Summary Tool

- [ ] [P3] Create standalone `summarize-tags.html` tool for drag‑and‑drop analysis of converted HTML/Markdown.
- [ ] [P3] Parse tags across multiple files and group by:
  - tag type
  - page/file
  - completion state (for To‑Do)
- [ ] [P3] Add filters for tag type, page, and completion.
- [ ] [P3] Add export options (HTML summary, Markdown summary).
- [ ] [P3] Add a small demo dataset and link from README.

### OneNote Tag System — Design & Research (post‑release)

#### Phase 0 — Research Capture (now)

- [ ] Record Option A (emoji) and Option B (Heroicons) findings in docs.
- [ ] Decide on a single canonical tag data model independent of rendering.
- [ ] Define required tag metadata: type, label, priority, completion state.

#### Phase 1 — Canonical Tag Model

- [ ] Define canonical HTML structure for tags (`data-tag`, `data-label`, etc.).
- [ ] Add minimal CSS for tag containers (spacing, alignment, accessibility).
- [ ] Add regression fixtures containing parsed OneNote tags.

#### Phase 2 — Emoji Renderer (Option A)

- [ ] Define emoji mapping for all default OneNote tags.
- [ ] Add CSS to normalize emoji size and baseline alignment.
- [ ] Use emoji renderer for:
  - Markdown export
  - Summarize Tags tool
  - Plain‑text fallback

#### Phase 3 — SVG Renderer (Option B)

- [ ] Define Heroicons mapping for all default OneNote tags.
- [ ] Add SVG renderer for:
  - Edit Mode toolbar
  - Converted HTML output
- [ ] Ensure SVG renderer can be swapped for emoji renderer without markup changes.

#### Phase 4 — Summarize Tags Tool

- [ ] Build standalone HTML tool for drag‑and‑drop tag summaries.
- [ ] Default to emoji renderer for portability.
- [ ] Add filters by tag type, page, and completion state.

#### Current Release Focus

- **Complete the browser-first `v1.0.0` production release gate. Document experimental `.one` recovery; keep improved native parsing and `.onepkg` work in deferred research.**

Completed follow-up work from this milestone:

- [x] Draft `README.md` section describing Externalize CSS behavior, supported modes, and recommended usage (shared vs per-page), including examples and known caveats. (2026-03-10)
- [x] Add in-app help text and tooltip copy explaining when externalized CSS is suitable and warnings for single-file downloads without assets. (2026-03-10)
- [x] Add a small smoke/test example (or test instruction) demonstrating per-page vs shared CSS outputs and link integrity. (2026-03-10)
- [x] Land the documentation and test updates on `main`. (2026-03-10)

#### Notes / Deferred items

- `Test Handwriting.html` follow-on content baseline margin normalization shipped with regression coverage in `Tests/direction-layout-normalization.unit.js`. Keep monitoring future handwriting fixtures for edge cases. (updated 2026-03-07)

### Manual Convert Button

- [x] Convert button implemented and tested.
- [x] Disabled when auto‑convert is ON.
- [x] Tooltip shown when disabled.
- [x] Playwright smoke test added.
- [x] README updated.

### Experimental handwriting conversion

- [x] [P2] Add handwriting fixtures (OneNote pages with ink) to regression suite. (2026-03-03)
- [x] [P2] Implement ink detection in pipeline: detect `<svg>`, VML, `<canvas>`, and raster `<img>` cases. (2026-03-03)
- [x] [P2] If only raster found, preserve image, replace alt-text with appropriate wording and add data-handwriting="raster" metadata. (2026-03-03)
- [x] [P2] Add accessibility labels for handwriting assets. (2026-03-03)
- [x] [P2] Document handwriting export behavior. (2026-03-03)
  - Handwriting is preserved as raster images when exported from OneNote.
  - Output depends on OneNote theme at export time.
  - Vector ink is not available via MHTML.
  - Future enhancements may include optional vectorization.

---

### Markdown Export — Semantic Fidelity (post‑release)

Goal: Provide high‑quality, structure‑first Markdown exports suitable for long‑term
knowledge bases and note‑taking tools. Visual parity with OneNote is not a goal.

Design principles:

- Semantic fidelity over visual layout.
- Deterministic, renderer‑agnostic output.
- One shared semantic conversion core with thin flavor adapters.
- No inline HTML unless strictly necessary.

Initial scope:

- Headings, paragraphs, lists, tables, code blocks, images.
- Flatten free‑form layout and absolute positioning.
- Preserve document hierarchy and reading order.

#### Core Markdown conversion (shared)

- [x] [P2] Define a semantic Markdown intermediate representation (IR) derived from cleaned HTML. (2026-03-03)
- [x] [P2] Implement HTML → Markdown core conversion using the IR (structure‑first). (2026-03-03)
- [x] [P2] Add regression fixtures asserting stable Markdown output for representative pages. (2026-03-03)
- [x] [P2] Ensure Markdown export does not depend on CSS, JS, or runtime assets. (2026-03-03)

#### Markdown flavor support

- [x] [P2] Define supported Markdown flavors: (2026-03-03)
  - Obsidian‑compatible (default)
  - CommonMark
  - GitHub Flavored Markdown
  - Markdown Extra (optional)

- [x] [P2] Implement flavor adapters for: (2026-03-03)
  - Lists and task lists
  - Tables
  - Fenced code blocks
  - Line‑break handling

- [x] [P2] Ensure Obsidian flavor renders cleanly without requiring Obsidian‑specific metadata. (2026-03-03)
- [x] [P2] Add smoke tests validating flavor selection and routing. (2026-03-03)

### Markdown Export — Architecture Guardrails (post‑release)

- [x] [P2] Declare HTML as the canonical semantic source for all exports. (2026-03-03)  
  Document (in code comments and `README.md`) that Markdown export must operate on sanitized HTML output, not raw MHTML or pre‑sanitized structures.

- [x] [P2] Add a regression test asserting HTML → Markdown determinism. (2026-03-03)  
  Given a fixed sanitized HTML fixture, Markdown output must be byte‑stable across runs and independent of UI options unrelated to export format.

### Markdown Export — Conversion Boundaries

- [x] [P2] Explicitly flatten free‑form layout during Markdown conversion. (2026-03-03)  
  Add a test fixture with absolute positioning or multi‑column layout and assert that Markdown output is linearized in reading order.

- [x] [P2] Prohibit inline HTML emission in Markdown by default. (2026-03-03)  
  Add a guardrail test that fails if Markdown output contains raw `<div>`, `<span>`, or `<table>` tags unless a future opt‑in flag is enabled.

### Markdown Flavor Handling — Obsidian‑First

- [x] [P2] Implement a flavor adapter layer on top of core Markdown output. (2026-03-03)  
  Core conversion produces neutral Markdown; flavor adapters apply small, isolated transformations (task lists, table alignment, line breaks).

- [x] [P2] Set Obsidian‑compatible flavor as the default adapter. (2026-03-03)  
  Ensure default output renders cleanly in Obsidian without requiring wikilinks, front‑matter, or vault‑specific metadata.

- [x] [P2] Add a smoke test validating Obsidian‑flavored Markdown output. (2026-03-03)  
  Assert that default Markdown output contains no constructs known to break Obsidian rendering.

### Documentation & User Expectations

- [x] [P2] Document Markdown export philosophy in `README.md`. (2026-03-03)  
  Clearly state: semantic fidelity over visual parity, HTML‑derived conversion, Obsidian as default flavor.

- [x] [P2] Add in‑app help text explaining Markdown tradeoffs. (2026-03-03)  
  Briefly explain why layout may differ from OneNote and why this is intentional.

---

### Experimental Export Formats

- [x] [P2] Add experimental “Export format” toggle in Advanced options (OFF by default). (2026-03-03)
- [x] [P2] Show export-format dropdown when experimental toggle is enabled: HTML (`.html`) and Markdown (`.md`) in the shipped app, while keeping `Document (.docx)` deferred post-release. (2026-03-03; clarified 2026-03-12)
- [x] [P2] When Markdown (`.md`) export is selected, show a dependent “Markdown flavor” dropdown; hide it for non-Markdown formats. (2026-03-03)
- [x] [P2] Add 3-4 Markdown flavor options (for example: CommonMark, GitHub Flavored Markdown, Markdown Extra, Obsidian-compatible (default). (2026-03-03)
- [x] [P2] Define flavor-specific conversion behavior for lists, tables, fenced code blocks, task lists, and line-break handling. (2026-03-04)
- [x] [P2] Add canonical Markdown flavor standards reference with pinned upstream specs and behavior matrix in `docs/Markdown-Flavor-Standard.md`. (2026-03-04)
- [x] [P2] Phase 2: Define 8-12 normative, per-flavor rules with pass/fail examples in `docs/Markdown-Flavor-Standard.md`. (2026-03-04)
- [x] [P2] Phase 3: Convert normative rules into fixture-backed regression assertions for all four flavors. (2026-03-04)
- [ ] [P3] Phase 4: Enforce change-governance checklist for flavor changes (docs + fixtures + tests updated together).
- [x] [P2] Add validation so Markdown flavor is disabled/ignored unless export format is Markdown. (2026-03-03)
- [x] [P2] Add smoke tests for Markdown flavor visibility, selection behavior, and conversion-path routing. (2026-03-03)
- [x] [P2] Keep current HTML pipeline as default/fallback when experimental export is disabled. (2026-03-03)
- [x] [P2] Add UX validation and disabled-state messaging for unsupported/unfinished formats. (2026-03-03)
- [x] [P2] Add smoke tests for export-format selection behavior. (2026-03-03)
- [x] [P3] Document feature as experimental in `README.md` and in-app help text. (2026-03-03)

#### Document export (`.docx`) (post-release)

Note: the shipped UI now exposes HTML and Markdown only. Full Word-compatible `Document (.docx)` export work remains deferred until after the first stable MHTML release.

- [ ] [P3] Define the canonical HTML-to-`.docx` conversion contract and supported feature set (headings, paragraphs, lists, tables, images, metadata).
- [ ] [P3] Implement Word-compatible `.docx` export from sanitized HTML rather than from raw MHTML.
- [ ] [P3] Decide packaging strategy for images, links, and document metadata inside generated `.docx` files.
- [ ] [P3] Add regression fixtures and smoke tests for `.docx` export generation, download flow, and basic Word compatibility.
- [ ] [P3] Document `.docx` export limitations, fidelity expectations, and supported workflows in `README.md` and in-app help.

#### Markdown export UX

- [x] [P2] Default Markdown flavor to Obsidian‑compatible. (2026-03-03)
- [x] [P2] Clearly label Markdown export as “structure‑first (layout not preserved)”. (2026-03-03)
- [x] [P2] Disable Markdown flavor selection unless export format is Markdown. (2026-03-03)
- [x] [P2] Add help text explaining semantic vs visual tradeoffs. (2026-03-03)

### Converted-Page Theme Toggle (HTML only)

- [x] [P2] Add Advanced options checkbox: “Add theme toggle (Light/Dark) to converted pages” (default OFF). (2026-03-03)
- [x] [P2] Add dependent sub-checkbox: “Use OLED black for Dark theme” (enabled only when theme toggle option is ON). (2026-03-03)
- [x] [P2] Inject a simple symbol-based Light/Dark toggle into converted HTML pages (top-right corner, default Light, one click/tap toggles Dark). (2026-03-03)
- [x] [P2] Ensure this feature applies only to HTML exports; disable/hide and explain unavailability for `.md` / `.docx` / `.pdf` outputs. (2026-03-03)
- [x] [P2] Add native + Playwright smoke coverage for toggle rendering, interaction, default state, and OLED-black variant behavior. (2026-03-03)
- [x] [P3] Document exported-page theme toggle behavior and limitations in `README.md` and in-app help. (2026-03-03)

### Externalized CSS for Converted Pages (HTML only)

- [x] [P2] Add Advanced options checkbox: “Externalize CSS to separate file” (default OFF). (2026-02-27)
- [x] [P2] Add dependent sub-option (enabled only when externalize is ON): “CSS mode: Shared stylesheet for all converted pages / One stylesheet per page”. (2026-02-27)
- [x] [P2] Keep current embedded-style output as default/fallback when externalize is OFF. (2026-02-27)
- [x] [P2] For ZIP exports, write stylesheet assets with deterministic names and update converted HTML to reference them. (2026-02-27)
- [x] [P2] Define naming and path strategy for both modes (shared: one CSS asset per export batch; per-page: one CSS asset per converted page). (2026-02-27)
- [x] [P2] Ensure externalized CSS output remains standalone-safe for expected usage (clear warning/help text when output is downloaded as a single HTML file without assets). (2026-02-27)
- [x] [P2] Add regression and smoke tests for: toggle OFF parity, shared mode links, per-page mode links, and missing-asset behavior messaging. (2026-02-27)
- [x] [P3] Document External CSS behavior, constraints, and recommended usage in `README.md` and in-app help. (2026-03-10)

#### Externalized CSS review follow-up (deferred to post-release)

Note: Deferred by decision on 2026-02-27. Re-open after first stable release.

- [x] [P3] Run fixture-by-fixture review of generated CSS files (`shared` and `per-page`) to verify rule quality, duplication, and readability. (2026-03-07, automated audit report in `Tests/reports/css-audit-report.md`)
- [x] [P3] Audit extracted selectors/classes for over-generation (for example too many one-off classes) and define consolidation rules. (2026-03-07, consolidation added in `src/ui-downloads.js` with unit coverage in `Tests/ui-downloads-css-consolidation.unit.js`)
- [x] [P3] Compare visual parity against embedded-style baseline on all locked fixtures and record any regressions by fixture name. (2026-03-07, automated via `Tests/externalize-css-visual-parity-playwright.js`)
- [ ] [P3] Decide whether additional inline-style properties should stay inline for fidelity and update extraction allow/deny rules.
- [ ] [P3] Confirm CSS filename/path strategy remains optimal for downstream workflows (ZIP root vs nested assets, stable names, collision handling).
- [ ] [P3] Implement a human-readable naming convention for externalized CSS files so generated stylesheet assets are easier to inspect and trace during review.
- [x] [P3] Publish review findings and decisions in `Tests/reports/manual-review-findings.md` (or a dedicated CSS review report) before finalizing this feature. (2026-03-07, published in `Tests/reports/css-audit-report.md`)

---

## Sanitization, Quality & Encoding (recommended)

### Sanitization

- [x] Remove Office/OneNote artifacts.
- [x] Remove obsolete attributes (`summary`, legacy `xmlns`). (2026-02-25)
- [x] Normalize repetitive inline styles (migration + collapse rules).
- [x] [P2] Improve cleaned HTML code quality for human inspection: remove redundant blank lines between sections, trim avoidable whitespace, and review minor markup/serialization cleanup opportunities. (2026-05-26, landed a deterministic post-serialization cleanup pass in `src/pipeline/format.js` with focused formatter coverage plus idempotence/rerun/artifact regression validation.)
- [x] [P2] Measure and validate the recent inline-style fallback compaction work against real comparison sets and `.mht` processing before merging to `main`. (2026-07-13, committed the cleanup slice, merged it to `main`, pushed it to GitHub, and re-ran `node ./Tests/mht-fixtures-playwright.js` successfully on local `main`.)
- [ ] [P3] Add a reproducible token-efficiency benchmark that compares one representative note saved as cleaned HTML, MHTML, PDF, and DOCX using a fixed tokenizer, and record raw token counts plus normalized comparison metrics.
- [ ] [P3] Document token-efficiency findings for launch and marketing use, including methodology caveats about tokenizer choice, embedded assets, and why cleaned HTML is a better LLM-facing source than raw export formats.
- [x] Implement `normalizeTableAttributes` with unit tests.
- [x] Restore embedded images in pipeline and add `image-embedding.unit.js`.

### Encoding & control characters

- [x] Detect C0 control characters at decode time.
- [x] Add CI test asserting no control characters in output.
- [x] [P1] Apply minimal sanitization fallback only when decode recovery fails, with regression tests.

### Accessibility & semantics

- [x] Add heading hierarchy smoke test. (2026-02-25)
- [x] Assert single page‑level `lang` attribute.
- [x] Add test for missing `alt` text on images. (2026-02-25)

### Performance / output size

- [x] [P2] Add guardrail for oversized inlined images (threshold + warning/fail behavior + test coverage). (2026-03-02)
- [x] [P2] Add threshold-based warning for excessive inline styles and verify via regression test. (2026-03-02)

### Export output independence

- [x] [P1] Ensure exported HTML pages are dependency-free by default (no required external JS/CSS libraries when opening output files). (2026-03-02)
- [x] [P1] Add regression checks asserting converted HTML outputs do not require CDN or app-runtime library imports. (2026-03-02)
- [x] [P1] Keep optional export features self-contained in produced artifacts (for example inline assets or bundled sidecars) with safe fallback when disabled. (2026-03-02)
- [x] [P2] Document dependency-free export guarantees and known caveats in `README.md` and in-app help. (2026-03-02)

---

## Regression Fixtures

- [x] Add problematic `.mht` files to locked regression suite. (2026-02-26)
- [x] Ensure CI covers encoding, list fidelity, and sanitization cases. (2026-02-27)

- [x] Ensure regression suite picks up newly added fixtures via discovery (2026-03-02)

---

## Resolved: List Duplication Bug

- [x] Root cause identified and fixed.
- [x] Focused regression tests added.
- [x] Cleaned fixtures updated.
- [x] Fix documented in README and release notes.

---

## Product / Docs Follow‑Up

- [x] [P2] Document native import limitations and expected fidelity in `README.md` and release notes. (2026-02-27)
- [x] [P2] Decide and record preferred workflow: in‑browser decoder vs companion-tool path. (2026-02-27)
- [x] [P3] Polish page naming for GUID-like titles with a deterministic title strategy. (2026-03-07, implemented via `src/export-filenames.js`)
- [x] [P2] Document Markdown export philosophy. (2026-03-03)
  - Semantic fidelity over visual parity
  - Obsidian as default flavor
  - Known limitations vs HTML export
