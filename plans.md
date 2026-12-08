## Current execution — v7 design repairs, 2026-10-30

The user authorized fixing all findings in plans/007-v7-design-audit.md. Execute plans/008-v7-design-repairs.md without milestone approval stops. Preserve existing source, research, release boundaries and the static-first contract. The dated completed implementation below is historical; no previous feature is removed by this repair pass.

- [x] R1: widget/chart/freshness/install/configurator/support (F05–06, F12–16).
- [x] R2: theme freshness, keyboard, contrast, metrics and hierarchy (F01–04, F22–26, F33).
- [x] R3: MonitorBot operator priorities, errors, mobile navigation/forms/freshness (F07–08, F17–21).
- [x] R4: website actions, demo routes, mobile pricing and current navigation (F09–10, F27, F34).
- [x] R5: native error/loading/history/Markdown/time/draft behavior (F11, F28–32).
- [x] R6: regression suites, desktop/mobile proof, changelogs/runbooks, preservation review and results.

## Local completion — implemented 2026-10-30

Implemented `plans/006-v7-local-completion.md` (P0–P11) locally. [Results and remaining external validation](plans/006-v7-local-results.md). This is the current authorized scope; earlier dated expansion/publication sections are historical. Preserve the starting dirty v7 source, user-owned research, native app features and the static-only Hugo mode. No external account API calls, customer notifications, pushes, tickets, release/tag/default-ref changes, Apple registration or persistent service installation. Use real local services and documented provider fixtures; keep actual provider/signing/distribution proof separate. Continue without milestone approval prompts.

Execution checklist:

- [x] P0: baseline, compatibility/capabilities, reproducible local demo and setup truth.
- [x] P1: customer subscriptions, preferences/import/export, local delivery and both-skin UI.
- [x] P2: public static metrics, publication and fixture-tested collectors.
- [x] P3: monitor lifecycle/diagnostics and record/operator controls.
- [x] P4: on-call restrictions/calendar/repeats, coordination and maintenance.
- [x] P5: researched integration adapters, Slack/mail source and workflow bundles.
- [x] P6: history/subscriber migration and isolated upstream dependencies.
- [x] P7: local roles/sign-in, protected-serving recipes and audience builds.
- [x] P8: optional remote workers and local multi-process proof.
- [x] P9: native MonitorBot clients and mobile operator workflows.
- [x] P10: agents/CLI/report/embed/support and accurate product pages.
- [x] P11: local packages, final acceptance, documentation and preservation.

Evidence: `/tmp/cstate-completion-20261029/`; baseline captures eight repository heads/statuses, source hashes, patches and existing-edit snapshots. Existing branch work remains in place; clean main checkouts use a separate `v7-local-completion` development branch.

Verification: meaningful package tests, Node/Hugo compatibility matrices, actual loopback HTTP/SMTP/protocol flows, generated JSON/XML/ICS, desktop/mobile browser screenshots, native builds when tooling permits, and final source-preservation comparison. Reuse the current store/publisher/outboxes; no speculative distributed/security machinery. The detailed phase acceptance criteria in plan 006 are authoritative.

# cState v7 ecosystem reliability implementation plan

Checkpoint 2026-10-30: P0/P1 source is implemented. MonitorBot 53/53, both-skin configured/static subscription builds, compatibility manifest and actual browser signup/confirm/preferences/unsubscribe pass. See MonitorBot `docs/subscriptions-v7.md` and `/tmp/cstate-completion-20261029/`. P2 is now implemented with static SVG/tables/JSON, selected probe aggregation, four local-contract collectors and opt-in polling. Five metric suites, both-skin CSV/JSON builds and actual local probe-to-Hugo publication pass. P3 is verified: 62/62 MonitorBot tests, actual dashboard authoring/lifecycle and desktop/mobile failure-history proof. P4 is verified: 68/68 tests, timezone calendars/repeats, private coordination, maintenance and probe-to-subscriber publication. P5 integration source is verified (86/86, support selection/theme remains paired with P10). P6 migration/upstreams is verified (91/91 before the final restart regression, plus targeted restart proof, both skins and actual dashboard/publication). P7 is verified (roles/sessions/proxy fixture, separate Hugo audience builds and actual Caddy protection). P8 is verified (two real local workers, recovery/restart/unknown, worker isolation and dashboard proof). P9 source and both native builds/client acceptance are verified; native screen interaction is unavailable through computer use and is recorded separately. P10 is verified: shared all-kind authoring, agent publication example, selected public widgets/support, accurate source website and desktop/mobile proof. P11 is verified: actual daemon/subscriber/on-call/restart/agent drill, supported Node/Hugo matrices, clean npm/runtime and source archives/checksums, API/config docs, native build/client proof and preservation review. Actual container runtime, native screen interaction and external provider/distribution results remain unverified.

## Active expansion — 2026-10-29

Scope: the full current user request, not a limited compatibility patch. Existing research/ is user work. Theme and the three companion repositories start on v7; companion trees are clean. Do not remove previous work, mutate stable releases/master/example, or publish v7. The private support integration repository is explicitly authorized.

Architecture: keep the public Hugo site static. MonitorBot owns probes, imported monitor definitions, private time-series samples, heartbeats, on-call state and notification credentials. Reuse the existing write API, state store and publication path. Import preview never enables checks or copies provider account API tokens; target request authentication in private exports is retained; applying an import writes explicit config for review. No SaaS account, paid plan gate, or forced hosted backend is required. Provider-specific voice/email/push delivery needs operator credentials. The node runtime is retained pending measurements; cross-platform setup and bounded probe concurrency address actual setup/performance needs.

- [x] M1 Research: inspect current code/reference UI, preserve baseline hashes, document Instatus contracts plus all seven importer formats and integration feasibility for every named service.
- [x] M2 Probes: HTTP/API methods, auth/headers/body/query and status/body/JSON/header/time assertions; real UDP request/reply; Cron/Heartbeat start/success/fail/deadline/grace; retain Ping/TCP/DNS/SSL compatibility. Private results/uptime and per-monitor intervals; tests with real loopback HTTP/TCP/UDP/DNS and deterministic heartbeats.
- [x] M3 Imports: seven provider adapters with paginated API/export parsing, previews, warnings for unsupported types, stable ids, no silent lossy activation, CLI and an import screen, Suggest a service link to cstate/monitorbot. Fixture and integration tests.
- [x] M4 Response: schedules/rotations/overrides/cover requests, routing and escalations, page acknowledge/resolve, required email/push paging, optional phone, shift changes/reminders, cover/rotation events, gap alerts and long-running incident thresholds. Persistent notification retry and usable operator API/UI/CLI; deterministic tests.
- [x] M5 API/curl: incident create/update/resolve plus component synchronization and uptime/metrics reads, OpenAPI and executable curl recipes. Preserve revision/idempotency semantics; test HTTP server behavior and actual static output.
- [x] M6 Delivery/integrations: working email/push/chat/webhook delivery adapters, inbound monitoring event mapping and research into the four external metrics contracts; full feasibility matrix for Checkly, Datadog, New Relic, PagerDuty, Pingdom, Prometheus, Freshping, Grafana, Better Stack, HetrixTools, Runscope, Site24x7, StatusCake, UptimeRobot, Updown, Email/Webhook/API, Google Cloud, Dynatrace, X, Slack, Intercom, Teams, Discord, Google Chat, Zendesk, Zapier, Jira and four metrics sources. Explicitly distinguish implemented adapters from recipes/research.
- [x] M7 Setup: cross-platform CLI init/start/service commands, Homebrew installation path, Windows/macOS/Linux instructions and performance evidence/native-runtime decision. Do not install a persistent service on this user's machine during tests.
- [x] M8 Embed: new floating card/compact widget, footer badge/custom integration, positions/light-dark-system, hide healthy by default, incident severity priority, opt-in v7 records, polling/dismissal and host-friendly accessible rendering. Local preview/configurator, desktop/mobile screenshots, browser and fixture checks.
- [x] M9 Support bridge: research Crisp/Intercom/Zendesk alternatives; build and test the chosen bridge, create a private GitHub repo and verify visibility/content. No marketplace publication or real customer notifications.
- [x] M10 Final: all repo checks, API/monitor/import/on-call/browser acceptance flows, preserve work, update changelog/runbooks and audit every explicit requirement. Keep tests vs live delivery vs published availability separate.

Verification commands: existing theme Hugo/verifiers, MonitorBot npm test plus new real-service and HTTP API suites, CLI npm test, embed npm test and browser checks. Record exact commands and evidence as milestones land. Use local fixture provider servers rather than real customer accounts. Screenshots before/after visual edits at desktop/mobile. No speculative robustness additions beyond existing architecture.

Acceptance flow: initialize MonitorBot in a temporary directory, preview/apply each provider export, run HTTP/API/TCP/UDP/DNS probes, send curl heartbeat start/success/fail, observe missed job recovery and published incident; create a rotation and page, acknowledge/escalate/cover with delivered test notifications; call curl record/component/uptime routes; embed a simulated outage and operational record in a host page at both widths; verify private bridge repo.

Decisions/evidence:
- 2026-10-29: MonitorBot full suite 41/41 passes after new probes/imports/on-call/dashboard/setup/component tests; later integration changes require another full run. Real loopback protocols and initialized daemon run locally. Notification providers use injected contracts, never real recipients.
- Floating widget passed 13 in-browser lifecycle/rendering assertions plus Node fixture tests. Desktop/mobile widget, import and on-call screenshots are under /tmp/cstate-expansion-20261029/.
- Private cstate/support-integrations repository created with Private badge verified. Bridge HTTP/signature tests pass; support panel desktop/mobile screenshots inspected. Provider app installation remains operator setup.
- Integration research is in monitorbot/docs/integrations-v7.md, covering every requested name. Native Alertmanager/Grafana/PagerDuty/Google Cloud/templated Datadog/generic receivers are tested; other vendors are recipes or explicit gaps. External metrics collectors and inbound mail were investigated, not implemented, matching the user's investigation request.
- Setup CLI was exercised through a real initialized daemon; a 1-second check runs despite a 30-second default. Windows task XML validates against Microsoft's official XSD. Homebrew formula syntax passes; platform service registration and a remote brew install are unverified. Node 20/22 full suites passed before final scheduling/notification refinements and are repeated below.
- Private support bridge main ac0243b is pushed; GitHub Node 20/22 checks both passed, Private badge and source read back through the in-app browser. No marketplace app was created.
- Network benchmark: 20 loopback HTTP checks with 25 ms delay each took 582 ms wall / 60 ms CPU / 86 MiB RSS on Node 26/macOS ARM64. Retain Node. No compiler/native rewrite or background service installation was attempted.
- Docker daemon is unavailable. Its purpose-built start command did not bring it up and was stopped. The Docker COPY graph was reproduced locally and reached the API-disabled guard, proving module inclusion; no new image/runtime proof is claimed. Existing container CI now includes imports and copies all new modules.
- Final verification: MonitorBot Markdown verifier + 47/47 tests pass on the host and Node 20/22, no skips. CLI 15/15 and embed contract/selection checks pass. Real curl create/resolve/components/heartbeat/uptime writes into a temporary Hugo site pass. Generic control CLI pages/resolve pass. Theme record/JSON/bugfix/reporting/Atom verifiers pass; generated output has 37 valid JSON, 32 valid XML/Atom and 90 parseable inline scripts.
- In-app browser: actual import/apply, heartbeat creation and page acknowledgement verified. Widget acceptance fixture 13/13 passes; 390px widget/dashboard and 300px support sidebar screenshots inspected with tab-specific emulation. Overrides cleared. Impeccable detector reports no mechanical findings on new UI targets.
- Preservation: v7 branches retained, no tracked source deletions, whitespace checks pass, CLI source unchanged, pre-existing untracked research/ preserved. Theme/MonitorBot/embed changes remain local and uncommitted. Only the explicitly requested private support repository was pushed; stable/default/example/releases/tickets untouched.
- Evidence index: /tmp/cstate-expansion-20261029/acceptance.md. Remaining external verification (real provider accounts/delivery, Homebrew/native Windows/Linux registration and Docker runtime) is recorded as unverified, without blocking the implemented local development deliverable.
- Baseline: theme has untracked research/ only; monitorbot HEAD 41586ff, embed 39cd7cf; no existing companion changes. Old apiMonitor.js is disconnected and imports a missing config.js; replace it with the real HTTP assertion probe.
- Reference docs: https://instatus.com/help/monitoring/types, /monitoring/api, /monitoring/tcp-udp, /api, /incident-response/on-call, /integrations. Attached widget image is the visual reference; do not reproduce its verbose explanatory cards.


## Completed v7-r1 publication — 2026-10-17

Commit and push all current v7 work in cstate, monitorbot, cstate-cli, and html-embed. Run remote CI against each exact pushed head and repair failures. Publish cState `v7-r1` as a GitHub prerelease; do not promote v7 to production. Do not modify master, v6.0.2, cstate/example, or tickets. Use plain Git for commits/pushes and preserve remote commits without force-pushing. Earlier local-only constraints are historical.

- [x] Prepare source version `7.0.0-r1`, exact `v7-r1` tag handling, notes, and prerelease-only container aliases.
- [x] Commit and push the complete current v7 state in all four repositories after preservation/whitespace checks.
- [x] Inspect remote CI for every pushed head; fix and push any failures until required jobs pass.
- [x] Publish/verify the prerelease, versioned images/downloadable artifacts, clean local/remote parity, and unchanged stable/default refs.

Acceptance: four clean v7 worktrees match remote heads; exact-head Actions runs succeed; `v7-r1` exists as published `prerelease: true`; stable/latest remains 6.0.2; container tags cannot alter `7`, `7.0`, or `latest`; no ticket messages or labels change. Baseline refs/backups and publication proof live in `/tmp/cstate-v7-r1-20261017/`.


Publication result: all four source heads passed remote CI; `v7-r1` is published as a prerelease with four verified public assets. The release workflow passed. The organization disables public GHCR visibility, so install instructions use the public image archives; registry versions remain private and no organization policy was changed. Stable/default refs and latest 6.0.2 are unchanged. Final proof is retained in `/tmp/cstate-v7-r1-20261017/`.

## Completed stabilization goal — 2026-10-16

Fix every finding in the attached goal across the theme, MonitorBot, CLI, and embed. Preserve all pre-existing v7 edits; do not modify master, 6.0.2, or cstate/example. Do not push, publish, run publishing workflows, or reply to tickets. Baselines and backups are in `/tmp/cstate-v7-stabilization-20261016`.

- [x] Escape embedded record titles and add hostile-title coverage in the healthy opt-in flow.
- [x] Prevent CLI create/draft collisions using exclusive writes; keep literal template substitutions.
- [x] Serialize CLI publication/resolution timestamps with offsets; retain resolution time and validate chronology.
- [x] Forward real Hugo arguments and propagate subprocess failures; exercise the actual CLI with a fake Hugo executable.
- [x] Refresh CLI/admin YAML and CLI moment dependencies; install and run the full CLI suite.
- [x] Allocate a unique MonitorBot incident path per outage lifecycle, preserving persisted open paths.
- [x] Isolate monitor state by configured monitor ID; migrate legacy state safely, including duplicate display names.
- [x] Reset below-threshold failure counts on successful checks; publish reliable recoveries.
- [x] Make single-mode execution/publication failures exit nonzero while keeping scheduled monitoring resilient.
- [x] Make known pre-execution busy webhook failures retryable without losing crash/replay protection.
- [x] Emit RFC3339 incident dates across static API endpoints and verify generated data in Chromium and WebKit.
- [x] Keep section-inferred records visible/editable in Decap while excluding index files and mismatched explicit types.
- [x] Respect GitHub prerelease status as well as semver suffixes; prevent stable container aliases on prereleases.
- [x] Update changelog/runbooks, add targeted regressions, test all four repos, both skins and container architectures, and inspect desktop/mobile screenshots.
- [x] Review final diffs against backups, verify no source regressions or lost user work, and record the unpublished release-readiness evidence.

Ownership: MonitorBot executor owns only its repository; CLI executor owns only its repository; embed executor owns only its repository. The parent owns theme/admin/release workflow/changelog/control docs and final cross-repo verification. Workers must preserve others' edits and coordinate through messages. Each starts from the current dirty tree, not an older clean commit.

Verification: theme Hugo 0.158/0.167 and existing verifiers plus new Safari/admin/release-policy regressions; MonitorBot old Markdown verifier, real HTTP/service/Git tests, failure/recovery/migration cases, Node 20/22 and non-root container; CLI full installed suite with actual subprocess/file/zone tests; embed tests and a real browser hostile-title check. External providers stay mocked or local. Remote CI/publication is not part of this local stabilization run.


Completion evidence: both Hugo matrices and generated artifact validation pass; MonitorBot 23/23 and CLI 11/11 pass on the host and Node 20/22; real Chromium/WebKit, actual Decap editor, hostile embed, and both static container architectures pass. The non-root MonitorBot image passes restart/crash recovery. Final source hashes, preservation report, logs, and screenshots are under `/tmp/cstate-v7-stabilization-20261016/`; refreshed static archives are in `/tmp/cstate-v7-artifacts/`. All four branches remain `v7`, with no commits, pushes, remote workflow runs, provider writes, ticket changes, or releases in this stabilization run.

## Current work — containers and optional MonitorBot backend (2026-10-15)

- [x] Package and actually smoke-test amd64/arm64 static-site images; produce downloadable archives/checksums in CI without publishing on pushes/manual runs. Test persistent mounts, removed pages, subdirectory URLs, and failed builds.
- [x] Add a disabled-by-default Node HTTP service with scoped bearer authentication, loopback binding, bounded requests, rate limits, durable idempotency, serialized writes, optimistic revisions, and server-generated content paths.
- [x] Support incident create/update/resolve and all eight v7 operational record types with validated state, severity, pin, affected, and summary. Preserve original publication dates during edits.
- [x] Add authenticated configured-monitor run/pause/resume controls without arbitrary request-supplied probe URLs.
- [x] Add signed generic incoming events and GitHub/GitLab push hooks, replay protection, configured outbound signed events, and direct GitHub/GitLab file publishing alongside Git/local/FTP.
- [x] Add command-line interaction, OpenAPI contract, example configurations, optional sidecar packaging, lifecycle/error handling, and upgrade documentation.
- [x] Verify real HTTP requests, unauthorized/invalid/replayed/concurrent input, provider mocks, durable restart behavior, Hugo-generated output, both containers, and the existing suites. Restore changes into the original MonitorBot worktree without overwriting baseline edits.
- [x] Update changelog/runbook and report verified local results. Leave v7 unpublished and the issues untouched.

Architecture: the API is a separate opt-in MonitorBot process. The public Hugo/NGINX image has no API credentials or write service. A private volume holds automation state; only validated Markdown is sent through the configured publisher. API records are managed in their own namespace so manual content cannot be overwritten. Tokens and destinations come only from operator configuration. Hooks cannot choose network targets, content paths, credentials, or executable commands.

Risk controls: preserve a baseline copy of the dirty MonitorBot tree; do development in `/tmp/cstate-monitorbot-v7`, then apply only the changed files after comparing the baseline. Never call real publishing integrations during tests. Container builds and archives stay local or in non-publishing CI; release publication remains gated on a future published v7 release. Tests cover queue recovery after errors, rejected symlinks/path traversal, no secrets in errors, authentication before parsing payloads, and webhook replay across restarts.

This is the execution source of truth. Update checkboxes and the decision log only after the corresponding behavior is implemented and verified.

## Repositories and ownership

- Theme, Decap contract, canonical fixture, release docs: `/Users/mantas/Git/uncwo/cstate`
- CLI record authoring compatibility: `/Users/mantas/Git/uncwo/cstate-extra/cstate-cli`
- MonitorBot publishing/runtime reliability: `/Users/mantas/Git/uncwo/cstate-extra/monitorbot`
- HTML embed record consumption: `/Users/mantas/Git/uncwo/cstate-extra/html-embed`

All four worktrees were dirty at task start. Existing changes are user/concurrent work and must be preserved.

## Verification checklist

- [x] Baseline desktop and mobile screenshots captured before edits
- [x] Hugo example site builds with path and i18n warnings enabled
- [x] Theme record-section verifier passes
- [x] Theme v7 contract verifier passes
- [x] Generated JSON parses, including JSON-encoded record-index title/base URL templates
- [x] RSS and Atom XML validate
- [x] Generated inline JavaScript parses
- [x] cstate-cli tests pass against canonical fixture
- [x] MonitorBot tests pass, including executable deployment and awaited SSL regressions
- [x] html-embed tests pass against canonical fixture and healthy/notice/disrupted cases
- [x] Desktop and mobile after-screenshots inspected; DOM geometry confirms no overflow
- [x] No default Google Fonts request remains in generated HTML
- [x] `changelog.md`, README/PRD, MonitorBot docs, and this runbook match shipped behavior
- [x] Final `git diff --check` passes in every repository

## Milestone 01 — Baseline, plan, and failing coverage [complete]

Scope:

- Preserve dirty worktrees and inspect all existing changes.
- Capture the current homepage at desktop and mobile.
- Add regression assertions for each reviewed theme behavior before fixing it where practical.
- Confirm the canonical v7 fixture can be located by sibling repositories without assuming the current working directory.

Acceptance criteria:

- Four control documents are complete enough for another agent to resume.
- Baseline screenshots exist.
- Tests express uptime duration semantics, pinned notice visibility, scheduled experiment classification, history limits, no remote font, localization, ICS escaping, and JSON serialization.

Verification:

- `hugo --source exampleSite --themesDir ../.. --theme cstate --destination /tmp/cstate-v7-build --cleanDestinationDir --printPathWarnings --printI18nWarnings`
- `CSTATE_BUILD_DIR=/tmp/cstate-v7-build node scripts/verify-record-sections.mjs`
- `CSTATE_BUILD_DIR=/tmp/cstate-v7-build node scripts/verify-v7-contract.mjs`

## Milestone 02 — Truthful theme behavior [complete]

Scope:

- Duration-based availability for the 60-day histogram window.
- Scheduled experiment classification.
- Mode-independent pinned notice with summary.
- Combined-history cap and archive links.
- Safe record JSON and correct ICS escaping.

Key files:

- `layouts/partials/index/components.html`
- `layouts/partials/experiments/for-affected.html`
- `layouts/index.html`
- `layouts/partials/index/records.html`
- `layouts/partials/skins/modern/index/records.html`
- `layouts/partials/skins/modern/index/history.html`
- `layouts/partials/skins/modern/issues/issue.html`
- `layouts/records/list.json`
- `scripts/verify-record-sections.mjs`

Acceptance criteria:

- One minute of downtime does not count as a full unavailable day.
- A future `state: active` experiment is “starting soon” until its date.
- Pinned context appears above components in combined and separate history modes, without changing `summaryStatus`.
- The homepage renders at most the configured history count.
- Calendar output has one layer of quoting and RFC 5545 text escaping.
- Quoted titles produce parseable JSON.

## Milestone 03 — Portable, localized UI [complete]

Scope:

- Remove Google Fonts from the default skin.
- Add i18n keys for record metadata, history controls, empty states, component availability, and calendar UI.
- Update all shipped locale files with safe translations or explicit English fallback translations where native copy is unavailable.
- Keep ordinary record cards compact; summary is only added to the pinned notice.

Acceptance criteria:

- Generated modern pages make no font request outside the site origin.
- A Lithuanian build contains no newly introduced English interface strings covered by the v7 keys.
- Desktop and mobile retain clear incident > pinned notice > components > history hierarchy.

## Milestone 04 — Canonical ecosystem contract [complete]

Scope:

- Expand `test/fixtures/v7-index.json` and its verifier into the canonical compatibility fixture.
- Make CLI, MonitorBot, and embed verifiers consume the fixture through robust path/config resolution.
- Check the Decap record definitions against the same record types and field semantics.
- Add CI workflows or test commands in sibling repositories where absent and in scope.

Acceptance criteria:

- A contract change in the fixture breaks incompatible consumers.
- Record type, kind, state, severity/statusImpact, pin, summary, permalink, affected, and experiment context are asserted.
- Tests work when launched from each repository root.

## Milestone 05 — MonitorBot runtime hardening [complete]

Scope:

- Finish ESM-safe FTP deployment.
- Ensure Git/local deployment creates nested record directories and fails clearly without a path.
- Ensure SSL incident create/resolve work is awaited exactly once.
- Normalize deployment defaults and documentation.
- Prefer executable tests with temporary directories and injected/fake collaborators over source-regex-only checks.

Acceptance criteria:

- FTP modules import in the ESM package.
- Git/local can write the first `content/experiments/...` file.
- SSL monitor promises resolve only after incident actions finish and do not double-report socket failures.
- Missing `LOCAL_CSTATE_PATH` is harmless in test mode and explicit in write modes.

## Milestone 06 — Useful, conservative embed [complete]

Scope:

- Select the highest-priority active record deterministically.
- Keep `summaryStatus: ok` silent by default.
- Add opt-in notice rendering with record title/summary/kind/permalink.
- Preserve disruption/down alert behavior.

Acceptance criteria:

- Healthy pages remain quiet without notice opt-in.
- Opted-in notices use concrete record context and link to the record when available.
- Disrupted/down status remains the dominant alert.
- Fixture-backed tests cover all three paths.

## Milestone 07 — Documentation and release record [complete]

Scope:

- Add a complete v7 bug-fix and behavior-change section to `changelog.md`.
- Update PRD test status and compatibility claims.
- Correct MonitorBot `checkInterval`, `runningMethod`, deployment path, and record-publishing docs.
- Document privacy, history limit, availability calculation, scheduled experiment, pinned notice, embed opt-in, and contract fixture behavior.

Acceptance criteria:

- No checked-in document contradicts the implemented defaults or tests.
- Upgrade notes clearly identify behavior changes.

## Milestone 08 — Browser and final validation [complete]

Scope:

- Rebuild and inspect homepage, pinned notice, history, component availability, and maintenance calendar.
- Capture desktop and mobile after-screenshots.
- Run every repository’s full available test suite and final diff checks.

Acceptance criteria:

- Visual hierarchy is intentional at 1440px and 390px.
- No horizontal overflow, duplicated framing, missing notice context, or misleading metric labels.
- All verification checklist items pass or an external blocker is documented with evidence.

## Risk register

1. Dirty worktrees and concurrent edits
   - Mitigation: inspect status/diffs before every milestone, patch narrowly, never reset or overwrite whole files.
2. Cross-repository filesystem permissions
   - Mitigation: use the user-authorized sibling paths; if sandbox write approval is required, request only the narrow repository operation.
3. “Uptime” precision from incident-only data
   - Mitigation: calculate interval overlap against the observation window and document that availability derives from published incident windows, not active probing.
4. Contract duplication
   - Mitigation: make the theme fixture canonical and require every consumer test to read it.
5. Localization breadth
   - Mitigation: add every key to every locale; do not leave Hugo missing-translation warnings for v7 UI.
6. Embed over-alerting
   - Mitigation: keep healthy-state notices opt-in and status disruptions dominant.

## Acceptance demo

1. Show a future experiment labeled scheduled and a pinned notice with concise context above components.
2. Show duration-based availability and capped combined history on desktop and mobile.
3. Download a valid ICS file and parse quoted record JSON.
4. Run theme, CLI, MonitorBot, and embed fixture-backed checks.
5. Show the changelog and corrected operator documentation.

## Architecture and decisions

- The theme’s `test/fixtures/v7-index.json` is the canonical versioned compatibility payload.
- `summaryStatus` remains incident-only. Record `statusImpact` describes visibility/context and never changes the outage rollup.
- Pinned notices are a separate homepage surface, not verbose history cards.
- Availability is calculated from incident-duration overlap within the displayed window.
- Default pages use system fonts; remote typography is not a hidden dependency.
- Record notices in the embed are opt-in when the status is healthy.

## Decision log

- 2026-07-18: Existing uncommitted edits in all four repositories are preserved as user/concurrent work.
- 2026-07-18: Baseline browser evidence exposed misleading `0% uptime`, an ordinary-history pinned experiment, and weak mobile flow; fixes will address semantics and hierarchy together.
- 2026-07-18: Pinned summaries are limited to the dedicated notice surface; combined history cards remain compact.
- 2026-07-18: A future-dated active fixture now verifies scheduled experiment behavior through generated Hugo output.
- 2026-07-18: Mobile DOM inspection found hidden tooltip overflow; hidden tooltips now leave layout and edge tooltips anchor inward.
- 2026-07-18: All theme and sibling-repository checks pass; XML, inline JavaScript, localization, JSON parsing, responsive geometry, and diff whitespace were validated.

## Current integration verification — 2026-10-15

- Both `linux/amd64` and `linux/arm64` static images passed `scripts/verify-container.mjs`, including failed-build shutdown and removal of stale output. Exported archives were SHA-256 checked and loaded back into Docker. Local deliverables: `/tmp/cstate-v7-artifacts/`.
- Original MonitorBot worktree: existing Markdown/fixture verifier and all 11 API/lifecycle tests pass. The actual Node 20 and Node 22 container runtimes pass the same suite. A real Hugo build accepts every generated v7 record type. Git publishing was exercised against a temporary bare repository, including a failed push/retry and unrelated staged work.
- The MonitorBot image runs as uid 1000, publishes only after explicit opt-in, retains pause/replay state after restart, and recovers after SIGKILL once its 10-second lease expires. `proper-lockfile` is the one added runtime utility, replacing PID-based ownership that breaks in containers. npm reports zero known vulnerabilities after the axios/simple-git updates.
- Theme Hugo build, records/contract verifiers, issue regressions, reporting round trips, 15 Atom feeds, and Chromium history/default/label checks pass. Both Compose profiles parse. OpenAPI JSON and local references validate.
- Existing MonitorBot diff matched the saved baseline before applying changes. Overlapping files were backed up; untouched baseline files match byte-for-byte. Both worktrees remain on v7 with local uncommitted changes; no pushes, releases, or issue mutations occurred.
- Remote master, tag 6.0.2, and example theme pointer were verified at `1f53d60257d32f9ec981846eb55e55de3051de71`; GitHub latest release was 6.0.2, published and stable. These were left unchanged.


## Native/design follow-up — 2026-10-31

The current native brief is cState as the full Mac/iOS client, with MonitorBot as the external CLI/service. Exact branding, compact hierarchy, aligned rows, readable semantic assets, text sizing, visible Dock/menu-bar preferences and a compiled layered Icon Composer asset are implemented locally. Widget/chart and dashboard rechecks are included. Current evidence and remaining proof boundaries: [plans/010-v7-native-and-design-results.md](plans/010-v7-native-and-design-results.md). Preserve existing v7 work and stable v6/release boundaries; do not publish.
