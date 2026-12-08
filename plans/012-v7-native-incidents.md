# v7 native incidents — 2026-10-31

Local, unreleased source changes in the sibling Mac/iOS projects and the MonitorBot native acceptance fixture. Existing v7 work, including AI and Devices, is preserved. No commit, push, release, stable-v6 change or ticket reply was performed.

## Behavior

- Incident lists filter the complete loaded collection, then sort by timestamp. Search, state tabs and native severity/type/component/pinned/date-order options have explicit empty and reset states. Flat rows keep the title, reported date, pin and written status visible.
- The shared composer supports incident/maintenance/announcement, state/severity, searchable affected components, summary, pinning, reported date for creation and optional maintenance windows. Informational kinds do not imply an outage.
- Selected-text Markdown actions cover emphasis, headings, lists, quotes, links and code. Native editor bridges preserve Unicode selection and undo, including a Write/Preview round trip. The preview supports the common subset implemented by the client; it does not claim full Hugo/CommonMark equivalence.
- New updates append to existing public history. Metadata-only saves retain the body exactly. Existing metadata is seeded into the draft; an open draft retains its base record/revision when background snapshots refresh. Server revision conflicts require refreshing and reopening the draft.
- Mac controls share a leading rail, 32pt formatting targets and larger native menus/actions. The footer remains fixed while the form scrolls at Largest text. The shared iOS toolbar uses 44pt formatting targets and system Dynamic Type.
- The component picker observes a live catalogue model, so opening it before the HTTP response completes no longer leaves it stuck loading. Failure/manual selection states remain available.
- Detail views show incident metadata and formatted history, with one verified Back action and larger update/resolve actions. Existing draft-discard guards, idempotency, static-mode isolation and connection scopes remain in place.

## Native verification

The test app now uses the actual cState AppDelegate, menus, Settings, full sidebar and workspace. The former minimal incident parent was removed because it could not prove the real app hierarchy/navigation. Compile-only loopback fixture injection avoids Keychain writes and does not exist in production builds. Preview mode retains its existing exclusions for iCloud, automatic power actions, login-item registration and cooling-helper startup.

Actual Mac checks used synthetic local data: component selection, selected-text formatting/undo, Write/Preview, validation, state filtering, filter menus, Back navigation, Cancel/Escape and discard confirmation, incident publication/update/resolution, and an empty-body metadata-only save. Direct read-back confirmed original body, appended update, affected component and pin all survived the metadata change.

A separate real HTTP proxy delayed only the component catalogue by 15 seconds. An already-open native picker changed from loading to the selectable Public API row without reopening. Accessibility evidence is retained in the temporary QA directory as `catalog-loading-ax.txt` and `catalog-ready-ax.txt`.

Final visual captures are in sibling `cstate-macos/.impeccable/review/`: `incidents-light-final.png`, `incidents-dark-final.png`, `incidents-largest-dark-final.png`, `incident-filters-light-final.png`, `incident-editor-light-final.png`, `incident-preview-light-final.png`, `incident-components-light-final.png`, `incident-editor-largest-dark-final.png` and `incident-detail-light-final.png`. Window captures use 760×580 and editor captures use 640×620. OS screen-sharing/cursor overlays are not product UI.

## Build and test proof

- `Tests/MonitorBot/run.sh`: real native HTTP client, catalogue, record round trip, stale-revision rejection, static isolation, view-model state and draft/format/filter checks passed.
- `./test.sh`: existing native power-helper, Live Activity and CState suites passed.
- Final Mac Xcode and iOS simulator-SDK builds passed with code signing disabled.
- Shared client/view/editor/list files remain identical between the Mac and iOS source trees.

Logs are under `/tmp/cstate-incident-editor-20261031/`. Mac rendered interaction and iOS SDK compilation are distinct evidence. No rendered iOS, signed-helper, iCloud, push, provider, packaging or public-distribution claim follows from these checks.

## Design review and preservation

A fresh reviewer used Impeccable's degraded finish-reviewer protocol because the named role was unavailable. The initial review matched the scoped Mac typography, materials, palette, identity/sidebar, list filters, composer, preview and detail navigation. It requested darker component-search/category labels and current design documentation. Both were corrected; the same-path native recapture and updated documentation received a final **ship** verdict for those scored fixes, with no visible regression. This is not whole-app certification.

A separate fresh documenter used the degraded documenter protocol to merge the current incident rules into the existing Mac `DESIGN.md` and `.impeccable/design.json`. Existing AI/Devices, identity and static boundaries remain. No HTML sidecar or new shipping raster was added.

The starting snapshot covered cstate, cstate-macos, cstate-ios and cstate-extra/monitorbot. The final comparison found unchanged HEADs and zero missing baseline files in all four. Shared client/view/editor/list files are byte-identical across the native projects. See `assets/v7-native-incidents-20261031/preservation.json`. Changes are limited to incident UI/client support, build/test wiring, the native acceptance fixture, captures and documentation; unrelated v7 work remains in place.
