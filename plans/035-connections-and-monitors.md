# 035 — How everything connects, and monitors first

Status: **phases 1 to 4 are built**, and most of phase 5, 2026-12-24. Hosting (phase 6) and Android are not. Section 14 says what differs from this plan and what is not proven.

It replaces two decisions of [024](024-backend-wiring.md): "one status page = one workspace" and one container per page.

## 1. The result we want

- A person opens cState, presses **Add a monitor**, picks what to watch and where it runs. The first check runs at once.
- A monitor can run on this Mac, on a server set up with one command, or later at cState.
- Devices and servers find each other directly. Our cloud carries as little as possible.
- The person picks who may hold a copy of their data: cState, their own iCloud or Google Drive, their own server, or nobody.
- Every prompt, device and monitor shows where it is kept.

## 2. Words

| Word | Meaning | Today in the code |
| --- | --- | --- |
| Account | One person | `User` |
| Workspace | A team, its bill and what it shares. It holds many monitors and status pages | Cloud: `Team`. Apps: `CSStore.Place` |
| Monitor | One thing that is watched: a site, a port, a job, a device | MonitorBot monitor |
| Location | Where a monitor runs: this Mac, a server, cState | MonitorBot server or worker. Cloud calls it `Workspace` |
| Status page | A view that shows chosen monitors, public or private | One Hugo site per MonitorBot |

- `Workspace` means two things today. In Cloud it is a server; in the apps it is a team.
- Fix: Cloud's `workspaces` become `locations`. The old API path stays as an alias until no build uses it.
- People never need the word MonitorBot. They see monitors and locations.

## 3. What exists today

| Part | State |
| --- | --- |
| Mac and iPhone, same Apple Account | Works through CloudKit. No server of ours |
| Mac and iPhone, cState account | Works through Cloud, with polling. A Mac asks about every 10 seconds, an iPhone every 15 |
| Prompts, stars, labels | Cloud only. Not in iCloud. A failed sync shows nothing |
| App to MonitorBot | A web address and a token. The server needs a domain and TLS |
| Checks from another machine | MonitorBot workers. They call out to one coordinator over HTTPS |
| Hosted MonitorBot | Code for one Docker container per workspace is in Cloud, switched off |
| `cstate` command in the Mac app | In the direct build. It uses the person's own Node. It cannot create a monitor |
| Direct connection between devices | Nothing |
| End-to-end encryption | None. Cloud encrypts what it stores, and our server holds the key |

**Load on our cloud.** Polling is the cost, not storage. 1,000 Macs that ask every 10 seconds make 100 requests a second.
Prompts are small text. So direct connections must first replace the polling of devices.

**MonitorBot, measured today** (this Mac, made-up history, history code only):

| Monitors | Check every | Plan asks for | Kept | Memory | CPU for history |
| --- | --- | --- | --- | --- | --- |
| 50 | 60 s | 30 days | 30 days | 0.5 GB | under 1% |
| 50 | 30 s | 30 days | **17 days** | 0.6 GB | under 1% |
| 100 | 60 s | 90 days | **35 days** | 0.9 GB | under 1% |

- The CPU problem in the older notes is fixed: a check now appends one line to a small file.
- The memory problem is not. All history sits in memory. The hosted container limit is 512 MB.
- A monitor keeps at most 50,000 results. A new setup checks every 30 seconds, so it keeps 17 days. That is why the history is shorter than the plan promises.
- Monitors do not block private addresses. On a person's own machine that is useful. On our server it is a hole.

## 4. The model: a path and a place

The four ways in the first idea mix two questions. Keep them apart.

**The path: how two devices talk now.** cState picks it. Nobody has to choose. In this order:

1. Same network, directly.
2. Over the internet, directly.
3. Through a relay that forwards encrypted packets and cannot read them.
4. Through a mailbox, when the other device is off. The mailbox is the place below.

**The place: who keeps a copy, for when a device is off.** This is the setting.

| Choice | Who holds the copy | Good for | Limits |
| --- | --- | --- | --- |
| **Automatic** (default) | iCloud when every device is from Apple, and cState Cloud when signed in. Each covers for the other | Most people | — |
| **cState Cloud** | cState | Mixed devices, the web portal, no thinking | cState can read it, as today |
| **My own cloud** | The person's iCloud or Google Drive | People who trust Apple or Google more | iCloud: Apple devices only |
| **My own server** | A location of the person or the workspace | Companies | It must stay on |
| **Only my devices** | Nobody | The most private | Two devices must be on at the same time |

- The option you did not list is **My own server**. MonitorBot is always on, so it is the natural meeting point. It also answers the enterprise case.
- The mesh is not one more option. It is what the last two choices become with several devices: each one holds an encrypted copy and passes changes on. An always-on Mac or server then does the work of a cloud.
- We do not route packets through other people's devices. A relay does that better.

**iCloud and Google Drive never sync with each other.** A person has one place at a time.

- Only iPhone, iPad and Mac: iCloud is offered.
- With an Android or Windows device: iCloud leaves the list. Google Drive, cState Cloud and an own server stay, because they work on each system.
- When a person adds an Android phone, cState asks once where to move the copy, and then moves it.
- Google Drive comes with the Android app, not before. Its app folder needs only the [`drive.appdata` scope](https://developers.google.com/workspace/drive/api/guides/appdata), which Google lists as non-sensitive.

**Workspace data follows the workspace.** The owner picks the place for shared prompts, monitors and incidents. A personal choice covers personal data only. A company can lock both through device management.

## 5. What travels, and what must go through us

| Data | Path | Kept in |
| --- | --- | --- |
| Live figures of a Mac or server | Direct, else relay | Nowhere |
| Commands to a Mac | Direct, else the place | The place, until done |
| Personal prompts, stars, labels, settings | Direct, and the place | Each own device and the place |
| Workspace prompts, skills, monitors, incidents | Direct to the location | The location and the workspace's place |
| Check history | — | The location that ran the check |
| Files between devices | Direct, else the place | Nowhere after delivery |
| Alerts | Apple or Google push | See below |

**Alerts always pass our server.** iOS stops a background app, so no other device can wake it. Only Apple's push can, and only we hold the key for our app.

- With an own server or only own devices, the alert is encrypted for the phone. cState and Apple see that an alert was sent, and when, not its text.
- A person who wants nothing from us uses Slack, ntfy or email from the location instead.

**What "zero data retention" may promise.** Accounts, bills and device keys stay with us. Everything else is encrypted, and the relay keeps nothing on disk. The relay still sees network addresses while it runs. Say exactly this and no more.

## 6. How the direct connection works

**Library: [iroh](https://iroh.computer/blog/v1).** Version 1.0 came out in June 2026.

- A device is known by its key, not by an address. So a server needs no domain, no TLS setup and no open port.
- It tries a direct path first and falls back to a relay. All traffic is encrypted between the two ends.
- We can run the relay ourselves.
- It has Swift and Kotlin bindings. The ready Swift build covers iOS and Apple silicon, and our Mac app also runs on Intel. So we build the bindings ourselves.

Not chosen: WebRTC (large, made for calls), Tailscale (a second app and account), Multipeer (Apple only, nearby only).

**Trust**

- Each device and location makes its own key. The private part stays in the Keychain or in a file with owner-only rights.
- With cState Cloud, the account introduces a new device. It shows on the others.
- With an own server or only own devices, a new device must be approved on an old one, with a QR code or a short code. Our server cannot add one silently.
- Removing a person from a workspace makes a new workspace key. Old copies they already have stay readable to them.
- Encrypted places need a recovery code. Without it and without a device, the data is gone. The app must say so before it switches.

**Merging changes**

- The rules exist: each prompt has a time, deletes stay as markers, the later change wins. Today they run in PHP on our server.
- Move them into the shared core, so iCloud, Drive, a server and two phones give the same answer. The PHP and the core pass the same test files.

## 7. Language: Rust, in parts

MonitorBot is JavaScript on Node today. Move the core to **Rust**.

- One file to install, without Node. The Mac app, a server and a container then run the same program.
- The same core goes into the iPhone, Mac and Android apps: keys, connection, merging. Go would work for a server, but it is heavy inside a phone app.
- iroh is Rust.
- MonitorBot ships 127 packages. Fewer parts from others is the real security gain.

**What Rust does not fix.** JavaScript is memory-safe already. The hole found so far, checks against private addresses, is a logic error. It would be the same in Rust. Tests for these cases matter more than the language.

**Not everything at once.** About 490 KB of code is monitoring, incidents, on-call and the API. The security scanner is 620 KB more and stays in Node as an optional part. The API description (`api/openapi.json`) is the contract: the new program must give the same answers before it replaces a part.

History goes into SQLite in the new program. We do not build that twice, so the Node version keeps its limits until then.

## 8. Adding a monitor

One sheet with three steps, the same on Mac, iPhone and web. Each choice has a still picture, in the style of the brand.

1. **What do you want to watch?** Website or API · Server · Port · Certificate · DNS · Scheduled job · This device. Then one field, for example the address.
2. **Where should it run?**
   - *This Mac* — "Runs while this Mac is awake." On an iPhone: the name of a linked Mac.
   - *A server you have* — the list, with a green dot for each one that is connected.
   - *A new server* — one command and a copy button. The sheet waits and shows the server when it arrives.
   - *cState* — admins only until we sell it.
3. **Who should know?** Me · The person on call · A status page. All can be changed later.

After **Create monitor** the first check runs in the sheet and shows its result.

- The switcher at the top left lists workspaces, then **Add a monitor**. Status pages move to their own list inside the workspace.
- "Connect an existing server" and "Follow a status page" stay as small links in the sheet.
- A Mac that sleeps shows "Not watched from 01:10 to 07:45". It never shows as an outage or as uptime.

**The one command**

```bash
curl -fsSL https://cstate.app/install.sh | sh -s -- --join K7QF-29XM
```

- The code works once and for 10 minutes. The server calls the app, not the other way round.
- The script checks the signature of the program, makes a user without root rights, and starts a service.
- Before it runs, the sheet links to the script and to the same steps by hand.
- Remove: `cstate monitor uninstall`.

**The command line does the same**

```text
cstate monitor add https://example.com --on this-mac
cstate monitor list
cstate monitor pause <id>
cstate locations
cstate join <code>
```

## 9. Prompts: show where each one is kept

- **Default:** yours, on all of your devices. No badge.
- **Shared:** the tile of the workspace. Its tooltip names the people who can see it.
- **Only on this Mac:** a crossed-out cloud and the words. The tooltip says why.
- A filter next to Skill and Sort: Anywhere · All my devices · the workspace · Only this Mac. It shows only when there is more than one kind.
- The "Your notes are prompts now" card is gone.

Later, with phase 4: "Waiting to sync" when a change has not reached the place yet.

## 10. Order of work

Each phase works without the next one.

| Phase | What | Done when |
| --- | --- | --- |
| **1. Monitors first, on the Mac** | New words in the apps. The three-step sheet. The direct Mac app brings today's MonitorBot next to `cstate` and keeps it running. `cstate monitor` commands | You add a monitor in your admin workspace and in Terminal. It runs on the Mac, fails when you break the site, and your iPhone gets the alert |
| **2. The direct connection** | Rust core with keys, pairing and iroh. First Mac and iPhone, then app and location | An iPhone on 5G controls a Mac at home with Cloud polling off. A blocked network uses the relay |
| **3. One command on a server** | `install.sh`, join codes, server list | A clean server appears in the app from one pasted command. It has no domain and no open port |
| **4. The place** | The setting, shared merge rules, prompts in iCloud, own server, encryption, recovery code | With Cloud blocked, a prompt still moves from Mac to iPhone in each choice |
| **5. The new engine** | Checks, history, incidents and alerts in Rust with SQLite. Several status pages per location | 100 monitors with 90 days of history use under 150 MB. The Node tests of the API pass |
| **6. Hosting** | One container per workspace, private addresses blocked, backups, billing | A paying test workspace gets its location without a manual step |
| Later | Android with Google Drive, then Windows and Linux | — |

**Limits to know**

- *Phase 1 on the iPhone:* alerts arrive, and the iPhone cannot open a monitor on the Mac before phase 2.
- *Mac App Store build:* it may not start other programs. It gets local monitors in phase 5, when the engine is part of the app. Until then only the direct build runs them. Direct connections there also need the incoming-network entitlement, which must be tested.
- *A Mac that is off cannot report that it is off.* A second location or Cloud must notice the silence.
- *Hosting waits for phase 5.* Otherwise a container of 512 MB is too small for the Team plan.

## 11. Changes to data

| Where | Change |
| --- | --- |
| Cloud `workspaces` table | Becomes `locations`. New: `kind` (`mac`, `server`, `hosted`), `endpoint_id` (public key), `last_seen_at`. `base_url` may be empty |
| Cloud API | `teams/{team}/locations`. `teams/{team}/workspaces` stays as an alias |
| Cloud `teams` | New: `storage` (`cloud`, `own_cloud`, `own_server`, `devices`) |
| Cloud `users` | New: `storage`, and a list of device keys |
| Monitor | `showOnPage` (yes or no) becomes `pages` (a list of page ids) |
| Billing | Monitor and history limits count per workspace, not per page |

## 12. Still open

1. Monitor limits. The site says 10 and 50. The older notes say 30 and 100. Decide before phase 6, with memory figures of the new engine.
2. Where our relay runs. For development, iroh's public relays are enough.
3. The web portal cannot read encrypted places. Either it shows less, or the browser gets a key of its own.

## 13. Not verified

- iroh in our apps: battery use, app size, and how often a direct path works on mobile networks.
- The older prices for servers were not checked again.
- The memory figures cover history only, not a running MonitorBot with real checks.

## 14. What is built, and what differs

**Built**

- `monitorbot/engine`: the Rust program and library. Checks, history, incidents, alerts, backups, connections and merging. Both apps, the CLI and `install.sh` use it.
- `monitorbot/engine/bot`: MonitorBot in Rust, with the same API and state files as the Node version. It has on-call, response, Security and posts to a status page. The program runs it as `cstate-monitor bot`, and the Mac app uses it. The Node version stays.
- Both apps: the three-step sheet, **Where monitors run**, pairing with a code or through the account, sharing with a workspace, channels per computer, and the place for prompts.
- Cloud: `direct_devices`, `locations`, and personal alert keys. See "Direct connections and shared locations" in its README.
- New, not in the plan: **backups**. A monitor names up to five computers that go on when the first one is silent.

**Decided while building**

- One Rust program from the start. The Mac app never shipped the Node version, so phase 1 and phase 5 became one step.
- Cloud got two new tables. `workspaces` keeps its name, and there is no `storage` column: the place is a setting of the device.
- `space` in the engine is the id of the Cloud team. A person's own monitors have none. A teammate's device has one space for each computer, and the first workspace wins.
- Own computers have no monitor limits. Limits are for hosting only.
- Copies in iCloud and on an own server are not encrypted a second time, so there is no recovery code. An own server can read the prompts that it keeps.
- The place is chosen for prompts, stars and labels. Workspace prompts stay in Cloud.

**Tested on 2026-12-24**

- On a Linux server over the internet: install, pairing, a check, takeover by the Mac after 45 seconds, hand-back in 5 seconds, the relay with the direct way blocked, and removal. It used 24 MB of memory.
- With two accounts on a local Cloud: a teammate's iPhone got the shared monitors without a code and lost them when sharing stopped.
- 100 monitors, a check each minute, 90 days of history: 25 MB of memory, 273 MB on disk, answers in under 6 ms. The goal was 150 MB of memory.
- Alerts from the engine open and close in Cloud. Prompts moved from Mac to iPhone without an account.

**Not proven**

- iCloud for prompts: it needs a signed app and the record type `PromptLibrary` (fields `library`, `updatedAt`) in the production schema.
- A push on a real iPhone, the QR scanner, battery use, and an iPhone on a mobile network.
- The relay is the public one of iroh. Run our own before many people use this.

**Not built:** hosting at cState, Google Drive, Android, Windows, on-call rotations for the monitors of the engine (MonitorBot has them for its own), several status pages for one engine, and records of the engine on a public status page.

### Added on 2026-12-25: peer to peer for the devices

- **Direct.** The iPhone asks a Mac itself for status, history, commands and files. The program on the Mac carries this under `/v1/mac`.
- **Through your computers.** A server or Mac of the person keeps sealed items under `/v1/mesh` for a device that is off.
- **Sealed.** The devices share one key, and computers that keep items cannot open them. A server never gets the key.
- **What goes this way.** The Mac's status, files from the iPhone to the Mac, and prompts with the place **Only my devices**.
- **Fallbacks stay.** iCloud and cState Cloud work as before. A command runs one time, whichever way brings it.
- **Not end to end encrypted.** cState Cloud needs readable data for the web portal and Live Activities. Phone alerts are not sealed.

Tested with an iPhone simulator, a test Mac and a test server on one computer. Not proven: a real iPhone, a mobile network, the relay, or the signed Mac app. Servers need a new Linux build of the engine. The Mac App Store build has no direct link.
