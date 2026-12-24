# 034 — AI usage, quotas and "all agents finished"

Status: **built, not released**, 2026-12-24. All six steps are in the working copies of `cstate-macos`, `cstate-ios` and `cstate-cloud`. It feeds the budgets and schedules of [plan 031](031-agent-work.md) and does not need them.

### What is different from the plan below

| Part | Built |
|---|---|
| Prices | `ModelPrices.swift`, not a JSON file. The page works out the cost when it reads the numbers, so a corrected price corrects the past too |
| Limit windows | Worked out from `quota_samples`. There is no `quota_windows` table |
| Project folders | Stored in the `projects` table, because the page filters by project. Titles of chats are not stored |
| Credits that expire | Codex does not report the date. You add it, and cState says how much to use each day |
| Limit messages | A limit that was close before you turned the switch on gives no message |
| Used up limit with credits | The page says that the agent uses your credits. The agent still counts as one with room |
| Planned work | "Starts by itself" is built without plan 031 |
| Plan check | Claude only. OpenAI does not publish how much each Codex plan includes. It names a plan only when at least half of the weeks come from real limits |
| Counting | Has its own switch on the page. It is on by default |

### Still open

- A small limit bar in the menu bar, the floating panel and the widgets.
- The production schema of the private iCloud database needs the record type `MacNotice`. Without it, messages reach an iPhone only with a cState account.
- `POST /api/me/alerts` works after the next deploy of `cstate-cloud`.
- The size of planned work was not compared with finished work yet (step 5).
- A real "all agents finished" message was not yet seen on an iPhone (step 1).

## 1. What you can do when it is done

1. You open **AI → Usage** and see each limit of Claude and Codex: percent used, time to the reset, and if you will reach the limit before it.
2. Your Mac and iPhone tell you once when the last agent has finished, with how many chats wait for you.
3. You see which chats, projects, skills, models and MCP servers used the most.
4. You write down what you want to do this week. cState says what fits before the reset, what should wait, and which agent has room.
5. You see if the $20, $100 or $200 plan fits your real use.

## 2. What exists today, and what is wrong with it

| Part | Today | Problem |
|---|---|---|
| Codex tokens | `CodexOperatorAdapter` reads the last 512 KB of logs that changed in the last 15 minutes, 24 files at most | It takes the largest `total_tokens` it finds and calls it input. That number is the whole chat, cached tokens included |
| Claude Code tokens | Nothing | The largest source is missing |
| Quotas and resets | Nothing | Codex writes them in the same logs that cState already reads |
| Cost | Nothing | |
| Skill use | `useCount` counts a skill that you open or copy in cState | It says nothing about agents. It reads only `~/.codex/skills` and `~/.agents/skills` |
| "Agents finished" | `completeAgentScan` in `main.swift` sees the change from some agents to none. It runs your commands, the sleep action and the display action | A Claude Code process counts as work while it is open. The Claude app keeps a process for each open chat, so the count does not reach zero |
| iPhone | `CompanionWorkNotifications` compares states after a silent iCloud push | One notification per chat, only for shared chats, and iOS delays silent pushes |

**The "Agents finished" row comes first.** With 17 open Claude chats, 15 were idle, and the process rule in `AgentTracker` matches all of them (read from the code, not watched in the app). Until that is fixed, "all agents finished" never fires, the Mac stays awake for idle chats, and "Sleep when agents finish" waits forever.

## 3. Where the numbers come from

All tested on one Mac on 2026-12-24, unless the table says otherwise.

| Number | Source | State |
|---|---|---|
| Codex limits, credits, plan, banked resets | `codex app-server`, methods `account/rateLimits/read` and `account/rateLimits/updated` | Works, 1.4 s, no tokens |
| Codex limits in the past | `token_count` events in `~/.codex/sessions/**/*.jsonl`: `rate_limits.primary` and `.secondary` with `used_percent`, `window_minutes`, `resets_at`, plus `credits.balance` and `plan_type` | Works, also in the App Store version |
| Codex tokens per answer | `token_usage_record` events, with `response_id`, `turn_id`, `session_id` and `usage` | Works. About a third have no `model`: take it from the `turn_context` before it |
| Codex tokens per day, one year back | `account/usage/read`, `dailyUsageBuckets` | Works |
| Claude limits, also per model, and usage credits | `claude -p "/usage" --output-format stream-json --verbose`, field `usage_report.rate_limits` | Works, no tokens, but **12 to 14 s** for each read. The field is documented for the Agent SDK and marked experimental |
| Claude limits, live | `rate_limits` in the JSON that a status line command gets | Documented. Not used: many people have their own status line, and the Claude app may not run it |
| Claude tokens per answer | `~/.claude/projects/**/*.jsonl`: `message.usage`, `message.model`, and `attributionSkill`, `attributionAgent`, `attributionMcpServer`, `attributionPlugin` | Works. Anthropic calls this format internal, so it can change |
| Claude chat busy or idle | `~/.claude/sessions/<pid>.json`, field `status` | Works. Seen: `busy` and `idle`. Not documented |
| Hermes tokens | Its database, already read | Works |

**Not used: `api.anthropic.com/api/oauth/usage`.** Other menu bar apps read the Claude token from the Keychain and call it. It is not documented, and Anthropic's terms do not let other apps collect or store Claude sign-in tokens. cState starts the person's own `claude` command instead.

**Claude Code deletes its logs after 30 days** (`cleanupPeriodDays`). History starts when cState first counts, so counting ships before the screens.

### Two facts that must not be fixed in code

- **Windows differ per plan and change.** Codex has 5 hours, a week or 30 days. Claude has a week, sometimes 5 hours, and a separate week for Fable. A limit is a list of windows with a length and a name. Nothing says "5-hour" or "weekly" in code.
- **Resets move.** Both vendors give extra resets, and Codex also banks them. A window ends when the reset time jumps or the percent falls, not when a clock says so.

## 4. Data

New file `Usage.sqlite` next to `Operator.sqlite`. It has its own writer and one button deletes it.

```sql
usage_hours(hour, agent, account, model, effort, chat_id, project_id, skill, subagent, mcp,
            requests, input, cached, cache_write_5m, cache_write_1h, output, reasoning, cost_micros)
chats(id, agent, project_id, started_at, last_at, parent_id)
quota_samples(at, agent, account, limit_id, scope, window_minutes, used_percent, resets_at, plan, source)
quota_windows(agent, account, limit_id, scope, started_at, ended_at, peak_percent, ended_by)   -- reset, early, banked
credit_samples(at, agent, account, balance, unit)
skill_uses(at, agent, chat_id, skill, how)                    -- called, attributed, file read
planned_work(id, title, project_id, agent, size, not_before, state)
files(path_hash, inode, size, offset, last_model)             -- where reading stopped
seen(message_hash, at)                                        -- 35 days, stops double counting
```

- `quota_samples` gets a row only when a value changed.
- `account` is a hash of the account id. Two accounts of one vendor stay apart.
- Titles and paths are not in this file. The page asks the chat list for them, as the board does today.
- `usage_hours` stays for 13 months, as the energy history does. `quota_windows` stays until you delete the history.

## 5. How cState counts

1. **Read only what is new.** Logs only grow, so cState keeps the offset of each file and reads on from there. A file that got shorter, or has a new inode, is read again.
2. **Count each answer once.** Claude writes the same usage on every line of one answer. A test counted 2.4 times too much without this. The key is `message.id` and `requestId`, and the last line wins. For Codex the key is `response_id`.
3. **Continued and forked chats copy old lines.** `seen` finds them.
4. **Four kinds of input.** New, cached, written to a cache for 5 minutes, and for 1 hour. They have very different prices, so one "tokens" total misleads. The page shows cost first and tokens second.
5. **Subagents belong to their chat.** Claude keeps them in `subagents/`, Codex names the parent in `session_meta`.
6. **The first read runs once, in the background.** 20 GB of Claude logs took 30 s on one core in a test script. The app reads newest files first, at low priority, and pauses on battery below 30%.
7. **Compressed Codex logs (`.zst`) stay closed.** `account/usage/read` gives the days before that.

### Cost

- The label is always **"at API prices"**. On a plan you did not pay this amount.
- Prices are in `ModelPrices.json` in the app: model, valid from, five prices, and a second price for long prompts where the vendor has one. The cached price is a number for each model, because the discount differs.
- A model without a price shows its tokens and "no price". cState never takes the price of a similar model.
- Codex credits have their own table. They are a different unit.

### Skills

- **Claude:** a call of the `Skill` tool is one use. `attributionSkill` gives the tokens that were used under the skill.
- **Codex:** it has no such field. A command that opens `skills/<name>/SKILL.md` is one use. The tokens of the rest of that turn are shown as "about".
- The list also reads `~/.claude/skills` and plugins, so it can show skills that no agent used in 30 days.

## 6. Limits, pace and forecast

- **Pace.** The bar has a mark for where you would be at your normal rhythm. The rhythm comes from your own hours and weekdays of the last four weeks, and is a straight line before that.
- **Forecast.** "You reach the limit Saturday about 14:00, two days before the reset", or "About 35% stays unused". It uses the last 24 hours and the last 7 days, and shows a range. It stays silent until 3% is used and 6 hours have passed.
- **What 1% is worth.** Between two samples cState knows how far the percent moved and what each chat cost. So it can say "this chat used about 6% of the week". Vendors do not publish how they weigh models, so this is always "about".
- **Use from other places.** When the percent moves and nothing ran here, the page shows "Other devices or the web". It is not given to a chat.
- **Special periods**, for example weeks when a vendor counts half, are in a small file in the app. Those days do not teach the forecast.

### How often cState reads the limits

| Agent | When |
|---|---|
| Codex | The log gives the value after each answer. The app server is asked when the page opens and every 15 minutes while Codex works |
| Claude | When the page opens and the value is older than 5 minutes, every 20 minutes while Claude works, and once after a reset. Each read turns hooks off (`disableAllHooks`) and saves no chat |

## 7. The screens

**Mac: AI → Usage**, a new second tab after Agents.

```
Limits
  Claude   This week          ▓▓▓▓░░░|░░░░  38%   resets Sun 09:00   on pace
           This week, Fable   ▓░░░░░░|░░░░   9%   resets Sun 09:00   room left
  Codex    30 days            ▓▓▓▓▓▓▓▓|▓░░  81%   resets 7 Jan       limit about 2 Jan
           Credits            4,210         about 11 days at this pace
Next 14 days   ──●────────●───────────●──   resets, expiring extras, credits run out
Where it went  [Chats | Projects | Skills | Models | MCP]   [Today | This window | 30 days]
Advice         at most three rows, each with one action
```

- One click on a chat opens it. One click on a project filters the page.
- **Menu bar, floating panel and widget:** the limit that is closest to its end, as one small bar. Off by default.
- **iPhone:** the page of the Mac shows the limits, the timeline and the top five projects.
- The token columns in Sessions and on iPhone take their numbers from `Usage.sqlite`. The wrong total goes away.

## 8. "All agents finished"

### What "working" means

| Agent | Working when |
|---|---|
| Claude Code | `status` is not `idle` in its session file, and that process still lives |
| Codex | The log has a started turn without an end (exists today) |
| Hermes | Its lease file says so (exists today) |
| Others | cState sees only that the program is open. They do not block the message. Settings names them: "cState cannot see when opencode finishes" |

A chat that waits for your answer is not working. It counts as "waits for you".

This also changes **Keep awake**, **Sleep when agents finish** and your own commands: they use the same answer. An idle Claude chat no longer keeps the Mac awake.

### The rule

- The number of working agents goes from one or more to zero and stays there for **60 seconds**. Agents hand work to each other, so a shorter time gives false messages.
- The work lasted at least 2 minutes.
- One message for the whole round: **"All agents finished on MacBook Pro"**, "6 chats in 1 h 12 min. 2 wait for you."
- A new round starts with the next working agent.

### Settings, in AI → Automation → "Tell me", with a link from Settings → Automation

| Switch | Default |
|---|---|
| All agents finished | Off, offered once after the first long round |
| An agent waits for me | As it is on the iPhone today |
| A limit is close, at 80% and 95% | Off |
| A limit is new again | Off |
| Quota is left over: more than 30% with 24 hours to go | Off |
| A chat uses far more than usual | Off |

Then **Where**: This Mac · iPhone and iPad · Inbox only. And **Not when I am at this Mac**: no push while you used the keyboard or mouse in the last 2 minutes.

### How it reaches the devices

1. **This Mac:** a normal macOS notification.
2. **Inbox:** a new kind of row, `notice`. It does not count in the badge, because nothing waits for you.
3. **iPhone and iPad with a cState account:** a new route `POST /api/me/alerts` in `cstate-cloud`. It takes `title`, `message`, `level` (`quiet`, `normal` or `time-sensitive`), `key` and `source`, and sends only to the signed-in person. `Alerts::create` and `PushAlert` exist already. The key is `agents-finished:<mac>`.
4. **iPhone without an account:** a record in the private iCloud database with a **visible** push. iOS delays silent pushes, which is why today's way is late. This needs a new record type in production.

A message has counts and the name of the Mac. Chat titles appear only when you share them today.

## 9. Ideas for a heavy user of the $20, $100 and $200 plans

| # | Idea | What it says | Step |
|---|---|---|---|
| 1 | **Reset calendar** | Every reset, expiring extra and end of credits for 14 days, also as a calendar file | 3 |
| 2 | **Use it or lose it** | "40% of the week is left and it resets in 20 hours." With planned work that fits | 3 |
| 3 | **Who has room** | Start an agent marks the one with the most room before its reset | 3 |
| 4 | **Credits left in days** | "11 days at this pace", and a warning at 7 | 3 |
| 5 | **Runaway chat** | "This chat used 5 times its normal amount in 10 minutes." Opens the chat | 4 |
| 6 | **Expensive chats** | Chats that carry a long history in every answer, or lost their cache in a pause. The advice is a new chat with a summary | 4 |
| 7 | **Skill cost** | Uses, tokens per use, and skills that nobody used in 30 days but every chat loads | 4 |
| 8 | **MCP cost** | Which servers bring large answers | 4 |
| 9 | **Size of a task** | "Work like this in this project took 3 to 6% of a week." From your own chats | 5 |
| 10 | **Planner** | Your list for the week, sorted into Now, After the reset, and Other agent | 5 |
| 11 | **Start after the reset** | A planned task starts by itself when the window is new. Needs steps 1 and 4 of plan 031 | 5 |
| 12 | **Plan check** | Your last 8 windows on each plan: "The $100 plan was enough in 7 of 8 weeks" | 6 |
| 13 | **Cheaper model** | Last week again at the prices of a smaller model, only for chats with small changes | 6 |
| 14 | **Monday report** | One Inbox row: used, unused, top project, one advice | 6 |
| 15 | **Cost per client** | Usage per project and month as CSV | 6 |

## 10. Build order

Each step can be released alone.

| Step | What you get | Where | Done when |
|---|---|---|---|
| **1. Finished** | Right detection, message on the Mac, in the Inbox and on the iPhone | `AgentWorkWatch.swift` (new), `AgentTracker`, `main.swift`, `InboxState`, `CStateAIWorkspace`, `PreferencesWindowController`; `cstate-cloud` route; `cstate-ios` | Three agents (two Claude, one Codex) end at different times, with idle chats open. One message arrives on both devices about a minute after the last one |
| **2. Counting** | Right tokens and cost, saved from now on. Fixed numbers in Sessions | `UsageStore`, `UsageReader`, `ModelPrices.json` (new), `OperatorCoordinator` | Claude tokens for one day equal a separate count from the raw logs. Codex tokens for one day are within 2% of `account/usage/read`. A second run adds nothing |
| **3. Limits** | Usage tab with limits, pace, forecast, calendar, credits, limit messages | `QuotaReader`, `UsageForecast`, `CStateUsagePage` (new) | The page shows the same percent and reset as `/usage` in both agents. A made-up series with an early reset closes its window |
| **4. Where it went** | Chats, projects, skills, models, MCP, and advice | `CStateUsagePage`, `OperatorSkillIndexer` | The top five chats match a separate count. An unused skill is really unused |
| **5. Planner** | Sizes, weekly list, start after a reset | `UsagePlanner` (new), later plan 031 | Ten finished chats fall inside the range that was predicted for them at least 7 times |
| **6. Plans and reports** | Plan check, cheaper model, Monday report, CSV, iPhone page and widget | `cstate-macos`, `cstate-ios` | The report of one week agrees with the page |

Steps 1 and 2 touch different files, except `main.swift`. **Step 2 is urgent**, because Claude deletes logs every day.

New files need an entry in the Xcode project. The forecast, the finish rule and the counting are plain functions without views, so a script can check them.

## 11. App Store version

- It cannot start `claude` or `codex`. Codex limits come from the logs, after you pick the `.codex` folder, as today.
- Claude tokens need one more folder permission, `.claude`. **Claude limits are not available there.** The page says so and links to the version from the website.

## 12. Privacy

- Counting and forecasts happen on the Mac. With a cState account, the status of the Mac passes through cState Cloud, and it has the limits, credits and two cost totals. No web page and no teammate sees them.
- The iPhone gets percents, reset times and totals through the same private way as today. Project names follow the switch that exists.
- `Usage.sqlite` has no prompts, answers or titles. It has the folders of projects. The history switch and **Delete** cover it.
- `PRIVACY.md` and the changelog change in steps 1 and 2.

## 13. Risks

| Risk | What stops it |
|---|---|
| A vendor changes its log format | Each reader counts lines that it cannot read. Above 5% the page says "Codex changed its format", and the old numbers stay |
| `claude -p "/usage"` changes or goes away, or Anthropic objects | One small reader. Without it the page shows Claude use without a limit |
| A wrong forecast costs trust | A range, "about", and silence with little data. The page shows how the last forecast ended |
| People read "at API prices" as their bill | The label stands next to every amount. The plan price stands beside it |
| Reading logs costs power | Offsets, low priority, no timer while no agent works. Goal: below 0.5% of a core on average |
| Too many messages | One per round, one per limit and window, and all off by default except those that exist |

## 14. What cState will not do

- Read or store sign-in tokens of Claude or ChatGPT.
- Redeem a banked reset by itself. It shows the reset and its end date. The person redeems it at the vendor.
- Switch accounts to get around a limit.
- Stop an agent because of a limit. It tells you.

## 15. Open facts, checked in the step that needs them

- Other values of `status` in Claude's session file, above all while it waits for a permission or for background work. The documented `Stop` hook has `background_tasks`, and is the way out if the file is not enough. (Step 1)
- Which `attribution` fields the older Claude logs have. (Step 2)
- How much each Codex plan includes compared with the others, for the plan check. (Step 6)
