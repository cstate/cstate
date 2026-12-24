# 036 — The best status page, and a monitor a solo builder trusts

Status: **plan only**, 2026-12-24. The evidence is in [user demand](../research/2026-12-24-user-demand.md). Reddit was not read.

## 1. The result we want

- **Status page:** all 30 properties on the scorecard pass. Today 5 pass, 9 pass in part and 16 fail. No page that we opened passes them all.
- **Monitor:** it says when something is wrong, it says it once, and it proves that the message can reach you.
- **Solo builder:** one place shows what is broken, what waits for you, and what runs out soon.

The line under all of it: **cState does not say things it does not know.** No false "just now", no false 100 %, no false green.

## 2. The order

Sizes: S is one repository and a few files. M is one repository with new data or screens. L is several repositories.

| # | What | Where | Size | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Honest page: fix what is false today | Pages | S | Seen on 5 live pages |
| 2 | A headline that names what is broken and what works | Pages | S | Scorecard 2, 3 |
| 3 | "We see a problem": the suspected state | Pages, Monitor, apps | L | Strongest demand. Kagi |
| 4 | Release what is built | Apps, site | L | +698, +387, +715 elsewhere |
| 5 | Proven delivery, and a watcher outside | Monitor, Cloud, apps | L | 11 people, 986 votes |
| 6 | One cause, one alert | Monitor | M | +58, +38 |
| 7 | Check the result, not the run | Monitor, CLI | M | About 25 people in one source, 7 on X |
| 8 | Long, honest history | Pages, Monitor | M | +309 |
| 9 | Planned work done right | Pages, Monitor | M | +107 |
| 10 | Incident posts with the right fields | Pages, CLI, apps | M | 4 fields nobody has |
| 11 | Certificates, domains and what runs out | Monitor, apps | M | +78, 9 organisations |
| 12 | Your vendor, seen by you | Monitor, Pages | M | 15+ admins, about 40 people on X |
| 13 | For machines and agents | Pages, CLI | S | Scorecard 23, 25, 26 |

Steps 1 and 2 need no server, so every free user gets them. Do them first.

## 3. The steps

### 1. Honest page

- Show the build time in the modern skin. The classic skin has it already: `data-date` in `partials/index/summary.html`.
- Without a date, `updateRelativeTimes()` must show nothing. Today it shows "just now".
- When an incident is open and has no update for 24 hours, say so: "No update for 9 days".
- Never print 100 % when there was downtime. Print 99.99 %.
- Show each time with its zone, and in the visitor's zone.
- Remove the dead Discussions link from `exampleSite/config.yml`.

Done when: a page that was built yesterday says "yesterday", and a component with 2 minutes of downtime does not say 100 %.

### 2. Headline

- "Checkout is down. Everything else works." It names up to two components, then "and 3 more".
- The browser tab and its icon show the state.
- An open page refreshes by itself. Focus and scroll stay in place.
- Lithuanian and other languages with case endings: put names after a colon ("Neveikia: Checkout"), so that no name needs an ending.

Done when: a person who reads only the first line can say what is broken.

### 3. The suspected state

- After failed checks, the page says: "Our checks see a problem since 14:02. Nobody has confirmed it yet."
- A person confirms it from the alert on the phone, the watch or the CLI, or marks it as a false alarm.
- Two stamps stay in the incident: "seen by checks 14:02" and "confirmed 14:09".
- It clears only after a hold time, so that the page does not flap.
- Checks from two places must agree when two places exist. The page can say "2 of 3 places cannot reach it".
- Each component has a switch: automatic, ask me first, or never. **New components start with "ask me first"**, because owners fear public false alarms.

Automatic incidents exist. The unconfirmed state, the two stamps, the agreement and the switch are new.

### 4. Release what is built

- Many of the loudest requests are built: limits with a forecast, "an agent waits", "all agents finished", monitors on your own Mac.
- They help nobody until the apps are out.
- On cstate.app, lead with the words people use: "is it down or is it me", "green but nothing happened", "wake me up if something breaks".
- Reply to the open GitHub issues #348, #344, #341, #288, #283 and #198. v7 answers them.
- Compare pages: Cachet, Uptime Kuma and Opsgenie. Say only what ships.

### 5. Proven delivery

- A silent weekly test for each person and each channel. The app confirms it without a tap.
- Next to each name: "Reached 2 days ago". After 14 days without proof, warn the person and the team.
- A phone that is signed out is a warning to the team, not a silent state.
- A watcher outside: cState Cloud expects a sign of life from each Monitor. When it stops, Cloud alerts you. Two friends can also watch each other's servers, without Cloud.
- "Would your page survive?": compare host, DNS and domain of the page with those of the product. Warn when they are the same.

### 6. One cause, one alert

- A monitor can depend on another. When the parent is down, the children pause. They do not count as downtime.
- Monitor tests its own internet first. When it is offline, the result is "unknown", not "down".
- When most monitors fail in the same minute, send one alert: "Our view may be broken".
- Every alert says how long, why, and what else failed.

### 7. Check the result

- A heartbeat can carry a count, a size and the age of the newest item. The CLI wraps a command and sends them with the last log lines.
- Rules: zero, below a floor, smaller than last time, older than N hours, too fast.
- "Runs, but gives nothing" is a state of its own. It is not green.
- Quiet monitor: "No sale for 9 hours. Normal is 2." One line of curl for each sale, sign-up or webhook. It catches a broken checkout without a browser script.
- It starts as a fixed limit. Learning from past weeks comes later.
- Login check: test the logins that a job needs one hour before it runs, while the person is awake.

### 8. Long, honest history

- 30, 60, 90 and 365 days, with a switch for the visitor.
- Time lost next to the percent: "2 h 10 min in 3 incidents, 40 min in your working hours".
- The height of the red part of a day shows the real downtime.
- `disrupted` counts in part, not in full. The page shows the rule in one line.
- "Not measured" is grey. A new component has no green past.
- Say which numbers come from checks and which come from posts.
- A service can send its own share of successful requests. The page shows it with the formula and the raw file.
- Hide days without incidents by default.

### 9. Planned work

- Show it on the home page some days before, in a calm box. It is never red.
- Monitors of the affected components stay quiet during the window.
- At the end, one message: "Work is over. 2 things are still down." Every mute has an end.
- The clock counts from the start of the window, not from the post.

### 10. Incident posts

New optional fields in the record, the API, the CLI and the apps:

| Field | On the page |
| --- | --- |
| `works` and `broken` | "Works" and "Does not work" |
| `workaround` | "What you can do now" |
| `nextUpdate` | "Next update by 15:30". When it passes, the author gets a reminder and the page says "late" |
| `impactStart` | Start of the problem, apart from the time of the post |
| Severity for each component | One part down, another slow. Asked for since 2018 in #47 |

Old files stay valid. The fields go through the shared v7 contract first.

### 11. What runs out

- Domains: expiry, hold status and a change of name server.
- Certificates: compare with their own lifetime. "Should have renewed 16 days ago". Test each address behind a name.
- One list in the apps: certificates, domains, tokens, disk space, AI limits and prepaid credit, sorted by date.
- "Going away" mode: what runs out while you are away, and who covers for you.

### 12. Your vendor, seen by you

- Your own check stands next to the vendor's page: "We saw it at 14:02. They posted at 14:41."
- One tap writes the draft: "Our provider X has a problem. Payments work. Login does not."
- Ready sources for the large vendors. A monthly export of outages.
- Later, and only for those who switch it on: installations share that a vendor fails for them. Then cState can answer "is it just me?" before the vendor does.

### 13. For machines

- `/api/v2/summary.json` in the shape that Statuspage readers know.
- `llms.txt`, and each incident as Markdown.
- One feed item for each update, so that Slack shows "Resolved".

## 4. After these

Good ideas with less evidence. Pick them up when a user asks.

- A private page for each client with this week's runs, exceptions and changes. People build and sell this, so test it with two freelancers first.
- A morning list, only with exceptions: what broke, what waits for you, which bill grew. Nine people on X built their own, but nobody named a price. Build it from data that cState has already, before any new connection.
- A map of keys without their values: name, provider, place, last change. After a leak at a vendor it lists the keys to replace, most harmful first.
- "Left behind" on the Mac: dev servers and worktrees that agents did not close, with a stop button that asks first.
- "Looping" as an agent state, and one list of all questions from agents, longest wait first.
- An alarm ladder for one person: watch tap, soft sound, alarm, call.
- "This agent session stopped answering" as a monitor.
- Import of Opsgenie schedules and escalation. Its support ends in December 2027.
- One phone number that follows the on-call schedule.
- `cstate monitor apply file.yml` with a diff.
- For joy: `ssh status.example.com`, a status line at server login, an e-ink screen, and "The team sleeps until 08:00" on the page.

## 5. What we do not do

- No dashboard of revenue charts, and no new remote terminal for agents.
- No agent that acts on a server or publishes a post without a person.
- No price per subscriber, no paid seat only to see who is on call, no subscription only for push from your own server.
- No free feature moves to a paid plan.
- No "limit" that only sends a message. If we say limit, it stops something.

## 6. What is not proven

- What people pay for. Almost all evidence is requests, not purchases.
- Reddit, the largest home of this audience.
- Steps 3 and 8 change what a page says about its owner. An honest page can look worse than the old one. Ask SourceHut, Tor or Flathub before the default changes for them.
