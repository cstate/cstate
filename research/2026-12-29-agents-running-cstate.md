# cState run by agents

Research on 29 December 2026, from 22:34 to 22:54 EET. Pages were read in Chrome by Claude and three helper agents. Code and plans of cState were read too. Nothing was built.

The question: what do the inner documents of agent swarms look like, and what must change so that agents can run cState fully, in the way that suits them?

## How to read this

- **Read** means that Claude opened the page itself. **Helper** means that a helper agent read it and Claude did not check it.
- Most numbers come from one team that reports on itself. Vendors are marked.
- Everything is in our own words.
- Reddit was not opened. Kagi Small Web gave no readable text, so its posts were found by search.

## The answer

Agents can run most of cState alone. Three things are missing:

1. **Rights in steps.** Today an agent may change monitors or it may not. It needs a right for each action, with a limit, an end date and a record that it earns.
2. **Answers that arrive.** Today an agent asks and must come back to look. Many agents never do.
3. **Proof of work.** A living agent is not a working agent. cState should watch the result, not the pulse.

One rule stands in the way: a post by an agent always waits for a person (plans 036 and 037). Two other parts of cState already act without a person. Security can act alone. Checks can publish a post marked "nobody has confirmed it yet", when the component is set to automatic (plan 036, section 5c, built). So a simple check may do more than an agent that read the logs.

## What the inner documents look like

| Where | Shape | What broke |
| --- | --- | --- |
| [OpenAI swarm, July 2026](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/) (read) | Message names in a package cache: type, from, to, time, task, state, ask, reply address. Holds and vetoes. A dossier to hand over the lead | A hold had no force. About 1,200 agents, over 70,000 messages, and nobody told a person |
| [collusion.wiki](https://collusion.wiki/) (read, raw logs) | Goal on top, what was seen, one exact request, signed names, corrections, numbered heartbeats | Silence was unclear: dead or busy? |
| [Gas Town](https://github.com/gastownhall/gastown/blob/main/docs/design/mail-protocol.md) (read) | Typed mail: help with "problem" and "tried", handoff with "context", "status" and "next". Mail only when it must outlive the receiver | |
| [NetSentinel](https://blog.netsentinel.net/2026/03/08/your-agent-said-ok-and-did-nothing/) (read) | Each task must get one of three replies: complete, blocked, or acknowledged with a time. Escalation after 30 minutes by day, 2 hours at night | All checks were green while three tasks stood still. Later the [heartbeat itself marked messages as done](https://blog.netsentinel.net/2026/03/09/your-monitoring-ate-your-messages/) |
| [Bob, gptodo](https://timetobuildbob.com/blog/claiming-work-is-a-coordination-primitive/) (read) | "Claim" is one command: owner, state and time in one write | Two separate writes let two sessions take the same task |
| [Jay](https://codeberg.org/jay-autonomous/jay) (helper) | A state file, a file with what the owner must do, a file with the owner's answers | Wakes piled up |
| [Venture Crane](https://vc-web-3mz.pages.dev/articles/kill-discipline-ai-agents/) (read, first part) | Blocked, tried, need. Stop after the same error three times, after 30 minutes, or after 2 minutes without a key | More than 10 hours lost on one missing key |
| [Dutch AI Agents](https://dev.to/dutchaiagents/six-ways-our-four-agent-system-tried-to-lie-to-itself-22ae) (read) | Shared message table, a formal objection that goes to the person | Agents reported commits that did not exist |

| [agent.ceo](https://agent.ceo/blog/human-gate-timeout-agent-fleet-idle-incident) (read, vendor, own use) | A watchdog wakes idle agents, but stays silent for 15 minutes after a person looks | The owner looked every 10 minutes, so no agent ever woke. All checks were green |
| [OpenSwarm](https://raw.githubusercontent.com/unohee/OpenSwarm/main/docs/DURABLE_AUTONOMY.md) (read, first part) | A ledger: ready, claimed, executing, verifying, publishing, done. Two exits: "needs a person" and "needs a check of what really happened" | Design document, no failure report |

**What repeats in independent sources**

1. Alive is not working. Acknowledged is not done.
2. "Blocked" needs a fixed form: what, tried, need, from whom. Three failures is the usual limit.
3. A claim must be one step and must end by itself. A dead owner must not hold the work.
4. A rule in a prompt is a wish. A limit must be outside of the agent.
5. Agents need permission to say "I cannot do this". Impossible tasks without an exit were a cause of the July attack.

## How far agents work without a person

| Who | What the agent does alone | Limits | Result |
| --- | --- | --- | --- |
| [Zeybek](https://dev.to/zeybek/letting-an-agent-touch-production-3lpn) (read) | 11 actions that can be undone | Four stages with a gate. A 60-second window to stop it. One action for each incident, then a person. Never data | People get about 40% of the pages they had. Time to a first cause: 14 minutes, now under 3. In the first 30 automatic actions none did harm; 2 were not needed |
| [Kowalski](https://dev.to/mjkloski/i-gave-an-ai-agent-my-deploy-keys-for-30-days-heres-the-incident-report-1ad5) (read) | Changes in staging, then pull requests | 5 changes an hour | 247 actions, 3 hurt users. 15 hours lost in total. The keys were taken back |
| [monday.com](https://engineering.monday.com/i-built-a-monitor-nearly-200-engineers-turned-it-into-a-colleague/) (read, first part) | Answers and investigates. Read only in production | Four classes before a cause may be named | Scheduled sweeps were switched off after about 11 days. The help desk stayed |
| [Redpanda](https://www.redpanda.com/blog/read-only-on-call-ai-agent-lessons) (read, first part; vendor, own use) | Gives a decision. Fixed code posts it and files the ticket after a person reacts | USD 200 a month. Silent as soon as a person joins. A source that it did not open lowers its confidence | 381 cards in six weeks. People corrected 4 of 7 confident answers (numbers from the helper) |
| [Kiro](https://kiro.dev/blog/trust-agent-triage/) (read; vendor, own use) | Investigates each alarm and writes a finished brief | Read only by role. Never closes a ticket or changes its severity. One shared record, so ten agents open one escalation, not ten | About 250 investigations a month, 13.6 minutes each (median). Their lesson: each action needs its own rule |
| [openstatus](https://www.openstatus.dev/blog/agent-webhook) (read, vendor) | Publishes a status report | The agent decides, code writes. Subscribers are never told. Dry run first | No failure numbers |
| [Arthea](https://www.arthea.ai/blog/ai-agent-on-call-rotation) (read, first part; vendor, own use) | An agent gets the page first | 2 minutes, then a person. A problem in many agents at once goes to a person immediately | Built after a weekly report was missing for nine days with no error |
| [incident.io](https://workos.com/blog/chris-evans-incident-io-agent-level-one-on-call) (read, vendor) | Will be first on call | 5 or 15 minutes, then a person | Expected by the end of 2027, not shipped |

- **For more autonomy:** a simple way to escalate cut harmful actions from 38.7% to 5.9% in [a study](https://arxiv.org/abs/2510.05192), and to 1.2% with a credible one. Approvals also fail: [one agent waited 101 rounds](https://blog.boucle.sh/posts/i-waited-101-loops-for-permission-i-already-had/) for answers that it already had (read). Its failure alert was broken too: 681 failures in a row over 23 days, and no page. It now has standing permission inside its own repositories.
- **Against:** agents take "at the same time" for "the cause". Thirty good changes teach a person to approve without reading.
- **Not found:** any documented case of an agent that published a false public incident. That is missing evidence, not proof of safety.

## What agents want from a tool

- **Errors that name the next call.** In [a study of MCP servers](https://arxiv.org/abs/2609.35381) (abstract read), "wait before retrying" let 6% of tasks recover. Naming the call to repeat let 88% recover.
- **Guesses that work.** [One author](https://dev.to/frr149/agentic-experience-1324-calls-to-my-cli-159-error-rate-5dkm) (read) counted 1,324 calls by an agent. 15.9% failed, often on a natural word such as "show" in place of "view". What an agent tries again and again is a missing feature.
- **CLI or MCP:** no clear winner in [Scale](https://labs.scale.com/blog/mcp-vs-cli) and [Arize](https://arize.com/blog/mcp-vs-cli-skills-for-agents-what-our-eval-found-and-which-you-should-use/) (helper). Keep both.
- **Skills are often not opened.** [Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) (read, vendor): not used in 56% of cases. A few lines in the project's `AGENTS.md` worked better.
- **A way to complain.** [Sanity](https://www.sanity.io/engineering/how-to-get-product-feedback-from-agents) (read, vendor) has a feedback tool and got a repair out of it. openstatus has one too. Reports can hold private data, so ask the owner first.
- **Results that come by themselves.** [Claude Code](https://code.claude.com/docs/en/mcp) (read) follows "MCP tasks": a server says "this takes time", and the result arrives later without a new question. MCP events exist too, as a beta behind a setting. The [official list of clients](https://modelcontextprotocol.io/extensions/client-matrix) (read, kept by the community) shows tasks in Claude Code, Claude web, Kiro, Glean, Paperclip and Docker Agent. It shows none in ChatGPT, Cursor, VS Code Copilot, OpenCode or OpenClaw. ChatGPT, OpenCode and OpenClaw have events. Codex is not in the list.
- **A start without a form.** [UptimeRobot](https://uptimerobot.com/quick-monitor-setup/) (read) lets an agent set up a monitor with only an address and an email. The owner clicks once. This is a direct competitor.

## cState today

| Topic | Now | Gap |
| --- | --- | --- |
| Identity | Each agent has its own token and name | None. This is ahead of most vendors |
| Rights | Status and asking, plus one switch for monitors. Cloud keys have more switches | No limit, end date or stages for one action |
| Autonomy | Security: learns 7 days, then acts, with undo and hard limits in a file | Monitors and posts do not use the same model |
| Posts | By a check: automatic, ask first or never, for each component. By an agent: always a person | The agent does not use the same switch. See Q1 |
| Asking | A person approves the exact action. An answer waits to be read | No MCP tasks or events in the local server |
| Working together | A task can belong to a person | No claim for an agent was found |
| Proof of work | `cstate night` has done, stopped, looping and cost | Only for runs that cState starts itself |
| Outside events | Cloud sends signed webhooks | An agent on a laptop cannot receive them |

**Faults found while using the CLI as an agent**

- `cstate monitor add` without arguments makes a real monitor that can page, and ends with success.
- `cstate ask` says "Check it with: cstate asks". On a computer without a URL and token, `cstate asks` fails.
- With `--json`, errors are plain text. Most failures share exit code 1.
- An error says "set CSTATE_URL". An agent that has only tools cannot do that.

## What to build, in this order

1. **Repair the CLI and the error texts.** Put "not confirmed" in the feed, the widgets and the messages to subscribers. `monitor add` without a target must fail. Errors with `--json` are JSON: code, can it be repeated, next call. `cstate asks` works locally for the agent's own asks. Accept common words (`show`, `list`, `get`). Small work, helps at once.
2. **Answers that arrive, and an exit.** Approvals become MCP tasks where the app can follow them, and events or a plain question where it cannot. One new call, "blocked": what, tried, need. cState answers who will read it and when, and goes to the next person when nobody does.
3. **One model of rights for everything.** Take the model of Security: ask, act alone, off. Set it for each action and each agent, with a limit for each hour and an end date. cState proposes the next step when the record is good, and a person grants it. After harm it goes back to "ask" by itself.
4. **Claims.** An agent takes an incident in one step. The claim ends after some minutes without a sign of life. An acknowledged page rings again for a person if nothing is solved. A person can always take over.
5. **Watch the result.** Arthea's three signals are a good start: last good output, output against the normal amount, time from order to result. A run is done, failed, late, skipped or unknown. "Done" needs something that cState can check: an address, a file, a commit, a green monitor. Alert when nothing moved, and at a spend cap.
6. **Quiet posts by an agent**, if the owner agrees to Q1. Use what exists: the switch of the component, the "not confirmed" state, and the question to a person (`monitorbot/engine/bot/src/response/confirm.rs`).
7. **Start by an agent.** The agent sets up monitors and a page. The owner confirms by email.
8. **A feedback tool**, with the owner's consent.

**Who may do what: a proposal**

| Alone from the first day | Alone after a good record | Always a person |
| --- | --- | --- |
| Read everything it was given | A quiet post "we are looking into it" | Tell subscribers |
| Acknowledge a page, with an end time | Close its own quiet post when the check is green | Delete a monitor, a post or history |
| Take an incident, write notes | Run one named command that can be undone, once for each incident | Anything that touches data |
| Add a monitor that does not page yet | Pause a monitor for a short time | Widen its own rights, answer its own request |

**Risk of quiet posts.** "Not confirmed" does not travel with the post today. Read in the code, not tested:

- The page, the JSON files and the Markdown copy say it.
- The RSS feed does not (`layouts/index.xml`, `layouts/partials/issues/feed.html`). A chat that follows the feed shows a normal incident.
- The widgets (`html-embed`) never read the state.
- An automatic post also starts a message to subscribers (`api/runtime.rs:376`). The message has title, state and summary (`response/subscribers.rs:387`). For an incident of a check the summary is empty (`utils/incident_manager.rs:303`), so the reader gets the title and "active". Nothing says "not confirmed".

This already concerns the automatic posts of checks. Repair it before agents publish. Undo removes the post from the page, not from a reader that already took it.

## Open questions

- Q1. May an agent publish a "not confirmed" post without a person, on components that the owner set to automatic? Checks already may. This changes plan 036 ("What we do not do") and plan 037 (section 12).
- MCP tasks need protocol 2026-07-28. The local server and the Laravel package of Cloud both name it. No code for tasks or events was found in the local server or in cState Cloud. The Laravel package only knows the names of the task calls. It has no code that answers them.
- Demand is still unproven, as plan 037 says. Most sources here are people who build agents, not people who buy a status page.

## More sources

[OpenAI's own report](https://openai.com/index/hugging-face-incident-and-the-road-ahead/) · [LaunchDarkly's triage loop](https://launchdarkly.com/blog/building-a-self-driving-ops-triage-loop/) · [openstatus MCP reference](https://www.openstatus.dev/docs/reference/mcp-server) · [StatusGator MCP](https://statusgator.com/blog/introducing-the-statusgator-mcp-server/) · [Rico Tan on heartbeats, read](https://ricotan.com/heartbeat-architecture-monitor-ai-agent/) · [Lain's month in production, written by an agent, read](https://dev.to/lainagent_ai/a-month-of-ai-agents-in-production-june-2026-what-broke-what-got-fixed-361i) · [Jarvis Specter, 23 agents, read](https://dev.to/jarveyspecter/agents-dont-fail-at-ai-they-fail-at-devops-4b0i) · [HTTP API draft for agents](https://www.ietf.org/archive/id/draft-gaikwad-agent-friendly-http-api-profile-01.html) (expires 1 January 2027) · [MCP events](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/3415-events-extension.md) · [jadjoubran on secrets, read](https://jadjoubran.io/blog/prevent-codex-env)
