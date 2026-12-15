# cState v7 completion plan — no external accounts required

Created: 2026-10-29. Status: **implemented and locally verified**.

## Scope and finish line

Implement the remaining useful Instatus comparison gaps through research and local source changes. No operator credentials, third-party API calls, purchased services, customer messages, cloud provisioning, Apple account changes, marketplace submissions, or releases are needed to execute this plan.

“No APIs” means no calls to external account APIs. Existing local MonitorBot endpoints, local HTTP/SMTP test servers, public documentation, downloaded export fixtures, and simulated provider requests are permitted development tools. Provider adapters can be implemented against documented contracts without connecting a real account. Their live compatibility remains unverified.

The repositories use **Hugo templates, Node.js, Astro, and Swift**, rather than Blade. Hugo remains a fully static product. All persistence, credentials, subscriber delivery, remote workers, and operator authentication belong to optional services outside its generated output.

Preserve the existing dirty v7 work and user-owned `research/`. Do not change master, v6.0.2, cstate/example, published tags/releases, or tickets. The native apps and the website live in separate repositories; future implementation there should use development branches without changing default branches. No commits, pushes, deployments, notifications, or service installation are included in this planning task.

Completion has three separate meanings:

- **Locally complete:** real code works through local end-to-end flows; it is not a decorative form or a recipe presented as an adapter.
- **Contract tested:** a provider transport/parser works against documented examples and local fixture servers. A real account has not been connected.
- **Externally validated:** installed provider app, actual delivery, real geographic region, signed device, or published install has been checked. These results are outside this plan and must never be inferred from local tests.

## Source baseline

The following already exists and should be extended rather than rebuilt:

| Project | Existing work to keep | Main files to extend |
| --- | --- | --- |
| `cstate` | Both skins; incidents and eight operational record types; Atom/RSS/JSON; report web component; optional imported components | `layouts/partials/`, `layouts/index.json`, `static/cstate-status-tool.mjs`, `test/fixtures/v7-index.json`, `scripts/`, `exampleSite/config.yml` |
| `cstate-extra/monitorbot` | Eight probe types; seven monitor importers; write API; publication providers; persistent state/outbox; heartbeats; basic on-call; dashboard; setup CLI | `api/`, `monitoring/`, `monitors/`, `imports/`, `integrations/`, `response/`, `dashboard/`, `setup/`, `bin/monitorbot.mjs` |
| `cstate-extra/html-embed` | Floating card/compact/badge, configuration preview, lifecycle tests | `cstate-widget.mjs`, `widget-demo.mjs`, `widget.html`, `test/` |
| `cstate-extra/cstate-cli` | Headless JSON authoring, record templates, local Hugo commands | `lib/commands/`, `lib/recordTypes.js`, `lib/templates/`, `test/` |
| Private support bridge repository | Private Intercom Canvas and Crisp/Chatwoot/Zendesk bridge | Existing bridge entry point, provider examples, README, HTTP tests |
| Native Mac and iOS apps (separate private repositories) | Existing independent apps, AI-session/operator workflows, widgets, private-iCloud transport | Existing app sources and tests; add a separate MonitorBot connection module |
| Product website (separate private repository) | Product pages, download/setup pages, interactive concepts, pricing source | Monitor, download and embeddings pages; existing shared components |

Current source gaps were checked directly: subscription buttons lack submit handlers; private metrics retain only time/success/latency; monitor edit/delete routes are absent; on-call restrictions are rejected; native app READMEs explicitly say they are not MonitorBot clients. The prior completed expansion is recorded in root `plans.md`; this document describes additional work.

## Priority and dependencies

| Order | Work package | What can be completed without an account | Depends on |
| --- | --- | --- | --- |
| P0 | Development/install truth | Reproducible local setup, version manifest, honest links and capability definitions | Existing source |
| P1 | Customer subscriptions | Subscription service, working forms, preferences, import/export, local delivery | P0 |
| P2 | Public metrics | Static charts/data plus optional collector implementations | P0 |
| P3 | Complete monitor/operator controls | Editing, deletion, response diagnostics, usable incident/record workflows | P0; P2 for public metrics |
| P4 | On-call and incident coordination | Calendar/restrictions/repeats, assignments, maintenance notifications | P1, P3 |
| P5 | Remaining integrations | Native parsers where documented, Slack app source, inbound mail, workflow bundles | P1, P3, P4 as applicable |
| P6 | Migration and dependencies | History/subscriber export imports; upstream status components | P1, P2, P3 |
| P7 | Teams and private access | Named roles/local accounts, protected serving recipes, audience builds | P3 |
| P8 | Remote probe workers | Worker/coordinator code and local multi-process verification | P2, P3 |
| P9 | Native and mobile workflows | Actual MonitorBot clients, responsive operator UI, installable web app | P3, P4, P7 |
| P10 | Agent workflows and presentation | Headless examples, record authoring, embed/support improvements, accurate website | Relevant completed packages |
| P11 | Release preparation | Packages, CI definitions, local acceptance evidence and release notes | All selected packages |

P0–P4 are the first useful completion milestone. P5–P11 follow in this order; individual independent tasks within a package may be reordered. The plan does not require a new database platform, message broker, hosted account system, or native rewrite of MonitorBot.

## P0 — Make the development build reproducible

- [x] Capture branch/status/path baselines across the seven project areas; preserve all current edits and record which capabilities are already implemented.
- [x] Add a small checked compatibility manifest for theme contract, CLI, MonitorBot, and embed versions. Keep backwards-compatible v7 JSON changes additive.
- [x] Reconcile development setup instructions: source checkout versus published artifact, correct entry points, supported Node/Hugo versions, config paths, and dry-run behavior. Do not redirect users to an old npm package for new features.
- [x] Define optional capability configuration: subscriptions, public metrics, private operator features, remote workers. No backend configuration means no inactive signup controls.
- [x] Provide one local demo command with temporary state, fixtures, captured notifications, and a copied example site. No persistent service registration or real probe targets.

Acceptance: a fresh temporary checkout/package can start the demo without credentials; existing static-only builds and all existing record types still work. Documentation distinguishes a prepared artifact from an available release.

P0 verification (2026-10-30): eight-repo baseline and preservation snapshots saved; compatibility verifier passes; `npm run demo` starts an actual temporary Hugo/API/SMTP capture stack with no credentials. Source/readme setup uses the checkout and optional capability configuration. Native/site/support main checkouts remain unchanged on their default refs; development branches are separate.

## P1 — Replace subscription placeholders with working subscriptions

Files: both skin summary partials and a shared subscription component in `cstate`; new subscriber module and tests in MonitorBot; reuse `api/store.js`, `api/server.js`, `response/delivery.js`, and the existing durable event/outbox path.

- [x] Add private subscriber records: channel, destination, confirmation state, selected components, incident/maintenance/record preferences, and unsubscribe state. Subscriber addresses and tokens never enter Hugo data, Git history, feeds, logs, or embeds.
- [x] Implement email signup/confirmation, preference changes and unsubscribe. Use expiring single-use management links, existing request bounds/rate controls, and a local SMTP capture service for acceptance tests. An unconfirmed address receives no incident broadcasts.
- [x] Separate customer subscriptions from mandatory on-call paging. Unsubscribing from public updates must not silently alter an operator's rotation.
- [x] Add administrator-managed webhook/chat subscriptions using the existing configured destination model. Do not expose anonymous arbitrary-URL webhook registration as a first implementation.
- [x] Implement browser push source using locally generated VAPID keys, a service worker, permission handling, and fake push transport tests. Actual browser push delivery remains external validation.
- [x] Add optional SMS delivery source using a documented transport and fixtures; keep credentials and per-message charges entirely operator controlled. No plan gating or mandatory paid transport.
- [x] Implement event selection and durable delivery for incident create/update/resolve, maintenance notices, and explicitly selected v7 records. Preserve outage/operational-record distinctions.
- [x] Build concise forms for email and preferences. Show successful submission only after persistence succeeds. Without a backend, retain usable RSS/Atom/API links and configured external subscription links.
- [x] Add subscriber search, CSV import/export, suppression/unsubscribe handling, and local delivery preview. Imported addresses do not trigger confirmation mail or campaigns merely because a file was imported.

Acceptance: submit from each skin → receive confirmation in local SMTP capture → confirm → publish a local incident → receive exactly the intended update → change component preference → unsubscribe → receive no further updates, including after restart. Test real request handlers, stored state and delivery output. Verify component-filtered maintenance and opt-in records separately.

P1 verification (2026-10-30): MonitorBot 53/53 tests pass, including six new suites for actual loopback SMTP/HTTP confirmation, filtering, preferences, unsubscribe/restart, suppression/import/export, retry/rollback, push expiry and SMS/signed-webhook contracts. Both-skin builds with backend on/off and subdirectory assets/JSON/JS pass. Actual modern browser signup/confirmation/component-save/unsubscribe succeeds; desktop/390px screenshots show no horizontal overflow. Browser push/provider delivery remains contract-tested, without a real provider/device. Evidence: `/tmp/cstate-completion-20261029/`.

## P2 — Publish real metrics on static pages

Files: new metric schema/fixtures and shared metric partials in `cstate`; `monitoring/metrics.js`, `api/components.js`, the existing publication allowlist, and new collectors in MonitorBot.

- [x] Define a versioned public metric document: id/title/unit, timestamps, numeric values or explicit gaps, source interval, freshness, public visibility and aggregation. Never turn missing samples into 100% availability or zero latency.
- [x] Support manual JSON metrics in the Hugo site's data directory and CSV metrics in assets (Hugo 0.158 rejects raw CSV arrays under data). This path must work with no MonitorBot and no browser request to a live service.
- [x] Add accessible static SVG charts with a readable summary/table fallback, unit labels, useful ranges, light/dark themes and both skins. Load chart interaction only when a metric exists.
- [x] Add optional MonitorBot exports of selected uptime/latency aggregates into fixed allowlisted site-data paths. Publish through the existing local/Git/FTP providers; keep detailed/private samples separate.
- [x] Implement optional read-only collectors for Prometheus `query_range`, Pingdom performance, Datadog v2 timeseries and New Relic NRQL/NerdGraph. Research each exact response shape before coding; inject transport so local HTTP fixtures exercise requests, pagination, units and errors without vendor calls.
- [x] Add collector configuration, explicit query/publication selection, retention, freshness and historical-file backfill. Publish approved series only; no arbitrary private query results on the public page.
- [x] Add public metric JSON output and compatible widget access for selected series. Preserve the existing incident API contract.

Acceptance: hand-authored metric file renders on a serverless static build; local probe data survives restart and produces the same public chart; each collector passes documented success/empty/error fixtures. Demonstrate unknown periods and stale data honestly. Provider accounts remain unconnected.

P2 verification (2026-10-30): five new MonitorBot metric suites pass, including real loopback requests for all four collectors, explicit polling/window behavior, role checks and duration-weighted/gap aggregates. Both-skin Hugo builds pass for JSON/CSV, default-off visibility, zero/null, UTC ordering/manual precedence, accessible SVG/data tables and numeric marker coordinates. Actual local monitor runs → private samples → fixed data publication → static page/JSON were exercised; desktop/390px chart screenshots inspected. Embed selection tests pass. Raw CSV uses assets/metrics.csv because Hugo's automatic data loader rejects CSV arrays under data. Provider accounts remain unconnected.

## P3 — Finish monitor management and operator authoring

Files: MonitorBot `api/runtime.js`, `api/server.js`, `api/openapi.json`, `monitoring/catalog.js`, `monitors/`, `dashboard/`, and CLI controls; existing theme record/report components.

- [x] Add edit, clone, archive/delete and restore/export operations with validated fields and documented behavior for active incidents, heartbeat secrets and retained historical samples. Keep pause and enable/disable semantics distinct.
- [x] Complete monitor-specific forms: method/auth/headers/body/assertions for HTTP/API; schedule/grace/runtime for heartbeat; protocol fields for TCP/UDP/DNS/Ping/SSL. Keep imported monitors paused until enabled deliberately.
- [x] Record failure reason, HTTP status, selected redacted headers and opt-in bounded response excerpts. Request credentials and response secrets must not be logged or publicly exported. Diagnostic retention is configurable and private.
- [x] Add per-check history, latest failure details, latency/availability ranges and clear unknown/stale states to the dashboard. Reuse the P2 aggregation model.
- [x] Add actual incident and operational-record list/create/update/resolve controls through the existing RecordService. Support all v7 fields and record kinds rather than a second reduced incident format.
- [x] Provide component inventory controls, preview-before-publication and a local dry-run/result display. Keep API errors visible and preserve entered form values.
- [x] Extend OpenAPI, `control.js`, and executable curl examples alongside each new route. Preserve scoped authorization, revision checks and idempotent mutations already in the code.

Acceptance: create/edit/test/pause/archive a monitor and inspect a failure; publish/update/resolve an incident and create an experiment/agent report from the dashboard into a temporary site; build Hugo and verify the generated records. Test invalid edits and restarts, not just form markup.

P3 verification (2026-10-30): MonitorBot 62/62 passes. Actual browser flows edited/cloned/archived/restored monitors, inspected real HTTP 503 details, previewed/published/edited/resolved an incident, created an experiment, synchronized components and imported suppressed/pending subscribers into the copied demo site. Desktop and 390px screenshots inspected; mobile width equals scroll width. Record preview is verified side-effect-free; monitor definitions preserve masked credentials and archived samples across restart. OpenAPI, control CLI and curl documentation updated. Legacy probe-generated records retain their separate publisher ownership.

## P4 — Make on-call and incident response usable day to day

Files: MonitorBot `response/oncall.js`, `response/delivery.js`, `dashboard/`, new coordination helpers, existing record/publication modules; shared maintenance UI in `cstate`.

- [x] Add timezone-aware daily/weekly schedule restrictions, rotation periods, exclusions, override editing and a live calendar preview. Test daylight-saving changes and actual coverage gaps.
- [x] Add finite repeat escalation policies and time/component/severity/content routing. Preserve acknowledgement/recovery cancellation and current persistent retry behavior.
- [x] Add personal upcoming shifts, cover-request/accept flows, shift reminders and calendar export. Reuse existing event times; do not duplicate an incompatible schedule model.
- [x] Add private incident lead/responders, acknowledgement, short action items with assignee/due/status, and a response timeline. Publish only explicitly chosen public updates.
- [x] Connect existing CLI postmortem templates to resolved incidents and the operator view. Existing record formats remain valid.
- [x] Implement scheduled maintenance reminders and optional start/end transitions in MonitorBot. Static-only users retain manual/build-driven maintenance. Extend existing per-event ICS download with a static maintenance calendar feed where useful.
- [x] Test public subscriber notifications separately from operator pages: reminder before maintenance, start/update/end, long-running incidents and escalation cancellation.

Acceptance: accelerated local clock demonstrates restricted shifts, cover, an uncovered interval, repeat escalation, acknowledgement, maintenance reminders and resolution without duplicates after restart. Calendar outputs validate and show the expected timezone boundaries. No real recipient is contacted.

P4 verification (2026-10-30): MonitorBot 68/68 passes, with spring/fall timezone windows (including missing/repeated hours), calendar rotations, overnight weekdays, exclusions/overrides, time/content routes, bounded repeats and acknowledgement cancellation. Private assignments/tasks/timeline and resolved-incident postmortem drafts persist. Scheduled maintenance reminders/start/end and actual probe publication thresholds reach the subscriber path without duplicate restart events. Both-skin static maintenance calendars/JSON, UTF-8 escaping/folding, subdirectory links and outage exclusion pass. Actual dashboard schedule preview/save/personal filter, task completion, private notes and postmortem downloads succeed; desktop/390px screenshots inspected. Email and push in the drill use loopback capture only.

## P5 — Turn useful integration recipes into source

Files: MonitorBot `integrations/alerts.js`, new provider parsers and mail/Slack modules, `response/delivery.js`, integration fixtures/docs; provider examples in the private support bridge.

- [x] Prioritize documented raw-event adapters for Updown, HetrixTools, Better Stack, UptimeRobot, Checkly, New Relic, Pingdom, Site24x7, StatusCake, Dynatrace and Jira. For each, record the official sample, stable outage-cycle identifier, recovery mapping, authentication method and fixture version before marking it supported.
- [x] Retain existing Alertmanager/Grafana/PagerDuty/Google Cloud/Datadog receivers. Add missing documented event cases only when they map cleanly to existing incident semantics.
- [x] Where the vendor supports a reliable custom JSON template, ship a tested ready-to-copy template rather than adding a redundant parser. Distinguish raw native input from transformed generic input in the integration matrix.
- [x] Build Slack slash-command/interactivity source and an app manifest: create/update/resolve, acknowledge, lead/responders, action items and maintenance. Validate Slack signatures and configured workspace/user permissions; exercise local signed requests and mock responses. Installing the Slack app and calling its real API are outside local acceptance.
- [x] Implement email-to-incident through an administrator-configured local mail pipe or `.eml`/stdin intake. Parse MIME using a maintained library, map a trusted local transport to a fixed source/component, and thread updates with message identifiers. A claimed `From` header alone must not authorize publication. No public SMTP server or mailbox account is required.
- [x] Provide executable Jira automation examples and Zapier webhook workflows with local round-trip fixtures. Prepare app manifests/source bundles where public schemas permit; do not describe them as installed or marketplace approved.
- [x] Complete outbound customer transport formatting using P1, including SMS. Add X posting transport source only after verifying the current public contract; otherwise retain an explicit external-workflow recipe. No paid API access is exercised.
- [x] Improve support-bridge install bundles, configurable public component/record selection and theme behavior for existing Intercom/Crisp/Chatwoot/Zendesk targets. No customer/conversation permissions are needed for status display.
- [x] Keep Freshping as export migration. Keep Runscope unresolved unless current primary documentation and usable payload samples can actually be verified. Neither gets a fabricated native-support badge.

Acceptance: each claimed adapter receives a local failure, duplicate, update and recovery and produces the expected private/public record lifecycle. Slack/mail exercise actual handlers. Every matrix entry names one of: implemented/local-tested, provider-validation pending, template/recipe, or unresolved.

P5 checkpoint (2026-10-30): ten additional alert raw/template contracts, signed Slack queue/commands/interactivity, trusted MIME intake, X request transport and support install bundles are implemented. MonitorBot 86/86 passes; provider fixtures each cover failure/duplicate/update/recovery/restart. Slack/mail use actual HTTP handlers and injected reply/provider transports. All source docs distinguish raw input, custom template, relay, unresolved and provider-validation limits. Support public selection/theme rendering follows the shared-contract UI work in P10; That final support selection/theme item is now complete and verified under P10.

## P6 — Migrate data and display upstream dependencies

- [x] Extend the existing import preview/apply pipeline with explicit canonical incident-history, sample-history and subscriber CSV/JSON formats. Preserve original times/timezones, resolutions and component identities.
- [x] Add provider-specific historical/export mappings only for verified export formats. Preview unsupported fields and conflicts; require an explicit apply operation and never silently send notifications or enable monitors during migration.
- [x] Support a cState site/export round trip so users can move between installations without a live provider API.
- [x] Add optional upstream-component data with source name/link, status, observed time and freshness. Render it separately from the operator's own systems; it must not change their aggregate status or uptime.
- [x] Support manual/local upstream snapshots first, then documented public status JSON/RSS/Atom adapters in MonitorBot using local feed fixtures. Do not scrape arbitrary websites or fabricate a universal provider catalog.
- [x] Add the existing Suggest-a-service pattern to unsupported imports/upstream sources, linking to the relevant repository issue form.

Acceptance: import a multi-year history plus unsubscribed subscribers into a temporary site, rebuild, export and compare retained semantics. Upstream outages/staleness render correctly without creating own-system downtime. No external fetch is necessary for the fixture flow.

P6 verification (2026-10-30): canonical history/sample/subscriber JSON and CSV, documented Statuspage history, real cState site export and multi-year round trips pass. Original dates/resolutions/components, unknown resolution times, zero/gaps, pause/suppression and zero-event imports are verified through restart. Actual browser preview/apply and upstream snapshot publication succeed. Four upstream formats use real loopback requests; both-skin/default-off/manual precedence/stale Unknown/no-own-outage builds pass. Desktop/390px screenshots inspected. Fresh Hugo output contains both imported detail routes; Hugo 0.158 warm-watch omitted one newly created route, recorded as a preview limitation. P6 has no provider account dependency.

## P7 — Add optional team access and honest private-page support

- [x] Extend existing principals/scopes with named owners, responders/editors and viewers; audit mutations with the responsible principal. Enforce roles in handlers and services rather than only hiding buttons.
- [x] Add an optional local dashboard sign-in with CLI-provisioned users, revocation and a maintained session/password implementation. Account creation/recovery can happen locally without a mail provider. Retain scoped bearer access for scripts and agents.
- [x] Provide an optional identity-proxy/OIDC adapter and local identity fixture tests if it can reuse an established implementation. Production SSO remains unconfigured; do not hand-write a SAML stack.
- [x] Ship tested reverse-proxy recipes to protect an entire generated site, including JSON, feeds, SVGs, metrics, assets and alternate routes. A browser password prompt or hidden HTML is not access control.
- [x] Add audience-specific build configuration producing separate filtered output trees. Filter components, incidents, operational records, search/feeds/JSON/metrics consistently before generation. Access enforcement still belongs to the host/proxy.

Acceptance: local users see only permitted operator actions; a local protected-serving fixture denies anonymous access to every output format; separate audience builds contain none of the other audience's records or metric data. No production identity provider is connected. Hosting/deployment is a separate result.

P7 verification (2026-10-30): four auth suites pass for actual local sign-in/roles/revocation/replay/service denials, offline CLI provisioning and trusted identity assertions. MonitorBot 96 pass plus the Caddy test separately passes with the official 2.11.7 temporary binary (default suite skips when absent). CLI 16/16 includes real Hugo audience trees and canary absence across every output. Actual owner/viewer browser navigation and desktop/390px captures pass. OIDC deployment remains unconfigured.

## P8 — Add self-hosted remote probe workers

- [x] Define a narrow worker result contract: worker id, configured monitor id, sample timestamp, result and permitted diagnostics. Reuse existing credentials/configuration patterns; worker credentials cannot publish arbitrary records.
- [x] Implement coordinator assignment and a small worker entry point using the existing Node probe modules. Start with selectable workers and round-robin execution; do not introduce speculative consensus/quorum machinery.
- [x] Add worker freshness/offline state and location labels. Missing workers mean unknown observations, not synthetic success or outages caused solely by a coordinator disconnect.
- [x] Preserve single-machine operation as the default. Document how an operator would later deploy workers on existing machines/VPSs.

Acceptance: two local worker processes run assigned checks, report distinct samples, restart and disconnect correctly, and produce expected metrics/incident decisions. This verifies software behavior; it proves neither geographic coverage nor availability of a hosted probe fleet.

P8 verification (2026-10-30): two actual Node worker processes probe a local HTTP target and centrally publish/recover records. Assignment isolation, round-robin, replay, prepared-result restart, expiry/offline Unknown and no local duplicate probes pass. MonitorBot 98 pass/one optional Caddy skip; 16 targeted auth/API/worker tests pass after rate-bucket and idle-poll adjustments. Actual dashboard worker locations/health and desktop/390px captures pass; live local recovery is recorded. No remote hosts or geographic regions were provisioned.

## P9 — Connect the existing apps and finish mobile response

Files: add separate MonitorBot client/models in the native Mac and iOS apps; extend their existing operator screens without replacing the current CloudKit, session, widgets, energy or helper features. Extend the MonitorBot web dashboard independently.

- [x] Add saved MonitorBot connections with typed responses and explicit read/write/control capabilities. Keep credentials in platform secure storage, not URLs, CloudKit records or public page data.
- [x] Show monitor health/history, active incidents, pages and upcoming shifts. Support acknowledge/resolve, manual incident updates, monitor controls and cover actions within granted permissions.
- [x] Allow public static page connections to remain read-only and credential-free. Do not force a MonitorBot account for existing static pages or existing AI-session workflows.
- [x] Add fixture-backed navigation, failures/expired-credential states and links to relevant records. Reuse existing widget/deep-link structures only where they fit actual app behavior.
- [x] Improve responsive dashboard touch/keyboard behavior and add an installable web-app manifest/service-worker shell. Never cache private API bodies or a stale mutation for later silent execution.
- [x] Use local foreground updates and simulated notification payloads to test response navigation. Real iOS background push requires Apple setup and is not claimed complete by a simulator test; existing CloudKit pairing is a distinct feature.

Acceptance: iOS Simulator and local Mac builds connect to a fixture/local MonitorBot server and complete read/acknowledge/update flows; verify the existing app workflows still work. If the available Xcode toolchain cannot build, record that limit rather than claiming native acceptance. No certificates, profiles, device registration, TestFlight or App Store work is required.

P9 source verification (2026-10-30): typed MonitorBot clients, Keychain connections, capability-based native screens/actions and static read-only connections are implemented in both apps. The iOS simulator app/widgets/share extension and universal Mac app/helpers build; a compiled Swift client completes actual local read/control/incident/page/cover flows, with independent coordinator-state checks, static credential isolation and fake Keychain lifecycle. The installable dashboard shell excludes private APIs/mutations from caching; source test and actual desktop/390px dashboard pass. Native screen interaction remains unverified: computer-use could not open Simulator or the Mac app. Real background push/signing/account setup remains external.

## P10 — Finish the v7 workflow across agents, embeds and the website

- [x] Extend the existing report web component and CLI JSON workflow to prepare all supported operational record kinds, including experiment/eval/agent-run records, using shared validation/fixtures. Keep copy/download/Git-editor review usable without API credentials.
- [x] Add checked agent/CI examples for draft generation, JSON validation, preview, explicit publication and resolution. No model API or automatic arbitrary command execution is needed.
- [x] Extend widget configuration with selected components, maintenance/upstream state and optional approved metrics/records once their contracts exist. Preserve healthy-hidden defaults, accessibility, dismiss/poll behavior and existing dot/dialog embeds.
- [x] Improve the private support panel using the same public contract; expose no MonitorBot token and request no customer data for display.
- [x] Update the website setup/download/monitor/embed pages to reflect completed source capabilities and actual available artifacts. Preserve its pricing source and existing plan boundaries; do not invent hosted availability or a checkout.
- [x] Follow the user's design workflow for every visual change: open current page, capture the relevant section, identify the design problem, edit, then inspect desktop/mobile screenshots. Use compact controls, tables, timelines and charts; add no descriptions to cards.

Acceptance: an offline agent-style JSON input becomes a correctly rendered v7 record; a static-only user can prepare/download it without MonitorBot. Widgets/support panels show only explicitly public data. Website links and wording agree with local source versus published availability.

P10 verification (2026-10-30): all-nine-kind browser/CLI builders pass shared valid/invalid fixtures; actual eval preparation targets content/evals and remains offline until explicit Git review/publication. The agent example previews, publishes and resolves against the local daemon in P11. Embed 3/3 and support 4/4 share selected public components/records/maintenance/upstreams/metrics, zero/gaps/staleness and configured labels. Actual desktop/390px authoring, widget/support and website screenshots were inspected. Website check/tests/build pass; pricing source and published links are preserved. Classic signup/SMTP confirmation/component preference/unsubscribe also pass; its bounded, scrollable phone dialog is verified at width 390 with no overflow. P5's final support selection/theme item is complete.

## P11 — Prepare distribution and complete local acceptance

- [x] Update OpenAPI, public schema/fixtures, docs, setup examples and changelogs with each implemented package. Every new config key has a working example and default.
- [x] Prepare npm source packages, container contexts, archive/checksum scripts, Homebrew formula and Windows/macOS/Linux service definitions. Add CI checks for clean installs and missing runtime files. Do not publish packages, change tags, run a remote release workflow or install a daemon.
- [x] Re-run existing meaningful theme/CLI/MonitorBot/embed/support checks plus targeted regressions. Test supported Node/Hugo versions using the declared compatibility matrix.
- [x] Add one local end-to-end acceptance harness: initialize → import paused monitor → enable/run against local target → fail → create public incident → page local rotation → notify confirmed local subscriber → acknowledge → recover/resolve → build static metrics/feeds/widget output.
- [x] Add restart checks at the persistence boundaries that already matter: subscribers/delivery queue, monitor edits/history, schedules/pages and imported state. Do not expand into hypothetical distributed failure engineering.
- [x] Validate generated JSON/XML/Atom/calendar data, public/private data separation, subdirectory URLs, both skins and existing v7 record compatibility. Run native builds and container smoke tests only if available; missing tooling is an explicit evidence limit.
- [x] Save screenshots, local test logs, package contents and a final integration matrix. Review final diffs against the starting dirty state so existing user work is preserved.

Acceptance: locally complete capabilities have executable proof; provider adapters have named contract fixtures; external installation/delivery/distribution gaps remain listed. Preparing #344's artifacts does not by itself prove public install readiness, and preparing #198's backend does not mean a configured production backend exists.

P11 verification (2026-10-30): MonitorBot 99 pass on Node 20.20.2/22.23.4 plus a separately passing real Caddy denial test; CLI 17, embed 3, support 4; website check (zero errors/warnings, one existing deprecation hint), 3 tests and build pass on its supported Node 22. OpenAPI validates with Swagger Parser 13.1.0; all eight monitor config examples are valid and paused. Hugo 0.158/0.167 regressions and both-skin API/output validation pass (37 JSON, 36 XML/SVG/Atom, one calendar and 89–90 inline scripts per base build). The actual daemon/SMTP/on-call/restart/agent/static-build drill passes. All four actual npm tarballs install/start; the corrected container COPY graph also starts, but Docker runtime is unavailable. A fresh theme source archive builds and passes record/API/JSON/XML/calendar/JS checks; five source/npm archives, SHA256SUMS and provenance are prepared locally. Native builds and client flows are verified; native UI remains unavailable. Every starting file remains, all eight HEADs are unchanged, user research and website pricing source retain their hashes; whitespace checks pass. Final evidence and prepared artifacts: `/tmp/cstate-completion-20261029/`. No commits, pushes, publication, ticket mutations or service registration occurred.

## Deliberately external results

These cannot be achieved by source edits/research alone and are not prerequisites for local implementation:

| Result | Local work this plan still delivers | External requirement left unclaimed |
| --- | --- | --- |
| Customer email/SMS/phone/push delivery | Service, transports, consent/preferences, capture/fake-transport tests | Working provider/network setup, actual recipients/devices, delivery verification |
| Vendor imports/metrics/alert integration in production | Parsers/collectors, request contracts, fixtures and setup bundle | Real credentials/account payloads and account-side configuration |
| Installed Slack/support/Zapier/Jira apps | Handlers, manifests or recipes and local request tests | Workspace installation, scopes, app approval/marketplace listing |
| Global monitoring | Remote-worker source and local multi-process tests | Machines and connectivity in real geographic locations |
| Enterprise SSO/private hosting | Local roles, optional identity adapter, audience builds and proxy recipes | Production identity/hosting configuration and access verification |
| iOS push, device pairing and app distribution | Client source, simulator/local builds and fixture flows | Apple identifiers/profiles/signing, entitlements and real-device/store checks |
| Public v7 release and easy installs | Validated local packages/workflows/docs | Explicit publication, remote CI and public artifact/install verification |
| Fully hosted Instatus-style SaaS | Reusable self-hosted feature source | Hosting, tenancy/operations, billing, support and delivery infrastructure |

MonitorBot stays Node.js unless a new measured bottleneck warrants a separate decision. No paid infrastructure, custom SAML implementation, hosted control plane or native-runtime rewrite is hidden inside this plan.

## Research references

Local implementation evidence: root `plans.md` and `documentation.md`; MonitorBot `docs/monitoring-v7.md` and `docs/integrations-v7.md`; native repository READMEs and the workspace product-boundary document. Recheck live provider specifications when implementing the relevant adapter; a public sample is not proof of account-specific compatibility.

Primary comparison sources checked on 2026-10-29:

- [Instatus subscribers](https://instatus.com/help/status-page/subscribers): customer channels and subscriber administration.
- [Instatus metrics](https://instatus.com/help/status-page/metrics): named public metrics and supported metric sources.
- [Instatus monitoring](https://instatus.com/help/monitoring): monitoring diagnostics and selectable geographic round-robin probes.
- [Instatus on-call](https://instatus.com/help/incident-response/on-call): calendar/restrictions, escalation repeats and routing.
- [Instatus Slack incident response](https://instatus.com/help/incident-response/slack): incident authoring, responders, action items and maintenance.
- [Instatus private pages](https://instatus.com/help/status-page/private-page): optional authenticated page access.
- [Instatus third-party components](https://instatus.com/help/status-page/third-party-components): dependency state independent of own-system uptime/status.
- [Slack request verification](https://docs.slack.dev/authentication/verifying-requests-from-slack/): signed inbound app requests.
- Remaining provider contracts and caveats are linked individually in MonitorBot's existing integration matrix, including Freshping migration, Teams Workflows and unresolved Runscope support.
