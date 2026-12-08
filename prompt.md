# Completed source repairs — v7 design audit, 2026-10-30

All 34 findings have source fixes; see plans/008-v7-design-results.md. Preserve the existing v7 suite. Preserve all starting work and the static-only Hugo contract. Complete local fixes, meaningful regressions and bounded rendered desktop/mobile checks; distinguish native source/build proof from actual device interaction. Do not publish, push, reply to tickets, change stable v6/master, or install persistent services. Plan before coding and track execution in plans/008-v7-design-repairs.md.

# Completed local mission — v7, 2026-10-30

All locally achievable P0–P11 source work in plan 006 is implemented and verified. Keep the static site credential-free; extend optional MonitorBot, CLI/embed/support, native apps and website without discarding prior work. Scope, external-service exclusions and acceptance are in the leading section of plans.md. Plan before coding and keep evidence current.

# cState v7 monitoring and response expansion — 2026-10-29

Current mission: implement the user's Instatus-inspired expansion across cState v7, MonitorBot, CLI and HTML embed. Preserve existing user work, the fully static site contract, stable master/6.0.2 and the existing prerelease. Do not publish releases or reply to tickets. Create the explicitly requested private support-integration repository with actual working code when ready.

Deliver seven provider imports (Pingdom, UptimeRobot, Better Stack, Uptime Kuma, HetrixTools, Sentry, Oh Dear), a Suggest a service issue link, Website/HTTP and API assertions, Cron/Heartbeat, Ping, TCP, UDP and DNS checks, curl publishing/component/uptime workflows, on-call rotations/pages/notifications, Windows/macOS/Linux setup, and a configurable floating embed widget. Research the full named integration list and document supported paths and constraints. Keep secrets and response-team state inside MonitorBot. Implement actual workflows and test provider contracts locally; do not claim live delivery without live evidence. Avoid speculative race/security machinery; ask before adding such complexity.

Start with evidence and a coherent plan. Work milestone by milestone until the full objective is verified. The earlier dated missions below are historical.

# cState v7 ecosystem reliability

Current objective: commit and push the complete v7 work across the theme, MonitorBot, CLI, and embed; run remote CI and repair failures; publish only the `v7-r1` GitHub prerelease. Preserve user work. Leave master, v6.0.2, cstate/example, and tickets unchanged. The following dated missions describe earlier work and their no-push restrictions are superseded by this objective. Plan before coding.

Current objective: implement the 2026-10-16 stabilization checklist in plans.md across all four v7 repositories. Preserve existing edits and keep all releases, tickets, master, and 6.0.2 unchanged. Plan before coding and verify every audited defect with a regression.

## Current mission — 2026-10-15

Finish #344 and #198 in the existing v7 worktrees. Deliver tested container artifacts and an optional MonitorBot backend with an authenticated write/control API, signed inbound webhooks, outbound integrations, and GitHub/GitLab publishing. Keep Hugo fully static and independent. Preserve all existing edits. Do not publish v7, post issue replies, change master, or change the 6.0.2 release/example repository.

Act as the senior product engineer and release owner for cState v7. Finish the release across the Hugo theme and the sibling CLI, MonitorBot, and HTML embed repositories without discarding existing uncommitted work.

## Mission

Ship a truthful, portable, localized, and testable v7 operational-record system. Fix the reviewed theme defects, harden the automation paths that publish records, make downstream consumers use the same contract, and document every bug fix and behavior change in `changelog.md`.

## Required outcomes

- Replace the current day-count “uptime” percentage with duration-based availability derived from incident overlap.
- Make `pin: true` a mode-independent homepage notice with useful summary context and no effect on operational status.
- Treat future experiments as scheduled, not running; keep the supported state model coherent across Markdown, Decap, CLI, JSON, and UI.
- Honor `incidentPostsPerPage` in the default modern combined history and preserve archive access.
- Remove the default Google Fonts request so the default theme remains self-contained and privacy-preserving.
- Route all new record, history, filter, state, empty-state, and calendar UI through Hugo i18n.
- Produce valid ICS values and safe JSON for all valid content titles and text.
- Establish the theme fixture as the canonical v7 compatibility fixture and validate it in cstate-cli, monitorbot, and html-embed.
- Fix MonitorBot FTP ESM loading, Git parent-directory creation, awaited SSL actions, and missing deployment-path behavior; add executable regression coverage.
- Let html-embed optionally show the highest-priority active record’s title, summary, kind, and permalink while keeping healthy pages quiet by default.
- Correct stale PRD, MonitorBot, configuration, README, and changelog claims.
- Verify all repositories and capture before/after desktop and mobile screenshots for the theme changes.

## Constraints

- Preserve all existing user/concurrent edits in every dirty worktree.
- Do not add descriptions to ordinary history cards. Notice context belongs in the pinned notice surface.
- Incidents alone drive `summaryStatus`; operational records never create downtime.
- Keep new dependencies to a minimum. Do not add a runtime network dependency to the default theme.
- Use Hugo 0.158.0 and Node 20-compatible JavaScript.
- Planning comes before broad implementation. Treat `plans.md` as authoritative and keep it current.

Start now. Do NOT start broad coding until `plans.md` exists and is coherent.


## Native/design follow-up — 2026-10-31

The current native brief is cState as the full Mac/iOS client, with MonitorBot as the external CLI/service. Exact branding, compact hierarchy, aligned rows, readable semantic assets, text sizing, visible Dock/menu-bar preferences and a compiled layered Icon Composer asset are implemented locally. Widget/chart and dashboard rechecks are included. Current evidence and remaining proof boundaries: [plans/010-v7-native-and-design-results.md](plans/010-v7-native-and-design-results.md). Preserve existing v7 work and stable v6/release boundaries; do not publish.
