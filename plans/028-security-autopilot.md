# cState Security, second part: agents that contain, fix and prove — plan, 2026-12-22

Status: **built on 2026-12-22, not released.** It extends [plan 023](023-cstate-security.md). The exact API is in `monitorbot/docs/security-v7.md`. Section 9 lists what nobody has tested yet. Research date: 2026-12-22.

The first version of this plan said "merge a pull request, then watch". The owner rejected that. This version starts work in seconds, blocks first when that is possible, and lets an agent or a named command do the work.

## 1. What it is

**Contain, fix, prove, ship, watch, undo.**

1. A **signal** arrives: an exploited package, old server software, a new SSH key, an open admin page, a supplier breach.
2. A **rule** turns it into a **response** with steps.
3. A **runner** (a Mac or a server of the owner) or a **connection** (Cloudflare, a cloud agent, a webhook) does the steps.
4. The runner runs the owner's checks. An agent's own claim is never proof.
5. cState scans the result again and watches the monitors. Undo takes it back.

**The goal is fewer interruptions.** The owner is one person who does not want to be on call for upgrades. A part that adds a list to read has failed.

## 2. Why minutes

| Fact | Source |
| --- | --- |
| Storm-3429 used stolen Ivanti app credentials to enter customers' Microsoft 365. Passwords and MFA did not matter. First activity on 17 December, Ivanti took the service offline on 20 to 21 December. | [SOCRadar](https://socradar.io/blog/ivanti-itsm-breach-storm-3429-microsoft-365/) |
| Time from disclosure to exploit: 53 days in 2024, 21.5 in 2025, **23 hours before disclosure** in 2026 (partial year, trimmed mean). A fix takes about 20 days to deploy (median). | [StackHawk](https://www.stackhawk.com/blog/time-to-exploit-negative/) |
| High and critical disclosures doubled in a year. Only 40 of 8,539 were newly exploited in Q2 2026. | [SecurityWeek on Rapid7](https://www.securityweek.com/ai-driven-vulnerability-surge-breaks-the-traditional-patching-model/) |
| Some AI-driven intrusions took under 3 hours. The first advice is to list everything that faces the internet. | [FBI FLASH](https://www.ic3.gov/CSA/2026/261113.pdf) |
| The ChainDrop npm worm hit at least 868 packages, with valid provenance. | [BleepingComputer](https://www.bleepingcomputer.com/news/security/massive-chaindrop-npm-supply-chain-attack-infects-hundreds-of-packages/) |
| CISA listed two PHP bugs as exploited 5 days after the fix. | [CISA KEV feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) |

What follows from this:

- **Contain first.** A block that ends by itself buys the time for the fix. For a supplier breach there is no patch at all: the only move is to cut the supplier off.
- **Two clocks.** An exploited or malicious package does not wait. An ordinary release waits 7 days, because new releases are how worms spread.
- **Do not wait for KEV alone.** News of a breach comes earlier. cState reads the feeds every 5 minutes.
- **Severity is a bad filter.** "Exploited now" and "faces the internet" come first.

## 3. Who does the work

| Worker | Where it runs | Status |
| --- | --- | --- |
| **opencode** | Runner, with any model, also a local one | First-party. Default agent |
| Claude Code, Codex | Runner | Built, run for real |
| Any other program | Runner, gets the task on stdin | Built |
| Named command | Runner. The owner writes it in the runner file, with an undo | Built |
| Open an agent in the terminal | The owner's Mac | Built |
| GitHub Copilot, Cursor, a GitHub workflow | Vendor's cloud | Built, not run against the real services |
| Cloudflare shield | Under Attack mode, address gate, blocked path. Always ends by itself | Built, tested with a fake Cloudflare |
| Webhook | The owner's own address, signed | Built |

**The runner is the safety line.** Its file, `~/.config/cstate/runner.yml`, lists the repositories, commands, servers and agents. cState can only name something in that file. It can never send a command or a script. A stolen MonitorBot can start the listed work and nothing else.

Rules inside the runner:

- Each job gets a fresh copy and a sandbox. Agents have no shell and cannot push.
- A failed check sends nothing. No check, a check that failed before, or a changed test gives a pull request.
- A change to a build file is only shown. A change that holds a key does not leave the computer.
- When an agent fails or goes quiet, the next one starts from a clean copy. Work of a local model never moves to a cloud model.
- A short job, such as a block, runs next to a long one.

**Decision: Microsoft 365 is a command in the runner file, not a connection.** To block an app through Graph, cState would have to store [a very powerful permission](https://learn.microsoft.com/en-us/graph/api/serviceprincipal-update). The runner uses the owner's own Azure sign-in. The recipe is in the CLI README.

## 4. When it acts without asking

- **First week: it asks before every step.** The week starts with the first runner or connection. Then cState says in a push that it now acts by itself.
- After that, a step marked `auto` runs at once. A step marked `ask` still asks.
- `ask` and `off` are the other two modes.

| Starting rule, first match wins | What happens |
| --- | --- |
| Exploited package, critical package, ordinary updates that are ready | Update, run the checks, push |
| Signs of a break-in on a server | Page, then ask to open an agent on the Mac |
| Exploited or critical server software | The named command `update-packages` |
| Exposed host | Ask to open an agent |
| Supplier breach, leaked secret | Page |
| Confirmed finding | Agent, pull request |

## 5. What it watches

- **Packages.** Every stored package against OSV and KEV every 5 minutes. Autopilot for ordinary updates is off until the owner turns it on for a repository. A release with a new install script, a new publisher or lost provenance is held until a person looks.
- **Servers.** A read-only shell script, over SSH from the runner or sent by the server. It matches the distribution's package version, not what `nginx -v` prints. It also reports ports, firewall, SSH settings, new keys, new timers and PHP files in upload folders. One finding for each package, not one for each advisory.
- **Attack surface.** Names from certificate logs, DNS and page links, every hour. Ports, certificates, sign-in pages, exposed files, dangling DNS and mail records, once a day.
- **Suppliers and news.** Suppliers from DNS, or added by hand. A headline counts only when it names something in use. A breach from one source is plausible. Two sources, or CISA, start the rule.
- **Security tests.** Code or live, by the owner's own agent. The runner repeats each request itself. Only then is a finding confirmed.

**Vendor rules for live tests**

| Vendor | Code review for bugs | Live test of your own system |
| --- | --- | --- |
| Anthropic | [Allowed](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories) | Needs the [Cyber Verification Program](https://support.claude.com/en/articles/14604842) |
| OpenAI | Standard access covers it | [Daybreak Red](https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access) is invitation only |
| Open-weight models | Allowed by the model | No vendor gate found |

## 6. What came from Borg

Borg sells attack surface, dependency verdicts, PR reviews and pentests ($900 to $1,600 for a full run). Copied: a verdict always has a reason, "meant to be public" silences a host, retest before a finding closes. Not copied: agent chat, credits, SSO, HackerOne triage. Borg does not list checks from inside a server.

## 7. First real run, 2026-12-22

- Two servers, read only: no open known bug with a fix. PostgreSQL, Redis and memcached listen on all addresses, and only the firewall protects them. nginx, Node.js, PHP and PostgreSQL are outside the automatic updates.
- cstate.app: the mail policy is `p=none`. cloud.cstate.app is not behind Cloudflare, with port 22 open.
- A real opencode fix was pushed 36 seconds after the signal, in a scratch repository. A named command ended 161 ms after its signal.
- A live test by Claude Code against a planted app found both bugs in 68 seconds. The runner repeated both.
- The runner updated four packages of `cstate-cli` in 6 seconds and ran a check. Nothing was sent.

## 8. Next, in this order

1. **Release.** MonitorBot, then `cstate-cli`, then the apps, then the website pages. Cloud must be deployed before the new pushes arrive.
2. **One real week** on the cState repositories and both servers, in learning mode. Count how many asks were useless.
3. **Linux.** Run the service as a normal user, and try a second distribution.
4. **Identity watch.** This is the gap that the Ivanti case shows. Read the list of third-party apps in Microsoft 365, Google Workspace and GitHub, with their permissions. Report a new app, a new permission and a sign-in from a new network. Link each app to its supplier, so a breach already has its block prepared.
5. **Contain on servers.** Ready recipes with undo: office addresses only, stop a site, block an outgoing address.
6. **Key rotation.** A leaked secret should end as "replaced", not as a page. Start with GitHub, Cloudflare and AWS keys.
7. **Dry run for rules.** "In the last 30 days this rule would have done these things."
8. **Quality test set** from plan 023, section 15. Still not built. Without it nobody can say if a prompt or a model helps. Then delete each checklist that the model no longer needs.

## 9. Not tested

- Linux other than Ubuntu 24.04. There, the sandbox and the jobs passed on 2026-12-22 as root and as a normal user with the AppArmor profile. `runner service install` passed as root only.
- pnpm, Yarn, Cargo, Go, uv and Poetry updates.
- A real pull request on GitHub, real Cloudflare, real Microsoft 365, Copilot, Cursor and a GitHub workflow.
- Local models in the runner.
- How often the "new publisher" sign gives a false hold.
- A person with root on a server can fake its report. This is not an intrusion detection product.

## 10. Decisions

1. cState acts by itself after one week (owner, 2026-12-22).
2. Servers report through a read-only script. MonitorBot never holds an SSH key (owner, 2026-12-22).
3. Price: free when self-hosted, limits by plan when hosted. See `cstate-web/PRODUCT.md`.
4. Licences: subfinder, dnsx, httpx, naabu and nuclei are MIT. can-i-take-over-xyz is CC BY 4.0 and needs credit. Do not use the Semgrep registry rules.
