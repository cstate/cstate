# v7 progress-review fixes — 2026-10-31

Implemented locally against the working files reviewed in [018](018-v7-progress-review.md). All ten behavioral findings are addressed. Existing v7 work was retained; no commits, pushes, releases, issue replies, provider setup or v6.0.2 changes were made.

## Disposition

| Review finding | Result | Regression evidence |
|---|---|---|
| 1. Dry-run draft loss | Native mutations return applied/dryRun/failed outcomes. Dry runs retain the editor and text, rotate the replay key for the next submission and show fixed-footer/bottom-inset feedback. | New native state suite plus actual Mac dry-run interaction before CUA was stopped. |
| 2. False public uptime | Public availability uses the same per-sample maximum gap as private metrics. | Twenty-minute remote gaps produce twenty unknown public buckets for both prior healthy and failed samples. |
| 3. Stranded incident on execution switch | Worker/local switches return 409 while an incident cycle is open. Recover the local cycle first; recover or resolve the remote incident first. Finished remote cycle state is cleared on an accepted switch. | Remote→local and local→remote tests, including persisted state and a healthy local result after restart. |
| 4. Lost connection selection | Selected connection ID is persisted and restored, with fallback for removed or invalid entries. | In-process save, picker selection, edit, removal and model reconstruction checks. |
| 5. Lost subscription management | Management tokens survive modal recreation in page memory, scoped to the backend; confirmation/push/save rotations update the same cache and unsubscribe clears it. No token persistence in browser storage or consumed URLs. | Lifecycle regression; actual modern and classic close/reopen/save flows; modern mobile keyboard save. |
| 6. Refresh releases write exclusion | Published refreshing/mutating state is separate; busy remains true until the mutation and follow-up refresh finish. | A held write remains exclusive after another refresh completes; duplicate writes are rejected. |
| 7. Stale worker definition | Assigned probe fields are compared before preparation, including inside the state queue. Superseded assignments are rejected and replaced on the next pull. Edits/archives wait for prepared publications. | Failed/healthy stale results after restart rejected; prepared publication replay remains single-write. |
| 8. Dismissed body-only update | Static incident summaries/details and record JSON expose a stable SHA-256 contentRevision. Widget/support dismissal identity prefers it, retaining timestamp fallback for older pages. | Hugo builds prove stable rebuilds and changed revisions with an unchanged lastMod; selector regression and browser dismissal/update interaction pass. |
| 9. Sticky iOS notification | Monitoring uses item-scoped presentations; ordinary opening has no previous record ID. Initial routing is consumed once and connection changes clear focused records. | Shared model routing regression and iOS SDK compilation; no rendered iOS acceptance claimed. |
| 10. Silently hidden invalid feed | Validation happens before replacing last-good widget data. Incompatible successful JSON emits an error, keeps last-known context and does not emit successful loading. | Initial/refresh unit regressions and actual browser unavailable/recovery interaction. |

The worker handoff fix deliberately preserves existing incident ownership. It does not migrate an open cycle between the legacy local publisher and API-owned remote records. The 409 response explains the required recovery before retrying.

## Verification

Logs and temporary builds: `/tmp/cstate-progress-fixes-20261031/`.

- MonitorBot: **105 passed, 0 failed, 1 existing Caddy-dependent skip**.
- CLI: **17 passed**; embed: **7 passed**; support bridge: **4 passed**; theme subscription lifecycle: **1 passed**. Total **134 passing Node tests**, plus the Caddy skip. Installed runtime: Node 26.8.1; the Node 20/22 matrix was not rerun locally.
- Hugo 0.158.0: modern/classic subdirectory builds, API contracts, JSON/XML/calendar/inline-JS validation and the original issue regressions passed. Reporting, Atom, release policy, subscription/metric/maintenance/upstream and all-nine-kind authoring checks passed. New content-revision regression passed.
- Five Mac acceptance executables compiled and passed: static view model, incident drafts, menu summary, navigation policy and the new state-transition suite. The new suite is included in normal Monitoring CI and uses an injected in-process transport and isolated preferences. No Keychain acceptance test was invoked.
- Full-shell Mac preview built with production service/helper/power paths disabled. iOS app/widget/share simulator-SDK build completed; the confirming Xcode log ends with `BUILD SUCCEEDED`.
- Shared native model/editor sources, website widget copies and the support bridge contract/checksum agree. Impeccable's requested mechanical scan returned no findings. Whitespace checks passed.

## UI evidence and limits

Before the user requested stopping CUA, focused browser checks showed incompatible-feed recovery, dismissal followed by an update, subscription management after reopening in both skins, and keyboard preference saving at 390px width. The actual Mac composer kept its draft and sheet open after a dry run. Captures are temporary local evidence, not shipping artwork.

The first native check showed that feedback could fall below the scroll area. It was moved into the fixed Mac action footer and iOS bottom inset, then compiled and covered by the final native tests. CUA was stopped immediately when requested; the final footer placement was not visually reinspected. No alternative GUI automation was used afterward. The expanded 23-check browser fixture was added to source; its full automated browser command was not run in this pass.

Signed production startup, device pairing/helpers, APNs/provider delivery, physical gestures, VoiceOver and rendered iOS remain separate acceptance work. The fixes do not claim those services were validated. Existing native soft-deprecation warnings remain outside this correctness pass.

## Preservation and documentation

Working-file hashes were captured before edits across the seven repositories. The changed-file audit is retained alongside the logs. Changes are limited to the reviewed model/editor/routing, worker lifecycle/metrics, subscription/widget/API paths, their tests, synchronized consumer copies and related documentation. The stale parent workspace description was corrected to acknowledge native static/MonitorBot clients while retaining the separate CLI/service and local AI/device roles.

All changelog entries are marked unreleased. Stable tags, master, example installs, releases and tickets were not changed.
