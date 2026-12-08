# cState v7 Ecosystem Audit

> Implemented on 2026-07-18. The numbered documents are retained as the original audit record; `../changelog.md` and `../documentation.md` describe shipped behavior and verification commands.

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
cd /Users/mantas/Git/uncwo/cstate-extra/html-embed && npm test
cd /Users/mantas/Git/uncwo/cstate-extra/monitorbot && npm test
```

All three sibling repository tests were run after implementation. cstate-cli, MonitorBot, and html-embed consume the canonical `test/fixtures/v7-index.json` payload and pass from their repository roots; their CI workflows check out the same contract fixture.

- [v7 design audit](007-v7-design-audit.md), [repair execution](008-v7-design-repairs.md), and [verified local results](008-v7-design-results.md).

- [010 — native and design follow-up](010-v7-native-and-design-results.md)

- [015 — native sidebar recovery, Back and action feedback](015-v7-native-navigation.md)

- [016 — sidebar contrast and accessibility](016-v7-sidebar-accessibility.md)

- [017 — rounded controls and Liquid Glass](017-v7-glass-controls.md)

- [018 — current v7 progress review and prioritized correctness findings](018-v7-progress-review.md)

- [019 — fixes and verification for all ten progress-review findings](019-v7-progress-fixes.md)

- [020 — native cState Pro subscription preparation and remaining activation decisions](020-native-cstate-pro.md)

- [021 — MonitorBot Phosphor icons, disclosure chevrons and brand guidance](021-monitorbot-icons-and-disclosures.md)

- [022 — Mac Phosphor device icons and resource warning states](022-mac-device-icons-and-resource-warnings.md)
