# The web portal does what the apps do — plan, 2026-12-23

Status: **built and released on 2026-12-23.** The last fixes wait for the next deploy. Section 10 lists what differs from this plan and what is not proven yet.

The owner's words: the web portal should do about the same as the Mac and iPhone apps, without the local parts such as AI inference.

## 1. What you can do when it is done

1. You open cloud.cstate.app on any computer and see at once what is down, who is on call and what waits for you.
2. You acknowledge a page, approve a request and post an incident from the browser.
3. You see your Macs, iPhones and iPads with battery and state. You ping a phone, or keep a Mac awake.
4. You add a monitor, pause it and read its history.
5. You work through security findings without the app.

## 2. What exists and what is missing

| Part | Mac | iPhone | Web today | Needed for the web |
| --- | --- | --- | --- | --- |
| Members, invitations, billing, GitHub | Yes, billing by link | Yes, billing by link | Yes | Nothing |
| Team and personal prompts, labels, sharing | Yes | Yes | Yes | Favourites |
| Team skills | Yes | Yes | Yes | Nothing. Install stays on the Mac |
| Account, passkeys, alert emails | Yes | Yes | Yes | Nothing |
| Devices: name, last report, remove | Yes | Yes | Yes | Nothing |
| Devices: battery, details, actions, history | Phones: yes. Other Macs: battery, no commands | Yes | No | Pages only. Cloud has the data |
| Devices of teammates | Yes | Yes | No | Page only. Cloud has the data |
| Workspaces of a device | Yes | Yes | Read only | Form only |
| Overview, monitors, incidents | Yes | Yes | No | Connection to the server (section 4) |
| On call: shifts, cover, pages | Yes, no shift editing | Yes, no shift editing | No | Connection and a person's pass |
| Inbox: approvals, pages, failures | Yes | Yes | No | Connection and a person's pass |
| Notification channels | Yes | Yes | No | Connection |
| Security | Yes | Yes | GitHub connection only | Connection |

**Stays in the apps:** AI models on the device, agent chats and starting agents, This Mac (cooling, storage, network, power), the floating panel, widgets, Live Activities, and installing skills.

## 3. Decision: build in cState Cloud

MonitorBot has its own console in `monitorbot/dashboard/`. It covers monitors, records, on call and security. It has no approvals, notification channels or skills.

- **Cloud gets the new pages.** People already sign in there, and it has the roles, the design and the devices.
- **The console stays** for a server without a Cloud account. It gets no new features from this plan.
- A second app in a JavaScript framework is not needed. The pages are Blade with the shared components, like today.

## 4. Connection to the server

The browser never talks to MonitorBot. It talks to Cloud, and Cloud asks the server.

```
browser ── session ──► cState Cloud ── signed pass ──► MonitorBot
```

Reasons: MonitorBot refuses requests from other websites, and a server token must never reach a browser.

### One client in Cloud

A new class `App\Monitor\MonitorClient` makes every request. Rules:

- The role comes from `WorkspaceAccess`. MonitorBot checks it again.
- HTTPS only, no redirects, 3 s to connect, 8 s in total, 2 MB at most.
- **It refuses private addresses.** It resolves the name, checks every address, and connects to the checked one. Hosted workspaces use their own fixed route. Today Cloud calls `base_url` without this check, so the two existing jobs move to this client too.
- Reads are kept for 10 seconds per workspace and role. MonitorBot allows 120 requests a minute per token, and one app refresh uses six.
- When the server does not answer, the page shows the last data with a grey dot and its age.

### A pass for each person

Today every editor shares one token. MonitorBot then cannot know who acknowledges a page, and its log shows the token instead of the person.

Cloud signs a short pass for each request with the workspace's webhook secret: person, name, role and end time (2 minutes). MonitorBot checks the signature and uses the person as the principal.

- MonitorBot needs a link between a Cloud person and an on-call member. An owner sets it once, on the On call page.
- The apps can use the same pass later. That also fixes cover requests and the log for them.
- A server with an older MonitorBot gets the role token. The web then shows it read only.

### Live data

An open page asks for a fresh part every 15 seconds while the tab is visible, as the iPhone does. MonitorBot has no live stream, and this plan does not add one.

## 5. Phases

Each phase works on its own and can be released on its own.

### Phase 1: Devices

No server work. All data is in Cloud.

- New place **Devices** in the navigation. The device lists move there from Account.
- Rows with state dot, battery and workspaces. A page for each device.
- iPhone and iPad: ping, send text or link, ring, refresh, run a shortcut, remove.
- Mac: battery, temperature, load, keep awake, sleep, display off, history.
- Teammates' devices, and a form for the workspaces of each device.
- Correct the comments and the README that say "Cloud never reads the status". The public privacy pages already say that cState can read it to show your devices.
- **Leave out agent chats.** The status of a Mac can hold chat titles and questions. The web drops these fields before the page is made.

Done when: a person with a phone and a Mac sees both, pings the phone, and changes keep awake on the Mac from a browser.

### Phase 2: Overview, monitors and incidents, read only

- `MonitorClient` with its address check.
- **Overview** starts with what is down, then who is on call, then the rest. Members and status page settings move to Settings.
- Monitor list and detail with checks and response times. Incident list and detail.
- A workspace switcher with a dot for the worst state.

Done when: a monitor that goes down shows red on the web within 30 seconds, and a server that is offline shows its last data.

### Phase 3: Inbox and actions

- The pass for each person in Cloud and in MonitorBot.
- **Inbox** with a count in the navigation: pages, approvals, down monitors, low batteries, prompts from teammates.
- Acknowledge and resolve a page. Approve and deny. Request and accept cover.
- Post, update, resolve and edit an incident, maintenance or announcement.
- Run, pause, add, edit and archive a monitor.
- **Fix the editor role first.** Cloud says editors change monitors, but MonitorBot refuses it because that needs `control`.

Done when: a responder acknowledges a page on the web and the log shows that person's name.

### Phase 4: On call and notifications

- Calendar, schedules, shifts and routes. MonitorBot has these; the apps cannot edit them yet.
- Notification channels: add, edit, test, remove.
- Browser notifications for pages, only when the person turns them on.

Done when: an owner sets up a rotation and a tested Slack channel without the app.

### Phase 5: Security

- Findings, scans, repositories and dependencies, with dismiss, snooze and reopen.
- Responses: approve, deny, stop, retry and undo.
- Servers, domains, suppliers, threats and news.
- AI keys are entered on the web only over a fresh sign-in, and are never shown again.

Done when: an owner takes a finding from new to fixed in the browser.

### Phase 6: Small gaps

- Favourites for prompts, skills on the MonitorBot server, search across everything, and keyboard shortcuts as on the Mac.

## 6. Design rules

- Same words, order and icons as the apps. A person who knows one knows the others.
- The first screen answers "is anything wrong?" without scrolling.
- Phone width first. Five places at most in the bottom bar: Overview, Inbox, Devices, Prompts, Account. The rest opens from Overview.
- Shared Blade components only: `x-row`, `x-state`, `x-meta`, `x-section`, `x-button`.
- Every list has a designed empty state and an offline state.

## 7. State dots (built 2026-12-23)

One rule on Mac, iPhone and web: **a colored dot comes first, then the word.**

| Dot | Meaning | Examples |
| --- | --- | --- |
| Green | It works now | Online, Healthy, Running, Connected, Active now |
| Amber | It waits, or needs you soon | Invited, Being set up, Paid until 13 Jan |
| Red | It is broken | Down, Payment overdue, Suspended |
| Grey | Off, ended or not reporting | Last seen 3 days ago, Paused, Canceled, Free |
| Orange | New for you | Unread prompts from teammates |

- An iPhone is never "Online": iOS lets it report only now and then. Green means a report in the last hour, and the word says when.
- A Mac is "Online" when it reported in the last 5 minutes.
- The word always stays, for people who do not see the colors.
- Code: `CSStateText` and `CSDot` in the apps, `x-state` in Cloud.

## 8. Risks

| Risk | Answer |
| --- | --- |
| Someone adds an address inside our network as a server | The address check in `MonitorClient`, before phase 2 is released |
| A stolen web session controls a Mac | Lock, restart and shut down need a fresh sign-in, or stay in the apps (question 2) |
| Cloud is down, so the web cannot show incidents | The apps and the public page talk to the server directly |
| A server behind a VPN | Question 1 |

## 9. Questions for the owner (answered)

1. **Servers that Cloud cannot reach.** Recommended: the web says so and links to the app. The other way is an outgoing connection from MonitorBot to Cloud, which is a larger piece of work.
2. **Lock, restart and shut down a Mac from the web.** Recommended: allow them, with a fresh sign-in each time.

The owner said yes to both on 2026-12-23.

## 10. What was built, and what differs

All six phases are on cloud.cstate.app. A push to `main` of `cstate-cloud` deploys by itself.

### Order of release

1. MonitorBot `v7` first. An older server does not know the pass of a person, so its log shows the token and not the name.
2. Then Cloud. Keep `MONITOR_ALLOW_PRIVATE_ADDRESSES` unset in production. It exists for local work only.

### What stays in the apps

- Agent chats of a Mac. The web never shows them.
- Servers that Cloud cannot reach. The page says so and links to the app.
- Making or editing security rules, runners and connections. The web turns rules on and off, and pauses runners.
- Penetration tests, decoys, the backup job, scan budgets and repositories over SSH.

### What works in another way than planned

- Browser notifications need an open cState page. Android has none, because its browsers need a service worker for them.
- A finding can be dismissed or snoozed on its own page, not from the list. An update cannot be dismissed, because the server has no such action.
- Red is also used for urgent findings, and amber for a server that stopped reporting, as in the apps.

### Not proven on a real MonitorBot

These ran only against a test server with made-up data:

- A successful approve or deny of a security response.
- A fix pull request, a suggested fix, and the list of GitHub repositories.
- An AI key that the provider accepts.
