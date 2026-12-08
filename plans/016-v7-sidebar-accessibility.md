# v7 Mac sidebar accessibility — 2026-10-31

The user's light sidebar capture showed enabled labels resembling disabled controls, with a white selected icon against a pale neutral selection. This pass repairs that scoped Mac navigation surface. Existing v7 features, stable v6.0.2, releases and issues remain untouched.

## Changes

- Text and SF Symbols now share a foreground resolved inside the native row. On macOS 14+, standard backgrounds use explicit semantic NSColor.labelColor to avoid washed-out vibrancy; emphasized backgrounds use native primary styling through backgroundProminence. The selected destination alone no longer forces a white symbol. The macOS 13 fallback retains native selected styling and explicit semantic enabled labels.
- Selected labels use semibold weight alongside native selected-row semantics and fill. Native List selection and arrow keys remain; symbols are decorative, each row has one accessibility name, and the list is named Navigation. Default minimum row height is 32pt, with the app's Standard/Larger/Largest text controls retained.
- Removed the standalone divider row. An attempted Section divider also exposed blank row wrappers and was discarded before final verification. The final accessibility tree contains exactly eight named destinations, with This Mac still indented beneath Devices. No descriptive rows or new cards were added.
- Shared source is mirrored to iOS, with the sidebar code guarded to Mac. Preview-only appearance flags exercise high-contrast NSAppearance and a non-key NSWindow without changing global macOS settings.

## Verification

- Current universal Mac app and iOS Simulator-SDK app/extensions builds passed with signing disabled. Logs are in `/tmp/cstate-sidebar-a11y-20261031/`. iOS rendering and macOS 13 runtime appearance were not tested.
- CUA exercised the actual Mac shell without a backend connection: On call → Down → AI, Devices → Down → This Mac, selected-row names/semantics, and Standard/Largest text. The final AX tree contains no empty selectable sidebar rows. The actual disabled Refresh control remains distinct from the enabled destinations.
- Final unedited CUA captures in `../cstate-macos/.impeccable/review/`: `sidebar-light.png`, `sidebar-dark.png`, `sidebar-largest-light.png`, `sidebar-contrast-light.png`, `sidebar-contrast-dark.png`, `sidebar-nonkey-light.png`. Captures can contain JPEG bytes despite the screenshot naming convention.
- High-contrast captures use per-app accessibilityHighContrastAqua/DarkAqua. The non-key preview uses a test-only window that cannot become key or main; its toolbar is inactive while the native sidebar retains orange selection. It does not prove an observed gray selection fill.
- Representative solid-stroke pixel sampling found enabled text contrast 6.29–13.19:1, selected text 5.0–5.08:1 and sampled symbols at least 3.1:1 across the supplied states. Sampling code, RGB pairs and ratios are in `assets/v7-sidebar-a11y-20261031/contrast.json` and `contrast.py`. These samples are not a whole-app WCAG certification.
- Native accessibility-tree and keyboard checks were performed. VoiceOver speech/rotor behavior was not exercised, and this pass does not certify inherited AI/workspace/detail content.

## Finish and preservation

A fresh reviewer opened the new user screenshot before all six final native captures and returned **ship**, with no material fixes. The full scoped review is in `assets/v7-sidebar-a11y-20261031/finish-review.md`. A separate fresh documenter reconciled the existing Mac DESIGN.md and JSON sidecar, including the existing inline sidebar reference, while preserving earlier icon/preferences, menu, AI/Devices, incident and navigation rules. No new HTML sidecar or shipping raster was added. No web detector applies to native SwiftUI. Final preservation evidence is in `assets/v7-sidebar-a11y-20261031/preservation.json`.

## Primary guidance

[Apple backgroundProminence](https://developer.apple.com/documentation/swiftui/environmentvalues/backgroundprominence) documents foreground adaptation to focused/emphasized list backgrounds. [Apple foregroundStyle](https://developer.apple.com/documentation/swiftui/view/foregroundstyle(_:)) distinguishes context-dependent hierarchical styles from custom styles that suppress vibrancy.
