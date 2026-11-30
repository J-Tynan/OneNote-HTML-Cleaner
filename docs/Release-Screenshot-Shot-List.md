# v1.0.0 Release Screenshot Inventory

This is the filename, caption, and alt-text source of truth for the screenshots in `assets/release/`. Captions describe the captured scenes; optional features and experimental formats should be labeled accordingly.

## Import and app views

### Queued import workflow

- File: [release-import-workflow.jpeg](../assets/release/release-import-workflow.jpeg)
- Caption: With automatic conversion disabled, queue files and start conversion manually.
- Alt text: Homepage showing three queued MHTML files and an enabled Convert queued files button.

### Multiple-file selection

- File: [release-import-multiple-workflow.jpg](../assets/release/release-import-multiple-workflow.jpg)
- Caption: Select multiple exported OneNote files using the file picker.
- Alt text: File picker over the homepage with multiple MHTML files selected.

### Desktop homepage

- File: [release-desktop.jpeg](../assets/release/release-desktop.jpeg)
- Caption: The desktop homepage before files are added.
- Alt text: Desktop homepage in light theme with an empty file list.

### Tablet homepage

- File: [release-tablet.jpeg](../assets/release/release-tablet.jpeg)
- Caption: The homepage at tablet width before files are added.
- Alt text: Tablet-width homepage in light theme with an empty file list.

### Mobile homepage

- File: [release-mobile.jpeg](../assets/release/release-mobile.jpeg)
- Caption: The homepage at mobile width before files are added.
- Alt text: Mobile-width homepage in light theme with an empty file list.

### App dark theme

- File: [release-app-dark-theme.jpeg](../assets/release/release-app-dark-theme.jpeg)
- Caption: The app offers a dark UI theme.
- Alt text: Homepage in dark theme with an empty file list.

### Help

- File: [release-help.jpg](../assets/release/release-help.jpg)
- Caption: In-app Help explains the conversion workflow and format limitations.
- Alt text: Help dialog with the Start a conversion section expanded.

## Output and export

### Rich converted output

- File: [release-rich-content.jpeg](../assets/release/release-rich-content.jpeg)
- Caption: Converted HTML preserves headings, a table, and handwriting as a raster image.
- Alt text: Converted page showing headings, a table, and handwritten text.

### Basic converted output

- File: [release-converted-output.jpg](../assets/release/release-converted-output.jpg)
- Caption: A converted page showing headings and basic text formatting.
- Alt text: Converted Basic Text page showing headings and formatted text.

### Advanced options

- File: [release-advanced-options-markdown.jpeg](../assets/release/release-advanced-options-markdown.jpeg)
- Caption: Advanced options include experimental Markdown and optional HTML export controls.
- Alt text: Advanced options with Markdown and the Obsidian-compatible flavor selected; HTML-only theme and toolbar options are disabled.

### ZIP export

- File: [release-zip-export.jpg](../assets/release/release-zip-export.jpg)
- Caption: Batch ZIP downloads contain converted HTML files with readable filenames.
- Alt text: Four successfully converted files beside a ZIP archive showing their HTML filenames.

### Converted-page theme

- File: [release-dark-theme.jpeg](../assets/release/release-dark-theme.jpeg)
- Caption: An optional theme toggle can add a black background to converted HTML pages.
- Alt text: Converted Basic Text page with a black background and theme toggle.
- Notes: This shows an exported page, not the app's dark UI theme.

### Converted-page toolbar

- File: [release-toolbar.jpeg](../assets/release/release-toolbar.jpeg)
- Caption: An optional editing toolbar can be added to converted HTML pages.
- Alt text: Converted page with its editing toolbar and formatting menu open.

### HTML structure

- File: [release-accessibility-structure.jpg](../assets/release/release-accessibility-structure.jpg)
- Caption: Converted HTML includes a main landmark and a page-level heading.
- Alt text: Browser developer tools showing a page-level h1 inside a main landmark.
- Notes: This is a structure example, not a substitute for an accessibility audit.

## Before and after

### Raw export

- File: [release-before.jpeg](../assets/release/release-before.jpeg)
- Caption: Raw OneNote MHTML export opened in the browser, with missing image placeholders.
- Alt text: Raw OneNote MHTML export showing missing image placeholders.

### Cleaned output

- File: [release-after.jpeg](../assets/release/release-after.jpeg)
- Caption: Cleaned HTML of the same note, with images and emoji visible.
- Alt text: Cleaned HTML version of the same note showing images and emoji.

## Alignment check

- Keep captions and alt text consistent with the screenshots used in `README.md` and the release checklist.
- Keep release copy narrow: browser-first MHTML cleaning, experimental `.one` recovery and Markdown, unsupported `.onepkg`, and no broader browser-support claims than the recorded verification supports.
- Screenshot updates are optional and do not gate the `v1.0.0` release.
