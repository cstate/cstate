# cState v7 design audit — 30 October 2026

Historical before-repair snapshot. All findings now have local source fixes; see [repair results](008-v7-design-results.md) for evidence and remaining native verification limits.

## Verdict

**The current suite does not meet the design bar for release.** Its visual identity is coherent, but several interfaces communicate unreliable freshness, obscure urgent information, or offer actions without a complete next step. This needs a focused repair pass, not a new brand or more explanatory text.

The reported latency image is a real information-design failure. Five samples, including a missing value, become two diagonal SVG segments. A 160×26 viewBox is centered inside a much wider, 26px-high row. There are no visible observations, time extent, or sparse-data treatment. A single observation draws no visible line at all. The gap is truthful and must remain; joining it would manufacture data.

**34 distinct findings: 0 P0, 11 P1, 21 P2, 2 P3.** Six findings concern the native clients and are source-confirmed only. The local homepage demo failure is explicitly limited to the inspected preview environment. These counts describe the assessed surfaces, not a guarantee that every possible defect has been discovered.

## Scores and coverage

| Web dimension | Score | Main evidence |
|---|---:|---|
| Accessibility | 2/4 | Keyboard-inaccessible controls, failing contrast, refresh focus loss |
| Performance | 3/4 | Small modules; approximately 109k characters of repeated inline styles; no production performance trace |
| Responsive design | 2/4 | Page reflow works, but operational tables and control/preview sequences remain awkward |
| Theming | 2/4 | Dark incident/history roles fail; new modules bypass the forced-light contract |
| Implementation integrity | 2/4 | Freshness, installation, product availability, and chart semantics have verified gaps |
| **Total** | **11/20** | **Acceptable under the skill rubric; significant work needed before release** |

Independent visual assessment: **25/40 across Nielsen's ten heuristics**. The technical assessment independently scored 12/20; the combined responsive score is lower after inspecting all nine populated operator panels, rather than only the monitor panel. These are audit judgments, not automated test scores.

Browsers: desktop and 390×844 CSS-pixel mobile views of the widget/configurator, modern and classic status pages, support panel, website homepage, Monitor, Embeddings, Downloads, and Pricing. MonitorBot was inspected signed in against a disposable loopback fixture: Monitors, Incidents & records, Components, Import, Subscribers, Metrics, On-call, Notifications, and Team. Realistic long names, active and completed records, shifts, a subscriber, and gapped metrics were included.

iOS/macOS: the current shared `MonitorBotView.swift` implementation was inspected in both repositories. The files match. Native rendering, VoiceOver, Dynamic Type, keyboard avoidance, window adaptation, and device performance were not exercised. **No native visual/conformance score is assigned without that evidence.** Native `List`, `Form`, semantic styling, SF Symbols, and `NavigationStack` are sound foundations; the concrete source findings appear below.

No integration provider, real notification destination, publication, release, or issue comment was exercised. All current defect claims use current source or local browser evidence. Existing v7 work and v6 were preserved.

## P1 — repair before release

### F01 — “Last checked just now” never ages

- **Location:** [modern summary](/Users/mantas/Git/uncwo/cstate/layouts/partials/skins/modern/index/summary.html:27), [classic summary](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:26), [relative-time updater](/Users/mantas/Git/uncwo/cstate/layouts/partials/js.html:102).
- **Category / proof:** Integrity; browser and source.
- **Impact:** The summary has no timestamp. Every update takes the no-date branch and writes “just now” again. An old static page therefore presents a permanently fresh check signal.
- **Repair:** Bind the signal to a real publication/observation timestamp and let its age advance, or accurately identify retrieval time. Keep the static site independent of MonitorBot. **Command:** `$impeccable harden`.

### F02 — Component disclosures and classic API access exclude keyboard users

- **Location:** [component disclosure](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:31), [click handler](/Users/mantas/Git/uncwo/cstate/layouts/partials/js.html:47), [classic subscription controls](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:73).
- **Category / proof:** Accessibility; browser and source.
- **Impact:** A collapsed group is opened by a click-only `div`, without keyboard semantics or expanded state. Its components cannot be reached by keyboard. Classic API access is a click-only `li`; Subscribe is named “Open dropdown” instead of its visible label.
- **Repair:** Native buttons, `aria-expanded`/`aria-controls`, and matching visible/accessibility labels. Keep unrelated links outside disclosure buttons. **Standards:** WCAG 2.1.1, 4.1.2, 2.5.3. **Command:** `$impeccable harden`.

### F03 — Dark mode makes incident titles and history navigation nearly disappear

- **Location:** [theme styles](/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2765), [modern dark overrides](/Users/mantas/Git/uncwo/cstate/layouts/partials/skins/modern/dark.css.html:1).
- **Category / proof:** Theming/accessibility; settled browser styles and screenshots.
- **Impact:** Incident history title contrast is **1.21:1**, history navigation **1.05:1**, uptime text **1.91:1**, and dates **2.93:1**. Correctly themed operational records make the failing incident row especially easy to miss.
- **Repair:** Shared theme roles for panels, titles, secondary text, uptime, links, hover, and focus. Verify actual incident rows and navigation in dark mode. **Standard:** WCAG 1.4.3. **Command:** `$impeccable colorize`.

### F04 — Small status text and utilities fail contrast in light mode too

- **Location:** [footer roles](/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2037), [status/filter roles](/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2548), [classic button color](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:97).
- **Category / proof:** Accessibility; measured solid foreground/background pairs.
- **Impact:** Footer utilities are **3.65:1**, filter counts/tags **4.07:1**, Down text **4.12:1**, and classic Subscribe **4.16:1**. These are normal small text, below 4.5:1. Dark Down text is 2.70:1.
- **Repair:** Separate small status-text colors from saturated graph/accent colors; strengthen muted roles in both appearances. **Standard:** WCAG 1.4.3. **Command:** `$impeccable colorize`.

### F05 — Widget feed failure leaves a previous status looking authoritative

- **Location:** [widget refresh/error paths](/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:27).
- **Category / proof:** Integrity/error states; source-confirmed, no network-failure injection.
- **Impact:** After a successful payload, HTTP/JSON failures emit an event but retain the visible status without age or a stale indication. Timeout aborts do not emit that error event. First-load failure remains hidden. An ordinary network outage can leave a previous healthy state unqualified.
- **Repair:** Retain useful last-known information with an explicit age/stale or unavailable state; make host error events consistent. No elaborate retry system is necessary. **Command:** `$impeccable harden`.

### F06 — Widget installation stops before supplying its required files

- **Location:** [snippet generator](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget-demo.mjs:15), [Install UI](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget.html:16), [asset synchronizer](/Users/mantas/Git/uncwo/cstate-web/scripts/sync-v7-tools.mjs:3).
- **Category / proof:** Onboarding/integrity; browser and source.
- **Impact:** Copy code references `/cstate-widget.mjs`; the website exposes the module under `/tools/`, and installation also requires its imported `status-contract.mjs`. The configurator supplies no package/download/setup step. Following the prominent action alone can produce an inert embed.
- **Boundary:** Hosting both files at an operator's root is explicitly supported in the package README. Root hosting itself is valid; the website handoff is incomplete.
- **Repair:** Supply both modules in the installation flow and generate a path consistent with that concrete hosting step. Prefer a working download/setup control over another explanatory card. **Command:** `$impeccable onboard`.

### F07 — Completed records bury the active incident in MonitorBot

- **Location:** [record ordering](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/operations.mjs:70).
- **Category / proof:** Hierarchy/integrity; populated desktop/mobile fixture and source.
- **Impact:** Every record type shares a descending-updated-time list. Several completed research/decision/evaluation records appear before an active sign-in incident. No active-incident filter or record search offsets that ordering.
- **Repair:** Give active incidents and their response actions first priority, with a compact type/state filter for the broader record stream. Preserve all record types. **Command:** `$impeccable shape`.

### F08 — Validation errors appear far away from the form action

- **Location:** [global message](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/index.html:3), [message writer](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/app.mjs:8), [record preview handler](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/operations.mjs:64).
- **Category / proof:** Error recovery/accessibility; reproduced without publication.
- **Impact:** Previewing an empty new record writes “title must be a string of at most 300 characters.” The message was **927px above the viewport**, while focus stayed on Preview Markdown. There is no inline field error or visible recovery cue.
- **Repair:** Concise field-level feedback, an associated error summary when needed, and deliberate focus/scroll recovery near the action. Keep the existing live announcement. **Command:** `$impeccable harden`.

### F09 — Product actions imply availability beyond their destinations

- **Location:** [plan actions](/Users/mantas/Git/uncwo/cstate-web/src/pages/pricing.astro:12), [availability FAQ](/Users/mantas/Git/uncwo/cstate-web/src/pages/pricing.astro:24), [Get app actions](/Users/mantas/Git/uncwo/cstate-web/src/pages/download/index.astro:17), [Monitor hero](/Users/mantas/Git/uncwo/cstate-web/src/pages/monitor.astro:10).
- **Category / proof:** Product framing/integrity; browser and current source.
- **Impact:** “Choose Starter/Team” and “Get app” precede the weaker disclosure that hosted plans are in development and app links are previews. The polished concept phone reinforces a stronger delivery expectation. Hosted availability is explained in the last collapsed pricing FAQ.
- **Repair:** Make the action itself truthful about its next step: preview a setup, explore an app, or get available source/package. Keep prices and allowances intact. Distinguish concepts through decision hierarchy instead of adding warning strips everywhere. **Command:** `$impeccable clarify`.

### F10 — Homepage product proof renders a nested 404 in local preview

- **Location:** [demo iframe/routes](/Users/mantas/Git/uncwo/cstate-web/src/components/V7Explorer.astro:6).
- **Category / proof:** Integrity; directly reproduced in local Astro on desktop/mobile.
- **Impact:** `/demos/v7/` displays the marketing 404 inside the product frame. `/demos/v7/index.html` renders the actual Northstar page. Both generated index files exist; missing fixture generation is not the cause of this reproduction.
- **Repair:** Serve/link directory indexes correctly in the supported preview path, including subroutes. A failure fallback should stay within the showcase context. **Boundary:** No production routing conclusion. **Command:** `$impeccable harden`.

### F11 — Native detail actions hide failure feedback on the previous screen

- **Location:** [mutation errors](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:38), [monitor detail](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:137), [incident detail](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:155); identical macOS implementation.
- **Category / proof:** Native interaction/error recovery; source-confirmed only.
- **Impact:** Run/Pause/Resolve write failures into `model.message`. Home renders it, but the detail screens do not. The monitor's separate local message only covers loading history. The operator can remain on a detail screen without the reason their action failed.
- **Repair:** Present action feedback in the current detail screen, associated with the action. Preserve the editor's existing error treatment. Verify on-device afterwards. **Command:** `$impeccable harden`.

## P2 — next repair pass

### F12 — Widget metric geometry does not communicate a useful trend

- **Location:** [sparkline renderer](/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:79), [sample metric](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget-demo.mjs:6).
- **Category / proof:** Information design; sparse appearance observed, timestamp/single-point behavior source-confirmed.
- **Impact:** Two detached strokes have no visible time or scale context. Sample-index x positions misrepresent irregular intervals. A lone observation is invisible; the graph is hidden from accessibility APIs without a trend equivalent beyond the current value.
- **Repair:** Timestamp-based geometry, sparse observation/end markers, and a compact time extent; use value-first rendering when the data cannot support a useful trend. Keep null gaps. Supply meaningful trend information accessibly without adding card descriptions. **Command:** `$impeccable shape`.

### F13 — An unchanged widget refresh removes keyboard focus

- **Location:** [render replacement](/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:64), [refresh](/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:37).
- **Category / proof:** Accessibility/interaction; observed using the existing public data setter.
- **Impact:** Rendering the same payload replaces every child. Focus moves from View updates to document BODY. The regular polling path repeats this replacement; unchanged content also rebuilds the polite live region.
- **Repair:** Keep stable controls mounted, update changed state, and announce actual changes once. **Command:** `$impeccable harden`.

### F14 — The configurator's successful preview does not validate the entered source

- **Location:** [fixed preview payload](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget-demo.mjs:4), [source input/state selector](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget.html:10).
- **Category / proof:** Integrity/interaction; browser and source.
- **Impact:** Status URL affects copied markup, while preview stays on fixed Acme data. There is no clear sample mode or source check, and no unavailable/stale state to preview. A successful illustration can be mistaken for confirmation that a feed or metric ID works.
- **Repair:** An explicit sample/live-source control model; if source validation is intended, visibly test that source. Include unknown/stale states. **Command:** `$impeccable clarify`.

### F15 — Mobile configuration separates controls from their result

- **Location:** [configurator DOM/mobile order](/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget.html:6).
- **Category / proof:** Responsive/interaction; 390px screenshot.
- **Impact:** Data settings and the install code precede Preview. With metrics enabled, the preview starts around y=1280 and the widget around y=1520. Changing appearance requires a long scroll away and back.
- **Repair:** Preview before installation on mobile, with a concise way to move between settings and the result. Code belongs at the final handoff. **Command:** `$impeccable adapt`.

### F16 — Small embed controls are uncomfortable touch targets

- **Location:** [widget dismiss style](/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:17), [support refresh style](/Users/mantas/Git/uncwo/cstate-extra/support-integrations/public/style.css:1).
- **Category / proof:** Responsive usability; measured and observed.
- **Impact:** Dismiss is 24×24px; support refresh is approximately 32px. Corner controls are harder to hit reliably on touch screens.
- **Repair:** Expand the hit area toward comfortable touch sizing while keeping the visible icon small. **Boundary:** This is not a blanket WCAG AA violation: 24px meets the nominal minimum, and exceptions/spacing also matter. **Command:** `$impeccable adapt`.

### F17 — Mobile operator tables preserve desktop geometry at the expense of meaning

- **Location:** [table/mobile styles](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/style.css:5), [monitor rows](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/app.mjs:25).
- **Category / proof:** Responsive; populated 390px panels and geometry.
- **Impact:** A monitor table is about 495px wide inside 358px, clipping state to “Pa” and putting Run/Enable offscreen. Components split “Systems” into “System / s”; metrics split ordinary words and “Selected.” Subscriber states/actions sit beyond the visible columns.
- **Repair:** Explicit mobile row priorities: name, complete state, relevant actions, then secondary fields. Avoid `overflow-wrap:anywhere` as the general table strategy. **Boundary:** Inner table scrolling exists; the page itself did not overflow. **Command:** `$impeccable adapt`.

### F18 — Mobile operator navigation hides the selected destination

- **Location:** [navigation](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/index.html:4), [panel switching](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/app.mjs:69).
- **Category / proof:** Responsive/orientation; browser and source.
- **Impact:** Only the first three tabs fit. Subscribers/Metrics/Team can be selected while their current indicator stays outside the visible strip. The selected panel also has no URL state for reload/deep linking.
- **Repair:** Deliberate compact navigation or reveal the current item with a clear overflow affordance; preserve selection in the URL. **Command:** `$impeccable adapt`.

### F19 — Common setup paths still require schema recall and raw JSON

- **Location:** [metric ingest](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/index.html:21), [upstream snapshot](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/index.html:19), [schedule/routing fields](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/index.html:26).
- **Category / proof:** Interaction/onboarding; current forms and source.
- **Impact:** Editing a metric or upstream snapshot starts with a document textarea; schedule exceptions and routing windows require JSON. Monitor/component IDs are often typed instead of selected. Available data and valid structure must be remembered.
- **Repair:** Typed controls for ordinary metric/snapshot/routing tasks, selectors using known IDs, and small repeatable window/override controls. Keep JSON as an advanced escape hatch. **Boundary:** Most advanced forms are correctly collapsed; this is not a claim that all controls appear at once. **Command:** `$impeccable onboard`.

### F20 — The operator dashboard gives no age for its loaded state

- **Location:** [load/refresh triggers](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/app.mjs:69).
- **Category / proof:** System-status visibility; source-confirmed with rendered header.
- **Impact:** Data reloads on navigation/actions/manual refresh. “Connected” gives no last-loaded age, and an open panel has no continuing update mechanism. A working session can show old incident/on-call data without indicating its age.
- **Repair:** A visible last-refreshed state and a deliberate refresh policy for operational panels. Manual refresh remains useful; no complex realtime transport is required to solve the visibility problem. **Command:** `$impeccable harden`.

### F21 — Mobile shifts remove schedule context and spend space on seconds

- **Location:** [shift rows](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/response-view.mjs:23), [mobile hidden schedule column](/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/style.css:7).
- **Category / proof:** Responsive/information design; long date wrapping observed; multiple-schedule context loss source-confirmed.
- **Impact:** Locale date/time strings include seconds and wrap across lines. At mobile width the schedule column is removed, so shifts from multiple schedules lose their identity in a shared list.
- **Repair:** Compact localized date ranges with an explicit timezone and schedule retained in each shift's row/group. **Command:** `$impeccable adapt`.

### F22 — Histograms insert 120 equivalent keyboard stops

- **Location:** [daily links](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:303), [alternate histogram](/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:552).
- **Category / proof:** Accessibility/efficiency; DOM and source.
- **Impact:** Two 60-day series create 120 links before later page content. Each day's destination is the same component page, despite different useful accessible labels.
- **Repair:** One entry point with arrow-key day inspection, or a chart summary plus one destination and accessible data. Preserve date/status discovery. **Boundary:** No blanket target-size failure is asserted; equivalent-control exceptions may apply. **Command:** `$impeccable harden`.

### F23 — New public modules bypass the site's forced-light setting

- **Location:** [metric media query](/Users/mantas/Git/uncwo/cstate/layouts/partials/metrics/list.html:40), [upstream media query](/Users/mantas/Git/uncwo/cstate/layouts/partials/upstreams/list.html:14), [main theme gate](/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:4100).
- **Category / proof:** Theming; source-confirmed integration defect.
- **Impact:** Main dark styles honor `disableDarkMode`; module media queries do not. They can select near-white text over a forced-light page. The inspected forced-light fixture lacked these modules, so this combined appearance was not rendered.
- **Repair:** Shared theme tokens/gate; include both modules in the forced-light fixture before sign-off. **Command:** `$impeccable colorize`.

### F24 — Historical metrics lose their visible unit and get confusing freshness copy

- **Location:** [headline/unit](/Users/mantas/Git/uncwo/cstate/layouts/partials/metrics/list.html:10), [chart/footer](/Users/mantas/Git/uncwo/cstate/layouts/partials/metrics/list.html:27).
- **Category / proof:** Information design; stale fixture observed, rendering logic confirmed.
- **Impact:** A populated historical line remains while the headline says “No observation” and the footer says “Waiting for fresh data.” The unit disappears from the visible collapsed chart because it is only beside a fresh headline value. SVG title and expanded data table retain it, but ordinary visual reading does not.
- **Repair:** Keep the unit visible and distinguish last-known value/history from the absence of a fresh observation. **Command:** `$impeccable clarify`.

### F25 — Public metric axis labels become approximately 10px on mobile

- **Location:** [SVG size and mobile text](/Users/mantas/Git/uncwo/cstate/layouts/partials/metrics/list.html:27).
- **Category / proof:** Responsive/typography; 390px geometry and source.
- **Impact:** The 720-unit viewBox is displayed about 370px wide. Even the mobile 20-unit label becomes roughly 10.3 CSS px; desktop 11-unit labels also shrink with the chart. Time/scale context is present but hard to read.
- **Repair:** Design a compact chart layout with legible label sizes at actual display width, fewer ticks where useful, and retained accessible data. **Boundary:** No arbitrary minimum-font-size WCAG failure is asserted. **Command:** `$impeccable typeset`.

### F26 — Pinned operational context appears before the immediate service scan

- **Location:** [homepage order](/Users/mantas/Git/uncwo/cstate/layouts/index.html:19).
- **Category / proof:** Hierarchy; realistic incident/pinned-experiment fixture.
- **Impact:** Incident prose and a full pinned experiment precede component health; service rows begin after roughly 1100 mobile pixels in the inspected stack. Non-downtime operational context competes with the visitor's urgent “is my service affected?” task.
- **Repair:** Keep active incident priority, but place optional operational context after the service scan or make its presence compact. Preserve pinning without giving every record equal prominence. **Command:** `$impeccable shape`.

### F27 — Mobile pricing makes comparison a memory exercise

- **Location:** [mobile plan layout](/Users/mantas/Git/uncwo/cstate-web/src/styles/pricing.css:104).
- **Category / proof:** Responsive/decision design; 390px screenshot.
- **Impact:** Four tall sequential offers and the shared bundle create a 6627px page. Comparing Team allowances with Starter requires remembering a section far above. The page does reflow without horizontal overflow.
- **Repair:** A compact comparison/jump mechanism or aligned differentiating allowances on mobile. Keep concrete prices/inclusions and the established pricing source of truth. **Command:** `$impeccable adapt`.

### F28 — Native periodic refresh removes already loaded content

- **Location:** [refresh clearing](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:33), [foreground polling](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:81); identical macOS file.
- **Category / proof:** Native interaction/rendering; source-confirmed only.
- **Impact:** Every foreground refresh clears both snapshots before requesting new data. Overview sections disappear while the request runs, and a failed refresh discards useful last-known content. Polling repeats every 30 seconds. Navigation/focus effects need device confirmation.
- **Repair:** Retain current data during refresh and identify loading/stale/error state separately. Clear content when changing connection as appropriate. **Command:** `$impeccable harden`.

### F29 — Native Run check does not refresh the displayed check history

- **Location:** [Run action/history task](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:148); identical macOS file.
- **Category / proof:** Native interaction; source-confirmed only.
- **Impact:** Recent checks loads in a one-time detail `.task`. Run refreshes the shared snapshot, not the detail's history. The operator's requested check does not reliably appear in the list they are viewing.
- **Repair:** Reload the selected monitor's history after successful Run and through the detail refresh path. **Command:** `$impeccable harden`.

### F30 — Native incident details display Markdown as plain text

- **Location:** [incident body](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:162); identical macOS file.
- **Category / proof:** Native information design; dynamic-string rendering source-confirmed only.
- **Impact:** Incident bodies are Markdown, but `Text(current.body)` receives a dynamic string without a Markdown rendering step. Headings, emphasis markers, and lists lose their intended hierarchy.
- **Repair:** Render the supported Markdown subset with native text semantics, keeping text selection and accessible reading order. Verify actual long incident updates on-device. **Command:** `$impeccable typeset`.

### F31 — Native on-call time ranges expose transport strings

- **Location:** [shift times](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:109), [cover start](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:113); identical macOS file.
- **Category / proof:** Native information design; source-confirmed only.
- **Impact:** Shifts concatenate ISO timestamp strings; cover uses raw start text. People must parse timestamps instead of scanning a localized range and timezone.
- **Repair:** Native date/range formatting with explicit timezone context where schedules differ. **Command:** `$impeccable clarify`.

### F32 — Native incident drafts have no recovery when dismissed

- **Location:** [incident editor](/Users/mantas/Git/uncwo/cstate-ios/Sources/CState/MonitorBotView.swift:171); identical macOS file.
- **Category / proof:** Native user control/error prevention; source-confirmed only.
- **Impact:** Draft text lives only in local view state. Cancel dismisses immediately; there is no draft persistence or interactive-dismiss protection. A partially composed public update can be lost through an ordinary dismissal.
- **Repair:** A lightweight dirty-draft discard choice or recoverable draft. Do not add blanket confirmation to empty forms. Verify sheet/window dismissal on each platform. **Command:** `$impeccable harden`.

## P3 — bounded polish

### F33 — Record accessibility names repeat the same type/state

- **Location:** [record icon/tooltip/hidden label](/Users/mantas/Git/uncwo/cstate/layouts/partials/records/card.html:12).
- **Category / proof:** Accessibility; accessible tree and source, no spoken screen-reader session.
- **Impact:** Icon label, tooltip content, and an extra screen-reader label repeat record type/state, making the record stream verbose to traverse.
- **Repair:** One intentional accessible name/description, with decorative icon content hidden appropriately. Preserve useful state information once. **Command:** `$impeccable harden`.

### F34 — Marketing navigation has no current-page state

- **Location:** [desktop/mobile header links](/Users/mantas/Git/uncwo/cstate-web/src/layouts/Base.astro:31).
- **Category / proof:** Orientation/consistency; browser and source.
- **Impact:** Pages, Monitor, Embeddings, and Pricing links remain visually identical on their destination pages and lack `aria-current`. Clear hero headings mitigate the impact; the footer already has a current-page treatment.
- **Repair:** A restrained current indicator and `aria-current="page"`, consistent with the footer. **Command:** `$impeccable polish`.

## Systemic patterns

1. **Freshness has no shared presentation contract.** The public summary never ages, the widget retains unmarked old state, the dashboard omits load age, and native refresh throws old state away. Define observed/publication/retrieval times and useful stale behavior once, then express them compactly on each surface.
2. **Technical completeness has been mistaken for a complete interaction.** Valid SVG is not a useful graph; a copied snippet is not an installation; a successful mutation is not feedback on the screen where it happened.
3. **New records do not yet have deliberate operational hierarchy.** Incidents, experiments, evaluations, and research all have a place, but service health and active response must stay easy to find.
4. **Theme roles are split across Hugo inline styles, modern overrides, Shadow DOM, dashboard CSS, and the support panel.** Shared semantic roles and appearance gates matter more than mechanically replacing every hex value.
5. **Mobile tables and configuration need composition, not smaller desktop layouts.** The strongest existing mobile adaptations—record and worker rows—are useful local precedents.
6. **The marketing identity is stronger than the delivery story.** Warm paper, ink, orange product scenes, Acari typography, and the wordmark are recognizable. Available source/tools, preview apps, concepts, and hosted offers need equally deliberate actions and sequencing.

## Keep these strengths

- The website has a clear authored identity and shared primary buttons. Pricing has concrete inclusions rather than a vague checkbox wall.
- The modern subscription menu supports ArrowDown, Escape, and focus return; subscription dialog source includes shadow-aware focus trapping.
- Widget/support controls are labelled, status is conveyed in words as well as color, and widget arrival animation respects reduced motion.
- Public metric gaps represent missing observations honestly. The data table and timestamp-relative public chart geometry should be preserved.
- Support's unavailable/retry state is a useful reference for the other surfaces.
- Sampled mobile documents remained within 390px; inner table scrolling is identified separately.
- Native system controls, semantic styling, lists/forms, and SF Symbols provide a good platform foundation.
- No evidence of an oversized application framework, continuously expensive animation, or a layout-thrashing loop was found. This is not a measured production performance endorsement.

## Detector, independence, and evidence limits

Impeccable context ran once. Its shipped review workflow authorized independent visual Assessment A and technical Assessment B. A read no detector/sibling findings; A finished before B evidence was opened by the primary reviewer. The root then combined both with populated operator-panel and native-source inspection. The current target slug is `cstate-widget-mjs`. No critique ignore file was present. This is an **audit**, not a request to initialize new design/product metadata or implement repairs.

One detector CLI pass covered six roots and **133 markup/module files** (144 including CSS). It returned **318 signals: 17 primary, 301 advisory**. The 16 literal low-contrast results were unrendered Hugo false positives; the font result was a scoped provider monogram. Font-size/radius/color advisories were not counted as defects. Current design/source overrides were respected. Accepted contrast issues above were separately checked in rendered styles. **318 signals does not mean 318 design bugs.** No second detector sweep was run.

Overlay injection preflight succeeded; proven results existed for widget, theme, and operator pages. Support overlay execution was not proven. Overlap annotations on the widget were false positives. Subagent overlay visibility is unsupported, so the report does not claim the user saw live annotations.

Full local evidence remains in `/tmp/cstate-design-audit-20261030/`. A durable selection and independent reports are in [the evidence folder](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030). Important captures: [widget](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030/widget.png), [dark theme](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030/dark-theme.png), [mobile operator panels](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030/operator-mobile.png), [hidden validation error](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030/record-error.json), and [widget focus loss](/Users/mantas/Git/uncwo/cstate/plans/assets/v7-design-audit-20261030/widget-focus-loss.json).

Mobile captures were checked against CSS viewport geometry. Scaled desktop-canvas artifacts from ordinary screenshots under emulation were rejected and replaced with per-tab CDP captures. Desktop full-page screenshots may contain extra capture canvas; that padding was not reported as layout overflow.

Not covered: production routing/deployment, provider account flows, live notifications, native rendered screens, screen-reader speech, 320px layouts, 200% text-only zoom, non-Chromium behavior, or throttled performance profiling. Repeated inline CSS is a maintenance/caching opportunity; no Web Vitals regression is claimed. Source-only findings have not been promoted to rendered proof.

Standards were checked against W3C's current [contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [keyboard guidance](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), [label-in-name guidance](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html), and [minimum target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). Normal text requires 4.5:1; the web AA target threshold is 24 CSS pixels with defined exceptions. A comfortable 44px design target was not treated as a blanket AA requirement.

Cleanup: audit-created browser tabs were closed, temporary emulation cleared, detector server stopped, and the disposable demo/support/static servers stopped. The pre-existing website preview on port 4327 was left running. Hashes of **960 pre-existing snapshotted files across eight repositories** and all eight HEADs were unchanged before writing this report/evidence bundle. No code fixes, commits, pushes, tickets, or releases were made.

## Recommended repair order

1. **`$impeccable harden`** — real freshness; keyboard controls; visible validation/action errors; stable widget focus; native retained data and updated check history.
2. **`$impeccable colorize`** — measured contrast failures and common light/dark/forced-light roles.
3. **`$impeccable shape`** — active incident/service priority and sparse/gapped metric design. Preserve all v7 record capabilities.
4. **`$impeccable onboard` / `$impeccable clarify`** — complete widget installation, source-preview boundary, ordinary setup controls, truthful release/app/plan actions.
5. **`$impeccable adapt` / `$impeccable typeset`** — mobile operational rows/navigation, shift ranges, chart labels, configurator feedback, and plan comparison.
6. **`$impeccable polish`** — bounded desktop/mobile and keyboard recheck after the functional design repairs; native rendering needs its own device/window verification.

These can be run individually or together. Re-run `$impeccable audit` after repairs to compare against this baseline. This audit does not implement them.
