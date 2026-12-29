# cState v7 Ecosystem Audit

> Implemented on 2026-07-18. The numbered documents are retained as the original audit record; `../changelog.md` and `../documentation.md` describe shipped behavior and verification commands.

## Open plans — 2026-12-13

- [023 — cState Security](023-cstate-security.md): advisory and update watch, secrets, and an AI code scan with the customer's own key. Built in MonitorBot, the website, the apps, the CLI and cState Cloud. The GitHub App waits for a Cloud deploy.
- [024 — Backend wiring](024-backend-wiring.md): what cState Cloud has, what is missing for hosted workspaces, and the order of work. Plan only.
- [025 — Every agent skill in cState](025-skills-catalog.md): one search over local, team, server and skills.sh skills, with install, update and remove through `npx skills`. In progress, 2026-12-19.
- [026 — iPhones and iPads in Devices, second version](026-iphones-in-devices.md): why no iPhone shows on the Mac, linking through the cState account as well as iCloud, and what iOS lets the Mac do. The first version is built but not reachable; the second is plan only, 2026-12-22.
- [027 — Floating Panel, second version](027-floating-panel.md): the Mac's floating panel with calm tab changes, readable notes, paged prompts, compact Mac stats with an attention dot, and full customization. Built 2026-12-22, not released.
- [028 — Security, second part](028-security-autopilot.md): responses in minutes by agents and named commands (opencode first), server watch, attack surface, suppliers and news, and security tests. Built 2026-12-22, not released.
- [029 — Network page in This Mac](029-network-page.md): which apps use the network, which companies are on the other side, and which ports are open. All six steps built, 2026-12-23, not released. Site names wait for permission from Apple.
- [030 — AI threats in the security center](030-ai-threats.md): a Threats tab with 26 threats, what to do first for each, and what can go offline. Built 2026-12-23, not released.
- [031 — Agent work](031-agent-work.md): one task queue for many agents and any model (DeepSeek Harness too), plans that you approve, schedules, and events from Sentry, ploi, webhooks and lara. Plan only, 2026-12-23.
- [032 — The web portal does what the apps do](032-web-portal-parity.md): devices, overview, inbox, monitors, incidents, on call and security on cloud.cstate.app, in six phases. Built and released 2026-12-23.
- [041 — A website that says what cState is](041-website-message.md): one message, a new homepage order, one name for each thing, and a table of what you run and what it costs. Plan only, 2026-12-29. The Features menu and the click-to-start previews are built.
- [040 — Widgets for iPhone, iPad and Mac](040-app-widgets.md): six widgets in place of eight on the iPhone and four on the Mac, with Monitors and On call from the website, and one Mac widget where you choose the values. Plan only, 2026-12-29.
- [038 — Control the Mac from the phone](038-remote-control-of-the-mac.md): actions, a terminal that goes on without the phone, the screen, and a virtual desktop in the phone's shape, over the direct connection of plan 035. Built 2026-12-27, not released.
- [037 — MCP everywhere, and API access to the apps and Cloud](037-mcp-and-api-access.md): one list of tools for local agents, for Claude and ChatGPT through cState Cloud, and for Siri. Keys with limits, and actions that wait for a tap on the phone. Phases 1 to 4 are built and not released, 2026-12-27.
- [036 — Six new features that make software easier to maintain](036-best-status-page-and-monitor.md): from alert to fix, agent runs that finish, the care list, alerts you can trust, an honest status page, and vendors and machines. Server code goes into Rust. Plan only, 2026-12-24.
- [035 — How everything connects, and monitors first](035-connections-and-monitors.md): direct connections with a relay as fallback, a choice of who keeps a copy, monitors that run on a Mac or a server, a Rust core, backups, and hosting last. Built except hosting and Android, 2026-12-24.
- [034 — AI usage, quotas and "all agents finished"](034-ai-usage.md): right token counts, limits with a forecast, a planner around resets, and one message when the last agent is done. Built, not released, 2026-12-24.
- [033 — cState on Apple Watch](033-apple-watch.md): an independent watch app for paid workspaces, with the inbox, monitors and device figures, also on cellular without an iPhone. Built and seen in the simulator 2026-12-24, not released and not run on a real watch.

## New implementation plan — 2026-10-29

[006 — v7 completion without external accounts](006-v7-local-completion.md) is **implemented and locally verified** (P0–P11; [results and external proof limits](006-v7-local-results.md)). It covers subscriptions, public metrics, monitor controls, on-call, remaining integrations, migration, team/private access, remote workers, native clients, agent workflows and local release preparation. It preserves the existing v7 work and separates local implementation from provider validation and publication. The implementation note above applies to original plans 001–005.

Planned at: cState `4359909`, cstate-cli `2298a83`, monitorbot `2a54b2b`, html-embed `045c810`

## Original read

The old v7 gaps around experiment authoring are mostly handled now. The theme builds, the RSS double-slash bug is fixed through Hugo output formats, Decap can write `recordKind`, `severity`, and `pin`, the CLI can create experiment records with notice/global fields, and MonitorBot can emit `content/experiments` records.

The remaining product risk is ecosystem reliability: v7 has a richer contract, but that contract is still duplicated across the theme, Decap, CLI, MonitorBot, and embeds. A few runtime/deployment paths and docs are still sharp enough to create failed first installs or weak global notices.

## Implemented plans

1. `001-pinned-record-notice-surface.md` - make `pin: true` records feel like real global notices, not only linked titles.
2. `002-monitorbot-runtime-hardening.md` - fix MonitorBot deployment/runtime paths that can fail outside the tested local Markdown generator.
3. `003-shared-v7-contract-and-ci.md` - add a shared v7 fixture/schema contract and CI coverage across sister repos.
4. `004-docs-and-config-drift.md` - remove stale docs and config mismatches before release.
5. `005-embed-record-context.md` - make html-embed consume v7 record context more usefully.

## Verification already run

```bash
hugo --config=exampleSite/config.yml --theme=../ --contentDir=exampleSite/content --destination /tmp/cstate-v7-build
node scripts/verify-record-sections.mjs
xmllint --noout /tmp/cstate-v7-build/index.xml /tmp/cstate-v7-build/index.atom /tmp/cstate-v7-build/records/index.xml /tmp/cstate-v7-build/records/index.atom
```

```bash
(cd ../cstate-extra/html-embed && npm test)
(cd ../cstate-extra/monitorbot && npm test)
```

All three sibling repository tests were run after implementation. cstate-cli, MonitorBot, and html-embed consume the canonical `test/fixtures/v7-index.json` payload and pass from their repository roots; their CI workflows check out the same contract fixture.

- [021 — MonitorBot Phosphor icons, disclosure chevrons and brand guidance](021-monitorbot-icons-and-disclosures.md)

