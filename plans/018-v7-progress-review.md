# v7 progress and correctness review — 2026-10-31

Follow-up: the ten behavioral findings were addressed locally in [019 — fixes and verification](019-v7-progress-fixes.md). This document retains the original review snapshot and its evidence boundaries.

Review only. No implementation, commits, publication, issue changes or service installation. Existing dirty and untracked v7 work is preserved; v6.0.2 was outside the review. The findings below describe the current working files, not just their committed ancestors.

Baseline commits: theme `3973c95`, MonitorBot `41586ff`, Mac `f8e51d8`, iOS `da64cc4`, website `a9818e7`. These repositories contain later local work. The coordinator opened the cited source to vet the reviewers' findings.

## Where the suite stands

The implementation now spans static API 2.1 and all nine authoring kinds, Atom/RSS, reporting, widgets, calendars, optional subscriptions/metrics/upstreams, MonitorBot controls/imports/integrations/on-call/team access/workers, and native Monitoring/AI/Devices workspaces. Static pages remain independent of MonitorBot. The Mac and iOS Monitoring client/view/editor sources currently match; the website's four vendored widget files match html-embed.

Current checks are healthy, but the cross-feature defects below prevent calling the whole suite finished. Earlier local completion reports establish the paths they exercised, not these additional workflows or production acceptance.

## Prioritized findings

All ten behavioral findings have HIGH confidence. “Reproduced” means a focused local fixture, not a provider installation or native screen test. S/M are approximate implementation sizes; risk describes the proposed fix, not the bug's impact.

| # | Priority | Finding | Category | Effort | Fix risk | Main evidence |
|---|---|---|---|---|---|---|
| 1 | P1 | Native dry-run submission discards the incident draft | Correctness / UX | S | Low | [Editor:230](../../cstate-macos/Sources/CState/MonitorBotIncidentEditor.swift#L230) |
| 2 | P1 | Public uptime counts an unobserved remote interval as healthy | Correctness | S | Low | [Public metrics:26](../../cstate-extra/monitorbot/monitoring/public-metrics.js#L26) |
| 3 | P1 | Moving remote monitoring to local checks strands its open incident | Correctness | M | Medium | [Runtime:53](../../cstate-extra/monitorbot/api/runtime.js#L53) |
| 4 | P2 | Native restart silently selects the first connection | Correctness / UX | S | Low | [Model:32](../../cstate-macos/Sources/CState/MonitorBotView.swift#L32) |
| 5 | P2 | Reopening subscriptions loses management state | Correctness / UX | S | Low | [Subscription element:17](../static/cstate-subscribe.mjs#L17) |
| 6 | P2 | Background refresh releases an outstanding mutation's busy state | Correctness | S | Low | [Model:65](../../cstate-macos/Sources/CState/MonitorBotView.swift#L65) |
| 7 | P2 | Old worker results can affect a replacement monitor target | Correctness | M | Medium | [Coordinator:28](../../cstate-extra/monitorbot/workers/coordinator.js#L28) |
| 8 | P2 | Body-only updates do not restore a dismissed outage widget | Correctness / UX | M | Medium | [Dismissal identity:23](../../cstate-extra/html-embed/status-contract.mjs#L23) |
| 9 | P2 | iOS reuses an old notification destination | Correctness / UX | S | Low | [Dashboard:140](../../cstate-ios/Sources/CStateCompanion/CompanionDashboard.swift#L140) |
| 10 | P2 | Incompatible JSON hides the widget while reporting successful loading | Correctness / DX | S | Low | [Widget:69](../../cstate-extra/html-embed/cstate-widget.mjs#L69) |

### 1. Preserve drafts after dry-run submission

- Trigger: compose an incident/update against a dry-run backend and submit.
- Evidence: `cstate-macos/Sources/CState/MonitorBotView.swift:74` returns true even when the response is a dry run; `MonitorBotIncidentEditor.swift:230` dismisses on true. Drafts are sheet-local state at lines 79–97. `monitorbot/api/records.js:119` deliberately does not store dry-run records. The iOS implementation is identical.
- Impact: the operator loses unsaved text although nothing was published. Source execution path confirmed; no fresh native GUI reproduction.
- Fix sketch: distinguish published and dry-run outcomes, keep the draft/editor open for dry runs, and test the dismissal decision for create and update.

### 2. Preserve unknown intervals in public uptime

- Trigger: a frequent remote worker stops reporting for twenty minutes, then reports healthy.
- Evidence: `monitorbot/monitoring/public-metrics.js:26` uses a fixed one-hour gap; private aggregation at `monitoring/metrics.js:23` respects `sample.maxGapMs`, which `api/runtime.js:142` attaches to remote observations.
- Impact/reproduction: private metrics reported `availability: null, observedMs: 0`, while public aggregation emitted twenty one-minute buckets at 100%.
- Fix sketch: use the same sample-specific gap rule in both aggregators and add a comparison regression for a gap shorter than an hour but longer than the worker interval permits.

### 3. Reconcile incident ownership when changing execution location

- Trigger: a remote monitor publishes an outage, its worker IDs are cleared using the documented editor workflow, then a local check succeeds.
- Evidence: `monitorbot/api/runtime.js:53` accepts the change; `workers/coordinator.js:37–39` owns the remote record ID in `workerState.monitors`; local recovery at `utils/incidentManager.js:117–127` instead reads `incident_state.json`. The local runtime does not reconcile those identities. `docs/remote-workers-v7.md:11` documents clearing workers to run locally.
- Impact/reproduction: the accepted healthy local sample leaves the worker-created public record active indefinitely.
- Fix sketch: preserve/reconcile the open incident cycle across the handoff, or explicitly gate the change on reconciliation. Test both remote→local and local→remote transitions, including restart. This spans two persistence models and needs a deliberate ownership decision.

### 4. Restore the selected native connection

- Trigger: save/select B after A, then reconstruct the model by restarting the Mac app or reopening iOS Monitoring.
- Evidence: `MonitorBotView.swift:32` restores `saved.first?.id`; lines 60–61 persist only the connection array; the picker at line 299 changes the selected ID only in memory. Both platforms share this code.
- Impact/reproduction: selecting B followed by reconstructing the model selects A. An operator with staging/production entries returns to a different backend than their last selection.
- Fix sketch: persist the selected ID, validate it against saved entries and fall back only when missing/deleted. Cover picker changes, edits, removal and relaunch.

### 5. Keep subscription management available after closing/reopening

- Trigger: open a management link, close the modal, reopen subscriptions.
- Evidence: `static/cstate-subscribe.mjs:17–18` removes the URL fragment and keeps the token on the element. Modern `summary.html:111–136` replaces modal contents and clones a new element; classic `summary.html:408` also recreates it. Push signup keeps its management token only on that element at `cstate-subscribe.mjs:76`.
- Impact/reproduction: a side-effect-free lifecycle fixture changed from management mode to signup with a null token after recreation. Preferences/unsubscribe controls disappear. No fresh browser reproduction.
- Fix sketch: retain the existing subscriber element and its in-memory state across modal reopening. Cover management links, confirmation and push signup; avoid putting consumed management tokens back into URLs.

### 6. Keep mutation exclusion owned by the mutation

- Trigger: a scheduled thirty-second refresh finishes during a still-pending write.
- Evidence: `MonitorBotView.swift:65` starts a refresh regardless of `busy` and clears the same flag in its defer; lines 73–75 rely on that flag to exclude writes. Lines 278–280 run periodic refresh. Both platforms are affected.
- Impact/reproduction: an in-process URLProtocol fixture held a mutation open, completed a refresh and observed `busy == false`. Controls guarded only by that state can submit overlapping actions.
- Fix sketch: track refresh and mutation activity separately and derive display state; keep write exclusion until that write completes. Preserve the existing connection-generation protections.

### 7. Reject results from superseded worker definitions

- Trigger: a worker pulls an assignment; the operator changes that monitor's target/name before the outstanding report arrives.
- Evidence: `api/runtime.js:39` blocks only local runs. `workers/coordinator.js:21` snapshots the assignment definition, but line 28 checks current membership/enabled state without checking definition identity; line 38 publishes using the current name.
- Impact/reproduction: an assignment for “Old API” was accepted after a target/name change and published “Replacement API check failed” affecting Replacement API. This is an ordinary edit during the documented assignment timeout window, not a speculative security scenario.
- Fix sketch: correlate assignments to probe-definition generations and invalidate outstanding unprepared assignments on relevant edits. Preserve already-prepared publication/replay guarantees; test failed and healthy stale reports plus restart.

### 8. Make ongoing incident updates invalidate dismissal

- Trigger: dismiss an outage card, then publish a body-only progress update with the same title/status/date.
- Evidence: `html-embed/status-contract.mjs:23` uses status/permalink/lastMod/title as the dismissal key; `cstate-widget.mjs:83` hides matching keys. Theme `layouts/index.json:65` emits `.Lastmod`; default `exampleSite/config.yml:112` disables Git info and authored records need not set explicit `lastmod`. `html-embed/README.md:19` promises that new updates reappear.
- Impact/reproduction: two isolated Hugo builds changed the detail body from investigation to mitigation, while the root feed's lastMod and dismissal identity remained identical. Previously dismissed visitors miss the update.
- Fix sketch: provide a content revision/hash in summaries and use it in dismissal identity, or maintain explicit lastmod consistently through every supported authoring path. Add a default-config body-only update regression.

### 9. Consume iOS notification routing once

- Trigger: open an incident notification, close Monitoring, then open it normally or switch connections.
- Evidence: `cstate-ios/Sources/CStateCompanion/CompanionDashboard.swift:112,140–142` retains and reuses the last notification ID; shared `MonitorBotView.swift:276` reapplies initialRecordID for every selected-connection change.
- Impact: the old incident reopens; a connection switch can apply the old ID against an unrelated backend. Source execution path confirmed; no fresh rendered iOS test.
- Fix sketch: consume/clear the pending destination once per presentation and preserve connection context. Cover ordinary reopening and switching after a notification.

### 10. Treat incompatible widget feeds as an error

- Trigger: configure an HTTP-200 JSON endpoint without the root status contract, such as `/issues/index.json`.
- Evidence: `html-embed/cstate-widget.mjs:69–70` accepts the JSON and emits `cstate:load`; line 83 hides a null selection; `widget-demo.mjs:23` says “Feed loaded.” The support bridge already rejects an invalid selection.
- Impact/reproduction: the Node element stub returned hidden=true, no feed error and a successful-load event. An invalid refresh also replaces the previous usable payload.
- Fix sketch: validate the status contract before replacing last-good data; use the existing unavailable/error path and test initially invalid and valid→invalid feeds.

## Test and documentation gaps

- **Native mutation coverage (M, low fix risk, high confidence):** `Tests/MonitorBot/ViewModelAcceptance.swift:9–12` checks static reads/failure retention. `NavigationAcceptance.swift:31` requires a configuration argument to exercise model mutations, but `run.sh:19` supplies none. Add isolated injected-transport/defaults tests for findings 1, 4, 6 and 9 to the ordinary command, alongside the feature-specific regressions above.
- **Stale workspace overview (S, low risk, high confidence):** `../cstate-workspace.md:17` says the native forks are not MonitorBot clients. That now contradicts the actual clients and native READMEs. Reconcile it when these fixes land; do not remove the remaining signed-pairing caveat.
- Native compilation still emits existing `onChange` and Keychain-API deprecation warnings; no compile failures were observed in the focused acceptance tests. Website type checking emits one `execCommand` deprecation hint. These are lower priority than the workflow defects.

## Checks performed in this review

Evidence logs: `/tmp/cstate-progress-review-20261031/` (temporary local files).

| Check | Current result |
|---|---|
| MonitorBot `npm test` | 101 passed, 0 failed, 1 Caddy-dependent skip |
| cstate-cli `npm test` | 17 passed |
| html-embed `npm test` | 5 passed |
| Private support bridge `npm test` | 4 passed |
| cstate-web pricing `npm test` | 3 passed |
| cstate-web `astro check`, copied source | 0 errors, 0 warnings, 1 deprecation hint |
| Hugo 0.158.0, copied example site, modern + classic, subdirectory baseURL | Both built; each passed API contract and JSON/XML/calendar/inline-JS validation |
| Theme record-section checks, bug regressions, v7 features/Atom, reporting, release-tag policy, optional subscriptions/metrics/maintenance/upstreams, all-nine-kind authoring | Passed |
| Compatibility verifier against actual sibling manifests | Passed |
| Mac ViewModel, IncidentDraft, MenuSummary and Navigation acceptance executables | Four compiled and passed; no Keychain acceptance invoked; Navigation's optional HTTP-mutation branch was not invoked |
| Focused new reproductions | Worker handoff, stale assignment, public uptime gap; native busy/selection; widget invalid-feed/dismissal and subscription recreation reproduced locally |

JavaScript suites used the installed Node 26.8.1; the Node 20/22 CI matrix was not rerun. Native acceptance compilations used the installed SDK. No full signed app build, current iOS render or physical gesture/VoiceOver pass was performed. The current in-app browser inspection failed because its tab API was unavailable, so this report makes no new visual sign-off. Prior screenshots remain prior evidence.

No provider delivery/installation, Docker runtime, independent worker region, signed helper/pairing/APNs/store acceptance, package publication, remote CI or live deployment was verified. No external dependency vulnerability or performance benchmark audit was performed. The existing integration docs correctly leave account-specific delivery and hosted/global-service claims unverified.

## Considered and rejected

- The initial isolated theme run lacked the research-note fixture because the review copy command excluded every directory named research. Narrowing the exclusion to the repository-root research directory restored the fixture and all checks passed; this was a review harness error, not a product bug.
- Previous history-before-limit, normalized active defaults and label override reports were not re-reported as new defects; their repairs remain present.
- Deliberately configured private monitoring targets, preserving public incidents on archive, default-off optional services and unpublished development sources were not classified as vulnerabilities or regressions.
- Mac CI's unpinned SDK selection is a validation concern, not a proven current build failure. No runner failure was established here.

## Recommended sequence and direction

1. Fix findings 1–5 with targeted regressions. The worker handoff needs explicit incident-ownership behavior rather than an incidental state reset.
2. Fix mutation exclusion and assignment freshness, preserving publication/replay semantics; then fix widget revision and iOS destination lifecycle.
3. Add these state-transition regressions to normal workspace checks. Current happy-path/contract coverage is substantial; these failures demonstrate the missing boundaries.

For product direction, consolidate a single static/operator/native capability map and setup path using the current READMEs and compatibility manifest; it reduces confusion over which app owns which actions, at the cost of maintaining one cross-repo entry point. After the correctness pass, use a bounded signed Mac/iOS pilot for connection switching, drafting, pairing and notification entry; it yields release evidence but requires real provisioning/devices rather than more source-only features. No new integration breadth or speculative infrastructure is needed to address this review.

These are review findings and fix sketches, not newly approved implementation plans.
