# Assessment B — technical and design integrity audit

Fails the release-ready bar: domain-specific status/monitoring structure is coherent, but freshness claims, keyboard exclusions, and dark status legibility undermine operational trust. No redesign of the entire product is warranted by these findings.

Audit health: **12/20 — Acceptable**. Verified issues: **10** (P1:4, P2:6; no P0).

| Dimension | Score | Basis |
|---|---:|---|
| Accessibility | 2/4 | Keyboard exclusions, contrast, focus continuity |
| Performance | 3/4 | Lean modules; repeated large inline CSS, no production profile |
| Responsive design | 3/4 | Good page reflow; monitor state/action clipping |
| Theming | 2/4 | Incomplete dark roles and module theme-gate drift |
| Implementation integrity | 2/4 | Incorrect freshness claim and weak chart/data-state affordances |

## Highest priorities

1. Repair the permanent just-now freshness claim.
2. Give collapsed groups and classic subscription options native keyboard controls.
3. Repair dark incident titles/history links and both-theme small text contrast.
4. Recompose mobile monitor rows around name, state and actions.
5. Rework sparse metric presentation while preserving real data gaps.

## Verified findings

### [P1] B01 — The public page permanently claims it was updated just now

**Category:** Implementation Integrity · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/skins/modern/index/summary.html:27`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:26`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/js.html:102`

The most prominent freshness signal is unrelated to publication or observation time. The element has no data-date. Every five seconds, updateRelativeTimes takes its no-date branch and writes just now again. An old static page therefore appears freshly checked indefinitely. This weakens the central purpose of a status page.

**Recommendation:** Bind the signal to the actual generated/observed timestamp, or label page retrieval honestly. Let its age advance. Preserve the static-first architecture.

**Evidence:** b-theme-implementation.json, b-theme-desktop.png, b-classic-desktop.png

**Suggested command:** `$impeccable harden`

### [P1] B02 — Collapsed component groups and classic API access cannot be operated by keyboard

**Category:** Accessibility · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:31`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/js.html:47`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:73`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:382`

North Coast starts collapsed and its only disclosure control is a DIV with onclick, tabIndex -1, no role and no expanded state. Its hidden components cannot be reached by keyboard. In the classic Subscribe menu API is a click-only LI, exposed as text. The classic button is announced Open dropdown rather than its visible Subscribe label.

**Recommendation:** Use a native disclosure button with aria-expanded and aria-controls, keeping any category experiment link outside the button. Make classic API a real button. Give Subscribe its visible accessible name.

**Evidence:** b-theme-implementation.json, b-classic-subscribe-menu.txt, b-classic-subscribe-menu.png

**Standard:** WCAG 2.1.1 Keyboard; 4.1.2 Name, Role, Value; classic label also 2.5.3 Label in Name

**Suggested command:** `$impeccable harden`

### [P1] B03 — Dark mode leaves incident titles and history navigation nearly invisible

**Category:** Theming / Accessibility · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2765`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:1864`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:1191`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:3483`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/skins/modern/dark.css.html:1`

Settled dark-mode computed styles show incident history title #111827 on #1f2937 at 1.21:1, Incidents/Records links #f9fafb on white at 1.05:1, uptime percentages #475467 on #1f2937 at 1.91:1, and dates #657083 on #1f2937 at 2.93:1. The incident row disappears among correctly themed operational records. These measurements were repeated after a screenshot flushed the media-query change; the first transitional style sample was discarded.

**Recommendation:** Give the modern panel, title, secondary text and status roles shared light/dark tokens. Include incident rows, pagination and uptime in the dark override contract, including hover/focus states.

**Evidence:** b-dom-theme-dark.json, b-theme-dark.png

**Standard:** WCAG 1.4.3 Contrast (Minimum)

**Suggested command:** `$impeccable colorize`

### [P1] B04 — Small status text and navigation fail contrast in light mode

**Category:** Accessibility · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2037`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:2548`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:4308`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/summary.html:97`

Measured examples: footer utilities #7b8798 on white 3.65:1; history filter count and component tags #64748b on #e8eef5 4.07:1; Down label #e60000 on #e8eef5 4.12:1. Classic Subscribe is white on #eb3333 at 4.16:1. All are normal small text and need 4.5:1. In dark mode the Down label falls to 2.70:1.

**Recommendation:** Darken small muted roles and use theme-aware text-status colors instead of reusing the saturated histogram/accent color for text. Check the configurable classic status color against its label color.

**Evidence:** b-dom-theme-mobile.json, b-dom-light-disabled-mobile.json, b-dom-classic-mobile.json, b-dom-theme-dark.json

**Standard:** WCAG 1.4.3 Contrast (Minimum)

**Suggested command:** `$impeccable colorize`

### [P2] B05 — The mobile monitor list clips states and actions behind horizontal scrolling

**Category:** Responsive Design · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/style.css:5`, `/Users/mantas/Git/uncwo/cstate-extra/monitorbot/dashboard/app.mjs:25`

At 390 CSS px, the monitor-list has 358px available but a 494.52px table. A realistic longer name leaves the State column clipped to Pa and hides Enable/Run to the right. The full page itself does not overflow; the table wrapper does. A workaround exists by scrolling, but status scanning becomes slower during an incident.

**Recommendation:** Use a mobile row layout with monitor name above a complete state and compact action group. Allow long names to wrap within minmax(0,1fr); preserve the useful state instead of the desktop column geometry.

**Evidence:** b-operator-mobile.png, b-operator-table-geometry.json

**Suggested command:** `$impeccable adapt`

### [P2] B06 — The widget metric is two unlabeled strokes and uses sample index as time

**Category:** Implementation Integrity / Information Design · **Proof:** Sparse rendering observed; irregular-time geometry and single-point behavior verified in source

**Locations:** `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:79`, `/Users/mantas/Git/uncwo/cstate-extra/html-embed/widget-demo.mjs:6`

The supplied five-point demo [40,48,null,35,42] renders M0,15.5 L40,2 M120,24 L160,12.2: two diagonal marks. A null correctly breaks the line, but there are no visible observations, time context or bounded scale. A single observation generates only an M command and becomes invisible. X is i/(points.length-1), so irregular observation timestamps are shown evenly spaced. The graph is aria-hidden and has no trend equivalent beyond the current 42 ms value.

**Recommendation:** Keep missing-data gaps. Plot observations at their timestamps, show clear point/end markers for sparse samples, and use a compact time/scale treatment or a deliberately simpler value-first rendering. Do not connect through nulls to make a prettier trace. Provide the meaningful trend/time information accessibly without card descriptions.

**Evidence:** b-widget-metric-desktop.png, b-widget-mobile.png, b-widget-metric-markup.json

**Suggested command:** `$impeccable shape`

### [P2] B07 — Every widget refresh destroys keyboard focus even when status is unchanged

**Category:** Accessibility / Interaction · **Proof:** Observed using the existing public data setter and identical current payload

**Locations:** `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:37`, `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:64`

A normal refresh rebuilds the entire live region with replaceChildren. With View updates focused, rendering the exact same current payload moved focus from the shadow-root anchor to BODY. Production repeats this path on its default 60-second poll; unchanged notices also rebuild the polite live region.

**Recommendation:** Keep the stable widget controls mounted, update only changed text/state, and preserve focused elements across refresh. Announce meaningful status changes once.

**Evidence:** b-widget-focus-refresh.json

**Suggested command:** `$impeccable harden`

### [P2] B08 — A failed widget feed leaves an unmarked last-known state indefinitely

**Category:** Implementation Integrity / Error States · **Proof:** Source-only; no network-failure simulation performed

**Locations:** `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:27`, `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:39`, `/Users/mantas/Git/uncwo/cstate-extra/html-embed/cstate-widget.mjs:49`

After a successful payload, fetch failure dispatches cstate:error but does not alter the rendered notice or mark it stale. Timeout aborts do not dispatch that event. On first-load failure the component remains hidden. Hosts with no custom event integration receive no visible unavailable/freshness signal. This is a common network failure path, not a theoretical concurrency edge.

**Recommendation:** Track the last successful observation and expose a small explicit stale/unavailable state appropriate to card/compact/badge. Keep last-known information if useful, with honest age. Document the host event contract and do not silently equate missing data with healthy status.

**Evidence:** b-detector-full.json

**Suggested command:** `$impeccable harden`

### [P2] B09 — The uptime histogram creates 120 repeated tab stops before later content

**Category:** Accessibility / Efficiency · **Proof:** Observed + source

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:303`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/index/components.html:552`

Each day is a focusable link to the same component page. The fixture has two 60-day histograms, so a keyboard user traverses 120 links to reach upstreams, metrics and history. Desktop bars are about 8.7px wide with 4px gaps, smaller on mobile. This is an efficiency problem even though each link has a useful accessible date/status label.

**Recommendation:** Use one keyboard entry per histogram with arrow-key day inspection, or make the chart a noninteractive accessible summary beside the existing component link and offer data separately. Preserve date/status discovery.

**Evidence:** b-theme-implementation.json, b-dom-theme-desktop.json

**Standard:** Do not report blanket WCAG 2.5.8 failure: the component-name link may satisfy the equivalent-control exception. 44px is a design target, not the AA threshold.

**Suggested command:** `$impeccable harden`

### [P2] B10 — Metrics and upstream modules ignore the site’s forced-light setting

**Category:** Theming · **Proof:** Source-only integration defect; forced-light page itself observed, modules absent there

**Locations:** `/Users/mantas/Git/uncwo/cstate/layouts/partials/metrics/list.html:40`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/upstreams/list.html:14`, `/Users/mantas/Git/uncwo/cstate/layouts/partials/meta.html:4100`

The main theme wraps dark rules in not disableDarkMode. These two new inline modules have unconditional prefers-color-scheme:dark rules, which select #eef3fa text even when the surrounding site is intentionally kept light. The supplied forced-light fixture currently has neither module, so the exact combined appearance could not be observed.

**Recommendation:** Route these modules through the same theme tokens/disableDarkMode gate as the rest of the page. Add them to the existing forced-light visual fixture for confirmation.

**Evidence:** b-dom-light-disabled-dark.json

**Suggested command:** `$impeccable colorize`

## Deterministic detector

**One CLI scan** across six markup/module roots,133 markup/module files (144 includingCSS). Exit2. Full output is `b-detector-full.json`; full rule locations are in `b-detector-summary.json`.

| Rule | Count | Interpretation |
|---|---:|---|
| low-contrast | 16 | Unrendered Hugo partial false positives; no literal white-on-white finding accepted |
| design-system-font | 1 | Scoped Georgia provider monogram; contextual false positive |
| design-system-font-size | 189 | Advisory |
| design-system-radius | 33 | Advisory |
| design-system-color | 79 | Advisory |
| **Total** | **318** | **17 primary,301 advisory; counts are not defect counts** |

The cstate-web DESIGN.md explicitly gives current source and later overrides authority; it was not appropriate to turn every extracted-ramp mismatch into a defect. The core tree has no PRODUCT/DESIGN. Hugo composition and JavaScript Shadow DOM require the independent rendered/source checks above.

## Browser visualization and evidence limits

Mutable injection preflight succeeded. Four audit pages received the overlay script. Proven console results: widget2,theme17,operator0; support script execution was not proven. Widget overlap annotations were false positives; the severity side border was intentional. Real low-contrast results were verified independently.

Subagent visibility is unsupported. The audit does **not** claim overlays are currently displayed to the user. All seven audit tabs are closed. Detector server8411/pid97032 was stopped. Titles/scripts vanished with reload/closure. Per-tab media and device overrides were cleared. All evidence remains under `/tmp/cstate-design-audit-20261030`; no repo source, skill, design doc, Git state or release changed.

Normal tab screenshots after mobile emulation returned a scaled desktop canvas. Those mobile artifacts were replaced with accurate CDP Page.captureScreenshot captures; CSS viewport390x844 was confirmed with Page.getLayoutMetrics. Native screenshots were retained for desktop.

## Positive findings

- The modern Subscribe menu opens with ArrowDown, moves focus to RSS, closes with Escape and restores focus to Subscribe. Source also includes shadow-root-aware dialog focus trapping.
- Widget uses labelled dismiss controls, real anchors, explicit focus outlines, polite status updates and a no-preference-only arrival animation. Support widget has labelled refresh, live status, retry copy and an explicit unavailable state.
- Metrics and upstream selectors distinguish unknown/stale values from healthy data. Public metric chart includes a data table and missing-data gaps; do not fix those gaps by interpolation.
- No document-level horizontal overflow at390px on the sampled seven surfaces. Marketing Embeddings had no measured failing text contrast and uses an honest illustration notice.
- Main modules are small and native; no evidence of a heavy app framework, continuous expensive animation, broad will-change misuse or runtime layout-thrashing loop was found.

## System observations

- New operational features are split across large inline Hugo styling, independent Shadow DOM CSS, operator CSS and support CSS. Inconsistent theme gates and hard-coded secondary roles, rather than the number of colors alone, explain the verified defects.
- Rendered modern page contains style blocks totalling109292 characters (largest101608). meta.html source is104708bytes. This is repeated inline across status pages and cannot be shared as one cached CSS asset. Extracting stable CSS could help repeat navigation and maintenance, but no measured Core Web Vitals regression is claimed; local Hugo livereload traffic is development-only and must not be scored as product payload.
- Core theme has no prefers-reduced-motion branch for its small hover/tooltip transforms; marketing has explicit overrides and widget arrival is correctly gated. No continuous, flashing or task-blocking animation was observed. Do not inflate the missing preference branch into a proven WCAG AA failure.
- Targets below44px were inspected rather than blanket-failed. Widget dismiss is24px, operator actions generally32-42px, support refresh about32px; native checkbox labels expand their effective hit area. AA24px and spacing/equivalent-control exceptions matter.
- No provider integration, customer notification, publishing, monitor enabling or external destination was exercised. Local owner authentication was the only non-read data interaction; fixture data changed concurrently outside this assessment, so snapshots are evidence of layout, not a frozen business-data set.

## Proof boundaries

- All browser evidence is loopback/local. No claim of production, CI, shipping or release validation.
- Performance score is based on source footprint and observed local behavior; no throttled network trace, CPU profile or Web Vitals benchmark.
- 320px,200%text-only zoom,screen-reader speech and non-Chromium rendering were not tested.
- Contrast helper walks computed colors and ancestor alpha backgrounds; it does not solve arbitrary CSS gradients or images. Reported exact ratios use solid backgrounds. Overlay text and screen-reader-only content were excluded from accepted findings.
- Source-only B08/B10 are explicitly separated from observed defects.

## Recommended sequence

1. `$impeccable harden`: freshness, keyboard controls, widget refresh/failure states.
2. `$impeccable colorize`: dark/light semantic roles and common theme gates.
3. `$impeccable adapt`: mobile monitor rows.
4. `$impeccable shape`: sparse metric behavior and truthful time geometry.
5. `$impeccable polish`: final bounded desktop/mobile confirmation after the above.

Questions skipped: Assessment B supplies evidence to the parent synthesis; user decision belongs after the combined report.

Memory was used only for scope/static-first continuity: MEMORY.md254–281. All defect claims use current source or local browser evidence.
