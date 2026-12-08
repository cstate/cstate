# Current execution contract — plan 008

Fix all audited v7 design issues. Continue through all repair milestones and validations without asking for repeated approval. plans/008-v7-design-repairs.md is authoritative for this pass. Preserve existing work, retain all v7 capabilities and keep v6/releases/tickets untouched. Add meaningful regressions for behavior changes, inspect screenshots before UI edits, batch desktop/mobile checks after each surface is implemented, and record any native/external proof boundary accurately. Completion requires every F01–F34 disposition and verified local results.

# Completed execution contract — plan 006

The user authorized implementation and goal setup on 2026-10-29. P0–P11 are now implemented and locally verified; see plans/006-v7-local-results.md for proof boundaries. Execute P0–P11 in plans.md and plans/006-v7-local-completion.md without approval stops between milestones. Validate meaningful behavior before marking a task done. Keep the goal active until all locally achievable work is verified; lack of real credentials is an external-proof limit, not a reason to skip local implementation. Preserve all starting work. No publication, live delivery, ticket changes or service installation. Older contracts below are historical.

# Execution contract

Current contract (2026-10-29): execute the monitoring/response expansion in the leading section of plans.md. Continue without milestone approval prompts, preserving existing source and stable releases. Verify every monitor against real local services, imports against documented provider fixtures/pagination, on-call with deterministic clock and delivery contracts, and widget behavior in desktop/mobile browsers. Update the runbook and plan with real commands/results. No speculative hardening without the user's requested tradeoff discussion. Keep the goal active until all explicit requests are proven, including the private integration repository and full integration feasibility matrix.

Historical release contract (completed 2026-10-17): commit and push all four v7 worktrees with plain Git, verify their exact pushed commits in remote CI, fix failures, and publish `v7-r1` as a prerelease with stable/latest promotion disabled. No master/v6.0.2/example or ticket mutations. Preserve remote history; never force-push. Earlier unpublished-work constraints below are historical.

Stabilization completion: all listed findings are implemented with regression coverage and final verification recorded in plans.md and documentation.md. Preserve dirty work. Keep v7 unpublished and do not push or post comments.

Historical scope (completed): finish the containers and optional MonitorBot backend checklist in `plans.md`. Preserve dirty work and keep v7 unpublished; do not mutate tickets, master, 6.0.2, or cstate/example. API tests use loopback servers and fake publishing providers. Validate actual container startup on both architectures before claiming completion.

Implement the cState v7 ecosystem reliability plan end to end.

## Non-negotiable behavior

- Do not stop after each milestone for confirmation when the scope is already clear.
- Treat `plans.md` as authoritative; update it when evidence changes the approach.
- Preserve all pre-existing dirty-worktree changes and adapt patches around them.
- Run milestone verification immediately and fix failures before moving on.
- Add a failing regression test before a bug fix when practical.
- Keep `documentation.md` and `changelog.md` synchronized with actual behavior.
- Use browser screenshots after every meaningful visual change and verify desktop plus mobile before completion.

## Completion criteria

- All eight milestones are complete or explicitly descoped with a concrete external blocker.
- Theme, CLI, MonitorBot, and embed validations pass from their repository roots.
- Generated JSON, XML, JavaScript, and ICS artifacts validate.
- The default generated page has no Google Fonts request.
- Pinned notices, scheduled experiments, availability, history limits, localization, and embed behavior match the acceptance criteria.
- Final desktop/mobile screenshots have been inspected.
- `plans.md`, `documentation.md`, and `changelog.md` describe the shipped result rather than the original intent.


## Native/design follow-up — 2026-10-31

The current native brief is cState as the full Mac/iOS client, with MonitorBot as the external CLI/service. Exact branding, compact hierarchy, aligned rows, readable semantic assets, text sizing, visible Dock/menu-bar preferences and a compiled layered Icon Composer asset are implemented locally. Widget/chart and dashboard rechecks are included. Current evidence and remaining proof boundaries: [plans/010-v7-native-and-design-results.md](plans/010-v7-native-and-design-results.md). Preserve existing v7 work and stable v6/release boundaries; do not publish.
