# What people want from a monitor, a status page and a solo builder tool

Research on 24 December 2026, 17:33 to 18:17 EET. Nine agents read public pages in Chrome and through public APIs. The plan that follows from this is [036](../plans/036-best-status-page-and-monitor.md).

## How to read this

- **Reddit: five threads, about 210 comments in total.** Claude is not allowed to open the site, so the owner copied the posts and top comments by hand. Claude did not see the pages. The rest of the gap was filled with GitHub, Hacker News, Lemmy, Spiceworks, app reviews and forums. This is the largest hole in the evidence.
- X was read in Chrome, signed in: 48 posts opened with their replies. Counts of likes show attention, not need.
- "+N" is the number of thumbs-up on a GitHub issue. It counts people who asked, not people who will pay.
- "People" is the number of different voices an agent counted. It is not a survey.
- **Checked** means that a second look at the source or the code confirmed it. Everything else is one agent's reading.
- Everything is paraphrased. No usernames are kept.

## Reddit: five threads

The copied text holds 15 to 25 comments for each thread. Counts below are from that text only.

### Agents stop at night

https://www.reddit.com/r/ChatGPTCoding/comments/1wug2e6/ (31 comments, about three months old)

- For three nights the poster's agent stopped at a question or a permission and waited until morning. One run had cost about USD 28 before it stopped. They ask for something that needs no babysitting.
- Five people say the same first fix: move the run to a machine that is always on.
- Then come a list of allowed commands, a narrow task with tests, a spend cap, and a Git checkpoint after each step.
- One person moved approvals out of the run. What needs a person goes to a separate list, and the agent goes on with the rest.
- One person has a helper that steps in when a session has waited for 10 minutes. It sends a text message only when the step cannot be undone.
- One stop has nothing to do with questions: the usage limit. The run could wait for the reset by itself.
- A Windows update ended one night. A keep-awake script saved another.
- **They disagree about approvals.** Several switch all of them off. One warns that this trades a question for a guess that nobody watches.

### A solo developer hears it from the client

https://www.reddit.com/r/selfhosted/comments/1siq90l/ (38 comments, about nine months old)

- The poster looks after a handful of client and own projects. They learned of downtime hours later, once from the client. Big tools feel like overkill, and free plans feel limited. A cron job that writes to Slack works, but feels weak.
- Uptime Kuma is the usual answer. Three people prefer Gatus, because its checks are in a file.
- Somebody asks at once who monitors the monitor. Four people use healthchecks.io as the watcher outside.
- Some have nothing and notice when they open the site.
- The post asks what made people pay. **Nobody in the copied text says that they pay.**

### Maintenance windows from scripts

https://www.reddit.com/r/homelab/comments/1ucxunq/ (26 comments, about six months old)

- The poster's update scripts open and close a maintenance window, so that a restart gives no alarm. Three others do the same.
- One warns about windows that stay open when a script dies halfway. Another says that alerts must come back by themselves and report what is still broken.
- One person dropped night alerts. They want to know what happened, and they can read it in the morning.
- Four of 15 use Uptime Kuma. One runs five tools and opens Uptime Kuma nearly every time.

### Waking up for an alert

https://www.reddit.com/r/sysadmin/comments/1qp3ll8/ (41 comments, about a year old)

- A heavy sleeper fears that a page goes past them. Answers: chat first, then a text, then a call, then the next person.
- People give each level its own sound, and use a loud one only at night. Loud sounds in a meeting are a problem.
- Three people say that the real fix is fewer alerts. One team went from 80 a week to about 10. Another sends a call only after a fault has lasted for minutes.

### The page that dates its post back

https://www.reddit.com/r/sysadmin/comments/1ucmhpy/ (77 comments, about six months old)

- The poster worked for 40 minutes on a Cloudflare fault before the page said anything. The post then carried the start time of the fault, so the poster looked careless in front of their own team.
- Commenters say that Cloudflare's page also shows when it was posted. Both times are needed: when it began, and when the vendor told people.
- Several look at Downdetector first. One takes a screenshot of the green page as proof. One says that Shopify removes solved incidents.
- Somebody who worked at a vendor says why pages are late: some faults last five minutes, and a review by a person avoids ten or more posts a day.

### What Reddit did not answer

- What solo founders pay for, and if they want one tool for all projects. No thread was copied for this.
- What people say about cState. One comment links to cstate.se. That is a designer's portfolio and has nothing to do with cState.

## The ten strongest demands

### 1. Say within minutes that something is wrong, even before a person confirms it

- The most repeated complaint of all: the page is green while the product is down. One agent counted 67 voices.
- A visitor asks for a vague "there may be a problem, we are looking" from the vendor's own checks. https://news.ycombinator.com/item?id=45810820 (checked)
- False green costs the visitor time: they reinstall software or debug their own network. https://news.ycombinator.com/item?id=49851313
- **It has hurt cState.** In January 2024 a Kagi team member called their page useless in an outage, because someone had to update it by hand. Kagi used cState then and uses another tool now. https://news.ycombinator.com/item?id=38971101 and https://news.ycombinator.com/item?id=39021844 (both checked)
- Against: automatic pages flap, and a post by a person proves that a person knows. https://news.ycombinator.com/item?id=50733391

### 2. Green, but nothing happened: check the result, not the run

- Backups that end with exit code 0 and an empty file. https://news.ycombinator.com/item?id=46815870 (checked)
- Automations that run green and write zero records, found days later by a client. https://community.n8n.io/t/308708
- On X, a founder found in December that checkout had been broken since August. They had wondered why the app earned nothing. https://x.com/i/status/2133193696384258178 (checked). Six more people on X tell similar stories.
- Radio streams that are up but silent: 231 votes. https://features.azuracast.com/suggestions/51605/monitoring-silence-detection
- Against: zero can be a correct result, so each check needs its own rule.

### 3. Prove that the alarm can still reach me

- On-call apps sign people out without a word, a new phone gets no push, a carrier blocks the call. At least 11 people in app reviews, plus https://jira.atlassian.com/browse/JSDCLOUD-19207 (22 votes).
- A university lost about 47,100 frozen samples. The alarm mail went to junk, the phone list was old, and nobody had tested the path. https://universitetslararen.se/2024/04/18/a-chain-of-issues-reason-behind-freezer-failure/
- A basement flooded because the only alert path had an expired login. https://community.home-assistant.io/t/673303
- People ask for a silent weekly test of the whole path.

### 4. Tell me from outside when my own thing goes silent

- Camera owners have asked for an offline alert since 2018: 986 votes. https://forums.wyze.com/t/10661
- The same request at Ring: 671 votes.
- A server that is off cannot report itself. Self-hosters ask who watches the monitor. https://community.home-assistant.io/t/915469
- Media server owners want a message for their few users while the server is off. The thread has run since 2012, with about 1,200 votes. https://forums.plex.tv/t/send-server-messages/23773

### 5. One cause, one alert

- Parent and child monitors: +58. https://github.com/louislam/uptime-kuma/issues/1089 (checked)
- Test my own internet first: +38. One person got 100 messages for one network blip and stopped using the tool. https://github.com/louislam/uptime-kuma/issues/774 (checked)

### 6. Honest history, longer than 60 days, in hours

- Choose 7 to 365 days: +309. One company says this decides between two products. https://github.com/louislam/uptime-kuma/issues/1888 (checked)
- Show how many of the hours fell in working hours in my country. https://news.ycombinator.com/item?id=49729411 (checked)
- Charts that show a giant's real downtime get 500 to 767 points on Hacker News. New status page products get 1 to 14.
- "Partial" outages that do not move the percentage make readers angry. https://news.ycombinator.com/item?id=49768298

### 7. Show planned work before it starts, and keep the pager quiet

- Upcoming maintenance on the page: +107. https://github.com/louislam/uptime-kuma/issues/2389 (checked)
- Alerts must come back by themselves after the window, with a list of what is still broken.

### 8. The page and the alerts must survive the outage

- In the AWS outage of October 2025 a hosted status page loaded, but nobody could post, because the vendor's sign-in was down. https://news.ycombinator.com/item?id=45641409 (checked)
- Codeberg lost its status page together with its domain in November 2026. https://lobste.rs/s/spmgsd/codeberg_s_domain_suddenly_disappeared
- Tor, a cState user, moved its page to a separate domain for this reason. https://torprojectstatus.org/issues/2026-06-02-status-site-domain-migration/

### 9. Is it me or my vendor?

- Admins refresh the vendor's page and ask each other for hours. https://community.spiceworks.com/t/1259706
- A team records GitHub outages that GitHub does not post, and shows them to its account manager every month. https://news.ycombinator.com/item?id=50801037 (checked)
- Vercel's own traffic showed a GitHub outage 16 minutes before GitHub's page did. https://x.com/i/status/2059612940307714540 (checked)
- One search on X found about 30 posts that ask "is it just me?" about Claude, GitHub, Codex or Cloudflare.
- A solo founder's login SMS provider was down while the provider's page said operational. The founder learned it from a user's mail at 6 in the morning. https://x.com/i/status/2067713964960526419
- Against: service credits are small, and vendor pages are a poor source.

### 10. Agents: tell me when one waits, stops or runs out

- Limits used up almost at once: +698, 1,504 comments. https://github.com/anthropics/claude-code/issues/16157 (checked)
- A question to the user timed out after 60 seconds and the agent went on alone: +387 at one vendor, +230 at another. https://github.com/anthropics/claude-code/issues/73125 and https://github.com/openai/codex/issues/28969 (both checked)
- Remote sessions drop in silence: +112. https://github.com/anthropics/claude-code/issues/34255 (checked)
- An agent that was told to reboot a server destroyed it: +547. https://github.com/openai/codex/issues/59060 (checked)
- On X, about 14 people lose track of which agent waits. A stuck loop looks the same as work. https://x.com/i/status/2068774236194300210
- Against: the vendors close these gaps one after another. Phone apps for agents mostly fail to get attention.

## Smaller demands with a clear answer

| Demand | Evidence | Checked |
| --- | --- | --- |
| Monitors as a file or by API | [+715](https://github.com/louislam/uptime-kuma/issues/118), [+93](https://github.com/louislam/uptime-kuma/issues/1354) | First one |
| Checks from several places that must agree | [+419](https://github.com/louislam/uptime-kuma/issues/84) | Yes |
| Users with roles | [+347](https://github.com/louislam/uptime-kuma/issues/128) | Yes |
| Domain expiry | [+78](https://github.com/louislam/uptime-kuma/issues/944), closed as done in December 2025 | Yes |
| "Renewal should have happened 16 days ago" for certificates | [Bazel was down about 13 hours](https://blog.bazel.build/2026/01/16/ssl-cert-expiry.html) | No |
| A gentle alarm ladder for one person | [vibrate, sound, alarm, call](https://news.ycombinator.com/item?id=35678166) | Yes |
| Duration and reason in the alert | [+72](https://github.com/louislam/uptime-kuma/issues/177) | No |
| A page for clients that shows what ran, no login | [7 people](https://community.n8n.io/t/303361), several sell a tool for it | No |
| Bills: stop when spend jumps | [USD 30 a day became USD 6,000](https://news.ycombinator.com/item?id=50764646) | Yes |
| Leave Opsgenie before support ends on 15 December 2027 | [vendor's page](https://www.atlassian.com/software/opsgenie/migration) | No |
| One phone number that follows the on-call schedule | [five teams route by hand](https://community.spiceworks.com/t/1163179) | No |
| After a leak at a vendor, list which of my keys lived there | [One founder rotated 140 keys in a night](https://x.com/i/status/2113163829706133869), 17 hours down. Five people, nearly all from the Railway leak of October 2026 | Yes |
| Test the logins of a job before it runs | [8 of 11 failed runs were an expired login](https://x.com/i/status/2108796630266736783) | No |
| Which agent eats memory, and which dev servers it left behind | [8 people](https://x.com/i/status/2110875647862001945), at least five built an app for it | No |
| Uptime from real requests, with the formula | [Claude's page changed to this in December 2026](https://x.com/i/status/2131425756920304017) | Yes |
| Someone can take over when the solo founder is away or ill | [891 points](https://news.ycombinator.com/item?id=50759225) | No |

## What cState has already and people do not know

These requests have hundreds of votes elsewhere. cState has an answer in code, but part of it is not released.

- AI limits with a forecast, a notice when an agent waits, "all agents finished", and keep-awake: in the Mac app, not released.
- An API for monitors, remote workers, team roles, email subscriptions by component, automatic incidents, and importers from seven tools.
- Approval on the phone before an agent acts. The hook never allows an action without a person.

One person moved from Cachet to Atlassian Statuspage in 2025 because they knew no other good open source page (https://news.ycombinator.com/item?id=45964563, checked). On X, one search found a single post about cState in two years. In September 2026 a person there asked for the best open source status page, and nobody named cState. https://x.com/i/status/2095531781474668583

## What is wrong on cState pages today

All of these were checked in the code or on a live page.

| Fault | Where |
| --- | --- |
| "Last updated just now" is always shown, also when nothing was updated for weeks | Modern skin, `layouts/partials/skins/modern/index/summary.html`. Seen in the HTML of the v7 demo, SourceHut, Flathub and Tor. Chocolatey has the same fault with "Last checked" |
| Uptime of 99.995 % and more prints 100 % | `layouts/partials/index/components.html:460` |
| History is fixed at 60 days | Same file, line 457 |
| No local time for the visitor | No code for it in `layouts/`. Asked in cState issues #123, #125, #220, #248 |
| A `disrupted` incident counts as full downtime | Same file, `calculateAvailabilityPercentage` |
| The clock starts at the date of the post | `issue.html`. An upgrade notice on a user's older page shows 8,156 hours. v7 shows "of downtime" only for `down`, but the clock is the same |
| The page does not refresh, and the tab does not show the state | No code for it |
| Upcoming maintenance is not on the home page unless it is pinned | `layouts/index.html` and its partials |
| The example config links to GitHub Discussions, which answers 404 | `exampleSite/config.yml:356` |

In Monitor, also checked in code: no dependencies between monitors, no test of its own internet, no muting during maintenance, no domain expiry, no two-place agreement, no count or size in a heartbeat. The files for database, disk and memory monitors exist, but nothing uses them.

## Scorecard for the best status page

An agent opened about 50 status pages and wrote 30 properties with a pass test. The v7 theme **passes 5, passes 9 in part and fails 16**. No page it opened has a field for the next update or for a workaround.

| Fails today | Best example |
| --- | --- |
| True time of the last update | https://status.hetzner.com |
| Headline that names what is broken and what works | https://status.hm.edu (a custom cState page), https://tfl.gov.uk/tube-dlr-overground/status/ |
| Zone and local time | https://www.cloudflarestatus.com |
| Next update time, and "late" | None found |
| Workaround in its own place | None found |
| Start of impact apart from time of post | https://www.githubstatus.com (text only) |
| "Not measured" state | https://kener.ing |
| Uptime as time lost | https://isgithubcooked.com |
| Measured and not only posted | https://status.claude.com |
| No false 100 % | https://status.stripe.com |
| Refresh while open | https://status.kuma.pet |
| State in the tab title and icon | https://status.hashicorp.com |
| `/api/v2/summary.json` in the known shape | https://status.openstatus.dev |
| `llms.txt` and Markdown for agents | https://www.cloudflarestatus.com |
| One feed item per update | https://status.betterstack.com |
| Planned work apart from incidents (in part) | https://linearstatus.com |

Passes today: active incident first, not by colour alone, keyboard use, light under load (213 KB), and permanent history. The screen reader was not tested.

## What makes people leave

- A green page in an outage, and "partial" for a total failure.
- An app that signs out or stops its pushes in silence.
- News only on Discord.
- A subscription only for push from their own free server.
- A price per subscriber or per seat to look at a schedule. A sales call to downgrade.
- An agent that answers for the person, or acts on a server alone.
- Moving a free feature to a paid plan.
- Planned work in red.
- Texts that look machine-made.

## One place for all my projects

The evidence is split: many people build this, and nobody named a price.

- On X nine people built their own and about ten asked for one. Three of these threads were opened again and checked.
- A well-known solo founder has a private page with revenue, costs and disputes for all projects. It found a map bill of USD 857 a month and a Cloudflare bill that was a mistake and was refunded. 562 likes, 339 bookmarks. https://x.com/i/status/2050344326769590440 (checked)
- Readers ask how to build it and ask for the code. One says the best part is to catch renewals before they happen. https://x.com/i/status/2044841237820088559 (checked)
- Another builder asked if people would pay. The visible replies were interest, one question about a lifetime licence, and no price. https://x.com/i/status/2131779585222103521 (checked)
- Two builders look at money first, then at what the agents did overnight. https://x.com/i/status/2116553485290279180 (checked)
- Against: one such product had 175 sign-ups and nobody connected a tool.
- A web search finds many small products near this: [BoxWatch](https://www.indiehackers.com/product/boxwatch/), [Observare](https://www.indiehackers.com/product/observare), [StillOnline](https://peerlist.io/frenkyjuss/project/stillonline), [Helmdash](https://www.indiehackers.com/product/helmdash). Only search results were read, and they are launch texts.

What this means: people do not ask for charts. They want their software to be easier to look after, and they want to hear what they missed. cState has many of the parts: monitors, incidents, agents, AI costs, devices and security.

### Why it is hard to look after

- On X, daily jobs had failed for a week. A fresh AI session fixed them in 40 minutes, because a file in the project described the servers. https://x.com/i/status/2100701205345243315
- A pharmacy's site, domain and backup all sat in a freelancer's own account. https://x.com/i/status/2105175559563006362
- Checklists for apps built with AI are saved in very large numbers, one of them 2,265 times. They are written to get attention, but the saves are real. https://x.com/i/status/2134113996659622250

## What has weak demand

- Another remote terminal for agents. About 20 launches on Hacker News in a year; two got more than 30 points.
- A plain list of vendor status pages. Several products exist already.
- Solo founders who pay for a status page alone. USD 29 a month is called too much.
- A map of all services. People say it goes out of date.

## Not reached

- Most of Reddit. Five threads are a small sample. The threads about prices and about one tool for all projects are still missing.
- Sites with a bot check were left at once: lobste.rs search, WebHostingTalk, EduGeek, lemmy.world, Trustpilot, Capterra and others.
- Print shops, churches, farms and laundromats gave few recent first-hand threads.
- X gave almost nothing on on-call stories or on founders without a technical background.
- No agent asked anyone. This is reading only. Five calls with cState users would test it better than more reading.
