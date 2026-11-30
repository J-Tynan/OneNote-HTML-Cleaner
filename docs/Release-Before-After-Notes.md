# v1.0.0 Before / After Comparison Notes

Use this note set when describing the same OneNote page in two states: the default OneNote `.mht` / `.mhtml` export opened directly in the browser, and the cleaned HTML output produced by this app.

Keep the comparison factual. The goal is to show the difference in readability and browser behavior without overstating the product or inventing claims that the screenshots do not support.

## Reusable Note Set

- Before: The raw OneNote export opened in the browser shows missing image placeholders.
- After: The cleaned HTML of the same note shows images and emoji that were missing in the raw export.
- Why it matters: The comparison illustrates a specific visual difference between the two versions of this note.

## Usage Guardrails

- Reuse this note set only for comparisons backed by the existing before/after screenshots in `assets/release/`.
- The screenshots do not show browser warnings, load times, or browser-extension behavior; do not present them as evidence of those claims.
- Keep references to dark-mode-friendly viewing optional, not default, because the converted-page theme toggle remains opt-in.
- Do not imply stable native `.one` fidelity, `.docx` export, or a general browser-compatibility guarantee. Current `.one` recovery is experimental; `.onepkg` remains unsupported.

## Source Of Truth

- `README.md` contains the fuller before/after explanation and the paired screenshots.
- `RELEASE_NOTES.md` contains the release-facing scope and known-limitations wording that this note set should stay aligned with.
- `docs/Release-Screenshot-Shot-List.md` contains the caption and alt-text wording that should remain consistent with any public reuse of this comparison.