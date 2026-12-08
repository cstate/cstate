# v7 Mac AI and Devices — 2026-10-31

Local, unreleased source changes. Existing v7 work is preserved. No push, release, stable-v6 change, issue reply or provider setup was performed.

## Behavior

- The main Mac sidebar now includes AI and Devices, with This Mac indented under Devices. Local destinations render without a status-page or MonitorBot connection; server selection does not reset a local destination.
- AI exposes the existing local Agents, Sessions, Board, Skills and Automation tools through native segmented navigation. Existing source permissions, store/actions and Codex/Hermes adapters remain in use. Both main and inherited Operator windows share the same model and background scan results.
- Devices lists This Mac and opens its selected sidebar entry. This Mac reads actual CPU/memory, battery/source/charging, estimated watts, cooling temperature/fan RPMs/sensors and OS/core/thermal/uptime details using the existing Sleep Switch-derived readers. Device sampling runs every five seconds while active; Cmd+R targets the selected local workspace.
- Device values stay unavailable when the platform, hardware or existing helper does not provide them. The UI preview does not start the cooling helper; the sandboxed App Store target retains its existing lack of direct cooling telemetry. No helper was installed or source permission granted during verification.
- The shared iOS client keeps its existing destinations and default initializer. Mac-only tools are injected as typed view content; no Mac hardware/Operator dependency enters the standalone client.

## Verification

- Actual full-shell Mac preview: no-connection navigation, Devices → This Mac, real CPU/memory/battery, automatic sampling, Cmd+R, About disclosure, all five AI views and native board filter menu.
- Captures: 760px minimum window, light/dark, Standard/Largest. The proof is native macOS only. Private existing AI content captures remain in the temporary QA directory rather than repository artifacts.
- `Tests/MonitorBot/run.sh`: native HTTP client and view-model acceptance passed.
- `./test.sh`: native suite passed. Updated its explicit source list to include existing shared support-directory/text helpers via the client/view sources; without those files the runner could not compile.
- Mac Xcode and iOS simulator-SDK builds passed with code signing disabled. No iOS rendered interaction, real cooling-helper access, iCloud transport, notifications, packaging or public distribution is claimed.

Source authority: sibling `cstate-macos/Sources/CState/CStateLocalWorkspace.swift`, `MonitorBotView.swift`, `MonitorBotWindowController.swift`, `OperatorWindowController.swift` and `main.swift`. Shared client source remains mirrored in `cstate-ios`.

Temporary test/build logs: `/tmp/cstate-ai-devices-20261031/`. Required final screenshots: sibling `cstate-macos/.impeccable/review/ai-devices-*-final.png`.

## Design review

A fresh reviewer followed the Impeccable degraded finish-reviewer protocol because the named role was unavailable. Initial review matched the new sidebar, device data, five AI destinations, native material and truthful availability. The requested Automation text-size correction was applied to content and explicit native button labels. The final verdict scored that fix **resolved / ship** in both Largest light/dark captures at 760×580; this is a fix-scoped verdict, not whole-app certification. Compact segmented controls retain native system sizing.

The final documenter updated the existing Mac DESIGN.md and JSON sidecar, including the reviewed AI/Devices scope, local Refresh, native segments and Automation text scaling. No HTML sidecar existed. The named documenter role was unavailable; a fresh agent followed the degraded documenter instructions.

## Preservation

The starting snapshot covered cstate, cstate-macos and cstate-ios. Final comparison found unchanged HEADs and zero missing baseline files in all three. Changes are limited to this integration, native/shared build wiring, the test runner source list, captures and documentation. See `assets/v7-mac-ai-devices-20261031/preservation.json`. Existing v7 work remains in place; nothing was committed, pushed or published.
