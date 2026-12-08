# Execution evidence

Original source: /Users/mantas/Git/uncwo/macos-sleep-switch. Both platforms currently live in one repository. Original SHA, dirty status and hashes of 215 current source/documentation/assets are in original-source-snapshot.json.

Existing tools: /Users/mantas/Git/uncwo/cstate-extra/monitorbot and /Users/mantas/Git/uncwo/cstate-extra/cstate-cli, both on v7. Dependencies already exist locally. MonitorBot has cron/single/server modes and a Docker definition; the CLI already invokes Hugo headlessly but its authoring commands prompt.

GitHub destination: user explicitly selected private repositories under cstate. The GitHub connector does not expose repository creation; use the in-app browser for creation and ordinary Git for push.

## Delivered source

- Independent private GitHub repositories created in the in-app browser, then pushed using ordinary Git: cstate/cstate-ios and cstate/cstate-macos.
- Native UI/product branding is cState, as explicitly requested. Platform targets are split; current local iOS/widget source changes are retained. Original source history is referenced in PROVENANCE.json rather than copied as unrelated Git history.
- New native bundle/helper/iCloud namespaces separate the forks from Sleep Switch. No Apple provisioning or App Store changes were made.
- Multi-root editor workspace: /Users/mantas/Git/uncwo/cstate.code-workspace. The generator remains an independent checkout.
- CLI headless authoring and documentation are committed locally on v7 as 09e2894; MonitorBot systemd documentation and transitive redirect patch are committed locally on v7 as 41586ff. Neither existing tool branch was pushed or released.

## Verification

- Original Sleep Switch status and all 215 source/documentation/asset hashes remain unchanged.
- Fifteen shared Swift files match between the native forks; AppLinks intentionally targets its own platform's repository.
- iOS app, share extension and widgets build locally; the app runs in a newly created clean simulator using the existing sample-data mode. See assets/ios-after.png.
- macOS behavioral test executable, direct universal build and sandboxed release build passed. App Store checks confirm the sandboxed app does not embed the direct-download helpers.
- Generated Xcode projects reproduce without Git differences.
- CLI: 15 tests passed, including headless stdin/file authoring and real Hugo integration.
- MonitorBot: 23 tests passed before and after the redirect patch, including real service lifecycle and Hugo publication.
- Both final dependency audits report zero advisories. MonitorBot's follow-redirects changed only from 1.16.0 to 1.16.1 within Axios's existing range.
- Local performance observations are in runtime-observations.json; these are bounded localhost measurements, not a Go comparison or a production capacity test.

## CI compatibility finding

The initial macOS GitHub Actions run passed: https://github.com/cstate/cstate-macos/actions/runs/40206253926.

The initial iOS run used Xcode 16.4 and failed to type-check the inherited chained widget-timeline array expression. Local Xcode 27 accepted it. The iOS fork splits the same age ranges into explicit loops; its local Debug and Release builds passed after the change. The original Sleep Switch file was not modified.

The next iOS CI run successfully compiled the app/extensions, then detected a generated-project target-order difference. Local XcodeGen 2.45.3 sorts targets alphabetically; XcodeGen 2.46.0 preserves declaration order. The source spec now declares those targets alphabetically so both versions reproduce the same committed project. No generation check was disabled. [Upstream change](https://github.com/yonaskolb/XcodeGen/blob/master/CHANGELOG.md#2460). Final iOS CI status is recorded separately after read-back.

The GitHub connector cannot read Actions in the newly created private repositories (404). Existing authenticated in-app browser access was used for the run logs; no connector permissions were expanded.

Final CI read-back: macOS succeeded at f8e51d8 in https://github.com/cstate/cstate-macos/actions/runs/40206253926; iOS succeeded at da64cc4 in https://github.com/cstate/cstate-ios/actions/runs/40207802994. The iOS head and macOS head both match their GitHub main branches, and both local app working trees are clean. See verification.json and assets/private-repositories.jpg.

## Remaining product work

The forks retain private CloudKit transport. Installing MonitorBot does not yet provide Linux host telemetry or connect the native apps to its API. New Apple identifiers/profiles are required for real signed pairing and distribution. The Mac GUI was not launched and helpers were not installed. No production daemon, npm package, native release or cState stable release was published.

The temporary localhost screenshot server was stopped. The newly created cState Rebrand QA simulator was shut down; other existing simulators were left alone. The demo screenshot uses fixture data, not real iCloud pairing.
