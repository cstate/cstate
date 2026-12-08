# v7 design recheck — 2026-10-31

Follow-up to the user's rejected operational-widget screenshot and request for native screen tests. This supersedes any implication that the prior 34-item repair pass proved the entire suite fixed. Preserve existing v7 work, static-only Hugo operation, v6 and release boundaries. No publishing or ticket comments.

## Inspection before edits

- Widget: the min/max-scaled, disconnected sparkline still reads as stray strokes. Dots and timestamps did not solve the composition. Replace with discrete observations on a zero-inclusive scale, visible axis and missing samples; preserve actual timestamps and gaps.
- Public metrics: the same disconnected-line presentation remains in the theme. Give those measurements an equivalent readable scale and discrete geometry.
- macOS native screens: actual production MonitorBot view/client sources are running in a separate local QA shell, against a disposable backend. Connection and update sheets have clipped labels/no breathing room. Detail navigation has no usable back control; Command-[ has no effect. Publishing and the draft confirmation were exercised successfully.
- Dashboard: authentication occupies most of the first mobile viewport after connection. Duplicate Refresh controls add noise. Collapse completed connection setup and keep one refresh action per view.
- iOS: Xcode reports SDKs/devices, but its Simulator.app is absent. Native UI testing is blocked; compilation/client tests cannot substitute for this.
- Full macOS app: the previous ad-hoc build fails to launch (RBS POSIX 163). It carries restricted CloudKit entitlements without a matching provisioning profile. Isolated operator-screen evidence is not whole-app signing/CloudKit/hardware proof.

## Work and proof

1. Repair widget/theme chart geometry, source switching and sparse/stale behavior where reproduced.
2. Repair native navigation/sheet layout in the shared sources; keep iOS platform controls.
3. Compact connected dashboard setup and remove duplicate refresh actions.
4. Rebuild, exercise native monitor actions, updates, cover/page controls, static connections and errors in the QA shell.
5. Run the targeted Hugo, widget, dashboard and native regressions; inspect desktop/mobile/light/dark in a bounded confirmation pass.
6. Record actual results and remaining native/device/provider blockers. Never describe a source-only or compilation-only finding as UI verified.

Evidence: `/tmp/cstate-recheck-20261031/`. Final durable captures and results will be linked here.

Current results and durable captures: [010-v7-native-and-design-results.md](010-v7-native-and-design-results.md).
