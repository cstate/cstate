# v7 design repairs — local results, 30 October 2026

All **34 audited findings have source fixes** across the existing v7 repositories. Web repairs were exercised in the in-app browser at desktop and 390px widths. Native fixes compile for iOS/macOS and have client/model HTTP acceptance; **native screen interaction remains unverified**. Nothing was committed, pushed, released, or posted to tickets. Stable v6/master were not edited.

This is the disposition of the [before-repair audit](007-v7-design-audit.md), not a new 20/20 claim. The existing identity, static-only Hugo mode, all record types, advanced API/JSON workflows, prices and plan allowances were retained.

## Finding dispositions

| Finding | Implemented result | Verification |
|---|---|---|
| F01 | Real UTC generation timestamp ages; it is labelled Page generated rather than a permanent check claim. | Browser showed increasing minutes; both-skin builds. |
| F02 | Native category disclosure buttons expose expanded/control state; classic API is a keyboard button with Subscribe's correct name. | Enter expanded North Coast; ArrowDown/Enter opened the classic API dialog. |
| F03 | Modern dark panel/title/history/uptime/date roles are explicit and coherent. | Actual computed dark contrast and screenshots. |
| F04 | Small muted/status roles have accessible text colors, with separate severity colors in each appearance. | Accepted light pairs 5.45:1–17.10:1; dark pairs 6.88:1–13.43:1. |
| F05 | HTTP/JSON failures and timeouts show Status unavailable, with useful last-known context. First failure is visible too. | Real successful-feed → failed-feed browser request; host acceptance checks. |
| F06 | Installation supplies both modules, an upload step and a configurable entry-module path. | Two real download links and synced standalone website files; package/runtime checks. |
| F07 | Active incidents precede active operational/completed records; search and state filters are available. | Pure ordering regression and populated browser filter/action flow. |
| F08 | Errors retain input, mark/describe the field, align with its column, become visible, and receive focus recovery. Global duplicates are suppressed. | Reproduced blank observation; error visible beside Value and no duplicate banner. |
| F09 | Hosted choices and unconfigured app destinations say Preview; MonitorBot source is named as source; device concept context is legible. | Website check/build, browser Pages/Monitor/Pricing; existing quote tests. |
| F10 | Demo entry links use explicit indexes; Astro serves nested demo directory indexes. | Homepage iframe rendered Northstar, and `/demos/v7/experiments/` rendered Experiments. |
| F11 | Native monitor/incident details render shared action feedback on the current screen. | Both native builds; source review. Native visual proof pending. |
| F12 | Timestamp-based widget geometry, visible samples, zero/constant/single-point handling, honest gaps, time/range context and accessible trend text. | Geometry regressions plus actual desktop/mobile chart screenshots. |
| F13 | Identical payloads keep mounted controls; changed renders restore the corresponding focused control. | Browser host check retained the same anchor and focus. |
| F14 | Example and Your status page are explicit modes; Check source reads the actual feed and reports success/failure. Sample data is cleared before live checks. | Real same-origin valid and invalid feeds exercised. |
| F15 | Mobile preview precedes settings/install, with persistent Preview/Settings/Install navigation. | 390px screenshot and DOM order/width checks. |
| F16 | Widget dismiss and support refresh keep compact icons with 44px hit areas. | Rendered support target measured 44×44; widget source/mobile capture. |
| F17 | Mobile operational rows retain complete states/actions and useful field labels; ordinary words wrap normally. | Populated monitor/component/subscriber/metric captures; no page overflow at 390px. |
| F18 | Mobile View selector always identifies the selected panel; view state survives in the URL. | Real panel switching, hash reload and selected-view captures. |
| F19 | Typed metric/upstream entry, schedule/routing windows, exclusions and overrides, and known monitor/component selectors. Advanced JSON remains available. | Typed zero saved through API; routing controls produced valid window JSON and actual known choices. |
| F20 | Each loaded panel has a real refresh age and Refresh view action. | Browser age/refresh checks; source checks. |
| F21 | Shift dates omit seconds, include timezone, and retain schedule identity on mobile. | Two-schedule fixture; Primary response remained visible with computed `display:block`. |
| F22 | One tab entry per histogram; arrows/Home/End inspect the original date links with a visible focus outline. | Two 60-day histograms each had one tab stop; keyboard/source checks. |
| F23 | Metric/upstream media rules honor `disableDarkMode`. | Actual forced-light fixture included both modules under an emulated dark OS. Both used dark text on light background. |
| F24 | Metric unit stays beside the title; stale current values and dated last observations are distinguished. | Real stale fixture, both-skin metric regressions and screenshot. |
| F25 | Time/range labels are HTML at stable CSS sizes rather than tiny scaled SVG text. | Desktop/390px captures and public metric regression. |
| F26 | Immediate component health precedes optional pinned operational context; pinned records remain visible. | Rendered mobile sequence; updated record-section regression preserves pin/history behavior. |
| F27 | Mobile Starter/Team comparison shows prices and allowances together; all four offers have direct navigation. | 390px screenshot, zero overflow, unchanged quote calculations. |
| F28 | Native refresh retains the current destination's last data/timestamp; a changed destination clears them. | Real HTTP model regression: success, failed refresh, changed-destination failure. Both builds. |
| F29 | Native detail history reloads when the shared successful-refresh timestamp changes, including after Run. | Both builds and source flow review. Native interaction pending. |
| F30 | Native incident details render heading/list/inline Markdown semantics with selectable text. | Both native builds. Actual device reading/selection pending. |
| F31 | Native shifts/covers use localized date/time with timezone context. | Both native builds and source review. Device locale/layout confirmation pending. |
| F32 | A nonempty native update requires explicit discard; interactive dismissal is disabled while dirty. Empty editors dismiss directly. | Both native builds and source review. Device/window dismissal confirmation pending. |
| F33 | Decorative record icon/tooltip content is hidden from accessibility names; type/state is supplied once. | Generated accessible-tree comparison and record-section checks. |
| F34 | Desktop/mobile marketing links expose and display the current page. | Pricing/Monitor browser state and source check. |

## Validation

- **MonitorBot:** 102 tests, 101 passed, 0 failed, 1 skipped. The skip is the existing Caddy runtime test when `CADDY_BINARY` is unset. New ordering/metric-entry/dashboard asset checks pass. Clean package install/runtime check passes (121 files).
- **Embed:** 4 Node tests pass. Actual in-browser host acceptance: 16/16 checks, including focus retention and first/subsequent feed failures. Configurator real-feed checks and 390px rendering pass.
- **Support bridge:** 4 tests pass; desktop/mobile refresh target measured 44×44.
- **Website:** Astro check: 0 errors/0 warnings, one existing `execCommand` compatibility hint. Three quote tests pass. Demo generation and 29-page static build pass. Homepage and nested demo routes were read back in-browser.
- **Hugo:** 0.158 and 0.167 both build modern/classic under a subdirectory. Every matrix output passed JSON/XML/calendar/inline-script validation. Representative output: 37 JSON, 36 XML/Atom/SVG, one calendar, 90 scripts. Bugfix, record-section, API contract, reporting/Atom, metric, upstream, subscription and status-tool verifiers pass.
- **Native:** iOS simulator app/extensions build and universal macOS app/helpers build exit successfully. Shared view source matches. Real Swift client/API acceptance passes; retained-state model regression passes. Existing compiler deprecation/unused-result warnings do not constitute native visual proof.
- **Impeccable:** one bounded detector pass produced 320 signals (15 unrendered-template contrast false positives, one contextual provider-font advisory, remaining size/radius/color advisories). These are not 320 defects and were not mechanically rewritten. Accepted contrast issues were measured in the rendered theme instead.
- Whitespace checks and baseline comparison are recorded with the final evidence. Existing research, all starting files and repository HEADs were preserved; intentional changes are limited to the repair surfaces, tests, documentation and regenerated website demo/tool assets.

## Evidence and limits

Durable selected captures are in [the repair evidence folder](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-repairs-20261030). Full local logs/captures are in `/tmp/cstate-design-repairs-20261030/`.

The before/after captures include widget/chart/install, modern light/dark status, mobile operator panels, field-aligned errors, pricing comparison, product demo, classic API keyboard access, forced-light modules and support panel. Temporary emulation and audit-created tabs/services are cleaned up; the temporary website preview was stopped too.

Not claimed: production deployment, released packages, external provider delivery, signed app distribution, native screen/VoiceOver interaction, comprehensive browser/assistive-technology certification, or production performance profiling. No scope was added for speculative races/security edge cases.
