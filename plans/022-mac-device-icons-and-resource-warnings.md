# Mac device icons and resource warnings — 2026-11-01

Implemented in the existing native v7 working tree. The previous This Mac view had unlabelled-color CPU/memory meters, plain metric names and no local disk readout. The incumbent capture `.impeccable/review/ai-devices-this-mac-light-final.png` was checked against the current readout source before editing; its older sidebar is not evidence for the current sidebar state.

## Result

- Official Phosphor Regular vectors now identify Mac sidebar destinations, workspace refresh/incident actions, connection selection and all This Mac metric/value rows. Thirty template-rendered vector assets match `@phosphor-icons/core` 2.1.1. The included MIT notice ships in both direct/App Store build resources. Native window chrome and system navigation conventions remain.
- CPU, memory and storage: green below 80% used, amber at 80%, red at 95%. Warning text and a warning-circle glyph accompany color. Memory is labelled as usage, not system memory pressure.
- Battery: amber at 20% remaining, red at 10%; its glyph also reflects charge level and charging. No new notifications, background service or automatic machine action was introduced.
- Local storage shows the actual volume name, used percentage, available bytes and total capacity. Foundation reads the volume containing the app's home directory without a file scan, helper or new folder authorization. This field remains local and is not added to the companion's CloudKit schema or MonitorBot.
- Readout metadata and meters align to the same text rail, support app text sizing and wrap as needed. Unavailable/invalid values get no healthy meter. Accessibility values include percentage, used/remaining direction, warnings and relevant capacity information.

## Evidence

Temporary builds/logs/captures: `/tmp/cstate-mac-device-icons-20261101/`.

- Device policy tests pass at 0/79.9/80/94.9/95/100%, battery boundaries, unknown/nonfinite readings and valid/invalid storage accounting. The real read-only volume sampler also returns a valid host sample. This suite is included in normal `test.sh`.
- The native state-transition regression passes with injected local transport and isolated preferences; it makes no Keychain or network calls.
- Mac App Store Debug target and iOS app/extensions simulator SDK builds pass with signing disabled. The identical shared view preserves iOS behavior behind Mac-only branches. The full-shell Mac preview also builds and is signed ad hoc, without launching it.
- Four **offscreen renders of actual production readout components** were inspected: light, dark, Largest text at a narrow width, and unavailable metrics. Fixture readings intentionally show amber CPU, normal memory, nearly full storage and low battery. These are component renders, not screenshots of the running app or real device readings.
- Asset catalog inspection confirms all thirty Phosphor names are compiled; source SVGs match the official regular geometry. The disk-space display purpose is declared as `NSPrivacyAccessedAPICategoryDiskSpace` / `85F4.1`.
- Whitespace, script syntax, shared-view parity and baseline preservation checks pass. Existing dirty work and IAP implementation remain. No stable v6/master/example change, release, ticket reply or store activation was made.

CUA, AppleScript, native accessibility automation and live-app interaction were not used. The running app was not terminated or replaced. The updated local preview is `/tmp/cstate-mac-device-icons-20261101/preview/cState.app`; interactive full-window/VoiceOver, signed production startup, account services and distribution remain separate acceptance work. Existing SwiftUI/SDK soft-deprecation warnings remain outside this task.

The render fixture logs an SDK sandbox-extension warning, but returns success and produces the inspected images; no extra system permission was requested. Reproduction commands and fixture sources are in the Mac repository's `Tests/Devices/` directory.

API references: [volume available capacity](https://developer.apple.com/documentation/foundation/urlresourcekey/volumeavailablecapacitykey), [Apple disk-space display purpose](https://developer.apple.com/documentation/bundleresources/app-privacy-configuration/nsprivacyaccessedapitypes/nsprivacyaccessedapitype).
