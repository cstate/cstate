# v7 rounded controls and Liquid Glass — 2026-10-31

This local pass follows the user's explicit request for fully rounded action buttons, larger Back targets and Liquid Glass in the Mac app. Existing v7 feature work remains intact. No stable release, GitHub issue, provider setup or publication was changed.

## Shared control policy

- CStateActionButtonStyle is the default at the Monitoring, Operator, Settings, Insights, remote inbox and companion-device hosting boundaries. Explicit bordered/prominent/link-style action overrides use the same style. Native navigation rows, card navigation, pickers, switches and tabs retain their semantic interaction. The source inventory contains no remaining bordered, borderedProminent or link-style action override.
- Text actions use Capsule; icon actions use a 44pt circle. The target is inside the actual button label, with a 44pt minimum height/width. Back combines its 62pt label with 16pt horizontal padding, giving a minimum 94×44pt target. Unified toolbar sizing provides room for these controls.
- Current systems use real SwiftUI glassEffect with regular interactive glass. Secondary actions are neutral; primary actions have the established ember backing/tint and white labels. Related action groups use GlassEffectContainer. Content, tables and prose stay on their existing reading surfaces.
- Reduce Transparency or increased contrast selects an opaque capsule path with a stronger outline. Older systems retain opaque capsules; macOS 13 remains the deployment target. Reduce Motion removes authored press scaling. Role, keyboard, disabled and model-permission behavior remains attached to the original Button.
- Settings icon choices use the same treatment. All nine Markdown actions fit in the formatting row; Write/Preview now sits beside Update. No authoring fields or actions were removed.

## Verification

- Universal Mac app build, iOS Simulator-SDK app/extensions build and the core native suite passed. The suite includes power-helper and Live Activity tests; no new hardware/provider claim follows from those tests. Logs: `/tmp/cstate-glass-controls-20261031/`.
- Actual CUA interactions with the disposable loopback fixture: pause/enable monitor with confirmation and restored healthy state; Cmd-[ Back; a pointer click at (320,42), inside the lower Back padding, returning to the incident list; Markdown Bold → Preview; Escape; nonempty-draft discard protection and explicit discard. No incident was published and no machine/power action was executed.
- Rendered Mac views cover monitors/incidents in light and dark, the composer, Settings in light/dark, local AI actions and Largest text. Captures in `../cstate-macos/.impeccable/review/` use the glass-* names listed by the surface contract; files may contain JPEG bytes under the png naming convention.
- `glass-opaque-fallback.png` is the exact opaque/low-motion/high-outline component path forced by a preview-only compile flag, alongside per-app contrast appearance. Global macOS settings were not changed. Actual preference-toggle transitions, full VoiceOver, physical trackpad gestures, older-macOS rendering and rendered iOS remain unverified.
- Representative glyph-core samples give 4.75:1 for primary labels, 13.03–20.17:1 for secondary labels and 13.18–20.52:1 for Back. RGB pairs and sampling code are in `assets/v7-glass-controls-20261031/contrast.json`; these are samples, not full-app WCAG certification.
- Shared source parity, shell syntax and whitespace checks pass. Stable/source HEADs and all baseline files are retained; see `assets/v7-glass-controls-20261031/preservation.json`.

## Finish review

A fresh Impeccable reviewer opened both original user screenshots before all ten required captures. Every UI/material/target promise matched; the sole material fix was stale design documentation. A separate documenter updated the existing DESIGN.md and JSON sidecar, removing contradictory small rectangular-action rules while preserving row/navigation geometry and earlier system work. The bounded verdict pass resolved that fix and returned **ship** for the reviewed changes. Full responses are in `assets/v7-glass-controls-20261031/finish-review.md` and `finish-verdict.md`. No web detector applies to native SwiftUI.

## Primary references

[Apple’s new-design session](https://developer.apple.com/videos/play/wwdc2025/323/) explains compact button shapes and border-shape overrides. [Applying Liquid Glass to custom views](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views) describes real interactive glass and shared containers. [Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass) places the material in the controls/navigation layer and calls for accessibility-setting checks.
