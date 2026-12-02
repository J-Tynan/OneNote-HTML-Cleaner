# OneNote HTML Cleaner

Convert OneNote MHTML exports into cleaner, portable HTML and ZIP exports entirely in your browser. Markdown and native `.one` conversion are experimental.

OneNote HTML Cleaner is a progressive web app for people who need a practical way to turn exported OneNote pages into cleaner, easier-to-share output without installing a desktop toolchain. The stable release path stays focused on exported MHTML input and a straightforward conversion flow that works well for first-time use as well as repeat batch work.

## Quick Start

1. Export a OneNote page as `.mht` or `.mhtml`. For example, in OneNote for Windows, open a page and choose **File > Export > Page > Single File Web Page**, then export and save it. Export options vary by OneNote version; a notebook export from OneNote for the web is not an MHTML page export.
2. [Open the app](https://j-tynan.github.io/OneNote-HTML-Cleaner/) in your browser.
3. Drag in the exported files, or use `Browse files` or `Add from folder`.
4. Let the app convert automatically, or disable automatic conversion in Advanced options and click `Convert queued files`.
5. Use a file's actions menu to download it, or use `Download all (ZIP)` for a batch.

The default settings are intended to be enough for HTML output. Advanced options also offer externalized CSS and experimental Markdown export.

## Why Not Open The OneNote Export Directly?

For many first-time users, the most convincing comparison is not feature depth but the difference between opening a default OneNote `.mhtml` export directly in the browser and opening a cleaned page produced by this app.

Raw OneNote exports are often dense with authoring markup, redundant inline styles, and layout scaffolding. The cleaned HTML produced by this app removes that noise and restores clearer semantic structure, so headings, lists, tables, and images are easier to read, inspect, and reuse.

The comparison below shows the same note in two states:

- Before: the default OneNote MHTML export opened directly in the browser
- After: the cleaned result produced by OneNote HTML Cleaner

| Before | After |
| --- | --- |
| ![Raw OneNote MHTML export showing missing image placeholders.](assets/release/release-before.jpeg) | ![Cleaned HTML version of the same note showing images and emoji.](assets/release/release-after.jpeg) |
| Raw OneNote MHTML export opened in the browser, with missing image placeholders. | Cleaned HTML of the same note, with images and emoji visible. |

This example shows images and emoji appearing in the cleaned output where the raw export shows missing image placeholders. Results can vary between notes.

## Upcoming v1.0.0 Release Scope

- Convert exported OneNote `.mht` and `.mhtml` files locally in the browser, with cleaned HTML, experimental Markdown, and ZIP export for batches.
- Hardened MHTML-to-HTML conversion against edge-case layout, list, table, whitespace, and inline-resource regressions while keeping deterministic browser-first output.
- Optional advanced features stay opt-in: experimental Markdown export, externalized CSS, converted-page theme toggles, and toolbar injection.
- Homepage, Help, queue recovery, and batch export flows are polished for steadier desktop and mobile use.
- Native `.one` sections can be processed experimentally using heuristic recovery; inspect the results before use. Native `.onepkg` notebooks remain unsupported.

## Screenshots

The following screenshots show the v1.0 workflow and optional export features. The queued-file example uses manual conversion; files convert automatically by default.

<!-- markdownlint-disable MD033 MD010 -->

<table>
	<tr>
		<td width="50%">
			<img src="assets/release/release-import-workflow.jpeg" alt="Homepage showing three queued MHTML files and an enabled Convert queued files button.">
		</td>
		<td width="50%">
			<img src="assets/release/release-rich-content.jpeg" alt="Converted page showing headings, a table, and handwritten text.">
		</td>
	</tr>
	<tr>
		<td><strong>Manual Conversion</strong><br>With automatic conversion disabled, queue files and start conversion manually.</td>
		<td><strong>Converted Output</strong><br>Converted HTML preserves headings, a table, and handwriting as a raster image.</td>
	</tr>
	<tr>
		<td width="50%">
			<img src="assets/release/release-advanced-options-markdown.jpeg" alt="Advanced options with Markdown and the Obsidian-compatible flavor selected; HTML-only theme and toolbar options are disabled.">
		</td>
		<td width="50%">
			<img src="assets/release/release-zip-export.jpg" alt="Four successfully converted files beside a ZIP archive showing their HTML filenames.">
		</td>
	</tr>
	<tr>
		<td><strong>Advanced Options</strong><br>Advanced options include experimental Markdown and optional HTML export controls.</td>
		<td><strong>Batch Export</strong><br>Batch ZIP downloads contain converted HTML files with readable filenames.</td>
	</tr>
	<tr>
		<td width="50%">
			<img src="assets/release/release-app-dark-theme.jpeg" alt="Homepage in dark theme with an empty file list.">
		</td>
		<td width="50%">
			<img src="assets/release/release-dark-theme.jpeg" alt="Converted Basic Text page with a black background and theme toggle.">
		</td>
	</tr>
	<tr>
		<td><strong>App Theme</strong><br>The app offers a dark UI theme.</td>
		<td><strong>Converted-Page Theme</strong><br>An optional theme toggle can add a black background to converted HTML pages.</td>
	</tr>
	<tr>
		<td width="50%">
			<img src="assets/release/release-toolbar.jpeg" alt="Converted page with its editing toolbar and formatting menu open.">
		</td>
		<td width="50%">
			<img src="assets/release/release-accessibility-structure.jpg" alt="Browser developer tools showing a page-level h1 inside a main landmark.">
		</td>
	</tr>
	<tr>
		<td><strong>Converted-Page Toolbar</strong><br>An optional editing toolbar can be added to converted HTML pages.</td>
		<td><strong>Accessibility Note</strong><br>Converted HTML includes a main landmark and a page-level heading.</td>
	</tr>
</table>

<!-- markdownlint-enable MD033 MD010 -->

See the [release screenshot inventory](docs/Release-Screenshot-Shot-List.md) for the full set, including desktop, tablet, mobile, and Help views.

## Why Use It

- **Reliable browser-first conversion:** Convert exported OneNote MHTML files locally in the browser with a workflow designed for steady results, offline use after a successful initial cache installation, and clear status from import through download.

- **Readable output by default:** The cleaned HTML strips away OneNote authoring noise and restores clearer structure, so headings, lists, tables, and images are easier to inspect, reuse, and share.

- **Modern, predictable HTML:** The export path targets semantic HTML5 structure, UTF-8 encoding, and stable document organization, which makes repeated runs easier to trust and compare.

- **Simple UX with room to grow:** The default flow stays straightforward for first-time use, while advanced controls remain available when you need Markdown, ZIP-friendly CSS, or other optional export behavior.

## Security & Privacy

The app's privacy model is intentionally simple: files are processed locally in your browser and are not uploaded by this app.

- Conversion runs in the browser using the shipped app code rather than a server-side upload workflow.
- After the first online load and successful service-worker installation, the app can work offline using cached app assets.
- Because offline support depends on browser-managed caching, your browser may keep local app assets until that site data is refreshed or cleared.
- This section describes the app's local-processing model, not a broader promise about browser-vendor security features, encryption, or secure deletion on your device.

## First-Time User Notes

- The stable conversion path supports OneNote MHTML exports: `.mht` and `.mhtml`.
- `.one` section conversion is experimental and may produce incomplete or inaccurate results; `.onepkg` notebooks are unsupported.
- The app includes a Light / Dark UI theme toggle and remembers your choice in the browser.
- In-app help is available from the Help button, and keyboard support covers Help, import, conversion, and the main controls.
- Exported HTML targets one page-level `h1` and a `<main>` landmark for a cleaner accessibility baseline.
- If you only need HTML output, you can ignore most advanced settings.
- Tested locally with automated browser coverage on Chromium 145 for Windows.

## Key Features

### Offline-Capable PWA

After an online load and successful service-worker installation, the app can reopen and convert files offline using cached app assets. Browser settings or cleared site data can prevent or remove the offline cache.

If a newly deployed build appears stale, reload first. If the older service worker still persists, unregister it and reload.

### Clean HTML Output

Converted output is designed to be more readable and easier to reuse than raw exported OneNote HTML. The project standard targets semantic HTML5 structure, UTF-8 encoding, and predictable document organization for exported pages.

### Batch Conversion And ZIP Export

You can process one file or multiple files in the same session. Batch exports are packaged into a ZIP with deterministic, readable filenames so the result is easier to store and share. If you want to reset the current queue before starting a different batch, use `Clear files`.

`Download all (ZIP)` includes experimental native sections under separate `native` subfolders, alongside any converted MHTML files. Select pages to download only those native pages.

### Simple Default Flow, Advanced Controls When Needed

The default conversion path does not require configuration. For manual conversion, disable automatic conversion in Advanced options and select `Convert queued files` after adding files. The same options provide the optional export features below.

### Optional Markdown Export

The app can also export experimental Markdown through the advanced export controls. Enable experimental export formats and select Markdown. HTML remains the default; Obsidian-compatible Markdown is the default flavor, with additional flavors available.

### Optional Externalized CSS For ZIP Exports

For HTML batch exports, styles can be written to separate CSS files instead of staying embedded in each HTML file. This is useful when exported files will remain together as a ZIP package.

### Converted-Page Theme Toggle

For HTML exports, Advanced options can add an optional Light or Black toggle to converted pages. The toggle stays off by default and only affects converted HTML output.

The black theme darkens yellow text highlights and uses light text for readability; the light theme retains original highlight and text colors. Reconvert existing pages to include this behavior.

### Converted-Page Edit Toolbar

For HTML exports, Advanced options can add one responsive Edit Mode toolbar to converted pages. Primary editing actions are available across phone, tablet, and desktop widths, with secondary formatting actions under More formatting.

Edit mode covers note text including headings, quotes, lists and table cells. Reconvert the original notes to include toolbar updates.

### Preserved Rich Content

The conversion path preserves important note structures such as headings, lists, tables, images, and handwriting rendered as raster content from the original export.

## What’s Supported

### Supported Input

- `.mht`
- `.mhtml`

Experimental: `.one` section files use heuristic recovery and require output review. `.onepkg` notebooks are unsupported.

### Supported Output

- HTML
- Experimental Markdown through the advanced export controls
- ZIP export for batch downloads

### Built-In User Controls

- drag and drop or file-picker import
- automatic conversion or manual conversion
- clear queued files before starting a new batch
- single download or ZIP download
- Light / Dark UI theme toggle
- in-app Help modal with keyboard support

## What This Tool Is Not

This project is intentionally narrow in the current stable release. It is useful because it stays focused on one validated conversion path rather than promising every OneNote-related workflow.

- It does not provide verified native OneNote fidelity: experimental `.one` recovery can be incomplete, and `.onepkg` conversion is unsupported.
- It is not a general-purpose document conversion tool for arbitrary input formats.
- It is not a `.docx` export workflow in the current stable release.
- It is not a promise that every converted page will match the source export perfectly across every browser; the goal is cleaner, more reusable output from exported OneNote MHTML.

## Keyboard Shortcuts And Keyboard Controls

The app supports a small set of explicit keyboard shortcuts and a broader set of keyboard-operable controls.

### Keyboard Shortcuts

- Press `?` to open or close the Help panel when focus is not inside an input, textarea, or editable field. On many keyboards this is `Shift+/`.
- Press `Escape` to close the Help panel.

### Keyboard Controls

- Use `Tab` and `Shift+Tab` to move through the homepage controls in a natural top-to-bottom order.
- Press `Enter` or `Space` on the focused import dropzone to open the file picker.
- Press `Enter` or `Space` on focused buttons such as `Browse Files`, `Convert`, `Download`, and the theme toggle.
- Focus the Advanced options summary and use its native keyboard behavior to expand or collapse the section.

## Roadmap

The roadmap is focused on expanding the product carefully without weakening the stable MHTML workflow.

### Near-Term Direction

- continue refining the MHTML conversion path for reliability and output quality
- improve export workflows around HTML and Markdown packaging
- keep improving the first-time-user experience with clearer visual guidance and polished UI flows

### Planned Product Expansion

- Future output formats, if considered, require a separate scope decision; the planned v1.0.0 outputs are HTML, experimental Markdown, and ZIP.
- future investigation of richer converted-page editing workflows beyond the current optional toolbar presets
- Improved native `.one` and `.onepkg` parsing remains deferred research; the existing `.one` heuristic path is experimental.

### Planned Tag Features

- Improved parsing of OneNote tags (To‑Do, Important, Question, etc.)
- Toolbar insertion of OneNote-style tags in Edit Mode
- A standalone “Summarize Tags” tool for aggregating tags across multiple pages

The roadmap should be read as direction, not as a delivery promise.

## Known Limitations

- The stable path supports `.mht` and `.mhtml` input files. If a converted page does not match the source note closely enough, see [Report Fidelity Problems](#report-fidelity-problems).
- Experimental `.one` recovery may be incomplete or inaccurate and should be reviewed; `.onepkg` files are not converted.
- Experimental Markdown export is available through advanced export controls rather than the default path.
- Handwriting from MHTML exports is preserved as raster content rather than editable vector ink.
- OneNote's MHTML export may flatten overlapping text, handwriting, and shapes into an image. Text in that image is not selectable, and the cleaner cannot restore it as text.
- Externalized CSS is intended for ZIP workflows where the HTML and CSS assets remain together.

## Troubleshooting

Most first-time issues fall into a small number of categories: source-export fidelity, conversion state, or stale cached app assets.

### Why does my converted page look different?

OneNote's exported MHTML can already contain browser-specific layout quirks, and this app intentionally rewrites that export toward cleaner, more reusable HTML. That means some pages may look different from the raw export, especially when the original note relied on layout details that do not translate cleanly.

If the result is not close enough to the source note, treat it as a fidelity issue and include the source file type, browser version, expected result, actual result, and screenshots when you report it.

### Why is the ZIP button disabled?

`Download all (ZIP)` packages converted output and becomes available after conversion completes. If you have disabled auto-convert, click `Convert queued files`.

### Why is a download stuck?

`Download selected` and `Download all (ZIP)` produce ZIP files; extract them to access the converted output. A selection containing native pages can produce separate ZIP downloads for each native section, in addition to a ZIP for selected MHTML outputs. In Edge, check Downloads (`Ctrl+J`) for a warning or other status, and verify that the download folder has enough space and is writable. Try a fresh browser profile to rule out extensions or profile settings. If the app may be stale, follow the service-worker steps below and convert the file again.

### Why does the service worker show an old version?

Reload the page first. If a stale build still appears after reload, unregister the existing service worker and reload again so the browser fetches the current cached asset set.

For deeper service-worker update guidance, see [docs/Service-Worker-Updates.md](docs/Service-Worker-Updates.md).

## Performance Notes

This README sets expectations for browser-side behavior, not benchmark promises.

### How big of a file can I convert?

The current docs do not publish a fixed maximum file size. Practical limits depend on the browser, available memory, the complexity of the exported note, and how many large inline resources it contains.

### Does it work offline?

Yes, after an online load and successful service-worker installation. The app caches its runtime assets locally; clearing site data or disabling service workers removes or prevents offline availability.

### Does it use memory proportional to file size?

Conversion happens locally in the browser, so larger files and larger embedded resources generally require more browser memory during parsing and cleanup. The exact amount depends on document structure, embedded images, and batch size, so this README does not promise a fixed memory ratio.

## Report Fidelity Problems

If you hit a layout or styling problem in converted output, open a repository issue and include enough detail to make the problem reproducible:

- the source file type and a short description of the note content
- the browser and version you used
- what you expected to see
- what the converted output did instead
- screenshots of the source and converted result when possible

Use the repository issue tracker for fidelity problems and include the word `fidelity` in the title so the report is easy to triage.

## Help

- Use the in-app Help button for a short usage guide.
- Press `?` to open or close Help from the keyboard.
- Press `Escape` to close Help when it is open.
- Use the repository issue tracker for bug reports, fidelity reports, and product feedback.

## For Developers

The README is intentionally user-first. If you are working on the project itself, start with the documents below.

- [docs/Architecture.md](docs/Architecture.md)
- [docs/HTML-Output-Standard.md](docs/HTML-Output-Standard.md)
- [docs/Markdown-Flavor-Standard.md](docs/Markdown-Flavor-Standard.md)
- [docs/Service-Worker-Updates.md](docs/Service-Worker-Updates.md)
- [docs/Toolbar-Phase0-Spec.md](docs/Toolbar-Phase0-Spec.md)

### Local Setup

1. Run `npm install`.
2. Run `npm run build:tailwind`.
3. Serve the project from a local web server and open the app in a browser.

### Useful Commands

```powershell
npm run test:gate:native
npm run test:smoke:release
npm run fixtures:rebaseline
```

The release smoke test uses Playwright Chromium; install it with `npx playwright install chromium` before running the test.

`fixtures:rebaseline` overwrites the locked expected fixtures. Run it only when output changes are intentional and approved.

### Current Development Notes

- The shipped release path is MHTML-first.
- Tailwind CSS v4 is used for utilities and layout through the CSS-first `src/styles/tailwind-app.css` entry, while converted-page utilities use `src/styles/tailwind-export.css`; shared component styling lives in `styles.css`, the project does not use a third-party Tailwind UI library, preflight stays disabled, and Tailwind sources are registered explicitly to avoid scanning markdown docs.
- Native `.one` recovery is experimental; full native parsing and `.onepkg` conversion remain deferred research.
- The repository still contains deeper technical notes for pipeline, export, and worker behavior in the `docs/` folder.
