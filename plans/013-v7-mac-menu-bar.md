# v7 Mac menu bar — 2026-10-31

Local unreleased source changes. Existing v7, AI/Devices, incident authoring and the optional MonitorBot/static split remain. Nothing was committed, pushed or published; stable v6 and GitHub tickets were not changed.

## Product behavior

The former Sleep Switch menu presented sleep mode/cooling first, then agent controls, Operator/Monitoring/Insights, sleep/shutdown actions and manual awake controls as one long list. The new native menu first answers whether anything needs attention, then groups actions by the user's subject:

- Attention: the selected connection's active incidents, unresolved pages and down monitors, plus local offline/thermal warnings. An incident item opens its actual detail. The root remains explicit when status is missing, unknown, failed or more than 90 seconds old.
- This Mac: the integrated device view, current sleep state, manual awake/duration/mode, display, cooling, agent-finish automation and Insights. Existing action handlers, helper safeguards and App Store exclusions remain in use.
- Network: local path availability, selected connection, monitors or static components, incident updates, the existing dashboard/page and adding a connection. Online means the Mac has a network path; it is not a new Internet probe.
- My status: current shifts for the authenticated principal's linked member, with on/off-call derived from timezone-aware start-inclusive/end-exclusive intervals. A missing member link remains unknown. Schedules/pages and the existing scoped cover form remain the way to act; no local toggle pretends to change a server rotation.
- AI: integrated AI tools, current agent/session summary, advanced Operator tools and existing companion result sharing/inbox.

Open cState, contextual incident creation, Settings, Refresh Status, support and Quit remain directly accessible. Dock reopening and the Window menu now lead to the main cState window rather than defaulting to the inherited Operator window.

## Data and implementation

The Mac app delegate owns the connection model used by both the menu and main workspace. One pending typed navigation request routes menu actions, including cold view subscription, into the correct destination or sheet. The iOS default model ownership remains intact; the shared view source stays mirrored.

Menu refresh attempts use the existing timer with a 30-second minimum interval and do not overlap an already-busy model. Existing native-window refresh behavior remains. The adaptive menu-bar symbol/dot now reports attention, uncertainty or on-call state; fixed user icon choices still apply. Sleep/session state remains visible under This Mac.

Static connections remain credential-free and read-only, with components/records destinations and no write/on-call action. Refresh errors and last-checked time are available in the attention submenu. No backend availability API, provider setup, credential migration or new permission is introduced.

## Verification

- Actual full-shell Mac preview: attention → exact incident detail; This Mac → integrated device view; Network → Monitors; AI → integrated Agents tabs; Request cover → existing cover form; Post an incident → existing composer. Empty forms canceled without submission.
- Resolved only a disposable loopback incident through the native detail action; the shared menu immediately changed from one attention item to Nothing needs attention.
- Light/dark native menu captures cover the root, attention, quiet state and all four submenus. The test-only Window → Open cState Menu command anchors the same real NSMenu inside the app window for capture; the shipping app still uses NSStatusItem.menu. This does not prove physical menu-bar placement on every desktop.
- `Tests/MonitorBot/run.sh` passed the real native HTTP/client/model/incident tests and new attention/identity/date-boundary policy cases, including static, paused/unknown/down monitors, informational records and disconnected/stale status.
- `./test.sh` passed the existing native suites. Mac Xcode and shared-source iOS simulator-SDK builds passed without code signing. iOS rendering, real signed helpers/iCloud, providers and distribution remain separate proof.

Captures: sibling `cstate-macos/.impeccable/review/menu-bar-{light,dark,this-mac-light,network-light,my-status-light,ai-light,attention-dark,quiet-dark}.png`. Final captures are 760×580. The older `menu-bar-before.png` is a tall-menu anti-reference, not a final viewport. Logs: `/tmp/cstate-menu-20261031/`.

## Finish review and preservation

A fresh Impeccable reviewer followed the degraded finish-reviewer protocol because the named role was unavailable. It inspected all eight required native captures before the contract/source and returned **ship**, with no material fixes. Attention/quiet state, the four task groups, native typography/material/ground and truthful personal status matched the contract. Status-bar indicator precedence was source-verified; the window-anchored captures do not establish global menu-bar icon rendering or desktop placement.

A separate fresh documenter used the degraded protocol to merge the menu rules into the existing Mac DESIGN.md and JSON sidecar, preserving prior identity, AI/Devices, incident guidance and all twelve component references. It recorded Attention Before Session and One Observation, with native menu geometry left to AppKit. JSON/narrative parity and whitespace checks passed. No HTML sidecar or shipping raster was added.

Final preservation comparison found unchanged HEADs and zero missing baseline files in cstate, cstate-macos and cstate-ios. The shared view remains byte-identical between native projects. Changes are limited to this menu/model/routing work, test/build wiring, captures and documentation; see `assets/v7-mac-menu-bar-20261031/preservation.json`.
