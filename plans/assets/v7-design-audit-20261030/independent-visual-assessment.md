# cState v7 — independent Assessment A

Read-only design review. No detector output was run or read. No implementation edits, commits, external writes, or server changes. Own IAB tab 1 was created and closed; per-tab CDP emulation was cleared. Parent handles synthesis, persistence, and questions.

## Scope and evidence boundary

Inspected the current widget configurator, operational metric state, product homepage, Monitor, Embeddings, Downloads, Pricing, public theme, and support bridge. Desktop CSS viewports were 1422px on the marketing origin and 1707px on the localhost status/support origins; mobile was explicitly 390×844 CSS pixels with document scrollWidth 390 on every captured page. The inspected public theme includes the parent-prepared local fixtures: their illustrative content is not itself treated as a production defect.

The screenshots are in this folder, prefixed `a-`. Mobile screenshots use explicit CDP clips and are reliable at 390 CSS pixels. Desktop full-page captures are retina canvases and include some extra white canvas after content; DOM geometry, not this capture padding, was used to judge layout. The first two mobile capture attempts had scaling artifacts and were overwritten; they are not findings.

Interactions inspected: expand widget Data; select Operational and Show when operational; add api-latency; switch embedded illustration to Degraded; copy its link and observe Copied; open pricing availability FAQ; open phone Public API detail. Source-derived direct browser checks confirmed /cstate-widget.mjs is absent and /demos/v7/index.html works.

## Design specificity verdict

The website has an authored, recognizable visual world: warm paper, very dark ink, orange product stages, large Acari headings, and the cState wordmark. It does not need a new visual identity. The strongest pages show actual service rows and incident sequences rather than generic feature boxes.

The identity is more coherent than the product story. The homepage gives an iPhone machine/AI dashboard most of the first two mobile screens, while the working static status product appears later. Monitor repeats the same concept phone. The new data surfaces then use a separate blue/gray micro-UI and different freshness semantics. The result feels like a credible product family whose release, installation, and data-state boundaries have not yet received the same design attention as the hero.

The biggest opportunity is one consistent grammar for available versus preview, fresh versus unknown, and example versus installable. It can be achieved with truthful action labels, deliberate states, and working examples, without adding card descriptions or more explanatory panels.

## Nielsen scores

All ten apply because this review includes the operational configurator and status tools as well as Persuade pages. Scores measure the combined inspected experience, not only appearance.

| # | Heuristic | Score /4 | Evidence |
|---|---|---:|---|
| 1 | Visibility of system status | 2 | Copy feedback and incident states work; widget has no visible fetch-error/freshness state and a sample preview can be mistaken for source validation. |
| 2 | Match with the real world | 3 | Familiar service names, status words and platform symbols; metric IDs and operational-record terminology require product knowledge. |
| 3 | User control and freedom | 3 | Dismissal, native fields, preview state switching, and working phone detail/back paths; mobile configuration separates controls and feedback. |
| 4 | Consistency and standards | 3 | Shared marketing buttons and product colors are coherent; release state and freshness conventions differ across surfaces. |
| 5 | Error prevention | 2 | Installer permits copying before prerequisite assets exist; proposed plans look ready to choose. |
| 6 | Recognition rather than recall | 2 | Mobile plan comparison becomes a long memory task; component and metric selections require typing identifiers. |
| 7 | Flexibility and efficiency | 3 | Direct copying, optional Data disclosure, and keyboard-aware product tabs; day histograms create excessive repeated link stops. |
| 8 | Aesthetic and minimalist design | 3 | Restrained copy, strong hierarchy, and attractive product scenes; sparse sparklines read as fragments and the concept dominates product proof. |
| 9 | Error recovery | 2 | Support bridge has plain retry guidance; floating component errors are event-only, and the homepage iframe has no contextual recovery. |
| 10 | Help and documentation | 2 | Docs links exist, but module-hosting prerequisites live outside the Install handoff. |
| | Total | 25/40 | Acceptable: strong visual foundation, meaningful task/trust gaps. |

## What works

1. The orange, ink, paper, and wordmark combination has conviction without decorative clutter. Product pages retain clear action hierarchy and do not bury capability lists in verbose cards.
2. Pricing is much more concrete than a checkbox spreadsheet: four real offers, explicit allowances, product scenes, and a readable calculator. Desktop comparison is strong. The mobile layout does not overflow.
3. The widget has a calm incident title, short status, one clear update link, and sensible optional data disclosure. The support bridge is similarly spare. Text states accompany status colors. The public metric has an accessible data table, and the widget correctly preserves missing-data gaps rather than inventing continuity.

## Priority findings

### [P1] The configurator ends at Copy code before installation prerequisites are satisfied

**Observed:** Install produces a script at `/cstate-widget.mjs`. At the product website this URL renders the site's 404. The asset lives under `/tools/`, alongside its imported status-contract.mjs. The configurator has no asset download or local setup step, only a repository link in its header.

**Boundary:** Root-relative script paths are legitimate in the supported self-hosted package. README lines 9–15 instruct copying the widget, and lines 105–107 explicitly require shipping both modules together. The defect is the website configurator's incomplete handoff/paste-readiness, not that a root URL is intrinsically wrong.

**Impact:** A first-time user can follow the prominent Install/Copy action exactly and get an inert element. The successful sample preview falsely reassures them that setup is done.

**Recommendation:** Make the module package available in the same install flow, include both required files, and let the copied path match that concrete hosting step. Do not silently assume that editing a status URL also installs assets. Keep the UI concise; a real package/download action is more useful than a paragraph.

**Source:** cstate-extra/html-embed/widget-demo.mjs:15–18; widget.html:16; cstate-widget.mjs:2; README.md:9–15,105–107. Website scripts/sync-v7-tools.mjs:3 copies assets into public/tools.

**Screenshots:** a-widget-desktop.png; a-widget-spark-mobile-full.png; a-widget-install-path.png.

**Command:** impeccable onboard, then harden.

### [P1] Available product, concept, and proposed offer share the same action vocabulary

**Observed:** Pricing offers Choose Starter/Team with monthly prices and Companion app access. The answer that hosted cState is in development is in the last collapsed FAQ, after the entire plan grid, product bundle, and calculator. Downloads leads with Get app buttons, followed by the smaller App release links are previews note. The Monitor hero is a polished interactive iPhone concept; its caveat is 11px text after the primary button.

**Impact:** The website lets users form a stronger availability expectation than the destination can fulfill. This is a trust and sequencing problem, not a request to add disclaimers everywhere.

**Recommendation:** Change action labels to match the real next step (preview a setup, explore the app, get source) and move availability into the decision hierarchy itself. Preserve existing prices and allowances. Let ready self-hosted Pages/MonitorBot, source previews, and the phone concept have honest, distinct visual affordances.

**Source:** website pricing.astro:12–14,24,33–39,93–95; start.astro:15–16; download/index.astro:15–20; download/[platform].astro:14–16; monitor.astro:10–12; styles/site.css:14; index.astro:12–13,22.

**Screenshots:** a-pricing-desktop-full.png; a-pricing-mobile-full.png; a-pricing-availability-faq.png; a-download-mobile-full.png; a-monitor-mobile-full.png; a-homepage-mobile-full.png.

**Command:** impeccable clarify, then shape the decision sequence.

### [P1, local preview only] The homepage's default product proof is a 404

**Observed:** The Pages tab embeds /demos/v7/, which displays This page isn't here, including another copy of the marketing header/footer, on desktop and mobile. Direct /demos/v7/index.html works and renders Northstar Status.

**Boundary:** Both public/demos/v7/index.html and dist/demos/v7/index.html exist and were inspected. Thus the observed cause is local Astro directory-index routing, not missing optional fixture generation. package.json exposes build:demo separately from build, and CI does not generate it, but that is not causal for this observed reproduction. No production conclusion was made.

**Impact:** Try it leads to a broken demonstration precisely where cState should earn confidence. The nested marketing 404 makes the page feel unfinished.

**Recommendation:** Serve or link the actual directory index correctly in the supported preview environment and verify embedded route navigation. A missing-demo fallback should stay in the product showcase context rather than show the entire site's 404 inside the frame.

**Source:** website components/V7Explorer.astro:6–8; index.astro:15–17. Supporting boundary: scripts/build-v7-demo.mjs:30–34; package.json:8–12; .github/workflows/check.yml:16–20.

**Screenshots:** a-homepage-desktop-full.png; a-homepage-mobile-full.png; a-demo-explicit-index.png.

**Command:** impeccable harden.

### [P2] The latency sparkline reads as detached marks rather than a useful metric

**Observed:** Enabling api-latency on the operational widget produces two isolated diagonal strokes centered in a wide metric row. There is no endpoint marker or visual time span. The latest 42 ms is readable, but the trend adds uncertainty rather than information.

**Cause:** The demo has only five observations, one null. Splitting at the null is correct. SVG uses a 160×26 viewBox inside width:100%, height:26px, so default aspect preservation centers a small chart within the larger row. There is no point rendering or sparse-data treatment.

**Recommendation:** Keep the gap. Use a realistic run of observations for the ordinary demo and intentionally design sparse/gapped observations: visible end points or a compact dot plot, plus a clear time extent where it earns its space. Do not connect across missing values or add a descriptive paragraph to the card. The public metric's axis/table pattern is a useful foundation, but should not be copied wholesale into the small widget.

**Source:** cstate-extra/html-embed/widget-demo.mjs:6; cstate-widget.mjs:19,79.

**Screenshots:** a-widget-spark-desktop.png; a-widget-spark-mobile-full.png.

**Command:** impeccable shape, then polish.

### [P2] Mobile configuration hides the result below the code block

**Observed:** At 390px, Data settings plus Install/code/copy appear before Preview. In the metric state the preview begins around y=1280, beyond a full additional screen of controls. The widget's visible result is about y=1520. Changing a data option requires scrolling away from the control to discover its effect, then back again.

**Impact:** This is an appearance/data tool, so rapid control-to-result feedback is the core task. Mobile presently imposes a memory bridge.

**Recommendation:** Put the live result before installation on narrow screens and give configuration/preview a concise, persistent way to switch or revisit each other. Let code be the final handoff. Preserve optional Data disclosure.

**Source:** cstate-extra/html-embed/widget.html:9–19; mobile one-column order at line6.

**Screenshot:** a-widget-spark-mobile-full.png.

**Command:** impeccable adapt.

## Additional distinct issues

### [P1, source-only] Floating status can remain authoritative after its feed stops working

The component stores a successful payload and keeps the rendered status. Later HTTP/JSON failures emit cstate:error, while timeout aborts do not even emit that event. There is no visible unavailable or stale state and no last-observed time. This is an ordinary network-failure path, not a hypothetical race. A prior All systems operational card/badge can persist without qualification. Runtime failure injection was not performed in A.

Use a minimal stale/unknown treatment consistent with the public page and support bridge. No elaborate retry system is needed to make freshness legible. Source: cstate-widget.mjs:31–49,60–64. The bridge already clears status and offers a refresh message in private support bridge, public/app.mjs:13–14.

### [P2, source-only] Widget chart spacing depicts sample order rather than time

Each x position is computed from array index; observation timestamps are ignored. The normal demo uses even minute spacing, so this did not visibly fail there. Real missing/jittered intervals would be displayed as evenly spaced observations. Source: cstate-widget.mjs:79. Public metrics already compute timestamp-relative x positions in layouts/partials/metrics/list.html:13–22. Use that temporal principle for the widget.

### [P2, observed] A historical metric is labelled No observation and loses its visible unit

The public status fixture shows a populated historical line and timestamps, but its headline says No observation and footer Waiting for fresh data. Its numeric axis has no visible ms unit because the unit is only rendered beside a fresh current value. This makes the displayed past data feel contradictory and forces readers to infer units. Keep past data, label the latest state accurately, and retain units in the chart/title regardless of freshness. Source: layouts/partials/metrics/list.html:10,27–34. Screenshot: a-public-theme-mobile-full.png (Metrics section). This concerns state presentation, not the fact that the test fixture became stale.

### [P2, observed + source] Keyboard users encounter dozens of identical histogram destinations

The public fixture exposes 60 daily links per histogram, with two displayed series; the Northstar artifact has three series. Each day links to the same component page rather than a date-specific view. Rich labels are good, but 120 or 180 repeated focus stops before later content is excessive. Preserve date inspection while making the chart a compact keyboard interaction or providing one focusable component destination and accessible data. Source: layouts/partials/index/components.html:583–597 and equivalent non-healthy rendering. AX evidence in public theme; screenshot a-public-theme-mobile-full.png establishes context. This is a keyboard-efficiency issue; no screen reader session was run.

### [P2, observed + source] Small widget dismiss target

The widget close control is exactly 24×24px, placed in the upper corner of a floating card; support refresh is approximately 32px. They are named and focusable. This is a touch-usability concern relative to comfortable 44px controls, not a claim that 24px by itself violates WCAG 2.2 target-size AA. Expand the hit area without making the icon visually larger. Source: cstate-widget.mjs:17–18; private support bridge, public/style.css:1. Screenshots: a-widget-spark-mobile-full.png; a-support-widget-mobile-full.png.

### [P2, observed] Mobile pricing loses simultaneous comparison

The four offers become four tall sequential sections. The full mobile page is 6627px; the shared product bundle repeats below them. Team's extra users/pages/monitors/history require remembering Starter from well above. Keep all prices and offer content, but provide a compact mobile comparison/jump mechanism or align the differentiating allowances in a shorter shared structure. This is not a reason to add descriptions to cards or remove actual offer details. Source: website styles/pricing.css:104–112. Screenshot: a-pricing-mobile-full.png.

### [P2, observed] Low-priority operational records intervene before service health

The public page places a full pinned experiment card above component health. In the current realistic incident stack the service list begins below roughly the first 1100 mobile pixels. An anxious visitor has to pass incident prose and the experimental rollout before reaching Website/API status. Preserve the useful active incident, but put operational-record context after the immediate service scan or make its presence compact. Source: layouts/index.html:19–36. Screenshot: a-public-theme-mobile-full.png. Do not add record summaries/descriptions; reducing their prominence is the point.

### [P3, observed + source] Main navigation lacks current-page indication

Header items remain visually identical on Monitor, Embeddings and Pricing, while the footer does identify the current page. Named hero headings prevent this becoming a major orientation failure. Give the header the same clear current location and aria-current. Source: website layouts/Base.astro:31–38; styles/site.css:3. Screenshots: a-monitor-desktop-full.png; a-embeddings-desktop-full.png.

### [P2, observed + source] The configurator cannot validate the source or ordinary failure states

Status page accepts a URL, but the preview uses a fixed Acme payload and a manual four-state selector; it never applies src to the preview widget or fetches that source. No explicit sample label appears in the tool, and no unavailable/unknown/stale state can be previewed. Technical users may infer Acme is sample content, but a successful preview should not look like proof that their feed, CORS, or metric IDs work. Make the sample boundary explicit through the control/state design, or provide a real source check when that is the product's intended task. Source: widget-demo.mjs:4–13,15; widget.html:10,17–18. Screenshot: a-widget-spark-mobile-full.png.

### [P3, product framing] Footer illustration and copied artifact have different expressive power

Embeddings prominently lets the visitor switch a colored status footer between states; Copy link HTML returns only a generic System status anchor. The button label is accurate and the page calls the footer an illustration, so this is not a false implementation claim. It remains a weak product demonstration: the configurable floating component is the real deliverable, but the largest scene is the less capable static link. Prefer showing the actual component family in the hero, or let the static-link interaction recede. Source: EmbedStudio.astro:8–10; embeddings.astro:8. Screenshot: a-embeddings-copy-state.png.

## Cognitive load

- Strong grouping: four desktop offers; three homepage product tabs; three embedding states; advanced Data disclosure. Six capability rows are content, not six simultaneous actions, so they are not automatically a cognitive-load failure.
- Main failures: mobile controls-to-preview memory bridge; mobile plan comparison; installation prerequisites split between the configurator and README; current availability split between hero/action and low-priority FAQ/notes.
- Decisions above four visible choices: widget Position has six choices in one native menu, an acceptable bounded spatial choice; expanded Data exposes five settings; phone overview has six controls plus four tab destinations. The phone remains visually organized, but it competes with website Try it and makes the concept more prominent than the ready static product.
- Jargon: Metric IDs, Record types, and pinned operational records are appropriate to advanced configuration but currently require recall of source identifiers. A source-backed list/picker would help more than more copy.
- No horizontal overflow was observed at 390px in any captured surface. Long pages are not by themselves a defect; the specific comparison and feedback tasks above are what suffer.

## Persona red flags

**Jordan, first-timer:** Enters a status URL and sees a healthy-looking Acme sample without knowing whether the feed was checked. Copies installation code before acquiring the two modules. Chooses a priced hosted plan and only then discovers development status. On Try it, sees a nested 404 locally.

**Sam, keyboard/low-vision user:** Daily histograms create 120 repeated links in the current public fixture. Widget dismissal has a 24px target. The widget sparkline is aria-hidden and exposes only the latest number; the public chart's accessible data table is a stronger pattern. Header current location is not announced. These are manual/source findings, not a completed assistive-technology test.

**Casey, distracted mobile user:** Scrolls away from settings to see the result after the Install block. Must remember Starter when reaching Team and Business. Large concept imagery consumes screen space before the working status demo. The underlying layouts remain fluid and the primary CTAs are generally comfortable to tap.

## Emotional journey

The opening feeling is confident and calm: strong type, generous paper, purposeful orange, crisp controls. The phone interaction is a pleasant peak and actually responds. The valley comes at commitment: a preview-only app, development-only hosted offer, incomplete installation, or local 404 interrupts that confidence. During an incident, data gaps and freshness should reduce uncertainty; currently the floating chart fragments and silent feed failure can increase it. The end should be a usable configured status surface or an honest preview destination, not another attractive artifact that needs explanation.

## Suggested discussion prompts for the parent

1. Should the website primarily sell the ready static status product, or the future machine-monitoring app? The first mobile screens currently answer the latter.
2. What artifact should a visitor possess immediately after Copy code: hosted widget modules, a self-hosting package, or merely a proposed markup configuration?
3. When data stops arriving, what may cState still confidently say to an end user?

Questions skipped in this sub-agent: parent will synthesize both independent assessments and ask the user once.

## Run notes

Own tab closed and CDP cleared. No browser-wide viewport/visibility setting changed. Servers left running. No detector or sibling findings accessed. No fixes or polish loops performed. Evidence and notes retained only under /tmp/cstate-design-audit-20261030/a-*. Two Playwright actions initially mismatched AX button semantics (checkbox-like AX state and summary text containing a plus); fresh DOM snapshots resolved them. No finding is based on those tool mismatches. No production, store-delivery, provider, or remote Git claim is made.

Relevant memory used only to preserve the established static-first product boundary and existing preference for concrete pricing offers with reduced secondary text. Current source/browser evidence above was independently checked. Citation registry: MEMORY.md:278–283; prior rollout id 01a17302-a4cc-7b83-b8c1-a3bd1e57b105.
