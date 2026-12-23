# Agent work: plan it, run many agents, answer from the phone — plan, 2026-12-23

Status: **plan only.** Nothing in sections 3 to 12 is built. It extends the runner of [plan 028](028-security-autopilot.md). Research date: 2026-12-23.

The owner's words: automate AI work with any model, with a simple app that keeps a person in the loop. Dozens, maybe hundreds of agents. Always on. Sentry, webhooks, ploi and other server tools start the work. No week of trying it out.

## 1. What you can do when it is done

1. You type "Add invoices to lara" on the Mac or the phone. A planner agent reads the repository and answers with six pieces. You change one, delete one and press **Start**.
2. Five agents work at the same time, each in its own copy. One uses DeepSeek, two use opencode with other models, one uses Claude Code, one uses Codex.
3. One agent needs a decision. Your phone shows the question with two buttons. You answer, and it continues in the same chat.
4. The checks pass. You read one difference and press **Accept**. cState opens the pull request or commits, as the repository allows.
5. At night Sentry reports a new error in lara. An agent finds the cause, writes the fix and runs the tests. You see the finished fix in the morning.
6. A deploy on ploi fails. The Inbox shows it with the last lines of the log and a button **Let an agent look**.
7. Every weekday at 07:00 an agent reads the new public tenders (viešieji pirkimai) and sends you only the ones that fit.
8. Discord is no longer needed for lara. Its errors, its account sharing alerts and its usage reports arrive in cState.

## 2. What exists and what is missing

| Part | Today | Missing |
| --- | --- | --- |
| Runner on a Mac or a server | Sandbox, fresh copy, checks, pull request or push, next agent when one fails | It takes only jobs from Security |
| Agents | opencode, Claude Code, Codex, any program | DeepSeek Harness by name, a model per task |
| At the same time | One long and one short job per runner | Slots, a queue, limits per provider |
| Person in the loop | Approve or deny, on Mac and iPhone | Plan approval, a question with choices, a reply that continues the chat, review of a difference |
| Schedules | Repository scans, daily or weekly | Any task, any time, with memory |
| Events in | Alerts that open an incident on the status page | Private events, Sentry, ploi, own webhooks, app logs |
| Board on the Mac | Chats of Codex and of the Claude app | opencode and DeepSeek chats, runner tasks, tasks on the phone |
| Autonomy | A learning week that you can already end by hand | It must never hold back this work (section 8) |

**Decision: extend the cState runner.** Hermes also has a gateway with schedules, but its schedule on this Mac has not run since 2026-10-23, and cState cannot see or approve its work. A second scheduler gives two places to look.

## 3. One idea: the task

Everything becomes a **task**. A person, a schedule, an event or another agent can make one. All tasks go through one queue, one board and one set of limits.

```
idea → plan → queued → working → review → done
                 ↑         ↓
                 └── needs you (question, approval, budget)
```

| State | Meaning | Who moves it |
| --- | --- | --- |
| `planning` | A planner agent reads and writes the pieces | Agent |
| `planned` | The plan waits for you | You: Start, Change, Drop |
| `queued` | Waits for a free slot or for another task | Queue |
| `working` | An agent works | Agent |
| `needs_you` | A question, an approval or a reached budget | You |
| `review` | The work is finished and the checks ran | You: Accept, Reply, Drop |
| `done`, `failed`, `dropped` | The end | |

A task that waits for you gives its slot back. An agent never blocks another one.

### Data in Monitor

New folder `tasks/` in the data folder, with the same `Collection` class as Security (one JSON file per record, no database).

```json
{
  "id": "tsk_9f2c", "title": "Add invoices to lara", "brief": "…",
  "state": "working", "parent": "tsk_71aa", "after": ["tsk_9f2b"],
  "from": { "kind": "person|schedule|event|agent", "id": "…" },
  "place": { "repo": "lara" }, "runs_on": "any",
  "agent": "deepseek", "model": "deepseek/…", "access": "code",
  "ask": "plan|result|risky", "deliver": "pr",
  "budget_usd": 5, "minutes": 60,
  "session": "ses_…", "runner": "run_…",
  "result": { "summary": "…", "files": 6, "checks": [], "url": "…", "cost_usd": 0.41 },
  "created_at": "…", "updated_at": "…"
}
```

Next to it: `task-events/<id>.jsonl` with what the agent did (short lines, no file contents), `schedules/`, `sources/` and `rules/`. Finished tasks are deleted after 90 days. You can change that.

### API

| Route | Use |
| --- | --- |
| `GET /v1/tasks?state=…` · `POST /v1/tasks` | List and make |
| `GET /v1/tasks/{id}` · `PATCH` · `DELETE` | Read, change before it starts, drop |
| `POST /v1/tasks/{id}/plan` · `/start` · `/reply` · `/accept` · `/stop` · `/retry` | The buttons |
| `GET /v1/tasks/{id}/events?after=…&wait=25` | Follow the work live |
| `GET`, `POST`, `PATCH`, `DELETE /v1/schedules` · `POST /v1/schedules/{id}/run` | Schedules, and "Run now" |
| `GET`, `POST`, `PATCH`, `DELETE /v1/sources`, `/v1/rules` | What sends events, and what happens then |
| `POST /v1/in/{source}/{secret}` | One incoming address per source |

The runner keeps its address `GET /v1/security/runner/jobs`. It gets a new job kind, `task`. An old runner never receives that kind, because it does not list it in its report.

## 4. The runner

### Many agents at once

- `take()` in `monitorbot/security/runners.js` gives one long and one short job. It will give as many as the runner reports free.
- New setting in `runner.yml`: `slots: auto` or a number. `auto` starts with 4 and never starts another agent while memory pressure is above normal (macOS) or less than 15% of the memory is free (Linux).
- One slot stays free for Security. A block never waits for a feature.
- Two tasks in the same repository are fine, because each has its own copy. Two tasks that commit to the same branch deliver one after the other, and the second one runs its checks again.
- Limits per provider: `limits: { anthropic: 4, deepseek: 20 }`. When a provider says "too many requests", that provider gets half of its slots for ten minutes.
- **What "hundreds" means here.** Hundreds of tasks can wait in the queue and finish in a day. How many run at once depends on memory and on the limits of your providers. More runners add slots: the Mac plus a server. Step 3 measures the memory per agent, and the plan gets the real number then.

### Always on

- The Mac app now brings the `cstate` command and starts the runner. A closed Mac sleeps, so its runner stops.
- For day and night, a runner on a Linux server takes the tasks that do not need the Mac. The systemd service exists already.
- `runs_on` is `any`, `mac` or the name of a runner. Without a choice, a task goes to a runner that has the repository and the agent, and a server comes first.
- Every task saves its session and its folder in `~/.local/state/cstate-runner/tasks/<id>`. After a restart the runner continues the session. When that is not possible, the task returns to the queue once and then asks you.

### What an agent may do: access

Security agents have no shell. General work needs one. The runner file decides, as today. Monitor can only name an entry of that file.

| Access | Files | Commands | Internet |
| --- | --- | --- | --- |
| `read` | Reads the copy | None | None |
| `code` (default) | Writes the copy | Yes, inside the sandbox | Only package registries and hosts in the file |
| `web` | An empty folder, or one that you name | Yes, inside the sandbox | Open. No secrets, no repository |
| `own` | Folders that you name | Yes | As written in the file |

- The sandbox exists. New is a **small proxy inside the runner**. The agent and its commands reach only this proxy. It lets the model's host and the listed hosts through. Without this, a command could send your code anywhere.
- An agent gets no key except the one for its model. It never sees the token of Monitor, SSH keys or `.env` files.
- `deliver` stays as today: `patch`, `pr` or `push`. New is `file` (a document or a table that opens in cState) and `message` (only text).

```yaml
slots: auto
limits: { deepseek: 20, anthropic: 4 }
access:
  code: { hosts: [registry.npmjs.org, repo.packagist.org] }
  tenders: { like: web, folder: ~/Documents/pirkimai }
```

## 5. Any model

| Agent | How it starts | Continue a chat | Notes |
| --- | --- | --- | --- |
| opencode | `opencode run --format json --model …` | `--session <id>` | Default. Any provider, also local models |
| **DeepSeek Harness** | `dsh headless --json …` | `--session-id <id>` | New, see below |
| Claude Code | `claude --print --model …` | `--resume <id>` | Uses your plan or a key |
| Codex | `codex exec --sandbox workspace-write` | `codex exec resume <id>` | Brings its own sandbox |
| Any program | `run:` in the runner file | If the program can | Gets the task on stdin |

- A task has an agent and a model. A repository, a schedule and a rule can have their own default.
- **Second opinion.** A task can name a reviewer with another model. The reviewer reads the difference and writes remarks. The first agent gets one round to answer. This is off by default, because it costs a second run.
- **Try the same task with several models.** One button makes the task two to four times, with different models. You see the results side by side with cost, time and checks. This is how you try DeepSeek without a separate test week.
- Cost comes from the agent when it reports it. When it does not, cState shows "not reported" and never guesses.

### DeepSeek Harness (`dsh`)

Official, MIT licence, `@deepseek-ai/dsh` on npm, first release 2026-08-10, now `0.3.0-rc.4`. Sources: [repository](https://github.com/deepseek-ai/deepseek-harness), its `docs/cli-help.md`, `SAFETY.md` and the README of the headless package.

- Start: `dsh headless --json --permission-mode workspace-write --approval-policy never -`, with the task on stdin. The answer is one JSON event per line. The first `session` event has the session id.
- Success needs exit code 0 **and** a final event with the reason `complete`.
- The key comes from `DEEPSEEK_API_KEY`. Headless mode ignores a key that you saved in its window. The runner reads it from the environment of the service and gives it to this agent only.
- It also runs models from Anthropic, OpenAI, Moonshot and Z.ai, and any address that speaks the OpenAI format.
- **It is a preview** with breaking changes and without a security audit. cState pins the version and always runs it inside its own sandbox.
- **It needs Node 24.22.3 or later in version 24, or 26.13.1 or later.** This Mac has 26.8.1, so Node needs an update first.
- Code: `known` in `cstate-cli/lib/runner/config.js`; `own`, the start line and the event reader in `agents.js`; the logo in the icon catalog; a row in the README.

Until step 1 is built, this entry in `runner.yml` should do the same with less detail on the screen. Nobody has run it yet:

```yaml
agents:
  - id: deepseek
    run: [dsh, headless, --json, --permission-mode, workspace-write, --approval-policy, never, "-"]
    env: [DEEPSEEK_API_KEY]
    write: [~/.dsh]
```

## 6. Planning with many agents

1. **You write one sentence** and pick a repository. You can add files, a screenshot or a Sentry issue.
2. **A planner agent** (access `read`) looks at the code. It may ask at most three questions, each with choices.
3. **It answers with pieces.** Each piece has a title, a brief, the files it expects to touch, its checks, the agent, and what must be finished first. cState refuses a plan where two pieces without an order touch the same files.
4. **You edit the list** on the Mac or the phone: change, delete, merge, choose another model. Then **Start all**.
5. **Pieces run** as soon as the ones before them are finished.
6. **A joiner** puts the finished pieces together in one copy, runs all checks and repairs small conflicts.
7. **You review once**: one difference with the pieces as sections, the checks and the cost.

A small task skips all of this. "Fix the typo in the footer" goes straight to one agent. You choose with one switch: **Plan first**.

## 7. Schedules: the same chat again and again

- A schedule is a saved task with a time: every weekday at 07:00, every hour, the first day of the month. It has a time zone, so summer time does not move it.
- **Run now**, **Pause** and **Skip next** are buttons. The page shows the last ten runs and the next time.
- When the runner was off, the schedule runs once when it is back, not five times.
- When the last run is still at work, the new one waits. It never doubles.
- **Memory**, three choices:
  - **Fresh**: nothing stays.
  - **Notes** (default): the agent keeps one short file, for example "already reported". You can read and edit it.
  - **Same chat**: the session continues. This is the always-on assistant that you can also write to.
- **Tell me**: always, only when something is new (default), or only when it fails.
- cState turns off a schedule that failed five times in a row, and tells you.

**First schedule: viešieji pirkimai.** Weekdays 07:00, access `tenders`, memory Notes. The agent reads the new tenders of the day, compares them with your description, and returns a table: buyer, subject, value, deadline, link, why it fits. It never contacts anybody. Before this step, check if the central portal (CVP IS) has an open data file or an API and what its terms allow. A script that reads the data plus an agent that judges it is cheaper and more exact than an agent that clicks through pages.

Other schedules on day one: composer and npm updates for all repositories, a weekly look at slow queries in lara, a Monday summary of Sentry.

## 8. Approvals, without a trial week

**No waiting period.** Tasks act from the first minute. Safety comes from the sandbox, the copy and the checks, not from a week of questions.

| Always asks | Never asks |
| --- | --- |
| Start of a plan with more than one piece | Reading, writing in its own copy, tests |
| Merge or push to a branch that is not allowed in the runner file | Pull request, where the file allows it |
| Deploy, restart, rollback | A look at a server, a log or a Sentry issue |
| A message to another person | A message to you |
| More money or time than the budget | The next try with another agent, inside the budget |
| Deleting data | |

- Each task has one of three settings: **Ask for the plan**, **Ask for the result** (default), **Ask only for risky steps**.
- **"Always allow this"** is a button on every request. It makes a rule that you can see and delete.
- The learning week of Security is separate. You can end it today: in the setup of Security, change **Autonomy** from **Learning** to **On its own**. The new setup on the Mac will ask this once, with **On its own** as the first choice.

### On the phone

- A push has the question and up to four choices as buttons. The answer goes back to the same chat of the agent.
- A review shows the summary, the checks and the changed files. **Accept**, **Reply** and **Drop** are there.
- You can speak a new task or a reply with the dictation of iOS.
- Agent questions are normal pushes. Only an on-call page is time-sensitive, or critical when Apple allows it. An agent never rings an alarm.
- Ten finished tasks in ten minutes give one push, not ten.

## 9. Events: Sentry, ploi, lara and own webhooks

Today every alert opens an incident on the status page. New is a **source** that stays private. A **rule** decides what an event becomes.

| Event becomes | Example |
| --- | --- |
| Nothing, only saved | A deploy started |
| A row in the Inbox | A deploy failed |
| A task | A new Sentry error in lara |
| A page to the person on call | The database is down |
| An incident on the status page | Only when you turn it on for that source |

A rule reads: "When **Sentry** reports a **new error** in **lara** with **level error or higher**, **start a task** with **opencode**, **at most 5 a day**, and **tell me when it is ready**." The same event within 24 hours joins the task that exists. The page shows what the rule would have done with the last 50 events.

**Text in an event is not trusted.** Anybody can put words into an error message of a public site. So a task from an event has access `code`, never `web` or `own`. It never pushes, even where the repository allows it: it opens a pull request. The text goes to the agent as marked data.

### Sentry

- You make an internal integration in Sentry with the address of the source. cState stores its client secret.
- cState checks `Sentry-Hook-Signature` (HMAC-SHA256 of the raw body) in constant time, saves the event and answers at once. Sentry waits for one second only.
- `event_alert` brings the error with the stack trace. `issue` brings created, resolved, assigned and archived, without a trace.
- The task gets the title, the frames of your own code, the release and the link. The repository comes from a table: Sentry project → repository.
- When the fix is live, cState can set the issue to resolved (`PUT /api/0/organizations/{org}/issues/{id}/`). This needs the scope `event:write` and is off by default.
- Sources: [webhooks](https://docs.sentry.io/integrations/integration-platform/webhooks/), [update an issue](https://docs.sentry.io/api/events/update-an-issue/).

### ploi

- You paste an API key. cState asks for the read scopes first, and says which scope is missing when ploi answers 403.
- **Reads** every 2 minutes, inside the limit of your plan (60, 120 or 240 requests a minute): servers, load, disk, sites, last deployment, log of a failed deployment, outdated services.
- **Webhook** from ploi's notification channels for "Deployment failed" and server alerts. Their format and signature are not documented. So the address has a long secret, and cState reads the fact again from the API before it acts.
- **Buttons**, each behind an approval: deploy a site, restart a service (nginx, mysql, supervisor), restart a daemon, restart a server.
- **Fix flow**: deployment failed → log → a task with the log and the last commit → pull request → your OK → deploy again → watch the monitor of that site for ten minutes.
- An agent can also get ploi's own MCP server (`https://ploi.io/api/mcp`, Pro plan). cState does not need it, and leaves it off: a direct connection would go around your approvals.
- Source: [API documentation](https://developers.ploi.io).

### lara and other Laravel apps, instead of Discord

- A small file for the app, `CStateHandler`, next to `DiscordWebhookHandler`. It sends level, message, exception class, file, line and a fingerprint. It sends no request data, no user data and no context by default.
- Three places in lara use Discord today: the log channel, the account sharing alerts and the API usage report. All three get a cState destination by a setting. Both can run side by side until you turn Discord off.
- A queue sends it, with a limit of one message per fingerprint per minute. When cState does not answer, the app continues and writes to its own log.
- When the second Laravel app needs it, the file becomes a Composer package `cstate/laravel`. Not before.

### Composer and npm alerts

Security finds vulnerable packages already and can make the update. New: ordinary updates of all repositories become **one** task a week with one pull request per repository, instead of a list to read.

### Others, by the same way

Own webhook (any JSON, you pick the fields by clicking in the last event), GitHub (failed workflow, new issue with a label), Laravel Horizon and Forge, UptimeRobot, mail to an address. Each needs a reader for its format and a test with a real event. The order follows what you use.

## 10. The screens

**Mac: Work** replaces the Automation tab and the chat board. One page, three views.

- **Board**: Plan, Queue, Working, Needs you, Review, Done. A card has the title, the repository, the logo of the agent, the time and the cost. Chats that you started by hand in Codex, the Claude app, opencode or DeepSeek stand on the same board, with a small mark "by hand".
- **Schedules**: a list with the next time and the last result.
- **Rules**: sources and what happens.
- With more than 30 cards the board groups by plan. A plan with 12 pieces is one card with "7 of 12".
- A click opens the task: brief, live steps, difference, checks, and a field to write to the agent.
- **New** is one text field with four small menus: place, agent, access, Plan first. The shortcut works from every app.

**iPhone: Work** has the tabs Needs you, Working and Done, plus **New**. **Inbox** on both devices shows only what waits for you: questions, plans, reviews and failures. Work that runs well never appears there.

**opencode on the board.** `opencode serve` has an API with sessions, live events and an answer to a permission request (`/session`, `/event`, `POST /session/:id/permissions/:permissionID`). cState reads the server that is already running and never starts a second one for chats that you opened by hand. New values for `BoardChatSource`: `opencode`, `deepseek`, `task`.

## 11. cState watches its own servers

This needs no new code, only setup, and it feeds the rules above.

1. One Monitor server for you, not on a server that it watches.
2. Checks: cstate.app, cloud.cstate.app with its sign-in and queue, the Monitor of customers when there is one, lara, and the certificate and domain dates.
3. Server reports from every machine (the read-only script exists).
4. One on-call schedule with you, and one test page each month.
5. A second, simple check from outside that looks at Monitor itself. A monitor that is down cannot tell you.

## 12. Build order

Each step works alone and can be released alone. There is no step that only waits or only tests.

| Step | What you get | Where | Done when |
| --- | --- | --- | --- |
| **1. Tasks** | Write a task on the Mac, an agent does it, you accept or reply. DeepSeek Harness and a model per task | `monitorbot/tasks/`, `monitorbot/api/`, runner `agents.js`, `config.js`, `jobs.js`, `loop.js`, new `Work` page | One real fix in a cState repository by opencode and one by DeepSeek, each with one reply in the middle |
| **2. Phone** | New task, question, review and reply on iPhone | `cstate-ios`, `cstate-cloud/app/Push` | You accept a pull request from the phone with the Mac locked |
| **3. Many** | Slots, queue, provider limits, saved sessions, second runner on a server | `security/runners.js`, `loop.js`, `workspace.js` | 20 tasks finish on two runners. A restart in the middle loses none. Memory per agent is written into section 4 |
| **4. Schedules** | Repeating chats with notes, viešieji pirkimai, weekly updates | `monitorbot/tasks/schedules.js`, Schedules view | The tenders arrive three workdays in a row, without repeats |
| **5. Events** | Sources, rules, Sentry and own webhooks | `monitorbot/sources/`, `/v1/in/…`, Rules view | A test error in lara becomes a pull request without a click |
| **6. ploi and lara** | Failed deploys, buttons for ploi, Discord off | `sources/ploi.js`, `CStateHandler` in lara | A broken deploy is found, repaired and deployed with one approval |
| **7. Plans** | One sentence becomes pieces, a joiner puts them together | `monitorbot/tasks/plan.js`, joiner in the runner, Plan view | A feature with at least five pieces lands as one pull request |
| **8. Whole board** | opencode and DeepSeek chats next to the tasks, same task with several models | `OperatorModels.swift`, `AgentChatSource.swift`, Board | All agents of this Mac stand on one board |

Why this order: step 1 gives the loop with a person, which every other step uses. Many agents before the phone would only give a longer list on the Mac.

**The first real use is the building itself.** After step 1, the pieces of steps 2 to 8 go in as tasks.

Steps that can run at the same time after step 1: 2, 3 and 5. They touch different files, except for the task record, which step 1 fixes.

## 13. Risks

| Risk | What stops it |
| --- | --- |
| An error message or a web page tells the agent to do something bad | Marked data, no open internet with code, no push from events, approval for anything outside |
| The agent sends code or keys away | Proxy with a list of hosts, no keys in its environment, `.env` closed, check for keys before delivery |
| 50 agents spend money at night | Budget per task, per day and per month. At the limit everything waits for you. Not every agent reports its cost, so there is a time limit too |
| Many pull requests that nobody reads | At most 10 tasks in review. Then schedules and rules stop making new ones |
| Agents repair the same thing twice | One task per fingerprint, one delivery at a time per branch |
| DeepSeek Harness changes its format | Pinned version, a clear error, the next agent takes over |
| Providers do not allow a plan to be used by another program | Check the terms of each plan before step 3. Keys always work |
| A stolen Monitor token | It can start work inside the runner file, nothing else. A task cannot change that file |
| One JSON file per task gets slow | Fine for thousands. Finished tasks are deleted after 90 days. Measure in step 3 |

## 14. What cState will not do

- No own model, no own coding agent and no resale of tokens. Agents stay replaceable.
- No agent that merges, deploys or writes to other people by itself.
- No visual flow builder with boxes and lines. A rule is one sentence.
- No copy of your code on cState servers. Code stays on the runner. The phone gets the difference of a task when you open it.

## 15. Open facts, checked in the step that needs them

- Does each agent use a proxy that is set by environment variables? Known way out: the sandbox allows only the proxy, so an agent that ignores it fails and does not leak. (Step 1)
- Memory per agent, and how many run well on this Mac. (Step 3)
- Terms of the Claude and ChatGPT plans for unattended use on a server. (Step 3)
- Open data and terms of CVP IS. (Step 4)
- Sentry: which plan includes internal integrations with webhooks. (Step 5)
- ploi: format of its webhooks. Send one real event to a test address. (Step 6)

## 16. Needed from the owner

1. Before step 1: a DeepSeek API key in the environment of this Mac, and Node 26.13.1 or later.
2. Before step 3: which Linux server gets the second runner. Not `sir-unc`.
3. Before step 4: three to five sentences about which tenders fit.
4. Before step 5: an internal integration in Sentry.
5. Before step 6: a ploi API key with read scopes.
