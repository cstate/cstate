# v7 native navigation recovery — 2026-10-31

Local source changes only. Existing v7 work, stable v6.0.2, GitHub releases and issues remain untouched. MonitorBot remains the optional CLI/service; this pass repairs the native cState workspace.

## Repaired behavior

- A bound NavigationSplitView column state and persistent toolbar button allow recovery after sidebar resizing or collapse. View → Show/Hide Sidebar and Ctrl-Cmd-S use the same native command. The automatic toolbar item is removed on macOS 14+; macOS 13 retains its native fallback alongside explicit recovery.
- Monitor and incident details share one labelled, bordered Back button with native press/hover behavior, a minimum 32pt content target, app text scaling and Cmd-[. Sidebar recovery remains separate and visible in pushed detail views. Back preserves the list's active filters.
- Local AppKit trackpad events support back navigation with interactive progress and cancellation. The adapter respects the system swipe preference, ignores wheel/momentum/vertical/forward scrolling, leaves horizontally scrolling content and editable text alone, and stays scoped to the active detail window with no attached sheet. Reduce Motion removes content translation. No system gesture preference or global event permission is changed.
- Successful actions produce short, dismissible destination footers such as “Monitor enabled”, “Page acknowledged”, “Details updated” or “Update published”. Ordinary success expires after six seconds. Dry runs explicitly say nothing was published and remain dismissible. Failures stay distinct from confirmations.
- Feedback is attached to each actual navigation destination. A parent-stack inset rendered only on return; that failed local version was caught and replaced before final captures. Shared feedback/editor changes are mirrored to iOS.

## Verification

- Current Mac application Xcode build: passed, universal targets with code signing disabled. Deployment target remains macOS 13; the UI was exercised on the current host OS, not macOS 13 hardware.
- Current iOS Simulator-SDK app/extensions build: passed. No iOS rendered/device claim is made.
- Native navigation acceptance: action-specific and override titles, dry-run truth, unknown-route silence, swipe direction/start/vertical/wheel/momentum/cancellation policies passed. Actual loopback HTTP model pause/enable roundtrips passed without Keychain access.
- Existing full core native suite passed, including power-helper and Live Activity tests. Existing deprecation/unused-result warnings remain outside this change.
- CUA native interaction: splitter widths 192 → 240 → 0 → toolbar restore at 240; repeated toolbar/keyboard collapse/restore; a visible View-menu command; click and Cmd-[ Back; Resolved incident filter retained after return; successful pause/enable feedback in a pushed detail and at root; explicit dismissal and later expiry; light/dark and Largest text. Divider mouse dragging could not be reproduced through the automation tool, so resizing/collapse was performed through the native splitter's accessibility value.
- Automated horizontal wheel scrolling did not navigate. The policy tests do not prove physical two-finger gesture direction, velocity or cancellation. A real trackpad pass remains outstanding. No synthetic external GUI events were used as substitute evidence.
- Source whitespace checks and shared Mac/iOS source parity passed. Host-side iOS model-test compilation now includes the shared editor/list and guarded navigation helper; the helper contains no iOS AppKit implementation. Logs: `/tmp/cstate-native-navigation-20261031/`.

## Captures

Final unedited CUA Mac captures live in `../cstate-macos/.impeccable/review/`: `navigation-expanded-light.png`, `navigation-expanded-dark.png`, `navigation-collapsed-light.png`, `navigation-collapsed-dark.png`, `navigation-detail-light.png`, `navigation-detail-dark.png`, `navigation-feedback-light.png`, `navigation-feedback-dark.png`, `navigation-largest-light.png`. Files use the screenshot naming convention; their bytes may be JPEG. These captures cover the scoped Mac workspace, not all inherited native tools.

## Finish review and preservation

A fresh reviewer followed Impeccable’s degraded finish-reviewer protocol, opened all four user captures before the nine final Mac captures, and returned **ship**, with no material fixes. This verdict covers the scoped Mac visual finish; physical trackpad operation and rendered macOS 13 chrome remain unverified. The full response is in `assets/v7-native-navigation-20261031/finish-review.md`. A separate fresh documenter reconciled the existing Mac DESIGN.md and JSON sidecar from the built code, preserving the previous icon/preferences, menu bar, AI/Devices and incident rules. No new shipping raster or HTML sidecar was added. No web detector applies to this native change. Final preservation comparison is in `assets/v7-native-navigation-20261031/preservation.json`.

## API references

- [Apple NavigationSplitView](https://developer.apple.com/documentation/swiftui/navigationsplitview)
- [Apple trackpad event handling](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/EventOverview/HandlingTouchEvents/HandlingTouchEvents.html)
- [Apple swipe tracking](https://developer.apple.com/documentation/appkit/nsevent/trackswipeevent(options:dampenamountthresholdmin:max:usinghandler:))
