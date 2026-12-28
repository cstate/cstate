# 038 — Control the Mac from the phone: actions, terminal, screen, virtual desktop

Status: **built on 2026-12-27, not released.** Steps 1 to 5 of section 10 are in the code. The contract is [monitorbot/docs/live.md](https://github.com/cstate/monitorbot/blob/main/docs/live.md). [What differs from this plan](#14-built-and-where-it-differs) is in section 14. Section 11 has what I measured before the work. Section 12 says what is not proven.

**The problem.** The phone can put the Mac to sleep, lock it and keep it awake. It cannot open an app, type a command, or show what is on the screen.

**The idea.** One encrypted link, four levels. Each level is useful alone, and each one needs more trust than the one before:

1. **Actions**: run a shortcut, open or quit an app, change the volume, copy text. No video.
2. **Terminal**: a shell that goes on when the phone leaves.
3. **Screen**: see one window or the whole desktop, then control it.
4. **Virtual desktop**: an extra display on the Mac in the shape of the phone.

The link of [plan 035](035-connections-and-monitors.md) already connects the two devices without an open port. So the largest part of a remote desktop, reaching the Mac from anywhere, is mostly there.

## 1. What you can do when it is done

1. A monitor is red. You open the Mac in cState, open a terminal, and restart the service. You leave the app, come back, and the output is still there.
2. An agent asks something that a notification cannot answer. You tap **Show window** and see only that window.
3. You run one of your own Mac shortcuts from the phone, the Lock Screen, or Siri.
4. You open `localhost:3000` of the Mac in the phone's browser view, with live reload.
5. You open a virtual desktop in the phone's shape. Text has a readable size, and the person at the Mac keeps their own screen.
6. On a half-folded iPhone Duo, the Mac is on the upper half. The keyboard and the trackpad are on the lower half.
7. The Mac shows that somebody controls it, and one click there ends it.

## 2. What exists today

| Part | State | Gap |
| --- | --- | --- |
| Encrypted link, phone to Mac | `monitorbot/engine/src/net.rs`: iroh 1.7.0, direct first, relay as fallback, the device is the key | Only one question and one answer, as text, up to 8 MB. No stream that stays open |
| Core library in the iPhone app | `src/ffi.rs`, `cs_core_request` | Text only. No bytes, no stream |
| Who may control the Mac | `engine/control.rs`: only the owner's devices. Never a teammate, a backup or a server | One right for everything. A terminal needs its own |
| Commands | Sleep, wake, lock, restart, shut down, keep awake, cooling | No app, shortcut, volume, clipboard or window |
| Files | Both ways, up to 25 MB | Enough for now |
| Mac app, direct version | Not sandboxed. launchd keeps `cstate-monitor` running | No screen capture, no input, no terminal |
| Mac app, App Store version | Sandboxed. It has no direct link | It cannot be controlled. It stays without these features |
| Relays | The public ones of the iroh project | Too slow for video, and not meant for production (sections 11 and 6) |

## 3. Ideas, and what was chosen

| Idea | Verdict |
| --- | --- |
| **A. Actions without video** | **Chosen, first.** Small work, no scary permission. This Mac alone has 118 shortcuts |
| **B. Terminal in cState** | **Chosen, second.** Text works even on a slow relay. It also works on Linux servers |
| **C. Own remote screen over our link** | **Chosen, third.** Nobody has to set up a VPN or open a port |
| **D. Virtual desktop in the phone's shape** | **Chosen, fourth.** It solves tiny text, the main problem of a desktop on a phone |
| **E. The Mac's `localhost` on the phone** | **Chosen**, together with the terminal. Small, and I tested the method |
| **F. Native controls instead of pixels**: buttons, lists and menus of a Mac app, drawn by iOS | **Later, as an experiment.** This is the real "custom remote desktop". I found no phone app that does it |
| G. Links to Jump Desktop, Screens or an SSH app | Not as the answer. `jump://?host=…` exists, but the person sets up two apps and a VPN |
| H. Apple's Screen Sharing (VNC) as the base | **No.** Attackers used [CVE-2026-65400](https://www.malwarebytes.com/blog/news/2026/08/update-your-mac-screen-sharing-vulnerability-exploited-in-the-wild) in August 2026 and needed no password. It also needs a reachable port |
| I. Build on [Sill](https://github.com/Saffsanity/sill) completely | No. It has no relay, no terminal and no agents. But we use parts of it (section 5) |
| J. RustDesk, Sunshine or Moonlight code | No. AGPL and GPL do not fit the closed iPhone app |
| K. A second macOS in a virtual machine | Not now. It is the only true separation from the person at the Mac, but it is a large product |
| L. Another remote control for Claude Code | **No.** [Anthropic has one](https://code.claude.com/docs/en/remote-control). We show the window or the terminal of the agent |

**The strongest objection:** "There are more than ten such apps, and Sill is free." That is true. cState does not win as a remote desktop. It wins when the screen is one tap from the alert, the agent and the server. So the screen is a part of **Devices**, not a product of its own.

**This changes plan 036.** It says "no new remote terminal for agents". That stays true for a separate product. A terminal of your own Mac or server, one tap from its alert, is repair work. If you accept this plan, that line gets this exception.

## 4. Decisions

| Question | Decision | Why |
| --- | --- | --- |
| Way to the Mac | Our iroh link, with a second protocol name `cstate-live/1` | Old versions ignore it. The JSON questions stay as they are |
| Relay | Our own, before anybody outside gets the screen | The public relay carried 0.1 of 4 Mbit/s |
| Who captures and types | A small helper, `cState Remote.app`, in the direct Mac version | The right to control everything does not sit in the main app |
| Video | HEVC from Apple's encoder in low-latency mode. One stream for each frame | 7 to 9 ms to encode. A lost frame does not stop the others |
| Slow connection | Skip frames, then lower the bitrate. Never queue | Delay fell from 4 seconds to 41 ms in the test |
| Lost frame | Repair from an older picture that the phone has | 20 KB instead of 231 KB |
| Terminal on the phone | [SwiftTerm](https://github.com/migueldeicaza/SwiftTerm), MIT | A UIKit view, mature. libghostty is newer and had the same dictation problems |
| Terminal on the Mac | A holder process for each session, in Rust. No tmux needed | It survives an update of cState. tmux is not on every Mac |
| Order of trust | Look first. Control is a second switch | Looking needs one normal permission. Control needs the strongest one of macOS 27.3 |
| Start of a session | Face ID on the phone signs it, and the Mac checks the signature | A stolen open phone, or a program on the Mac, cannot start one |
| Teammates | Never | A Mac holds everything of one person |

## 5. How it works

```
iPhone                                         Mac
cState app                                     cstate-monitor (Rust, launchd)
 ├─ screen view, terminal, keys                 ├─ checks device, grant, signature
 └─ core library ══ cstate-live/1 ══════════════┤
       direct, or our relay (cannot read it)    ├─ terminal holder ─ shell
                                                ├─ port ─ localhost:3000
                                                └─ private socket ─ cState Remote.app
                                                       ├─ ScreenCaptureKit → HEVC
                                                       ├─ clicks and keys
                                                       └─ cstate-display (virtual display)
```

**Streams in `cstate-live/1`**

| Stream | Direction | Priority | Content |
| --- | --- | --- | --- |
| Control | Both, one, stays open | Highest | JSON lines: start, ready, pick a window, size, bitrate, locked, stop with a reason |
| Input | Phone to Mac, one | Highest | Pointer, buttons, scroll, keys, text |
| Terminal | Both, one for each terminal | High | Type, length, bytes: output, input, size, snapshot |
| Sound | Mac to phone | Middle | Later |
| Video | Mac to phone, one for each frame | Low, newest first | Number, time, kind (full, normal, repair), bytes |
| Port | Both, one for each connection | Low | The bytes of one TCP connection |

**Rules for video**

- At most two frames are on their way. If both are, the next frame is skipped.
- A frame that is older than 250 ms is stopped, and its stream is reset.
- The bitrate goes down when frames wait longer than 30 ms. It goes up slowly when they wait less than 10 ms. [Airhand](https://github.com/taizilongxu/airhand) uses these limits, and they are our start values.
- Nothing is sent when nothing changes. ScreenCaptureKit reports this for each frame.
- The phone confirms the pictures it has. After a loss, the encoder goes on from a confirmed one (`kVTCompressionPropertyKey_EnableLTR`).
- When the app goes to the background, video stops at once. The terminal session stays on the Mac.

**The terminal holder**

- `cstate-monitor hold <id>` owns the shell. It calls `setsid`, so launchd does not end it together with the engine.
- It keeps the picture of the screen, 5,000 lines of history, and the last command's state.
- When the phone comes back, it gets a snapshot (under 4 KB in the test) and not all old bytes.
- The small `vt100` library loses the first screen when vim or an agent opens the second one. The fix is to keep a snapshot of the first screen at that moment. I tested it.
- When a program writes much text, the phone gets the newest screen, not each byte. 20 MB came at 92 Mbit/s in the test.

**`localhost` on the phone**

- The app listens on the phone at the same port and passes the bytes on. The page stays `http://localhost:3000`, so live reload and secure features work.
- A web proxy does not work: the web view goes around it for `localhost`. I tested both ways.
- Only ports that the person picks, only while the page is open. The Network page of the Mac already lists them.

**Parts to take from Sill** (Apache-2.0, 5,667 stars, daily work, its iPhone app is in the App Store)

- `LockPolicy.swift` and `SessionLock.swift`: what may be shown when the Mac is locked.
- `VirtualDisplay.swift` and `SillDisplays.swift`: the virtual display and its many traps.
- `HEVCEncoder.swift`, `InputInjector.swift`, `KeyStrokes.swift`, `GestureChords.swift`, `MacSpaces.swift`, `MenuReader.swift`.
- They are large (up to 73 KB for one file) and written for Sill. Take the knowledge and small pieces. Do not copy whole files without a reason.
- Each copied piece keeps its notice, and `THIRD_PARTY_NOTICES.md` of both apps names it.

**Virtual desktop**

- macOS 27 has no public function for it. Sill, BetterDisplay and DeskPad use the private `CGVirtualDisplay`. I found it on macOS 27.3.1.
- It runs in its own process, `cstate-display`. The display goes away when the process ends, also after a crash.
- Each display has a fixed maker number and serial number, so macOS remembers its place.
- The helper writes down where each window was. It puts them back at the end, and after a crash at the next start.
- The pointer and the active window are shared with the person at the Mac. The app says so.
- If a future macOS removes the private function, the virtual desktop goes away and the normal screen stays.

**Spaces of macOS**

- There is no public function. The phone sends the Mac's own shortcuts: next, previous, Mission Control.
- A list of Spaces with direct choice needs private functions. Not in this plan.
- Moving a window to another Space does not work while macOS protects itself (SIP). We never ask a person to turn that off.

## 6. Permissions and the relay

| Level | What macOS asks | What the person sees |
| --- | --- | --- |
| Actions | Nothing for shortcuts, apps, volume and clipboard. A shortcut can ask for its own | The first use of a shortcut can wait for a click on the Mac |
| Terminal | Nothing at the start. Protected folders ask later | A question on the Mac that nobody is there to answer |
| Look | **Screen & System Audio Recording** | macOS asks again from time to time |
| Control, menus, native controls | **System & App Protection Override** since 27.3. Before: Accessibility, or Device Control and Data Access | Red warnings, five confirmations, the app added by hand, a mark in the menu bar while it is used |
| Virtual desktop | Nothing more to make it. Moving windows needs Control | macOS can ask "extend or mirror" |

- **Unattended use.** Apps in the **Remote Desktop** list of macOS are not asked again. There is no public way to ask for a place in it.
- Apple has an entitlement for such apps, [Persistent Content Capture](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.persistent-content-capture). It is given on request. On Apple's forum, one developer had waited two months without an answer. So ask early.
- The app opens the right page of System Settings and shows with pictures what to press. It never says that the warning is not important.
- **Which app gets the right?** Other projects report that macOS counts screen capture for the outer app, even when a helper inside does it. The control right goes to the helper. Step 0 checks both.

**Our relay**

- One program, `iroh-relay`, on a server with a public address, TCP 443 and 80, and UDP for the address lookup. It gets its certificate by itself.
- It passes encrypted bytes on. It sees IP addresses, device keys, times and amounts, as `PRIVACY.md` says today for the public relay.
- In the best public measurement, a direct path worked for [about 70%](https://probelab.io/blog/can-libp2p-punch-through-nats/) of the tries, and for 40% behind strict routers. Mobile networks are often strict. So the relay is not a rare case.
- **Cost.** One hour at 12 Mbit/s is 5.4 GB. At 4 Mbit/s it is 1.8 GB.
  - Hetzner in the EU includes [20 TB](https://docs.hetzner.com/robot/general/traffic/). That is about 3,700 hours at 12 Mbit/s, then about 1 € per TB.
  - iroh's own offer includes 100 GB for $19 a month. That is 18 hours.
- **Misuse.** Two relays: an open one with a low limit, enough for actions and the terminal, and one for signed-in accounts with a high limit. The second asks cState Cloud if it knows the device key (`access.http`).

## 7. Safety

A person who gets this link gets the whole Mac. These rules are part of level 2, not of a later step.

1. **Off by default.** Each level is switched on at the Mac, for one device, with Touch ID or the password.
2. **Each session is signed.** The switch makes a key in the Secure Enclave of the phone. Each use needs Face ID or the passcode. The Mac keeps only the public half.
   - Actions need the switch but no Face ID. From a locked phone, only shortcuts marked as favorites run.
3. **The helper checks who asks.** It takes work only from a program with our signature, and it checks the phone's signature itself. Otherwise any program on the Mac could borrow its rights. [Another project had this hole](https://github.com/code-yeongyu/oh-my-openagent/issues/10207).
4. **The Mac shows it.** A panel stays on the screen with the name of the device and **Stop**. A session also ends with one shortcut.
5. **A locked Mac shows only its lock screen.** When the state is unknown, it counts as locked. No window, no clipboard, no sound.
6. **Unlock from the phone** is a separate switch, off by default. The person types the password. cState never stores it.
7. **Nothing is recorded.** No picture, key, command or output goes to a log, to iCloud or to Cloud.
8. **A list on the Mac** shows each session: device, level, start, end, direct or relay. No content.
9. **Never for others.** Teammates, viewers, backups and other servers cannot get a grant.
10. **No typed password in a terminal snapshot.** The holder keeps what the screen shows, never what was typed.
11. **Agents do not get it.** The MCP tools of [plan 037](037-mcp-and-api-access.md) have no tool for the screen, the keys or the terminal.

**App Store.** Rule [4.2.7](https://developer.apple.com/app-store/review/guidelines/) covers remote desktops. We mirror the person's own Mac as it is, have no store in it, and run nothing in a cloud. Sill, Jump Desktop and Screens are in the store with the same shape. If Apple saw it as an app that shows only certain software, the rule would allow it on the local network only. So we always offer the whole desktop, not only chosen apps.

## 8. Changes to data

| Where | Change |
| --- | --- |
| Engine, new table `grants` | `device`, `level` (`actions`, `terminal`, `look`, `control`, `ports`), `public_key`, `made_at`, `last_used_at`. One row for each device and level |
| Engine, new table `live_sessions` | `id`, `device`, `level`, `started_at`, `ended_at`, `path` (`direct`, `relay`), `reason`. Kept for 90 days |
| Helper, Keychain of the Mac | A copy of the public keys for `look` and `control`. The helper trusts this copy, not the engine's table |
| `GET /v1/mac/status` | New `remote`: the levels that this Mac offers, and what is missing (`permission`, `update`, `app closed`) |
| `POST /v1/mac/work` | New kinds: `runShortcut`, `openApp`, `quitApp`, `setVolume`, `readClipboard`, `writeClipboard`, `takeScreenshot` |
| New `GET /v1/mac/shortcuts`, `/v1/mac/apps` | Names and symbols. Asked when the page opens, not kept |
| New `GET`, `DELETE /v1/terminals` | The open terminals: id, title, folder, started, busy or idle |
| C interface | `cs_live_open`, `cs_live_send`, `cs_live_close`, and one callback with bytes |
| Cloud | `GET /api/v1/relays` gives the relay list. One question for the relay: is this device key known? |

An older Mac answers 404 to the new paths. The phone then says "Update cState on this Mac".

## 9. The apps

**iPhone: Devices → a Mac.** A new group **Control** above **Power**:

| Row | Opens |
| --- | --- |
| **Screen** | The last window or desktop. A strip shows the open windows |
| **Terminal** | The open terminals, and **New terminal** |
| **Shortcuts** | The Mac's shortcuts with search. Favorites go to the top, to a widget and to Siri |
| **Apps** | Open apps with **Show**, **Quit**, and all others with **Open** |
| **Local sites** | Open ports with their app. A tap opens the page |

- A row that needs a switch says what to do on the Mac. It is not hidden.
- **Screen view.** A finger moves the pointer like on a trackpad. A tap clicks, two fingers scroll, a pinch enlarges. A switch changes to direct touch.
- **Text.** The normal iOS keyboard, so dictation and all languages work. A row has Esc, Tab, Control, Option, Command and arrows.
- **Zoom follows** the pointer and the text cursor. Sill's users asked for zoom, for a hidden toolbar and for one display out of several.
- **Terminal view.** The same key row, large text, and **Paste** with a warning when the text has several lines.
- **iPhone Duo.** Closed: the normal phone layout. Half open: picture above the fold, keys and trackpad below. Open: picture and trackpad next to each other. No button on the fold.
- **Picture in Picture** keeps one window in view, for example a build.
- **From other places.** An agent's question gets **Show window**. An alert of a server gets **Terminal**.

**Mac: Settings → Remote control.** It has a switch for each level and device, and says what macOS still needs. Below are the session list and **Stop everything**.

**Words.** Say Screen, Terminal, Virtual desktop, Control. Not session, stream, host, relay or PTY.

## 10. Order of work

Sizes: S is one part of one repository, M is several parts, L is several repositories with a hard part.

| Step | Content | Size | Done when |
| --- | --- | --- | --- |
| **0. Prove the risky parts** | Real iPhone on a mobile network with our link. Own relay on one server. The helper's permissions on 27.3. A virtual display on a Mac that nobody uses. The request to Apple | M | Each has a written answer. A "no" changes the plan before the building starts |
| **1. Actions** | Shortcuts, apps, volume, clipboard, one screenshot. Siri and widget | M | A shortcut starts from a locked phone on a mobile network in under 3 seconds |
| **2. Terminal and local sites** | `cstate-live/1`, bytes in the C interface, holder, SwiftTerm, grants and Face ID, our relay | L | vim and Claude Code look right after 20 changes between networks and apps. An update of cState does not end the shell |
| **3. Look** | The helper, capture of one window or the desktop, video rules, lock rules, the panel on the Mac | L | Code is readable. The delay is under 100 ms at home and under 200 ms on 5G. A locked Mac shows no window |
| **4. Control** | Pointer, scroll, keyboard, dictation, menus, unlock | L | A person renames a file, answers a dialog and edits code, without touching the Mac |
| **5. Virtual desktop** | `cstate-display`, phone shape, Duo, windows go back, Macs without a display | M | 50 times on and off, one crash in between. Every window is back in its place |
| **6. Experiment: native controls** | Menus, buttons and lists of the front window as iOS controls | M | Tried with ten apps. Goes on only if seven of them are useful |

- Steps 1 and 2 are useful without the screen, and they need no new macOS permission. Release them first.
- Step 3 without step 4 is also a product: look at a build, a render or an agent.
- The terminal on Linux servers comes in step 2, with its own switch: `cstate-monitor allow terminal --user <name>`.

**Files**

| Repository | Change |
| --- | --- |
| `monitorbot/engine` | `src/net.rs` (second protocol), new `src/live.rs`, `src/engine/terminal.rs`, `src/engine/grants.rs`, `src/engine/control.rs`, `src/ffi.rs`, `include/cstate_core.h` |
| `cstate-ios/Sources/CStateUI` | New `CSRemoteScreen.swift`, `CSRemoteTerminal.swift`, `CSRemoteActions.swift`, `CSLive.swift`. Changes in `CSPhoneDevices.swift`, `CSDirectLink.swift`, `CSMacControlIntents.swift` |
| `cstate-macos` | New `Sources/CStateRemote` and `Sources/CStateDisplay`. Changes in `project.yml`, `build.sh`, `CompanionMacBridge.swift`, Settings |
| `cstate-cloud` | The relay list, and the question of the relay |
| `cstate-web` | Docs, privacy, the compare pages. Only after a release |
| Both apps | `PRIVACY.md`, `THIRD_PARTY_NOTICES.md` |

## 11. Measured on 2026-12-27

One MacBook Pro (M4 Pro, macOS 27.3.1). Both ends of each test ran on this Mac. Other work kept it very busy, so the slow values (95%) are worse than usual.

**The link**, one stream for each frame, 60 frames a second, 10 seconds:

| Path | Sent | Arrived | Age of a frame, middle / 95% | Key and answer, middle |
| --- | --- | --- | --- | --- |
| Direct | 12 Mbit/s | All | 2 / 41 ms | 2 ms |
| Direct | 40 Mbit/s | All | 4 / 24 ms | 2 ms |
| Own relay on this Mac | 12 Mbit/s | All | 1 / 6 ms | 1 ms |
| Own relay on this Mac | 25 Mbit/s | All | 2 / 17 ms | 2 ms |
| Public relay | 4 Mbit/s | 17 of 600 frames | 9,089 / 12,341 ms | 986 ms |
| Public relay | 1 Mbit/s | 254 of 600 | 4,061 / 4,799 ms | 2,212 ms |
| Public relay, at most two on the way | 1 Mbit/s | 170 of 600 | **41** / 178 ms | 84 ms |
| Public relay | Keys only | All | 43 / 119 ms | 87 ms |

**Video**, made-up code text that scrolls, 240 frames each:

| Test | Encode, middle / 95% | Decode, middle | Rate |
| --- | --- | --- | --- |
| Phone shape 1206×2622, 60 a second | 9.0 / 38.7 ms | 1.1 ms | 11.3 Mbit/s |
| The same with 4 Mbit/s | 8.9 / 9.6 ms | 1.1 ms | 3.9 Mbit/s, 13 frames left out |
| Desktop 2560×1600, 120 a second | 9.3 / 9.7 ms | — | 22.4 Mbit/s |
| Phone shape with full color (4:4:4) | 6.6 / 7.4 ms | 1.7 ms | 6.5 Mbit/s |

- Six lost frames: a new full picture has 231 KB. A repair from an older picture has 20 KB, and every later frame decoded.
- Without a repair, all 114 frames after the loss failed.

**Terminal and web**

- A key through a holder process and back: 0.3 ms.
- The client left in the middle of a job and came back. All output was there, and the job was done.
- Snapshot at 895 points, 796 of them with vim open: 0 wrong screens. The plain library was wrong whenever vim was open.
- `localhost` in a web view: through a proxy it fails. Through a port on the same device it works, with WebSocket and secure context.

## 12. What is not proven

- **A real iPhone.** No test ran on one. Decode time, heat, battery, Face ID and mobile networks are open. The simulator worked with a test Mac: terminal, screen, local sites, shortcuts and apps. The layout for the iPhone Duo is not tested. Plan 035 has the same gap.
- **The own relay over the internet.** The test relay ran on this Mac. It shows that the method has no limit of its own, not the speed of a server.
- **Capture and input.** The tests used made-up pictures, and wrote the clicks and keys to a file. Capture of the real screen, real clicks, the lock screen and window moves are open. A virtual display opened and closed once on this Mac.
- **The shell during an update.** Tested after the build: a shell outlives a restart of the engine by launchd on a Mac, and by systemd on Ubuntu 24.04. An update of the whole app is not tested.
- **The helper's permissions.** macOS counts the screen for cState, and the pointer and keys for cState Remote. A signed build must confirm it, with Touch ID and the team check of the helper.
- **Apple's answer** on the entitlement, and whether it leads to the Remote Desktop list. I found no confirmation.
- **Memory.** One user of Sill saw [54 GB of kernel memory](https://github.com/Saffsanity/sill/issues/359) with a virtual display at 120 frames a second. The cause is not known. So we start with 60.
- **The firewall of macOS 27.3.** Sill has [an open report](https://github.com/Saffsanity/sill/issues/314) of blocked connections. Our link uses UDP and may differ. Test it in step 0.
- **Encryption papers for the App Store.** The iPhone app brings its own encryption with the link. Its `Info.plist` answers "no" to the question about encryption that needs papers. Apple's table asks for a [French declaration](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/) when standard encryption does not come from iOS. Check this before the next release, with or without this plan.
- **A Mac that sleeps.** Nothing here wakes a Mac that sleeps deeply on Wi-Fi. Keep awake stays the answer.
- **After a restart with FileVault.** The Mac waits for the password before cState runs. macOS 26 and later can be unlocked over SSH from another computer at home. That is a later plan.
- **That people want it here.** Our own research found many such launches and little attention. Step 1 and 2 are the cheap test.

## 13. Questions for the owner

On 2026-12-27 the answer was to build everything now. So the order is decided. The price follows the recommendation. The request to Apple is open.

On 2026-12-28 the owner chose direct connections with end-to-end encryption over a relay. So no relay server is rented now. The code for it stays and does nothing until `RELAY_URLS` is set. For other networks the answer is Tailscale on both devices: cState offers, keeps and uses its addresses (100.64.0.0/10) as a direct path.

1. **Order.** Start with steps 0 to 2, and decide on the screen after them? I recommend yes.
2. **Relay.** May we run our own relay server? I recommend one in the EU. Without it, the screen works only on a direct path.
3. **Price.** I recommend that everything is free on a direct path. On the relay, actions and the terminal are free, and the screen needs a paid plan. The relay is the only part that costs us money. No free feature may move to a paid plan later, so decide before the release.
4. **Apple.** Will you send the [entitlement request](https://developer.apple.com/contact/request/persistent-content-capture/)? It needs your account, and the wait can be months.

## 14. Built, and where it differs

| Plan | Built | Why |
| --- | --- | --- |
| One stream for each frame, and a repair from an older picture | One stream for all pictures, with a confirmation for each. The Mac skips pictures when two or more wait. After a break it sends a full picture | The link repeats lost packets itself, so no picture gets lost. The repair is not needed |
| Requests to `/v1/mac/shortcuts` and `/v1/mac/apps` | The kind `action` in `/v1/mac/work` | One queue, one right |
| `cstate-monitor allow terminal --user <name>` on Linux | `cstate-monitor remote allow <device>`. The service of root has a user without a shell, so it offers no terminal | A terminal as another user needs a service with more rights |
| An open relay and one for accounts | Only the one for accounts with a paid workspace. Other devices keep the public relays | An open relay of ours adds nothing for keys and text |
| `GET /api/v1/relays` | The field `relays` of `GET /api/v1/me/direct-devices` | The app asks for that list already |
| A signature for each session | A signature for each level and connection. **Stop everything** makes the old ones worthless | A web page opens many connections |
| 5,000 lines of history in a terminal | 2,000 lines on the computer, the last 500 on the phone when it comes back | Less memory and a faster return |

Step 6, the experiment with native controls, is only partly there: the phone can ask for the menus and controls of a window.

## 15. The request to Apple

Send it at [developer.apple.com](https://developer.apple.com/contact/request/persistent-content-capture/) with the account that signs the app. It is only for the Mac app. This text is ready to paste:

> cState is a Mac app that shows the state of a person's websites, servers and computers. Its helper, cState Remote (`com.uncascade.cstate.macos.remote`), lets a person see and control their own Mac from their own iPhone or iPad.
>
> The helper captures a display or one window with ScreenCaptureKit, encodes it with VideoToolbox and sends it over an end-to-end encrypted connection to a paired device of the same person. It is off by default. The person turns it on for each device at the Mac, with Touch ID or the password. Each connection is signed on the phone with Face ID and checked on the Mac. While a device is connected, a panel on the Mac shows its name and a Stop button. A locked Mac shows only its lock screen. Nothing is recorded or stored.
>
> We ask for `com.apple.developer.persistent-content-capture` because people use this when nobody is at the Mac. A repeated question on the Mac cannot be answered from the phone, and the picker needs a person at the Mac.

With the answer: put the entitlement into `cstate-macos/Config/Remote/Remote.entitlements`, and a provisioning profile into the helper.

## Sources

- macOS 27.3 permissions: [TidBITS](https://tidbits.com/2026/12/08/macos-27-3-makes-app-permissions-scarier-and-more-confusing/), [Eclectic Light](https://eclecticlight.co/2026/12/16/how-macos-golden-gate-27-3-has-changed-privacy-settings/), [TeamViewer](https://www.teamviewer.com/en/global/support/knowledge-base/teamviewer-remote/remote-control/remote-control-a-mac/), [Jump Desktop](https://docs.jumpdesktop.com/connect/macos-permissions/)
- Which app macOS counts: [TerminalX](https://github.com/terminalx-ai/terminalx/pull/481), [Spectre](https://github.com/rock3r/spectre/issues/758)
- Screen Sharing flaw: [Huntress](https://www.huntress.com/blog/macos-screen-sharing-rce-patched), [Malwarebytes](https://www.malwarebytes.com/blog/news/2026/08/update-your-mac-screen-sharing-vulnerability-exploited-in-the-wild)
- Relay: [iroh, add a relay](https://docs.iroh.computer/add-a-relay.md), [self-hosted](https://docs.iroh.computer/iroh-services/relays/self-hosted.md), [prices](https://www.iroh.computer/pricing), [streams](https://docs.iroh.computer/protocols/using-quic)
- Another iPhone app on the same link: [cmux](https://github.com/manaflow-ai/cmux/blob/main/plans/feat-ios-iroh/DESIGN.md). It closes the link in the background. In its test, a new connection took 0.5 to 1 second
- Remote screens: [Sill](https://github.com/Saffsanity/sill), its [lock rules](https://github.com/Saffsanity/sill/blob/main/docs/locked-mac-plan.md) and [Duo layout](https://github.com/Saffsanity/sill/blob/main/docs/iphone-duo-plan.md), [DeskFleet](https://github.com/yet-another-ai/deskfleet), [Airhand](https://github.com/taizilongxu/airhand)
- Terminals: [SwiftTerm](https://github.com/migueldeicaza/SwiftTerm), [zmx](https://github.com/neurosnap/zmx)
- Virtual displays and Spaces: [baguette](https://github.com/tddworks/baguette/pull/156), [porthole](https://github.com/flotilla-org/porthole/pull/183), [Pinvou](https://github.com/Pinvou/pinvou-agent/pull/914)
