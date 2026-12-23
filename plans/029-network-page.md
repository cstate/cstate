# 029 — Network page in This Mac

Status: all six steps built, 2026-12-23, not released. Repo: `cstate-macos`. Site names (step 6) are built but never ran: they need Apple's permission for the App ID and two provisioning profiles. "What the build changed" lists where the app differs from this plan.

## What the build changed

- **One `nettop` that keeps running replaces the reads on a timer.** It costs under 1% of a core, sees root and QUIC traffic, and keeps the bytes of connections that ended. Three details matter:
  - Its input must be an open pipe that nobody writes to. With a closed input it uses a whole core.
  - Through a pipe it holds its text back until 32 KB are full. `_STDBUF_O=L` in its environment makes each sample arrive at once. This needs macOS 15. On older systems cState starts it again every 6 seconds.
  - It ends by itself when cState ends.
- **Both versions show live companies.** `nettop` gives the address of each connection, also in the App Store sandbox. The private framework adds only the connections that are shorter than about 3 seconds.
- `nettop -P` with `-L 1`, started again and again, loses the bytes of connections that closed. The first table below says the opposite and is wrong there.
- `NetworkFlow` and `AppTotal` became `NetworkSample`, `NetworkBook` and `NetworkSnapshot`. The files are `AppOwner`, `NetworkAddress`, `NetworkReader`, `NetworkBook`, `NetworkModel`, `CStateNetworkPage`, `CStateNetworkParts`, `SiteNames`, `SiteNameProtocol` and `CStateSiteNames/`.
- Open ports group by app, because one agent can hold 40 ports. They come from `nettop` every 30 seconds.
- The names of the site name extension go to cState over XPC. The extension does not write to the shared folder.
- Numbers on the page change at once. Rolling digits cost a third of a core here.
- `NetworkStatistics` must not ask macOS for the name of an interface for each connection. cState keeps the names for 30 seconds.
- A device in Tailscale shows as "Your VPN". Traffic through an exit node or iCloud Private Relay shows the company of that server, without a note.

## Goal

A click on the Network tile opens a page that answers four questions in plain words:

1. Which app uses the network now, and how much?
2. Which company is on the other side?
3. What was that spike a minute ago?
4. What does this Mac let others connect to?

Wireshark shows packets. This page shows apps and companies first, and connections one click deeper. It never reads content.

## What we learned

### Tests on this Mac (macOS 27.2, M4 Pro, 105 processes, about 400 sockets)

| Source | Cost of one read | What it sees | What it misses |
|---|---|---|---|
| `nettop -P -L 1` (totals only) | 0.05 s CPU | Every process, with root and QUIC traffic. Totals keep the bytes of connections that ended | Connections |
| `nettop -L 1` (with connections) | **1.0 to 1.1 s CPU** | Every open connection, with state and delay | Connections that open and close between two reads |
| `nettop -L 0 -s 1` (stream) | about 17% of a core (wrong: its input was closed, see "What the build changed") | The same | The same |
| `NetworkStatistics.framework` (private) | **3 to 5 ms CPU** | Each socket of this user, with start, end, bytes, delay. It pushes the last count of a connection that lasted 0.4 s | Other users, root, and Network.framework traffic with its own transport (about 22 connections here, QUIC too) |
| `getifaddrs` (the tile today) | under 1 ms | The whole Mac, up and down | Apps |

No source gives host names without a privilege. The kernel has a name for each connection, but it gives it only to processes with an Apple entitlement (`xnu bsd/net/ntstat.c`).

### Names

| Way | Result on this Mac | Verdict |
|---|---|---|
| Ask the DNS server for the name of the address | 17 of 60 addresses had one, mostly `server-13-249-8-63.arn53.r.cloudfront.net` | No. It says nothing, and each question leaves the Mac |
| Look up the network owner in a local list | **68 of 68 addresses had an owner. 10 companies in all**: Google 23, Cloudflare 19, Amazon 13, Apple 5, Anthropic 2 and others | Yes. This is the first name we show |
| Read the name at the start of each connection with a network filter | Not tested. Apple documents it | Later, and only when the person asks for it (part 6) |

### Other apps (code read, and use of their guides)

| App | Licence | We take | We avoid |
|---|---|---|---|
| Little Snitch and Mini | closed | App, then domain, then server. Four children, then "more". Drag on the chart to filter the list. Summary when nothing is selected | Popups for each connection |
| Stats | MIT | `nettop -P`, and the difference between two reads for each process | Its list has no other side |
| Netiquette, Loading | GPL-3, BSD-2 | Proof that the private framework works in a normal app | GPL code. We write our own |
| Sniffnet | MIT or Apache-2 | Address owner from a local list. Bars relative to the first row | The setup page before the first number |
| RustNet, OpenSnitch | Apache-2, GPL-3 | A name from DNS counts for a connection for 10 seconds only | Root rights |
| PCAPdroid | GPL-3 | Four states a person understands: open, closed, no answer, error | Protocol words in the first list |
| Portmaster | GPL-3 | A click on any value filters by it | A dashboard of upsells |
| LuLu | GPL-3 | How a filter extension finds the process | Alerts for the traffic of this Mac to itself |
| GlassWire | closed | A click on a spike names the apps behind it | "First network activity" alerts. Users turned them off |
| App Privacy Report | Apple | Turning it off deletes the data | A bare list of domains. In a study most people could not read it |

## The page

Three columns, like Power and Storage. One column below 1,040 points.

```
‹ This Mac      Network                                                   [Pause]  [⋯]
┌─ Now ──────────────────────────┐ ┌─ Apps ─────────── since 14:02 ─┐ ┌─ Claude Code ─────────────────┐
│ ↓ 2.4 MB/s      ↑ 180 KB/s     │ │ ✳ Claude Code  ▇▇▇▇▇▇   18 MB  │ │ ↓ 2.6 MB  ↑ 15.4 MB  14 open  │
│ ▁▂▂▅▇▅▂▁▁▂▃▂▁  (2 minutes)     │ │   Anthropic            17 MB   │ │                               │
│ Wi-Fi · iPhone hotspot         │ │   GitHub              0.6 MB   │ │ Anthropic                     │
├─ Who talks to whom ────────────┤ │   2 more                       │ │  Web, encrypted      9 open   │
│ ✳ Claude Code ═══●══▶ Anthropic│ │ ◎ Chrome       ▇▇▇       9 MB  │ │  160.79.104.10  ↑ 15.2 MB     │
│ ◎ Chrome      ═●═╗══▶ Google   │ │ ⌘ macOS        ▇▇        4 MB  │ │ GitHub                        │
│ ⌘ macOS       ─●─╝──▶ Apple    │ │ ✈ Tailscale    ▇         2 MB  │ │  Web, encrypted      1 open   │
│ ▢ 9 others    ─●────▶ Others   │ │ 12 quiet apps                  │ │                               │
└────────────────────────────────┘ └────────────────────────────────┘ │ [Show in Finder] [Copy list]  │
                                    ┌─ Open ports ───────────────────┐ └───────────────────────────────┘
                                    │ node     3000   This Mac only  │
                                    │ postgres 5432   This Mac only  │
                                    │ Python   8021   Your network ● │
                                    └────────────────────────────────┘
```

### Now
- Two numbers and one live line, from the counters of the tile. They match the tile.
- **Drag over the line** and the other parts show only that time. A click on the line ends it. This answers "what was that spike?".
- One line under it names the connection: Wi-Fi, Ethernet, iPhone hotspot, VPN. A hotspot or Low Data Mode shows as text, never as an alarm.

### Who talks to whom
This is the picture of the page, like the 3D Mac on Power and the map on Storage.
- Apps on the left, companies on the right, ribbons between them. The width is the bytes in the time that shows.
- Dots move on the ribbon: to the company for uploads, to the Mac for downloads. Their speed is the rate. A quiet ribbon has no dots.
- At most five apps and five companies. The rest is "others".
- Ribbons are ink at 28%. The one under the pointer is orange, and its two ends stay dark while the rest fades. A click selects the app.
- No world map. The address of a server says little about where data goes, and maps cause false alarms.

### Apps
- One row for each app: icon, name, bar, total. Helpers count for their app. Small macOS services are one row, "macOS".
- Agents have their own row and logo, as on Power. "What did Claude Code talk to?" is a question only cState answers beside the work of that agent.
- The title always says the time of the totals: "since 14:02".
- An open row shows up to four companies, then "2 more".
- Order: total of the time that shows. The order changes at most every 3 seconds, and not while the pointer is over the list.
- Apps with under 1 KB fold into "12 quiet apps".

### Detail, on the right
- **Nothing selected:** the busiest app, the busiest company, and the count of open connections.
- **An app:** its companies, and for each one the kind of connection in words, the address, state, delay and bytes.
- Words before numbers: 443 is "Web, encrypted", 80 is "Web, not encrypted", 53 is "Name lookup", 5223 is "Apple push", 22 is "SSH", 5353 is "Devices nearby". Any other port shows its number.
- **Copy list** gives a table for a bug report or an agent.

### Open ports
- Each app that waits for connections, its port, and who can reach it: "This Mac only" or "Your network".
- An orange dot marks a port that a tool such as `node`, `python` or `php` opens to the whole network. The tooltip says how to bind it to this Mac.
- 66 ports waited on this Mac in the test. macOS services fold into one row.

### States

| State | What shows |
|---|---|
| First 3 seconds | Grey rows of the same size, as on Power |
| No network | "This Mac is offline." The apps of the last minutes stay |
| Off | "Network readings are off", what cState would read, and **Turn on**. Built already for Storage (`CStateReadingsOff`) |
| Paused | The line stops, and the button says Resume |
| App Store version | See part 5 |

### Motion
- Dots are one `CAEmitterLayer` or the replicator of `CSMacPowerFlow`, so the page itself does not redraw.
- Rows move with `CSMac.ease(0.22)`. Ribbons change width with the critically damped spring that Power uses.
- With Reduce Motion there are no dots. Ribbons and numbers change in place.
- Everything stops while the window is hidden (`isSeen`, as on Power).

### Access
- VoiceOver reads the ribbons as a list: "Claude Code to Anthropic, 17 megabytes sent".
- Arrow keys move in the list, Return opens a row, Escape clears the choice. ⌘C copies the list.
- Color is never the only sign. The dot on a port has the words "Your network" beside it.

### Name
The menu bar already has a **Network** menu. It opens Monitors, Components and the status page, so it is about servers, not this Mac. Rename that menu to **Monitoring**, the name it has in the main window. Then "Network" means one thing.

## Data

```
nettop -P ──3 s──▶ totals by process ─┐
NetworkStatistics ──push, 3 s──▶ flows ├─▶ NetworkBook ─▶ NetworkModel (@MainActor) ─▶ page
getifaddrs ──2 s──▶ whole Mac ────────┘     │  owner of process (shared with Power)
                                            └─ owner of address (local list)
```

```swift
struct NetworkFlow: Identifiable {            // one connection
    let id: UUID                              // of the kernel source
    let pid: pid_t, app: AppOwner.ID          // the app it works for (effective pid)
    let transport: Transport                  // tcp, udp, quic
    let local: NetworkAddress, remote: NetworkAddress?
    let port: UInt16
    let started: Date; var ended: Date?
    var state: FlowState                      // open, closed, noAnswer, waiting
    var received: UInt64, sent: UInt64
    var delay: TimeInterval?
    let place: Place                          // thisMac, yourNetwork, internet
    var host: String?                         // only with site names, part 6
}
struct NetworkSlice { let time: Date; var bytes: [Key: (received: UInt64, sent: UInt64)] }  // Key = app + company
struct AppTotal { let app: AppOwner; var received, sent: UInt64; var detailed: UInt64 }     // detailed = bytes that have a flow
```

- `NetworkBook` runs on one utility queue. It holds 15 minutes of 3-second slices, and closed flows for the same time. Limit: 5,000 flows, the oldest go first.
- Totals come from `nettop`, because it sees everything. Flows explain them. When flows explain under 90% of an app, its last child row says "**2 MB without detail**". We never hide a gap.
- A byte count that goes down means a new process with an old number. Start again from zero, as `AppPowerSampler` does.
- Move `Owner` out of `AppPowerSampler` into `AppOwner.swift`, so Power and Network name and group apps the same way. Add the parent process: `curl` that Claude Code starts counts for Claude Code.
- The local list: address range to company. Built by a script into one sorted binary file for IPv4 and IPv6, read with `mmap` and a binary search. A small table turns "Google LLC" into "Google".

### Lists and licences

| List | Licence | Use |
|---|---|---|
| DB-IP ASN Lite, 9.3 MB, monthly | CC BY 4.0, a credit with a link | **Take this one.** Credit in Settings, About and the notices file |
| iptoasn, 11 MB | Public domain | Second choice. Its files were 7 weeks old |
| GeoLite2 | Paid to bundle in an app | No. The coverage test above used the copy inside Sniffnet, so repeat it with DB-IP |
| Tracker Radar, Disconnect, TrackerDB | Not for commercial use without a deal | No |
| third-party-web | MIT | Later, to add "ads" or "analytics" to a site name |

The list comes with the app and changes with app updates. cState asks no server about an address.

## 5. The two versions

| | Direct | App Store |
|---|---|---|
| Totals by app | `nettop` | `nettop`. It ran in a sandboxed test app |
| Connections and companies | `nettop`, plus `NetworkStatistics` for connections under 3 seconds | `nettop`. A connection under 3 seconds often has no address and shows as "Without detail" |
| Ribbons | live | live |
| App that started a tool, such as `curl` | yes | no, the sandbox hides the parent process |
| Site names | with Apple's permission | not possible in this version. The page menu says so |
| Risk | A macOS update can change the framework | Review could refuse a call to `nettop`. Then this version keeps the tile only |

`NetworkStatistics` is private. Load it with `dlopen`, look up each symbol, and check that a read gives numbers. If one step fails, the page uses `nettop` alone. Compile it out of the App Store build with `#if !APP_STORE`, so review never sees the name.

## 6. Site names, a later choice

A network filter (`NEFilterDataProvider`, always "allow") can name the site for each connection and count the bytes that the framework misses. It is a big step: a system extension, an approval in System Settings, and a process that sees all traffic.

- Off by default, behind **Show site names** in the page menu. The sheet says what changes before macOS asks.
- Order of names: Apple's `remoteHostname`, then the name at the start of the encrypted connection, then the company. A name that is hidden shows as "Google, name hidden".
- It never blocks. Blocking is another product.
- Two questions first, in one day of work each: does the filter bug in macOS 27 betas with Chrome still exist, and how do records get from the filter to the app? Apple gives the filter only read access to the shared folder.
- A cheaper way to test first: the power helper runs as root. Ask the kernel for names from there. Not tested, because it needs an administrator password.

## 7. Privacy

| Control | Where | Status |
|---|---|---|
| Turn off network or storage readings | Right click on the tile, or Settings → Data | **Built** |
| Off drops what is in memory | same | **Built** |
| Pause | Page | **Built** |
| Do not show this app | Right click on an app row | **Built** |
| Forget everything now | Page menu | **Built** |
| Keep daily totals for each app, 7 or 30 days | Page menu, **off** by default | **Built** |

Rules:
- The page reads by app only while it is open. The tile reads only the two totals of the Mac.
- Nothing goes to the iPhone companion, cState Cloud, a widget or a log.
- Daily totals hold the app, the day and two numbers. They hold no company, address or site. **Off** deletes them.
- The right-click text and `PRIVACY.md` change in the same commit as the page. Today they say that cState does not see apps, and that stops being true.
- No alerts for new connections in this version.

## 8. Order of work

| Step | What | Files | Done when |
|---|---|---|---|
| 1 | `AppOwner` out of Power, with the parent process | `AppOwner.swift`, `MacPowerMeter.swift` | Power shows the same apps as before. A `curl` from an agent counts for the agent |
| 2 | Totals: `nettop -P` reader, book, model. Page with Now, Apps, states. The tile opens it. The Network menu gets its new name | `NetworkTotals.swift`, `NetworkBook.swift`, `NetworkModel.swift`, `CStateNetworkPage.swift`, `CStateMacTiles.swift`, `CStateLocalWorkspace.swift`, `main.swift` | A 5 MB download shows in the right app within 6 seconds, within 5% |
| 3 | Flows and companies: framework reader, address list, detail column, open ports | `NetworkFlows.swift`, `AddressOwners.swift`, `scripts/build-address-owners.mjs`, `Resources/address-owners.bin` | `curl` of 0.4 s shows with its company. A server on `0.0.0.0` says "Your network" |
| 4 | Ribbons, drag over the line, Pause, Copy list | `CStateNetworkPage.swift`, `CSMacKit.swift` | A dragged time gives the same totals in all three parts |
| 5 | Daily totals, "do not show this app" | `HistoryStore.swift` (new table `network_day`: day, app, received, sent) | Off empties the table |
| 6 | Site names | `CStateSiteNames/`, `SiteNames.swift`, `build.sh` | The person allows the extension, and connections show a site name. **Not checked: no profile yet** |

Steps 1 and 2 are a useful release alone. Step 3 makes it the page you asked for.

## 9. Limits to hold

| | Limit |
|---|---|
| CPU with the page open | under 3% of one core. Measured 2026-12-23 on a very busy Mac with 1,470 connections: cState 4.6%, `nettop` 6.7%. This Mac cost 13.6% at the same time. Not measured on a quiet Mac |
| CPU with the page closed | as today: only `getifaddrs` |
| Memory | under 15 MB for the book, about 10 MB of mapped list |
| App size | under 10 MB more |
| `nettop` | one at a time, stopped after 2 seconds, no shell, fixed arguments, full path |

## 10. Checks

- Parser: names with dots, spaces and brackets, such as `Codex (Aperitif.17909`. The number after the last dot is the process. `nettop` cuts names at 16 signs, so the name comes from the path.
- Compare 60 seconds of totals with Activity Monitor for Chrome, a VPN and a `curl` download.
- Sleep and wake, change of network, VPN on and off, 1,000 connections at once, a process that ends in the middle of a read.
- Turn readings off while the page is open. The `nettop` process and the framework handle must be gone.
- One look in light, dark, one column, and with Reduce Motion.

## Risks

- **The private framework changes.** The fallback above keeps totals. Only companies stop being live.
- **A company is not a purpose.** "Amazon" can be any site that rents a server there. The row says "Server run by Amazon" in the detail column.
- **VPN and Tailscale.** With an exit node, all traffic goes to one address. The page says "Through Tailscale" and does not guess.
- **iCloud Private Relay** hides Safari. The page says so.
- **Fear.** Many connections are normal. The page has no red, no count of "trackers", and no country names in the first version.

## Decisions

1. Private framework in the direct version: yes, 2026-12-23. The App Store version never loads it.
2. Tile and page on by default, with nothing saved: built this way.
3. Site names as a choice: built. To turn them on, add Network Extensions and System Extension to the App ID `com.uncascade.cstate.macos`, make the App ID `com.uncascade.cstate.macos.sitenames` with Network Extensions and the app group, and make both profiles. Then set `CSTATE_SITE_NAMES_PROFILE` for `build.sh`.

## Sources

- Code: [Stats](https://github.com/exelban/stats) `Modules/Net/readers.swift` · [Netiquette](https://github.com/objective-see/Netiquette) `Monitor.m` · [LuLu](https://github.com/objective-see/LuLu) `FilterDataProvider.m` · [Sniffnet](https://github.com/GyulyVGC/sniffnet) `overview_page.rs`, `host.rs` · [RustNet](https://github.com/domcyrus/rustnet) `dns_attribution.rs` · [OpenSnitch](https://github.com/evilsocket/opensnitch) `daemon/dns/track.go` · [bandwhich](https://github.com/imsnif/bandwhich) `utilization.rs` · [PCAPdroid](https://github.com/emanuele-f/PCAPdroid) `ConnectionDescriptor.java` · [Portmaster](https://github.com/safing/portmaster) `netquery` · [Loading](https://github.com/BonzaiThePenguin/Loading) `AppDelegate.m` · [xnu](https://github.com/apple-oss-distributions/xnu) `bsd/net/ntstat.c`
- Apps: [Little Snitch connection list](https://help.obdev.at/littlesnitch6/lsm-connection-list) and [names](https://help.obdev.at/littlesnitch6/adv-server-names) · [Little Snitch Mini](https://help.obdev.at/littlesnitchmini/main-connectionlist) · [GlassWire guide](https://www.glasswire.com/userguide/) and [alert complaint](https://forum.glasswire.com/t/first-network-activity-a-bit-annoying/3853) · [App Privacy Report](https://support.apple.com/en-us/102188) and [study](https://arxiv.org/html/2511.00467v1)
- Apple: [filter providers](https://developer.apple.com/documentation/networkextension/content-filter-providers) · [where each provider ships](https://developer.apple.com/documentation/technotes/tn3134-network-extension-provider-deployment) · [review rules](https://developer.apple.com/app-store/review/guidelines/)
- Lists: [DB-IP Lite](https://db-ip.com/db/download/ip-to-asn-lite) · [iptoasn](https://iptoasn.com/) · [GeoLite2 in products](https://support.maxmind.com/hc/en-us/articles/4408928143643) · [third-party-web](https://github.com/patrickhulce/third-party-web)
