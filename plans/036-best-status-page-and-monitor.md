# 036 — Six new features that make software easier to maintain

Status 2026-12-25: features 1 to 6 are built, with the gaps in each status line. Nothing is released.

AI made software fast to build. Keeping it alive is the hard part. These six features help with that.

| # | Feature | What you get |
| --- | --- | --- |
| 1 | From alert to fix | Your site goes down. An agent finds the cause and writes a fix. You approve, and cState checks again |
| 2 | Agent runs that finish | You start a run in the evening. In the morning it is done, or one line says why not |
| 3 | The care list | One list by date of what each project needs from you |
| 4 | Alerts you can trust | One alert for one cause, and proof that it can reach you |
| 5 | An honest status page | It says what is broken, and never says what it does not know |
| 6 | Vendors and machines | Your own check next to the vendor's page, and page data that agents can read |

**Order:** first the small fixes in 5a, because live pages show false things today and they need no server. Then 1 to 6.

The rule under all of it: **cState does not say things it does not know.** No false "just now", no false 100 %, no false green.

The reasons and the numbers are in [user demand](../research/2026-12-24-user-demand.md).

## Where the code goes: Rust

MonitorBot moves from Node to Rust. That is a separate job, in the chat "REWRITE MONITORBOT IN RUST".

- **Server code for these features goes into Rust only:** `monitorbot/engine/bot` and `monitorbot/engine/src`. Do not add them to the Node version first.
- The Node version stays, with the features that it has today.
- State on 2026-12-24: the Rust code exists for records, on-call, alerts, security, responses and runners. It is not committed. Nobody in this plan has checked that it runs.
- Start server work when the Rust version runs in the Mac app. Work on pages and screens can start now.
- The runner stays in `cstate-cli`, which is Node.
- The status page stays in Hugo. The apps stay in Swift.

## 1. From alert to fix

- A failed check gets a button: **Let an agent look**. The agent reads "How it runs", the last changes and the log. It answers with a cause and a fix.
- You read one difference and approve. The runner applies it. **The same check runs again**, and only a passed check closes the incident.
- The page gets a draft in plain words at the same time. You publish it with one tap.
- For the first weeks the agent only writes what it would have done. You are still called. Later you can allow single, safe steps for each project.
- Two alerts for one fault have one owner, so that two agents do not undo each other.

This is the part that is hard to copy, because it needs the check, the agent, the server and the page in one place.

**Works today:** the check, the incident that opens by itself, an agent fix with approval, and undo. Agents start only for security problems.

**To build:**

1. A failed check and an incident can start an agent, from the Mac app and the iPhone.
2. After the fix, the check that failed runs again. Today cState only sees if something else breaks.
3. The incident keeps the cause and the fix, and the page draft uses them.

The first version needs no task queue. `responses` in the Rust code already takes a title, a repository and steps.

Done when this runs for real from the Mac app: a small test app fails, an agent explains and fixes it, you approve, the same check passes, the incident closes and a page draft is ready.

**Status 2026-12-25: built, not yet pressed in the installed app.** Server: `engine/bot/src/security/alert_fix.rs`. Runner: the job `apply`. Apps: **Let an agent look** on a failed monitor.

- Ran: a small local shop with a real bug, a real agent (Claude Haiku, about 1 cent), the engine, Security and the runner, through the API. The check failed, the agent wrote the cause and the fix, nothing changed before the approval, the change was pushed and deployed, the same check passed, the incident closed with its cause and fix, and the draft was ready.
- Ran: a refused fix. Nothing was sent, and the incident stayed open. A second press gives the same work, so two agents never meet.
- Not run: a fix that does not help (it ends as failed after 30 minutes), and the pull request way.
- Does not work yet: an iPhone cannot reach Security that runs on a Mac. The button on the iPhone works with a Monitor server.
- The first weeks: the approval comes in every mode, so a mode that only writes was not needed. Automatic safe steps are not built.

## 2. Agent runs that finish

You start a run in the evening. In the morning it is done, or it stopped for a reason that you can read in one line.

- **Before you leave:** one check, "Ready for the night?". Power and lid, a waiting system update, the logins that the run needs, the usage limit against the size of the work, a spend cap, and a last Git checkpoint.
- **A question does not stop everything.** It goes to your list. The agent goes on with work that does not need the answer.
- **When it waits 10 minutes, you hear about it.** You choose for each project: phone now, or in the morning. A step that cannot be undone always asks. cState never answers for you.
- **At a usage limit** the run waits for the reset and goes on.
- **A stop is safe:** a failed test or a reached spend cap ends the run at the last checkpoint. The cap stops the run. It does not only send a message.
- **"Looping" is a state:** the same command or the same failed test again and again.
- **In the morning:** what is done, what stopped, why, and what it cost.

Exists: keep-awake, "an agent waits", "all agents finished", limits with a forecast, and asking on the phone. The queue and "start after the reset" are in [031](031-agent-work.md) and [034](034-ai-usage.md) as plans.

Done when: ten runs start in the evening, and every one of them is finished or has one clear reason in the morning.

**Status 2026-12-25: built.** `cstate night` in the CLI does the work in a program of its own. The Mac app shows it on **AI, Usage, Runs for the night**. Code: `cstate-cli/lib/night/`, `cstate-macos/Sources/CState/NightRuns.swift`.

- The agent changes files in the project and has no commands and no network. cState runs the tests. So every step can be undone, and "a step that cannot be undone" does not exist in a run.
- A checkpoint is a commit outside of every branch, after each round. The branch, the index and your own open changes stay.
- Ran: 17 checks with a fake agent: done, the same failed test three times, three rounds without a change, the spend cap, a usage limit with its reset time, a question that does not stop the work, the alert after 10 minutes, an answer, no answer, three errors, your stop, a program that died, and back to a checkpoint and forward again.
- Ran: one real run with Claude Haiku in a small project. It repaired the code, the test passed, it asked its question and waited. It cost 1 cent.
- The check before the night found a real problem on this Mac: macOS 27.3.1 would install by itself.
- Not run: ten runs in one evening. That is the goal above, and it needs real use.
- Codex does not tell its cost, so the cap does not stop it. The time limit does. The check says so.
- Not built: runs from the iPhone. The iPhone gets the message when a run waits, and the answer is given on the Mac.
- A run works only in cState. It does not watch chats that you start in Claude or Codex yourself.

## 3. The care list

What your software needs from you, for a person who did not write every line.

- Everything belongs to a project: its monitors, incidents, agents, servers, costs, security findings and page. A person with 6 products sees 6 rows, not 6 tools.
- **One list, sorted by date:** an old package with a known hole, a certificate or a domain that ends, a login that a job needs, a backup that nobody has tested, a disk that fills, an AI limit, prepaid credit, a contract that renews.
- When nothing needs you, it says so in one line.
- **"How it runs":** cState writes one file for each project. Servers, jobs, checks, names of logins without their values, how to deploy, how to go back. Any agent can read it through the MCP server. The person can hand it to someone else.
- Certificates: compare with their own lifetime. "Should have renewed 16 days ago". Test each address behind a name.
- Domains: end date, hold status and a change of name server.
- **Bills that grew:** "Your map bill is USD 857. It was USD 410." Any tool can send a number with one line of curl. Ready connections come later, one at a time, only for reading.
- "Going away" mode: what ends while you are away, and who covers for you.

Start with the data that cState has already. Add the first outside connection only when five people use the list each week.

**Status 2026-12-25: built, with gaps.** Code: `monitorbot/engine/src/engine/care.rs`, `cstate-ios/Sources/CStateUI/CSCare.swift`, `cstate-cli/lib/howto.js`, `cstate-cli/lib/commands/care.js`.

- The list has: certificates (against their own lifetime, each address behind the name), domains (end date, hold, name servers), bills and credits that a script sends with one line of curl, the disk, backups that nobody tested, and dates that you write yourself.
- It is one line on the overview of the Mac and iPhone apps. A click opens the list. `cstate care` shows the same.
- "Going away" is **Look ahead**: 30 days, 3 months or 1 year, with who is on call now.
- `cstate how --write` writes `docs/how-it-runs.md`. Your own notes in it stay. Agents read it, and the care list, through the MCP server.
- A monitor has a **Project** field. Empty means the domain of its address.
- Ran: 19 checks against a scratch engine, with a real expired certificate (expired.badssl.com), a bill from 3 to 857, a restart, and a wrong secret. `cstate how` ran on two real projects.
- Not built: agents, servers, security findings and the page do not have a project yet. A login of a job, an AI limit and an old package with a hole are not on this list; they stay on their own screens.
- Not run: a domain on hold and a change of name servers, because no test domain has them.
- The domain lookup sends the domain name to rdap.org, or to the registry of that country.

## 4. Alerts you can trust

### 4a. One cause, one alert

- A monitor can depend on another. When the parent is down, the children pause. They do not count as downtime.
- Monitor tests its own internet first. When it is offline, the result is "unknown", not "down".
- When most monitors fail in the same minute, send one alert: "Our view may be broken".
- Every alert says how long, why, and what else failed.

### 4b. Proof that it reaches you

- A silent weekly test for each person and each channel. The app confirms it without a tap.
- Next to each name: "Reached 2 days ago". After 14 days without proof, warn the person and the team.
- A phone that is signed out is a warning to the team, not a silent state.
- A watcher outside: cState Cloud expects a sign of life from each Monitor. When it stops, Cloud alerts you. Two friends can also watch each other's servers, without Cloud.
- A ladder for one person: chat, soft sound, alarm, call. A different sound for day and night, and none in a meeting unless you allow it.
- A phone rings only when a fault has lasted for some minutes. The default is written next to the monitor.
- "Would your page survive?": compare host, DNS and domain of the page with those of the product. Warn when they are the same.

### 4c. Check the result, not the run

- A heartbeat can carry a count, a size and the age of the newest item. The CLI wraps a command and sends them with the last log lines.
- Rules: zero, below a floor, smaller than last time, older than N hours, too fast.
- "Runs, but gives nothing" is a state of its own. It is not green.
- Quiet monitor: "No sale for 9 hours. Normal is 2." One line of curl for each sale, sign-up or webhook. It catches a broken checkout without a browser script.
- It starts as a fixed limit. Learning from past weeks comes later.
- Login check: test the logins that a job needs one hour before it runs, while the person is awake.

**Status 2026-12-25: built in the engine, cState Cloud, the CLI and both apps.** The engine runs the monitors on this Mac and on your servers. Code: `engine/src/engine/trust.rs`, `cstate-cloud/app/Alerts/SignsOfLife.php`, `cstate-cli/lib/commands/job.js`, `CSAlertTrust.swift`.

- Ran: the real engine against local fake services, 25 checks. A parent and its child fail: one alert, and the child waits. Four of four fail: one alert, "Our view may be broken". A soft message first, then loud. No ring after somebody has it. Zero bytes, half the size and a missing value are not green. A quiet monitor. A real page compared with its product.
- Ran: the watcher outside, with a throwaway test in cState Cloud. It is silent for 15 minutes: one alert. It comes back: the alert ends. After an outage of Cloud itself there is no false alert.
- Ran: `cstate job` with a good job, a failed one, a missing program, a missing result and a bad login. It hides passwords in the log.
- Needs a deploy of cState Cloud (one migration): the watcher outside and the proof for each person. Until then the apps show the proof for chat channels only.
- The proof for a person is the last answer of the phone to a silent question from Cloud. Cloud asks all day, so there is no extra weekly test for phones.
- Default: a phone rings after 2 minutes of the same fault. Before, it rang at once.
- Not built: a phone call as the last step, and a rule for meetings. The Focus of the phone decides there.
- Not built: these rules for the monitors of MonitorBot itself (`engine/bot`). Its monitors keep the old way.
- "Would your page survive?" answers through the API (`/v1/survive`). No screen shows it yet.

## 5. An honest status page

### 5a. Fix what is false today (first)

- Show the build time in the modern skin. The classic skin has it already: `data-date` in `partials/index/summary.html`.
- Without a date, `updateRelativeTimes()` must show nothing. Today it shows "just now".
- When an incident is open and has no update for 24 hours, say so: "No update for 9 days".
- Never print 100 % when there was downtime. Print 99.99 %.
- Show each time with its zone, and in the visitor's zone.
- Remove the dead Discussions link from `exampleSite/config.yml`.

Done when: a page that was built yesterday says "yesterday", and a component with 2 minutes of downtime does not say 100 %.

**Status 2026-12-24: built.** Ran: the example site in both skins, in English and Lithuanian. In a browser (modern, English) a page dated yesterday said "yesterday", and 2 minutes of downtime gave 99.99 %. `verify-bugfixes.mjs` passed. Also fixed: dates with an offset gave a wrong age. Not run: `verify-v7-timestamps` (its Playwright browser is not installed), `verify-static-output`, `verify-record-sections` and `verify-maintenance` (they need a prepared build or a folder named `cstate`). The new words in languages other than English and Lithuanian need a native reader.

### 5b. A headline that says what is broken

- "Checkout is down. Everything else works." It names up to two components, then "and 3 more".
- The browser tab and its icon show the state.
- An open page refreshes by itself. Focus and scroll stay in place.
- Lithuanian and other languages with case endings: put names after a colon ("Neveikia: Checkout"), so that no name needs an ending.

Done when: a person who reads only the first line can say what is broken.

**Status 2026-12-24: built.** Ran: headline and tab title in English and Lithuanian, both skins. In a browser (modern, English) an open page loaded a newer version and kept its scroll position. Focus after a reload was not tested.

### 5c. "We see a problem"

- After failed checks, the page says: "Our checks see a problem since 14:02. Nobody has confirmed it yet."
- A person confirms it from the alert on the phone, the watch or the CLI, or marks it as a false alarm.
- Two stamps stay in the incident: "seen by checks 14:02" and "confirmed 14:09".
- It clears only after a hold time, so that the page does not flap.
- Checks from two places must agree when two places exist. The page can say "2 of 3 places cannot reach it".
- Each component has a switch: automatic, ask me first, or never. **New components start with "ask me first"**, because owners fear public false alarms.

Automatic incidents exist. The unconfirmed state, the two stamps, the agreement and the switch are new.

**Status 2026-12-25: built.** Code: `monitorbot/engine/bot/src/response/confirm.rs`, `utils/incident_manager.rs`, `workers/coordinator.rs`. Ran against a local server: post at once, ask, never, confirm, false alarm, hold time, and two of three places. Gaps: monitors from before this change keep "post at once". The question comes as an approval. Its buttons on a real iPhone or watch are not tested.

### 5d. Long, honest history

- 30, 60, 90 and 365 days, with a switch for the visitor.
- Time lost next to the percent: "2 h 10 min in 3 incidents, 40 min in your working hours".
- The height of the red part of a day shows the real downtime.
- `disrupted` counts in part, not in full. The page shows the rule in one line.
- "Not measured" is grey. A new component has no green past.
- Say which numbers come from checks and which come from posts.
- A service can send its own share of successful requests. The page shows it with the formula and the raw file.
- Hide days without incidents by default.

**Status 2026-12-25: built.** Code: `layouts/partials/index/history-script.html`, `requests.html`. Seen in a browser in both skins. A disruption counts for 50 %, so the percentages of existing pages change. `scripts/verify-v7-timestamps.mjs` was not run: its Playwright browser is missing on this Mac.

### 5e. Planned work

- Show it on the home page some days before, in a calm box. It is never red.
- Monitors of the affected components stay quiet during the window.
- A script can open the window: `cstate quiet shop --for 30m -- ./update.sh`. It closes when the script ends, and at the time limit when the script dies.
- At the end, one message: "Work is over. 2 things are still down." Every mute has an end.
- The clock counts from the start of the window, not from the post.

**Status 2026-12-25: built.** The page shows planned work 7 days before. `cstate quiet` and `/v1/quiet` stop alerts and posts, and say what is still down after the work. Ran: the server and the CLI. The step "no alert while quiet" could not be proven for the engine, because a real alert of this Mac came in the same moment. For MonitorBot it passed.

### 5f. Clearer incident posts

New optional fields in the record, the API, the CLI and the apps:

| Field | On the page |
| --- | --- |
| `works` and `broken` | "Works" and "Does not work" |
| `workaround` | "What you can do now" |
| `nextUpdate` | "Next update by 15:30". When it passes, the author gets a reminder and the page says "late" |
| `impactStart` | Start of the problem. The page always shows the time of the post too, so nobody can date a post back |
| Severity for each component | One part down, another slow. Asked for since 2018 in #47 |

Old files stay valid. The fields go through the shared v7 contract first.

**Status 2026-12-25: built.** The page, the server, `cstate incident` and the post editor of both apps have the fields. Gap: `cstate create` and `cstate draft`, which write local files, do not have them.

## 6. Vendors and machines

### 6a. Your vendor, seen by you

- Your own check stands next to the vendor's page: "We saw it at 14:02. They posted at 14:41."
- One tap writes the draft: "Our provider X has a problem. Payments work. Login does not."
- Ready sources for the large vendors. A monthly export of outages.
- Later, and only for those who switch it on: installations share that a vendor fails for them. Then cState can answer "is it just me?" before the vendor does.

**Status 2026-12-25: built, without the "Later" line.** Code: `engine/bot/src/monitoring/vendors.rs`, `CSVendors.swift`, `cstate vendor`. 27 ready sources. Each page and each check address answered on 2026-12-25. Ran with a small false vendor: we saw it first, they posted later, draft, post, export, remove. Gaps: it runs on the server of a status page, not in the engine of a Mac. Only pages in the Statuspage format work, so AWS, Google Cloud, Azure, Stripe and Slack are missing.

### 6b. Page data for machines

- `/api/v2/summary.json` in the shape that Statuspage readers know.
- `llms.txt`, and each incident as Markdown.
- One feed item for each update, so that Slack shows "Resolved".

**Status 2026-12-25: built.** Ran: all files in both skins and in Lithuanian. No outside reader has read them yet.

## Release

This is not a feature. Each action here needs the owner's yes. The runner also has to reach npm: version 2.0.0 does not have it.

- Many of the loudest requests are built: limits with a forecast, "an agent waits", "all agents finished", monitors on your own Mac.
- They help nobody until the apps are out.
- On cstate.app, lead with the words people use: "is it down or is it me", "green but nothing happened", "wake me up if something breaks".
- Reply to the open GitHub issues #348, #344, #341, #288, #283 and #198. v7 answers them.
- Compare pages: Cachet, Uptime Kuma and Opsgenie. Say only what ships.

## Later

Good ideas with less evidence. Pick them up when a user asks.

- A private page for each client with this week's runs, exceptions and changes. People build and sell this, so test it with two freelancers first.
- A map of keys without their values: name, provider, place, last change. After a leak at a vendor it lists the keys to replace, most harmful first.
- "Left behind" on the Mac: dev servers and worktrees that agents did not close, with a stop button that asks first.
- "This agent session stopped answering" as a monitor.
- Import of Opsgenie schedules and escalation. Its support ends in December 2027.
- One phone number that follows the on-call schedule.
- `cstate monitor apply file.yml` with a diff.
- For joy: `ssh status.example.com`, a status line at server login, an e-ink screen, and "The team sleeps until 08:00" on the page.

## What we do not do

- No dashboard of revenue charts, and no new remote terminal for agents. The terminal of [plan 038](038-remote-control-of-the-mac.md) is for the person who owns the Mac.
- No agent that acts on a server or publishes a post without a person.
- No price per subscriber, no paid seat only to see who is on call, no subscription only for push from your own server.
- No free feature moves to a paid plan.
- No "limit" that only sends a message. If we say limit, it stops something.

## What is not proven

- That people adopt a ready care list. Many like to build their own. Feature 3 has a test for this.
- That people trust an agent with a fix on a live product. Feature 1 starts with a time when the agent only writes. On X, experienced people answer that AI cannot hold the pager.
- What people pay for. Almost all evidence is requests, not purchases.
- Reddit beyond five threads. The threads about prices are missing.
- Parts 5c and 5d change what a page says about its owner. An honest page can look worse than the old one. Ask SourceHut, Tor or Flathub before the default changes for them.
