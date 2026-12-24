# Feature parity between cState platforms — 2026-12-24

Status: **audit, bug fixes, then the gaps built.** It compares what a person can see and do on each platform. The tables and sections 1–5 show the state before the work. Section 7 lists the bugs fixed the same day. Section 9 lists the gaps built the same evening, and section 10 what stays open.

Platforms:

- **Mac** — the Mac app, direct build. Section 8 lists what the App Store build drops.
- **iPhone** — the iPhone and iPad app.
- **Watch** — the Apple Watch app. It talks only to cState Cloud (`/api/v1/watch`), never to the server.
- **Web** — cState Cloud at cloud.cstate.app.
- **Console** — the MonitorBot web console at `/dashboard` on a server.
- **CLI** — the `cstate` command.

Words in the tables: **Yes** works with real data. **Part** works with limits (the note says which). **Sample** works only in the sample workspace. **No** is missing. **Local** stays on one device by design.

How the code is shared: `cstate-macos/Sources/CStateUI` is a symlink to `cstate-ios/Sources/CStateUI`. So a screen file can be in both apps, and `#if os(...)` decides which app shows it. The Mac and iPhone differ mostly in the `CSMac*` and `CSPhone*` files.

## 1. Biggest gaps

1. **The Mac cannot see or control other Macs.** A row shows only Online and, for iCloud Macs, battery and session count. Macs on the cState account showed no figures at all, because `OtherMac.init(CSCloud.LinkedMac)` read only `updated_at` (fixed, section 7). There is no detail page, no command and no history. The iPhone, Watch and Web all have these.
2. **On-call setup lives only on the Web and Console.** In the Mac and iPhone apps, shift editing, cover decline and withdraw, and escalation are sample-only (`CSStore.swift:233`). The Web cannot delete a schedule or a person, and edits one escalation step only.
3. **The Console misses everyday work.** It has no approvals, no person alerts, no notification channels and no skills. The Web, Mac and iPhone all have them.
4. **Monitor history is thin in the apps.** The Mac and iPhone show a list of recent checks. The Watch shows uptime % and an answer-time trend. The Web shows availability and response time for 1–24 h.
5. **Advanced monitor options exist only in the Console.** Auth, headers, body, assertions, workers, cron, UDP payload, 10 DNS record types and diagnostics. The apps add http, tcp, ping and heartbeat only. The Web adds api, udp, dns and ssl too.
6. **Incident response is Console only.** Lead, responders, action items, private notes and postmortem. So are components, subscribers, metrics, upstreams, imports and migrations.
7. **Answering an agent with words.** The Watch can answer an ask with dictated text. The iPhone, Web and CLI can only approve or deny. The Web form now has a Reason field on Deny (section 7). Approve still takes no words.
8. **Account self-service is Web only.** Rename, transfer or delete a workspace, accept an invitation, delete the account, export data, revoke sessions and tokens, and make alert keys. The apps open the web for billing.
9. **Widgets on the Mac.** The Mac has one widget, Workspace status. The iPhone has seven Mac widgets, controls and Live Activities. No platform has an intent that controls a Mac.
10. **Push to the Mac.** The Mac never registers for remote notifications (`CSCloud.swift:384`, iOS only). Pages reach it only while the app runs. The Web notifies only while a tab is open, with no Web Push.

## 2. Parity tables

### Account and workspaces

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Sign in with an email code | Yes | Yes | Yes, or code from web or iPhone | Yes | Token or local user | Token |
| Passkeys | Yes | Yes | No | Yes | No | No |
| Create a workspace | Yes | Yes | No | Yes | No | No |
| Rename, transfer, delete a workspace | No | No | No | Yes | No | No |
| Invite, change role, remove members | Yes | Yes | No | Yes | Local users only | No |
| Accept an invitation | No | No | No | Yes | No | No |
| Billing | Opens web | Opens web | No | Yes | No | No |
| Delete account, export data | No | No | No | Yes | No | No |
| Signed-in sessions and app tokens | No | No | No | Yes | No | No |
| Search and quick actions | Go to palette | No | No | Yes, Cmd K | No | No |
| Audit log | No | No | No | No | Yes | No |

### Status pages and incidents

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Post incident, maintenance, announcement | Yes | Yes | No | Yes | Yes | Part: writes Hugo files |
| Update, resolve, reopen, archive, edit | Yes | Yes | Part: update or resolve from a monitor | Yes | Yes | No |
| Incident list filters | Part: tabs and search | Yes: chips, search | No | Yes | Yes | No |
| Delete an incident | Sample | Sample | No | No | No | No |
| Incident response and postmortem | No | No | No | No | Yes | Part: `draft` template |
| Components, subscribers, metrics, upstreams | No | No | No | Components read only | Yes | No |
| Imports and migration backup | No | No | No | No | Yes | No |
| Status page settings (auto-post, uptime, subscribers) | Sample | Read only | No | No | Yes | No |
| Audience-filtered static sites | No | No | No | No | No | Yes |

### Monitors

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| List and detail | Yes | Yes | Yes | Yes | Yes | Local engine only |
| Add | Yes: 4 types | Yes: 4 types | No | Yes: 8 types | Yes: all options | Local engine |
| Edit | Yes | Yes | No | Yes | Yes | No |
| Run now | Yes | Yes | Yes | Yes | Yes | Local engine |
| Pause and resume | Yes | Yes | No | Yes | Yes | No |
| Archive and restore | Yes | Yes | No | Yes | Yes | No |
| Delete | No | No | No | No | No | No |
| Clone, export | No | No | No | No | Yes | No |
| Uptime % and response-time chart | No | No | Yes | Yes | Recent checks | Local `history` |
| Run monitors on this computer, with backups | Yes | Manages them | No | No | Remote workers | Yes |

### On call

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Who is on call, shifts | Yes | Yes | Yes | Yes, 2-week calendar | Yes | No |
| Acknowledge and resolve a page | Yes | Yes | Yes | Yes | Yes | No |
| Page someone by hand | No | No | No | Yes | Yes | Yes, `page` |
| Request cover | Yes | Yes | No | Yes | Yes | No |
| Accept cover | Yes | Yes | Yes | Yes | Yes | No |
| Decline or withdraw cover | Sample | Sample | No | No | No | No |
| Add or remove a one-off shift | Sample | Sample | No | Yes | Yes | No |
| Schedules | No | No | No | Part: no delete | Yes | No |
| Escalation | Sample | Sample | No | Part: one step | Yes: many steps | No |
| Routing rules | No | No | No | Part: monitors, severity | Yes: also components, kinds, times | No |
| People, phone calls | No | No | No | Part: no delete, no calls | Yes | No |
| Shifts as a calendar file | No | No | No | Yes | No | No |

### Inbox

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Pages and cover requests | Yes | Yes | Yes | Yes | Part: on-call tab | No |
| Approvals (agent asks) | Yes | Yes | Yes | Yes | No | Yes |
| Answer an ask with text | No | No | Yes: dictated | No: no field | No | No |
| Person alerts (ack, done) | Yes | Yes | Yes | Yes | No | Send only |
| Down monitors | Yes | No | Yes | Yes | No | No |
| Security items | Yes | Yes | No | Security page | Security page | No |
| Low batteries | Phones | No | Yes | Phones only, not Macs | No | No |
| Agent questions and chats from a Mac | Yes, reply too | Part: read Codex, no reply | No | No | No | No |
| Files and prompts sent between devices | Yes | Yes | No | Prompts and skills | No | No |

### Notifications

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Channels (Slack, Discord, Teams, ntfy, webhook…) | Yes | Yes | No | Yes | Delivery log only | No |
| Push | No: local while running | Yes | Yes | Part: open tab only | No | No |
| Critical alerts and alarm | No | Yes | No | No | No | No |
| Alert emails switch | Yes | Yes | No | Yes | No | No |
| Alert keys for scripts | Opens web | Opens web | No | Yes | No | Uses them (`health`) |
| Heat alert | Part: dot only | Yes | No | No | No | No |
| Weak charger | Yes | Yes | No | No | No | No |
| Low battery of another phone | Yes | No | Inbox | Inbox | No | No |
| Agent finished, agent needs you | Yes | Yes | No | No | No | No |

### Devices: figures of a Mac

| Figure | Mac (other Macs) | iPhone | Watch | Web |
|---|---|---|---|---|
| Battery | Part: iCloud Macs only, in the row | Yes (fixed today) | Yes | Yes |
| Heat, power | No | Yes | Yes | Yes |
| Fans | No | Yes | No | Yes |
| CPU, memory | No | Part: Live Activity only | Yes | CPU only |
| Agents and sessions | Part: count | Yes | Yes | Yes |
| AI usage and limits | No | Yes | No | No |
| Sensors, network, uptime, build | No | Yes, one level down | No | Part |
| History | No | Insights: energy, sessions | Trend chart | 24 h power chart |
| Battery or heat history | No | No | No | No |
| Live Activity | Sender only | Yes | No | No |

### Devices: commands to a Mac

| Command | Mac (to another Mac) | iPhone | Watch | Web |
|---|---|---|---|---|
| Keep-awake session with a duration | No | Yes | Yes | Yes |
| Lid closed, while agents run, display awake | No | Yes | No | Yes |
| Lid-closed limits | No | Yes | No | No |
| Cooling profile | No | Yes | Yes | Yes |
| Display off, wake display | No | Yes | No | Yes |
| Blackout until agents finish | No | Yes | No | No |
| Lock | No | Yes | Yes | Yes |
| Sleep | No | Yes | Yes | Yes |
| Restart, shut down | No | Yes | No | Yes, fresh proof |
| Sleep or shut down when agents finish | No | No: hidden | No | No |
| Stop all cState controls | No | Yes | No | No |
| Wake a sleeping Mac | No | Never shown | No | No |
| Share agent questions with the phone | No | Yes | No | No |
| Remove the Mac | iCloud records | No | No | Yes |
| Choose workspaces it syncs with | Yes | Yes | No | Yes |

**Wake is dead on every platform.** The Mac never sets `canWakeMac` to true (`cstate-macos/Sources/CState/RemoteEnergyController.swift:30`), so the iPhone's Wake button never shows.

### Devices: iPhones and iPads

| Feature | Mac | iPhone (other phones) | Watch | Web |
|---|---|---|---|---|
| Battery with graph and estimate | Yes | Yes | Percent only | Yes, 2-day chart |
| Model, system, network, temperature | Yes | Yes | No | Yes |
| Ping | Yes | Yes | Yes | Yes |
| Ring, send link or text, refresh | Yes | Yes | No | Yes |
| Run a shortcut | Yes | No | No | Yes |
| Remove the phone | Yes | No | No | Yes |
| Report history | Battery sources | No | No | Admins only |

### Teammates' devices

All three read-only: Mac, iPhone and Web list name, owner, state and battery, with no detail page and no actions. The Watch shows whatever Cloud returns. **The Mac and iPhone rows leave out temperature**, although the sharing footer promises it (`CSTeamDevices.swift:18` and `:91`).

### AI agents

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Prompts: library, team, labels, sharing | Yes | Yes | No | Yes | No | No |
| Skills: read team, server, staff picks | Yes | Yes | No | Yes | No | Yes |
| Skills: upload, edit, delete | Yes | No | No | Yes | No | Yes |
| Skills: install on this computer, skills.sh | Yes | No | No | No | No | Yes |
| Agent sessions, board, start an agent | Yes | No | No | No | No | No |
| Usage, limits, credits | Yes | Yes, per Mac | No | No | Security AI spend only | No |
| Planned work queue | Yes | No | No | No | No | No |
| Approval hook for Claude Code, MCP server | No | No | No | No | No | Yes |

### Security

| Feature | Mac | iPhone | Watch | Web | Console | CLI |
|---|---|---|---|---|---|---|
| Findings: dismiss, snooze, reopen | Yes | Yes | No | Yes | Yes | Yes |
| Fix: suggest, agent, fix PR | Yes | Agent only | No | Yes | Yes | Yes |
| Repositories, scans, dependencies | Yes | Yes | No | Yes | Yes | Yes |
| Responses: approve, deny, retry, undo | Yes | Yes | No | Yes | Yes | Yes |
| Updates, servers, surface | Yes | Yes | No | Yes | Yes | Yes |
| Suppliers and news | Yes | No | No | Yes | Yes | Yes |
| Tests (pen tests, checks) | Yes | Yes | No | No | Yes | Yes |
| Threats | Yes | Yes | No | Part: no reach devices | Yes | No |
| Decoys, breaks, backup job | Yes | Yes | No | No | Yes | No |
| Rules, runners, connections | Yes | Read | No | Part: on and off only | Yes | Runner only |
| AI keys | Yes | Batch switch only | No | Yes | Yes, plus model choice | Yes |
| SARIF and SBOM | No | No | No | No | Export | Yes |
| This Mac checks (FileVault, firewall) | Local | No | No | No | No | No |

### Widgets, intents and system features

| Feature | Mac | iPhone | Watch |
|---|---|---|---|
| Workspace status widget | Yes | Yes | No |
| Mac widgets (battery, heat, fan, agents, power…) | No | Yes, 7 | Device complication |
| Inbox, monitors, on-call complications | No | No | Yes |
| Controls | No | Open inbox, post incident | Newest page |
| Live Activities | Sender only | Mac session, page | No |
| Shortcuts: status, post incident, open a place | Yes | Yes | Acknowledge, open page |
| Shortcuts: ring, send, run shortcut on a phone | Yes | Ring only | No |
| Shortcuts that control a Mac | No | No | No |
| Share extension | No | Yes | No |
| Spotlight | Yes | Yes | No |

## 3. Missing features, per platform

### Mac

- A detail page for another Mac, with its figures, commands and history.
- Figures for Macs on the cState account (`CStateDevicesPane.swift:202`).
- Other Macs in the sidebar, Inbox and alerts.
- Push notifications when the app is closed.
- Real shift editing, cover decline and withdraw, and escalation (sample only now).
- Incident list filters by severity, type, component and pinned. The README promises them.
- Uptime % and a response-time chart for a monitor.
- Widgets for Macs, devices and AI usage. Control Center controls.
- Rename a workspace, accept an invitation, delete the account.

### iPhone and iPad

- Reply to an agent question with text. The Watch can.
- "Sleep Mac when agents finish" and "Shut down when agents finish". The Mac offers them, but the screen filters them out (`CSPhoneDevices.swift:267` before today's edit).
- CPU and memory of a Mac on its page. Only the Live Activity shows them.
- Remove a Mac or a phone.
- Run a shortcut on another phone.
- Low-battery notification for another phone.
- Uptime % and a response-time chart for a monitor.
- Real shift editing, cover decline and withdraw, and escalation (sample only now).
- Skill upload, delete and install. Security suppliers, news, rules and runners.

### Watch

- Post a new incident, list incidents.
- Add, edit or pause a monitor.
- Request cover.
- Restart, shut down, display and lid controls for a Mac.
- A link to buy when the workspace is not paid. The locked screen has none.

### Web

- Lid-closed limits and Wake for a Mac.
- Memory on the Mac page. `MacView::memory()` exists, and the Watch API uses it.
- Macs in the low-battery Inbox list (`InboxController.php:37` reads phones only).
- Down monitors and low batteries in the navigation count.
- A note field for approve and deny.
- AI usage and limits of a Mac.
- Delete a schedule or a person. Many-step escalation. Routing by component, kind and time.
- Incident response and postmortem.
- Security tests, SARIF and SBOM, decoys, breaks, reach devices, model choice.
- Web Push, so pages arrive with no open tab.

### Console

- Approvals and agent asks.
- Person alerts.
- Notification channels.
- Skills.
- Devices.

### CLI

- On-call reads and page actions (acknowledge, resolve, cover).
- Monitors on a server (only the local engine).
- Incident updates through the server. `create` writes local Hugo files only.
- Person alerts other than send and resolve by key.

## 4. Data that arrives but is not shown

### iPhone

From `CompanionMacStatus` (`cstate-ios/Sources/CState/CompanionProtocol.swift:717`):

- `systemLoad` (CPU, memory): Live Activity only.
- `chargingWatts`: never shown.
- `remoteWork`: drives notifications only.
- `operatorSummary`: never shown.
- `wakeDisplayWhenAgentsFinish`: no row and no switch.
- `cooling.state` and `cooling.message`: never shown, so "Fan control is not available" never appears.
- `fans.targetRPM` and `maximumRPM`, `energyConfidence`, `manualSession.startedAt`: never shown.
- `operatorSnapshot`: only `threads` and `sharingEnabled` are used.

### Mac

- For iCloud Macs, everything except battery % and session count.
- For account Macs, everything except the report time.
- The `expensive` flag of a phone's network (cellular or hotspot): decoded, never shown.
- Teammates' device temperature.

## 5. Server features with no client

- **No caller:** `GET /v1/monitors/:id/uptime`, `GET /v1/security/log`, `GET /v1/auth/me`, `GET /v1/limits`. The uptime endpoint could feed the missing app charts.
- **Console only:** subscribers, metrics, upstreams, migrations, maintenance calendar, incident response and postmortem, team and audit, imports, component sync, record preview, monitor clone, on-call preview, security usage, provider models.
- **CLI only:** `POST /v1/pages`, `POST /v1/alerts` and `alerts/resolve`, creating and waiting on asks, SARIF import, runner machine routes.
- **Apps only:** `POST /v1/devices/alerts`.
- The security threat routes were missing from `monitorbot/api/openapi.json` (fixed, section 7).

## 6. Local by design

These stay on one platform on purpose (plan 032, section 2):

- AI models on the device, starting agents, agent chats.
- This Mac pages: cooling, storage, network, power, floating panel, menu bar, Dock.
- Installing skills on a computer.
- Widgets, Live Activities and critical alerts where the system supports them.

## 7. Fixed the same day

These were bugs: data that arrived but was hidden, actions the Mac offered but a screen left out, and text that promised more than shipped.

**iPhone**

- The Mac page had no battery. It now has a Battery row under heat, power and fan: Charging, Plugged in or Full, red at 20 % on battery, and "Charger too weak". The Mac's list row and "Sensors and details" show it too.
- The Power card leaves out "Sleep when agents finish" and "Shut down when agents finish" no longer. They show while agents run and the Mac allows them. A waiting one says On.
- "Sensors and details" shows CPU, memory, the cooling control and the Mac's cooling message, so "Fan control is not available" now appears.

**Mac**

- A Mac on the cState account now shows Awake, agent sessions, battery and a weak charger, like an iCloud Mac. Before, it showed only the report time.

**iPhone and Mac**

- A teammate's shared device shows its system and, when warm, its temperature. The sharing note promised this.
- A phone on another phone's hotspot shows "Wi-Fi · phone hotspot".

**Web**

- The inbox "Needs a look" lists low Mac batteries, not only phones.
- The navigation count now adds down monitors and low batteries, as plan 032 promised.
- Deny on an agent's ask opens a Reason field. The agent gets the reason.
- The Mac page shows memory beside CPU.

**Build and docs**

- The iPhone simulator build no longer fails to link. The engine library has no Intel simulator part, so the app target skips it (`EXCLUDED_ARCHS` in `cstate-ios/project.yml`).
- The Mac README no longer claims incident filters for severity, type, component and pinned, or sorting. The Mac has tabs and search only.
- `monitorbot/api/openapi.json` lists the threat routes: threats, devices, decoys, backup job and breaks.

Still open as features, not bugs: everything else in sections 1–5, for example a detail page and commands for other Macs on the Mac, on-call editing in the apps, Web Push, Mac push and Mac widgets.

## 8. Limits of this audit

- It reads code. It does not run each feature. Sample-only and hidden features were found by reading the gates.
- The Mac column is the direct build. The App Store build also drops: monitors on the Mac, direct connections, the runner, cooling and lid controls, hotfixes, Tailscale, starting agents (so chat replies are copy only), storage delete and This Mac security reads.
- The iPhone needs the monitorbot engine library for "Where monitors run". Without it, that screen is hidden.
- Plan 032 section 10 lists Web items that are not proven with real accounts: a real approve or deny of a security response, fix PRs, the GitHub repository list, an AI key that the provider accepts.
- html-embed and support-integrations read only the public status feed. They have no account features, so they are not in the tables.

## 9. Built the same evening

Nothing here is committed yet, and nothing was run in a simulator. Each part passed its own build or narrow tests.

### Server (monitorbot)

- `DELETE /v1/oncall/members/{id}` and `DELETE /v1/oncall/schedules/{id}`. They answer 409 when a schedule would have nobody, or while an open page uses it.
- `POST /v1/oncall/covers/{id}/decline` and `/withdraw`. Accepting a declined or withdrawn cover now answers 409.
- `GET /v1/status` capabilities `oncallRemove` and `coverDecline`. New `GET /v1/devices/alerts`.

### Console

- Inbox: approvals with a reason, person alerts, the device alerts log.
- Notification channels: add, test, edit, turn off and delete.
- Skills: list, read, upload and delete.
- On call: delete people and schedules, decline and withdraw covers.

### Web and Cloud API

- On call, incidents, security, admin tools, the Mac page and approve with a note, as plan stream B listed.
- App API: signed-in places, invitations, export, import, workspace rename, transfer and delete. Changes that lose data need a recent sign-in (428).
- Watch API: incidents, monitors, cover, more Mac commands, a buy URL.
- A Mac can register for push (`platform` `macos`). It never gets critical alerts or Live Activities.

### Mac and iPhone

- **Mac:**
  - A page for each other Mac, with figures, commands and history.
  - Other Macs in the sidebar and in the Inbox.
  - Incident filters and sort.
  - Widgets for Macs, batteries and AI usage. Keep awake and Blackout in Control Center (macOS 26).
- **Both:**
  - On call: schedules, people, escalation steps, one-off shifts, cover decline and withdraw, and paging by hand.
  - Monitor uptime and an answer-time chart (1 h, 24 h, 7 d).
  - Approve or deny with a note.
  - Workspace tools: import, backup, subscribers, metrics, upstreams, component sync, audit, maintenance calendar, plan limits, record preview, monitor export and duplicate.
  - Account: signed-in places, joining from an invitation link, and the owner's rename, transfer and delete. Export, import and account delete were already in Settings → Your data.
  - Shortcuts that control a Mac: status, keep awake, end, display, lock, sleep, cooling, wake.
  - Wake a sleeping Mac. Each Mac reports its network port, its network and "Wake for network access". An awake Mac on the same network sends the Wake-on-LAN packet. `canWakeMac` now means "can wake other Macs".
- **iPhone:**
  - Remove a Mac or a phone. Run a shortcut on another phone. A low-battery notification for another phone.
  - The hidden Mac data is now shown.
  - Security suppliers, news, rules, runners, tests and the security log. Skill upload and delete.
- **Mac push:** the app registers and sends its token to cState Cloud. `build.sh` adds the push right only when the profile has it.

### Watch

- Incidents and posting one. Pause, resume, add and edit a monitor; an edit sends only the changed fields. Request cover for one of your next shifts. A buy link on the locked screen, US storefront only. Restart and shut down a Mac, with a confirmation.

### CLI

- `cstate oncall`, with ack, resolve and cover request, accept, decline and withdraw.
- `cstate monitor --monitorbot` (list, show, add, edit, pause, resume, run, archive, uptime).
- `cstate incident list|show|create|update|resolve` through the server. `cstate alerts` with ack and done.
- `cstate ask answer --note`.

## 10. Still open

- **Mac push needs the portal step.** Push must be on for the App ID `com.uncascade.cstate.macos`, and a Developer ID profile with the push right must be embedded. Until then, the Mac polls as before.
- **Server and docs differ:** `api/openapi.json` does not match these routes:
  - `/v1/imports/preview` needs scope `monitors`.
  - `/v1/records/preview` takes `{record, id?}`.
  - `/v1/maintenance/calendar` answers `{ics}`.
  - `/v1/team/audit` needs admin.
- **Server limits found:**
  - Subscribers, metrics and upstreams have no delete route.
  - `POST /v1/components/sync {}` reuses the stored list, so monitors added later never join.
- **No universal links.** An invitation email cannot open the apps. `applinks:cloud.cstate.app` is missing from the domain file and the entitlements.
- **Not built:** Web Push (skipped by decision), wake from the Web (a page cannot reach a local network), hard delete of monitors and incidents (the server archives them on purpose), on-call route editing in the apps, MCP tools for the new CLI commands, zip skill upload, supplier watch-word editing, and the Mac "Scans and alerts" setup.
- **Unproven:**
  - A real wake of a sleeping Mac, and the local network prompt on the waking Mac.
  - Pushes to the Mac.
  - Every app screen by hand.
  - The Console folder picker for skill uploads.

