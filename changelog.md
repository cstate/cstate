# Changelog

## v7 — eight skins, unreleased (2026-12-29)

- Six new skins: `signal`, `aspirational`, `geometric`, `editorial`, `porcelain` and `uncascade`. Set one with `params.skin`. `modern` stays the default.
- The new skins share one set of parts, so a site can add its own skin in one CSS file. See "Skins" in documentation.md.
- The six new skins are redrawn: one status line, one row for each service, one short history. They have more space, fewer links and no filters on the first page.
- New options: `params.historyDays` (30, 60, 90 or 365; default 60) and `params.hideHistorySpan`, which removes the choice of days.
- The new skins have a light and dark switch in the footer. `params.appearance` sets the start.
- `params.logoOneColor` draws a logo of one colour in black or white to suit the background. Not in `classic`.
- The footer of each skin shows the cState logo.
- Skins by other people: a skin can be its own repository in `themes/`. `scripts/skin.mjs` makes one and checks one, `skin-starter/` is the start, and `community-skins.json` is the public list.
- `data/skins.yml` is now one file for each skin in `data/skins/`.
- Hugo warns when `params.skin` has an unknown name.
- `modern` shows uptime, lost time and incidents behind the small info icon next to the name, not under each chart.
- `classic` has the v6 layout again, without motion. Uptime and lost time are in the hint behind "(?)". The choice of days is a small list under the services.
- `classic` has its own CSS and scripts, written for Internet Explorer 9 and newer. They were checked with new browser features switched off, not in a real Internet Explorer.
- `modern` shows the names of component groups again. They were hidden, so a closed group could not be opened.
- `modern` shows the site name in the header on a light page. It was white on white with `headerTextColor: white`.
- The history buttons (30, 60, 90 and 365 days) are hidden when no component has a chart.

## v7 — pages that say what is true, unreleased (2026-12-24)

- The headline names what is broken: "API is down. Media Proxy has problems." It names up to two components, then a number. The title and the icon of the browser tab show the state too.
- An open page looks for a newer version each minute and loads it. Scroll and focus stay in place.
- "Last updated" shows the real time when the page was built. It no longer always reads "just now".
- An open incident without news for 24 hours says "No update for 9 days".
- Uptime is rounded down. A component with downtime never shows 100 %.
- Times carry their zone and follow the zone of the visitor. Dates with an offset, such as `+03:00`, no longer give a wrong age.
- Removed the dead Discussions link from the example site.
- An incident can say what works, what does not work, what people can do now, when the next news comes and when the problem began. All of these fields are optional: `works`, `broken`, `workaround`, `nextUpdate`, `impactStart`.
- `impacts` gives each component its own severity, so one post can say that Gateway is down and Website has a small problem.
- A post from a check says "Our checks see a problem since 14:02. Nobody has confirmed it yet." until a person confirms it. The headline is yellow until then. `falseAlarm` posts do not count.
- Planned work shows in a calm box 7 days before (`plannedWorkDays`) and while it goes on.
- The history charts show 30, 60, 90 or 365 days. The red part of a bar is the real part of the day. The time lost stands next to the percentage. Days before the page existed are grey.
- A disruption counts for half of its time. Set `disruptedCountsFor` to another percentage, or to 100 for the old way.
- A service can show its own share of successful requests from `data/requests.json`.
- New files on each page: `/api/v2/summary.json`, `/api/v2/status.json` and `/api/v2/components.json` in the shape that Statuspage readers know, `llms.txt`, and each incident as Markdown (`index.md` beside the page). `disableMachineFiles: true` turns them off.
- The list of vendors can say when your own check saw a problem and when the vendor posted about it (`seenAt`, `postedAt`).
- The feeds have one item for each update, so a chat shows "[Resolved]".

## v7 — Mac device icons and resource warnings, unreleased (2026-11-01)

- Added Phosphor Regular icons to Mac navigation, workspace toolbar and device readouts. Added local disk capacity/available-space sampling alongside CPU, memory and battery.
- Resource percentages/meters show amber at 80% used and red at 95%, with warning text; battery uses 20% and 10% remaining. Adaptive colors, larger text and unavailable readings are covered by offscreen component fixtures and local model tests.

## v7 — MonitorBot icons and disclosure polish, unreleased (2026-11-01)

- Applied the Astro brand's Phosphor Regular icon language to the MonitorBot web console, with navigation/action icons, monitor-detail chevrons and keyboard-operable disclosure chevrons.
- Standardized action pills and 44px targets, improved narrow layouts and made refresh/check ages readable and continuously updated. Added icon-size and interaction guidance to the Astro brand page. Local browser/test evidence is in plans/021-monitorbot-icons-and-disclosures.md.

## v7 — native cState Pro preparation, unreleased (2026-10-31)

- Added monthly StoreKit subscription flows to the separate iOS and Mac App Store clients, with localized pricing, verified status, restore and subscription management. Local configurations cover €9.99 and US$9.99 per month.
- Existing features, static cState and MonitorBot remain available. Paid benefits, cross-app entitlement sharing, live App Store Connect activation and signed sandbox acceptance remain pending.

## v7 — workflow correctness, unreleased (2026-10-31)

- Preserve native incident drafts after dry runs, keep mutation controls busy through background refreshes, restore the selected connection and consume iOS notification destinations once.
- Keep subscription management available after reopening the modal, with management tokens retained only in page memory and scoped to their backend.
- Add stable content revisions to public incident/record JSON so body-only updates restore dismissed widgets; incompatible feeds now report errors while retaining last-known context.
- Keep missing remote observations unknown in public uptime. Block worker/local switches while an incident cycle is open, and reject superseded worker assignments without disrupting prepared publication replay.
- Added regression coverage and normal CI gates for these state transitions.

## v7 — native and chart follow-up, unreleased (2026-10-31)

- Unified Mac action buttons as capsules/circles with 44pt targets and native interactive Liquid Glass on macOS 26. Enlarged Back, standardized Settings/local-tool actions, and retained opaque accessibility/older-system fallbacks.

- Repaired Mac sidebar contrast for enabled/unselected destinations and context-sensitive selected icons/text. Preserved native keyboard/selection semantics, removed blank divider stops, and checked app text scaling plus native contrast appearances.

- Fixed Mac sidebar recovery after resize/collapse with a persistent toolbar control and View-menu/Ctrl-Cmd-S command. Added labelled native Back controls, Cmd-[ and AppKit swipe tracking, plus contextual dismissible action confirmations..

- Reworked the MonitorBot web console with the canonical cState logo, ember actions, light/dark styling and desktop sidebar. Connection entry is separate from operational controls, with token-error recovery and mobile navigation retained. See plans/014-v7-monitorbot-web-console.md.

- Reorganized the Mac menu bar around attention and actions for This Mac, Network, My status and AI. Menu routes share the main window's connection state; on-call status comes from the linked member's shifts, with unknown/stale states kept explicit. Existing power/agent controls remain grouped and available.

- Added native incident search, state tabs, severity/type/component/pinned filters and date sorting. Expanded the shared Mac/iOS composer with component selection, Markdown formatting and preview, summary/pinning/maintenance options and history-preserving updates. Mac captures cover light/dark and Largest text; iOS simulator-SDK build passed.

- Added AI and Devices to the Mac sidebar. This Mac reuses the local Sleep Switch-derived CPU/memory, battery/power and cooling readers; local AI and machine tools work without MonitorBot. Missing helper/hardware values remain unavailable.

- Replaced disconnected public metric strokes with zero-inclusive observation bars, visible scale/time context and explicit missing samples.
- Reworked the native cState monitoring workspace with exact branding, compact Mac chrome, orange selection, shared row alignment, readable semantic colors and app text-size settings. Monitoring remains inside the full menu-bar app; MonitorBot remains the separate CLI/service.
- Rechecked widget feed switching, dashboard density and native client behavior.

## v7 — design and interaction repairs, unreleased (2026-10-30)

- Page-generation timestamps age honestly; keyboard-accessible component disclosures and classic API controls replace click-only paths. Histograms retain every date with one keyboard entry and arrow/Home/End navigation.
- Repaired incident/history/status contrast in light and dark appearances, and aligned metric/upstream modules with forced-light settings. Public metric units, observation age and readable time/scale labels remain visible.
- Service health precedes pinned operational context; record accessibility names state type/state once. Existing records, severity, history, subscriptions and static-only behavior are preserved.
- Completed the accompanying widget/operator/website/native design repair pass.  no release or stable branch was changed.


## v7 — local completion, unreleased source (2026-10-30)

This section supersedes the implementation gaps in the older expansion notes below. No stable release, v7 tag or companion package was published by this work.

- Added optional confirmed customer subscriptions with preferences, private consent/suppression/import/export, durable delivery and working forms in both skins. Provider SMS/push delivery remains contract-tested.
- Added static accessible metrics from JSON/CSV, curated MonitorBot aggregates and four metric collector contracts; missing samples, zeros and stale values retain their meaning. Added maintenance calendar/data and separately displayed upstream dependencies.
- Completed monitor editing/archive/diagnostics, incident/record authoring, timezone-aware on-call/repeats/covers, private response tasks/timeline and scheduled maintenance.
- Added additional alert lifecycles, signed Slack commands, trusted MIME intake, migration/backup, explicit-role local sign-in/audit, trusted proxy recipes, separate audience builds and dedicated remote workers.
- Added independent Keychain-backed MonitorBot clients to the existing iOS/macOS apps and an installable operator web shell. Native builds and local typed-client flows pass; native UI/push/signing remains unverified.
- Extended offline report/CLI authoring to all nine kinds, checked agent preview/publication examples and Git-editor review. Public JSON now includes the normalized record label; modern dark-mode record/report surfaces remain readable.
- Extended floating widgets and private support panels with public component/record/maintenance/upstream/metric selection; shared stale/unknown semantics and configurable themes. Updated the source website and actual widget configurator while preserving published links and pricing.
- Prepared reviewed npm/source archives, checksums, complete container file paths, cross-platform service definitions/Homebrew source recipe and CI/local acceptance checks. Real provider setup, container runtime, native distribution and public installs remain separate proof.

## v7 — unreleased expansion (2026-10-29)

These changes are newer than v7-r1. They are local development work; stable v6.0.2 and the published prerelease are unchanged.

- Added an opt-in MonitorBot dashboard, reviewed monitor imports from Pingdom, UptimeRobot, Better Stack, Uptime Kuma, HetrixTools, Sentry Cron and Oh Dear, and a Suggest a service link. Imported checks stay paused; unsupported types and manual adjustments are reported. Importing definitions does not migrate provider history or notifications.
- Expanded HTTP/API checks with methods, request authentication, headers/body/query and JSON/header/body/status/response-time assertions. Added UDP request/reply and Cron/Heartbeat start/success/fail, grace/deadline/runtime checks, while retaining Ping/TCP/DNS/SSL. Per-monitor intervals and private duration-based uptime/latency history are available through the API.
- Added on-call rotations, overrides and cover requests, monitor routing, escalation, acknowledge/resolve controls, shift/reminder/change/gap notices and long-running incident notifications. Paging always queues email and push; operators may enable phone calls using their own provider. Delivery retries persist across restarts.
- Added SMTP, ntfy and Twilio request adapters plus Slack, Discord, Teams Workflows and Google Chat outbound notifications. Added authenticated Alertmanager, Grafana, PagerDuty, Google Cloud, templated Datadog and generic alert/recovery receivers with distinct outage-cycle records.
- Documented curl incident publication/resolution, uptime, on-call controls and component synchronization. Optional generated component inventory is consumed by the static theme only when enabled. Components without an archive no longer link to a missing history page or show a synthetic histogram.
- Added MonitorBot init/start/doctor/import/service commands, macOS/Linux/Windows service definitions and a Homebrew development formula. Node remains the runtime; native service registration and a published Homebrew tap still need platform verification/distribution.
- Added a floating card/compact widget, footer badge, light/dark/system themes, six positions, polling, update-aware dismissal, a live snippet configurator and opt-in v7 operational records. Healthy pages are quiet by default.
- Created a private support bridge for read-only Crisp/Chatwoot panels, signed Intercom Canvas responses and a Zendesk remote-app recipe. It reads public status JSON without MonitorBot credentials; provider workspace installation is separate.
- Added a source-backed integration matrix covering every requested service. External metrics collectors, inbound mail, Slack incident-editing commands, X posting and some native vendor connectors remain unimplemented and are identified explicitly.

## v7-r1 — prerelease (2026-10-17)

First v7 preview for testing. Includes the modern/classic skins, operational records and feeds, reporting component, container artifacts, optional MonitorBot API/integrations, and the reliability fixes below. Source/API version: `7.0.0-r1`. v6.0.2 remains the stable release.

The exact `v7-r1` release tag publishes only the `7.0.0-r1` and `v7-r1` container tags; it cannot advance stable aliases. Companion tools remain on their v7 branches with independently versioned packages.

### v7 stabilization (2026-10-16)

- Fixed incident API timestamps and maintenance calendar end times to include timezone offsets. Safari now calculates the same incident-history availability as Chromium; legacy frontmatter dates still honor the site's timezone.
- Kept section-inferred operational records visible and editable in Decap without exposing `_index.md` files as records or admitting conflicting explicit record types. Default states are applied when reading; listing content never writes files. YAML, TOML, and JSON frontmatter are supported.
- Escaped titles in healthy opt-in embed notices, kept record text inert, rejected unsafe update links, and constrained long text to mobile viewports. Completed/archived records and future experiments no longer appear as running notices.
- Prevented CLI create/draft commands from overwriting existing files, preserved literal template replacement characters, retained incident resolution times, and wrote timezone-aware dates. Historical incidents and maintenance windows validate start/end chronology.
- Forwarded Hugo arguments through the CLI's build, serve, and dev commands and propagated subprocess failures to the exit code.
- Updated the CLI's YAML/date dependencies and the admin YAML parser to patched versions; added installed-dependency and real Hugo authoring checks.
- Gave every MonitorBot outage cycle a distinct durable path, isolated state by monitor identity, and retained existing open incident paths during unambiguous legacy migration. Ambiguous or conflicting legacy histories stop with an actionable error.
- Reset consecutive failure counters after healthy checks, kept failed publications pending for exact retries, and made single-run execution/publication failures exit nonzero while scheduled monitoring continues reporting failures.
- Fixed busy webhook retries and journaled multi-monitor dispatch progress across restarts. Failed state checkpoints cannot acknowledge an unsaved API write or skip a check that never started.
- Protected stable container aliases from both semantic prerelease tags and GitHub's prerelease flag, and served browser modules with the correct MIME type in the static image. Added Chromium/WebKit, Decap, hostile embed, CLI, lifecycle, persistence-failure, and release-policy regression gates.

### Additional v7 fixes and integrations (2026-10-15)

- Fixed combined-history filters searching only the initial display window; matching entries are now selected from the complete history before applying the page limit.
- Used normalized active defaults in component selectors and experiment counts, with explicit completed/archived states taking precedence over legacy severity hints.
- Preserved configured record labels across cards, details, feeds, and filters while retaining translations for default labels.
- Fixed quoted and escaped text throughout incident, page, system, and homepage JSON APIs (#373); corrected custom-tab URLs (#372).
- Preserved subdirectory hosting in the classic homepage history link (#374).
- Grouped monthly archives by year and month and applied the same calendar-safe age cutoff as yearly archives (#371).
- Added a default compact incident view for affected archives without changing record rendering, including Hugo 0.167 compatibility (#370).
- Kept the existing locale migration, RSS URL fix, Atom feeds, experiments, operational records, and modern skin (#355, #357, #341, #288).
- Added separate, severity-ordered notices and excluded informational announcements from operational status and availability (#283).
- Added a dependency-free reporting web component, Hugo shortcode, example page, Markdown export, and GitHub/GitLab editor handoff (#348).
- Completed amd64/arm64 container packaging with downloadable image archives and SHA-256 checksums in CI, persistent site volumes, and startup/restart/failure checks on both architectures. GHCR publication remains gated on a future published v7 release (#344).
- Added an optional MonitorBot backend with a scoped write/control API, incident create/update/resolve, all eight v7 record types, CLI/JavaScript clients, and an OpenAPI contract (#198).
- Added signed inbound/outbound webhooks, configured-monitor run/pause/resume, GitHub/GitLab repository publishing, and CI monitoring examples. Durable replay keys, publication journaling, revision checks, and a private non-root container keep automation separate from the fully static public site.
- Updated MonitorBot's axios and simple-git dependencies to patched versions and added HTTP, webhook, provider, restart, container, and Hugo round-trip checks. The API remains disabled by default and deployments remain dry-run by default.
- Added generated-output regression checks, reporting round-trip tests, Atom validation, and a Hugo 0.158/0.167 CI matrix.

## v7.0

**v7 is a major product update for cState.** The release keeps the static, Hugo-based architecture that makes cState cheap to host, portable, and easy to own, then expands what a status page can publish around incidents.

**The headline change is operational publishing.** cState can now publish experiments, release notes, roadmap updates, eval reports, agent run reports, decision records, research notes, and changelog entries beside traditional incidents. Incidents still drive outage state. The new records give teams a cleaner way to show what is changing, what is being tested, and what operators should know without turning every update into downtime.

**The default experience feels current again.** The new modern skin refreshes the homepage, components, incident pages, feeds, subscribe surfaces, footers, and record pages. The classic skin remains available for sites that need the older minimal presentation.

**Strategically, v7 moves cState further into the status-page-as-code lane:** static by default, Git-native, readable by humans and tools, and easier to integrate into product surfaces through JSON, RSS, Atom, badges, and embeds.

### Added

- **Skins:** added the new `modern` skin as the default experience for cState sites, while `classic` remains available for sites that want the older minimal look.
- **Operational record types:** added experiments, release notes, changelog entries, roadmap updates, eval reports, agent run reports, decision records, and research notes.
- **Record publishing:** added archetypes, example content, record list/detail templates, JSON output, RSS output, and Atom output for the new record sections.
- **Atom feeds:** added Atom support alongside RSS feeds. cState now generates Atom feeds with the `application/atom+xml` media type and exposes Atom feed links in feed discovery and subscribe UI. Thanks to @ghost for the suggestion in #341.
- **Record semantics:** added explicit support for `recordKind`, `severity`, and `pin`. Records can identify whether they are an `experiment`, `announcement`, `maintenance`, or another operational entry while keeping `severity` as the status-impact marker. JSON still exposes this as `kind`.
- **Experiment notices:** added component and category notices for active or starting-soon experiment records, while leaving the system status unchanged.
- **Pinned record announcements:** added a homepage path for surfacing an experiment, release note, or operational update globally without creating an incident.
- **Per-page feeds:** added RSS and Atom links in the modern footer when a page exposes its own feeds.
- **Release checks:** added a workflow for v7 and `master` that builds the example site with Hugo and verifies generated records, URLs, JSON, and template placeholders.
- **Canonical v7 contract fixture:** added `test/fixtures/v7-index.json` as the shared API 2.1 compatibility payload for the theme, Decap CMS, cstate-cli, MonitorBot, and HTML embed. It covers all eight operational record types and their required fields.
- **Ecosystem checks:** added fixture-backed test workflows to cstate-cli, MonitorBot, and the HTML embed so record-model drift fails in the repository that consumes it.
- **cState website:** redesigned and gave more attention to the cState marketing website. Visit it at https://cstate.app.

### Changed

- **Modern skin:** reworked the default site presentation, including status summary, incidents, components, tabs, footer, issue detail pages, and subscribe UI.
- **Homepage clarity:** gave current status, active incidents, component health, experiment context, and pinned records distinct visual roles.
- **API/index JSON:** expanded output so operational records can be consumed alongside incident and component data. Record JSON now includes `kind`, `severity`, `statusImpact`, and `pin`.
- **Affected-system JSON:** exposed experiment status, visible experiments, running experiment counts, and absolute experiment URLs.
- **Component availability:** the optional 60-day percentage now uses the duration of published `down` incident intervals, merges overlapping outages, and clips them to the observation window. It is incident-history-derived availability, not an active probe or SLA measurement.
- **Component histograms:** components without history now render a stable all-OK view when history JSON is absent.
- **Theme colors:** normalized configured colors before rendering CSS, JavaScript color variables, and status shadows. Short hex values and missing values are handled with safer fallbacks.
- **Pinned records:** separated pinned operational records from incident announcements. A pinned notice now appears above components in combined and separate history modes, includes its concise summary, and remains visible when incident history is disabled. Ordinary history cards stay compact.
- **Experiment timing:** a future-dated experiment is shown as starting soon even if its frontmatter already says `state: active`; it becomes running when its publication date arrives.
- **History limits:** modern combined history now honors `incidentPostsPerPage` and links to the incident and record archives when more entries exist.
- **Record defaults:** omitted state values normalize to `active` for experiments and roadmap entries and `completed` for other operational records; omitted non-incident severity normalizes to `none`.
- **Private-by-default typography:** the modern skin now uses the system font stack and no longer contacts Google Fonts on page load.
- **Localized v7 UI:** record labels and state, history controls, empty states, pinned notices, experiment timing, informational badges, and calendar actions now use Hugo translation keys. English and Lithuanian v7 copy is included; other locales fall back to the site’s configured default language until native strings are contributed.
- **HTML embed notices:** disruption and outage dialogs remain dominant. Healthy record notices are quiet by default and can be enabled with `cStateShowRecordNotices = true`; record-aware dialogs expose the highest-priority active record’s kind, title, summary, and permalink.
- **MonitorBot safety:** MonitorBot now defaults to dry-run mode, accepts `DEPLOYMENT_METHOD`, honors millisecond `CHECK_INTERVAL` values without invalid cron expressions, skips overlapping runs, and requires an explicit local path only when a real local/Git write occurs.
- **README positioning:** updated the product framing around operational publishing from Markdown, humans, and AI agents.
- **Hugo v0.158.0+ compatibility:** updated the example config and templates to replace `languageCode` with `locale`, and replace `.Site.LanguageCode` with `.Site.Language.Locale`.

### Upgrade notes

- **Older Hugo sites:** existing sites that stay on older Hugo versions can keep their old `languageCode` config.
- **Hugo v0.158.0 or later:** update your site config from `languageCode` to `locale` to avoid Hugo deprecation warnings. Upgrading cState at the same time is recommended so the theme templates use Hugo's new language APIs too.
- **MonitorBot:** deployments are now dry-run by default. Set `TESTMODE=false` only after choosing `DEPLOYMENT_METHOD` and configuring `LOCAL_CSTATE_PATH` for local/Git or all `FTP_*` values for FTP.
- **HTML embed:** existing outage/disruption behavior is unchanged. Define `cStateShowRecordNotices = true` before `dialog.js` only if healthy operational-record notices should open a dialog.

### Fixed

- **Dark-mode selection:** fixed unreadable text selection colors by adding a dedicated high-contrast dark-mode selection style. Reported by @bbhtt in #353 and addressed in #354.
- **Homepage RSS link:** fixed the remaining subscribe link to use Hugo output formats for the feed URL, avoiding the double-slash 404 reported by @anarcat in #357 and addressed in #358.
- **Notice wording:** fixed templates that still referenced the old maintenance translation key.
- **Histogram loading text:** fixed typoed loading translation usage in component histograms.
- **Optional JSON fields:** fixed `severity` and `resolvedAt` output so missing values do not leak Hugo `<no value>` placeholders.
- **Experiment URLs:** fixed generated JSON so API consumers receive absolute URLs where expected.
- **Availability percentage:** fixed a full-day penalty for incidents that lasted only minutes or hours, and prevented overlapping outage intervals from being counted twice.
- **Pinned record visibility:** fixed `pin: true` having no visible effect in the default combined history mode and restored the context needed for global announcements.
- **Future experiments:** fixed future-dated active experiments being reported as currently running.
- **Combined history pagination:** fixed the modern combined stream ignoring the configured homepage history limit.
- **Undocumented third-party request:** removed the default Google Fonts stylesheet and preconnect requests.
- **Record localization:** fixed new record labels and state text bypassing Hugo i18n.
- **Calendar downloads:** fixed maintenance descriptions being JSON encoded twice; calendar title, description, location, and reminder text now escape RFC 5545 text delimiters and line breaks, and generated blob URLs are revoked.
- **Record JSON:** fixed valid titles and base URLs containing quotes, backslashes, or control characters breaking `/records/index.json`.
- **MonitorBot deployments:** fixed CommonJS `require()` calls in the ESM FTP path, created missing parent directories before local/Git record writes, rejected paths outside `LOCAL_CSTATE_PATH`, applied `FTP_REMOTE_PATH`, and made missing deployment configuration fail clearly.
- **MonitorBot SSL actions:** fixed TLS callbacks returning before incident creation/resolution finished and prevented a failed incident action from being launched twice.

## How to use the new features

### Operational Records

cState now supports first-class operational records in addition to incident posts. Incidents remain in `content/issues` and continue to drive outage severity. Experiment records can surface as component/category notices or pinned homepage notices, but they do not change operational status.

Supported record sections:

- `content/experiments` for public experiment summaries and rollout tests.
- `content/release-notes` for user-facing release notes.
- `content/changelog` for concise change entries.
- `content/roadmap` for planned operational or product updates.
- `content/evals` for eval and benchmark reports.
- `content/agent-runs` for reports from AI-assisted work.
- `content/decisions` for decision records.
- `content/research` for research notes.

Each section gets list pages, detail pages, JSON, RSS, and Atom output. The aggregate `content/records/_index.md` page publishes a combined `/records/` view of all operational records.

Use this frontmatter shape for new records:

```md
---
title: Search relevance rollout experiment
date: 2026-05-09 09:00:00
recordType: experiment
recordKind: experiment
state: active
severity: notice
pin: true
affected:
  - API
summary: Testing a search relevance update with a limited traffic slice.
---
```

Frontmatter fields:

- `title` and `date` are the main required fields.
- `recordType` is optional when the record is in one of the standard sections; cState infers it from the folder.
- `recordKind` describes what the entry is. Incidents default to `incident`, legacy informational posts default to `announcement`, and experiments default to `experiment`. The API exposes this as `kind`.
- `affected` links the record to existing systems/components. For non-incidents this is shown as related context, not downtime.
- `state` is optional. Supported non-incident states are `active`, `completed`, and `archived`. When omitted, experiments and roadmap entries normalize to `active`; other operational records normalize to `completed`.
- `severity` remains the status-impact marker. Incidents use `notice`, `disrupted`, or `down` for operational status. Records default to `none`; an active experiment with `severity: notice` shows a component/category notice without changing status.
- `pin: true` shows a record in the homepage announcement band. This is the global notice path for experiments and other operational records.
- `summary` is optional and is used in pinned notices, record detail/API output, and feeds when present. Ordinary history cards remain concise.

Behavior rules:

- Only incidents in `content/issues` affect the default `ok`, `notice`, `disrupted`, or `down` status rollup.
- Experiments are not outages. An active experiment with `severity: notice` can add a notice to affected components/categories, and `pin: true` can show it globally, but neither changes the operational status.
- Existing `informational: true` issue posts continue to work.
- Existing incident fields such as `resolved`, `resolvedWhen`, `severity`, and `affected` remain supported.

Experiment records specifically support the Tor Project use case from #288: they can be marked active, attached to affected systems, rendered with experiment-specific wording, and shown as related activity without calling the experiment an outage. For monitor-bot and other writers, cState v7 expects incident automation to keep writing `content/issues` with `section: issue`, `resolved`, and `severity`, while optional non-incident notices should use records with `recordKind`, `state`, `severity`, and `pin`.

Example Hugo commands:

```bash
hugo new experiments/2026-05-09-search-rollout.md
hugo new release-notes/2026-05-08-notification-settings.md
hugo new agent-runs/2026-05-04-codex-docs-pass.md
```
