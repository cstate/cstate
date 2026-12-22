# cState Security, second part: autopilot, servers, attack surface, pentests — plan, 2026-12-22

Status: **plan only. Nothing here is built.** It extends [plan 023](023-cstate-security.md), which is built. Research date: 2026-12-22. Prices, versions and vendor rules change fast. Check each one again before the phase that uses it.

## 1. What it is

Plan 023 watches repositories and tells a person. This plan makes cState do the work, and look at more than repositories.

1. **Autopilot.** Dependency updates merge themselves when it is safe. A person sees the ones that are not.
2. **Server watch.** Each server reports its software and its changes. cState says what is vulnerable and what is odd.
3. **Attack surface.** cState finds every host, port and certificate that the internet can see, and reports what changed.
4. **Pentest on demand.** One button, the owner's own AI key, a hard budget.

**The goal is fewer interruptions.** The user is one person who does not want to be on call for upgrades. Each part must reduce the number of items that need that person. A part that adds a list to read has failed.

## 2. What Borg sells now

Borg Security AS (Trondheim, about 10 people) was a pentest firm. It now sells **Odin** (the platform) and **Mjolnir** (the AI pentest engine). Read on 2026-12-22 at borghq.io and docs.borghq.io.

**Is it an AI wrapper?** Partly. Its subprocessor list names one AI provider, Anthropic. The work around the model is real: isolated sandboxes, DNS and port scans, state between runs, retests, and human testers.

| Borg part | What it does | cState today | Decision |
| --- | --- | --- | --- |
| PR reviews | AI review of each PR, $1 each | Built (PR checks) | Keep ours |
| Dependencies | Verdict with a reason, "Start here", draft upgrade PR | Watch, update list, `used` / `not_used` | **Extend: phase 1** |
| Attack surface | Finds hosts, ports, certificates, dangling DNS; daily watch | Nothing | **Copy: phase 3** |
| Pentests | Code or live, 900 to 1,600 credits ($1 each), 2 to 4 hours | AI code scan only | **Copy the frame, reuse an engine: phase 4** |
| Findings, retest on merge | Closes a finding only after a retest | Closes when the next scan does not see it | **Copy: phase 1** |
| Server checks from inside | **Not in their feature list** | Nothing | **Build: phase 2** |
| Automations in plain language | Rules written as sentences | Alert rules | Skip |
| Agent chat, credits, SSO and SCIM, HackerOne triage | | | Skip |

Good ideas to copy as they are:

- A verdict always has a reason: "Development only", "Not used in code", "Conditions not met".
- **"Meant to be public"** silences a host for good.
- A list of what the tool **cannot** see.
- `design-choices.md`: statements of intended behavior that stop repeat false findings.
- A debrief after a pentest: which routes were tested, which were not, and the cost.
- A dry run: "in the last 30 days this rule would have done these things".

## 3. Why now

| Fact | Source |
| --- | --- |
| High and critical disclosures doubled in a year: 4,268 in Q2 2025, 8,539 in Q2 2026. Only 40 were newly exploited. | [SecurityWeek on Rapid7](https://www.securityweek.com/ai-driven-vulnerability-surge-breaks-the-traditional-patching-model/) |
| The FBI warns about ARTEX, an AI attack framework. Some intrusions went from target to privileged access in under 3 hours. Its first advice is to list everything that faces the internet. | [FBI FLASH, 2026-11-13](https://www.ic3.gov/CSA/2026/261113.pdf) |
| ARTEX gets in through ordinary flaws: missing sign-in on APIs, IDOR, SSRF, SQL injection, file upload, passwords in JavaScript bundles, weak admin passwords. | Same |
| Given only a patched and an unpatched binary, the best agent found the bug in 88% of 100 tasks and exploited it in 20%. | [CyberBinGym](https://arxiv.org/abs/2611.10723) |
| The ChainDrop npm worm hit at least 868 packages. They carried valid provenance and ran on `preinstall`. | [BleepingComputer](https://www.bleepingcomputer.com/news/security/massive-chaindrop-npm-supply-chain-attack-infects-hundreds-of-packages/) |
| PHP had two critical remote code execution bugs, fixed 2026-10-21. CISA listed both as exploited on 2026-10-26. | [CISA KEV feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) |
| nginx had five remote code execution bugs, fixed 2026-11-18 in 1.30.7 and 1.31.9. | [Borg on nginx2root](https://www.borghq.io/blog/nginx2root-what-to-do-right-now) |

**What this means for the design**

- **Speed and caution pull in opposite directions.** A security fix should land in hours. A normal new version should wait days, because new versions are how worms spread. The autopilot needs two clocks.
- **Severity is a bad filter.** Rank by "exploited now", "reachable" and "faces the internet".
- **cState missed the two worst bugs of the autumn.** It reads lockfiles. PHP and nginx are not in a lockfile.

## 4. What may interrupt a person

This table is the contract for all four parts. It is the default. Each row can be changed.

| Event | What happens |
| --- | --- |
| Update merged by the autopilot | Weekly digest only |
| Update waiting for its cooldown | Nothing. It shows in the pane |
| Update failed its checks and the AI repair failed | One Inbox item. No push |
| Major version available | One Inbox item a month, for all of them |
| Exploited bug (KEV) that is in use, with an update the autopilot could not merge | Push |
| Exploited bug (KEV) in server software | Push, with the exact command |
| Strong server signal (section 6) | Push |
| New host, port or certificate change | Digest. Push only for a database or remote access port open to the internet, or a dangling DNS name |
| A merge was followed by a failing monitor | Push. The revert PR is already open |

Paging the on-call person stays **off** by default, as in plan 023.

Weekly digest, one line first: **"14 updates merged. 2 are waiting. Nothing needs you."**

## 5. Phase 1 — Autopilot for dependencies

### 5.1 Do not rebuild Dependabot

Dependabot and Renovate already open update PRs for every ecosystem. The missing part is the decision to merge. So the autopilot has three layers, built in this order:

1. **Judge.** It decides on PRs that Dependabot, Renovate or cState opened, then merges them.
2. **Write.** It opens its own update PR when nobody else did.
3. **Repair.** When an update breaks the checks, the owner's AI key fixes the calling code in the same PR.

GitHub sells layer 3: an agent can fix a Dependabot alert. It needs [GitHub Code Security and a Copilot plan](https://github.blog/changelog/2026-04-07-dependabot-alerts-are-now-assignable-to-ai-agents-for-remediation/). cState does it with the owner's own key.

### 5.2 Merge policy (default)

| Case | Wait after release | Merge |
| --- | --- | --- |
| Fix for a KEV bug, or for a high or critical bug that is `used` or `unknown` | None | When all checks pass |
| Other security fix | 24 hours | When all checks pass |
| Patch or minor version | 7 days, grouped into one weekly PR | When all checks pass |
| Major version | — | Never by itself |
| `0.x` minor version | — | Treated as major |

**Always hold, whatever the case:**

- **The repository has no checks on the PR.** Without tests, "green" means nothing. cState opens the PR and stops there. The pane says why.
- The version has an OSV malicious-package record (`MAL-`).
- The new version adds an install script that the old one did not have (`hasInstallScript` in the npm registry).
- The publisher is new, or the old version had provenance and the new one does not.
- The PR changes anything other than manifests and lockfiles, and cState did not write that change.
- The PR changes a workflow file.

Provenance alone is not proof. ChainDrop packages had it.

`unknown` counts as used. Today cState answers `unknown` for every indirect package, because it checks direct dependencies only (`security/reach.js`).

A no-wait security fix has a risk: a fake "fix". The hold list still applies to it.

### 5.3 How cState writes a lockfile without running package code

Plan 023 says "never install or build". That rule stays. The package manager can update a lockfile without installing:

- npm: `npm install <package>@<version> --package-lock-only --ignore-scripts --min-release-age=<days>`
- Composer: `composer update <package> --no-install --no-scripts --no-plugins --minimal-changes`

Tested on 2026-12-22 with npm 11.19 and Composer 2.9: the lockfile changed, nothing was installed, and the project's own scripts did not run.

Rules: an empty temporary folder with only the manifest and the lockfile. No repository token, no AI key and no other secret in the environment. A time limit. Private registries are refused in the first version, with that reason shown.

First version: npm and Composer. pnpm, Yarn, uv, Bundler, Go and Cargo follow one at a time. Until then, layer 1 covers them through Dependabot.

### 5.4 Repair

- Starts only when a required check fails and did not fail on the base branch.
- Input: the failing log, the changelog of the package, and the files that import it. Log text is untrusted: the model gets no write tools and no network.
- It reuses the fix-PR code (`security/fixpr.js`): 5 files at most, no workflow files.
- **It must not edit tests.** A change to a test file ends the repair and leaves the PR for a person.
- Two attempts, then stop. Own budget cap, default $1 an update and $10 a month.

### 5.5 After the merge

This is the part that only cState can do, because it also runs the monitors.

- Link a repository to its monitors.
- After an autopilot merge, watch those monitors for 30 minutes.
- When one fails, open a revert PR, pause the autopilot for that repository, and push.
- cState does not merge the revert itself in the first version. The outage may have another cause.

A finding closes as **"Fixed and confirmed"** only when a scan of the merged commit no longer sees it. Until then it reads "Merged, not confirmed".

### 5.6 GitHub permissions

- The App has Contents write. That already allows a merge. Metadata read already allows cState to read branch rules.
- **Add "Commit statuses: read" before the App is made public.** Some CI systems report through statuses, not checks. After the App is public, each owner must approve a new permission by hand.
- cState never bypasses a branch rule. If a rule needs a human review, the PR waits and the pane says so.
- Self-hosters without the App use a fine-grained token with Contents write and Pull requests write.

### 5.7 First run

The autopilot starts in **Suggest** mode. The pane shows what it would have merged in the last 30 days, and what it would have held. One switch per repository turns merging on.

**Done when:** on three real repositories, two weeks pass with patch and minor updates merged, and no item needed a person who could not have been spared it. A KEV fix goes from advisory to merged in under one hour plus CI time. A package with a new install script is held.

## 6. Phase 2 — Server watch

Borg does not list this. It is also the smallest phase, because the OSV and KEV code exists.

### 6.1 The collector

**Decision: a short shell script and a systemd timer that send a report out.** Not an agent, and not SSH from cState.

- cState never connects to the server and cannot send it a command. A stolen MonitorBot gives no way in.
- The owner can read the whole script before they run it.
- One token per server, allowed only to send reports. It works like the heartbeat secret.
- It does not update itself. The pane says when a newer version exists.
- It runs every hour. A missing report is an alert, because an attacker's first step is to silence it.

Alternatives not taken: osquery and Wazuh are good but need their own server or fleet care. Lynis is GPL-3.0 and gives a long audit list, which breaks the goal in section 1.

### 6.2 What it reads

| Group | Items |
| --- | --- |
| Software | Distribution, packages **with their source package name and version**, running kernel, reboot needed, services that still run old code after an update |
| Runtimes | PHP, nginx, Apache, Node, PostgreSQL, MySQL, MariaDB, Redis, Docker versions. For containers: image, digest and the version variables from `docker inspect`. No command runs inside a container |
| Automatic updates | Are they on, did they run, and **which installed packages come from a source they do not cover** |
| Doors | Listening ports and the program behind each, firewall state, SSH password login on or off, root login on or off |
| People | Accounts with a shell, sudo members, SSH key fingerprints (never the keys), successful logins by user and network |
| Persistence | Cron jobs, systemd units, new PHP or JSP files in upload folders |

It does not read file contents, environment values, command history or database data.

### 6.3 Vulnerable server software

Tested on 2026-12-22 against the OSV API:

| Query | Old version | Fixed version |
| --- | --- | --- |
| Debian 13 `php8.4` | Flags PHP2Shell | Clear at `8.4.27-1~deb13u1` |
| Debian 13 `nginx` | Flags nginx2root | Clear at `1.26.3-3+deb13u11` |
| Ubuntu 24.04 `php8.3` | Flags PHP2Shell | Clear at `8.3.6-0ubuntu0.24.04.13` |
| Ubuntu 24.04 `nginx` | Flags nginx2root | Clear at `1.24.0-2ubuntu7.20` |
| Upstream PHP 8.5.11 (OSV "Bitnami") | Flags PHP2Shell | Clear at 8.5.13 |
| Upstream nginx 1.30.6 (OSV "Bitnami") | Flags nginx2root | Clear at 1.30.7 |

Design rules from this test:

- **Match the distribution's package version**, not what `nginx -v` prints. Distributions fix bugs without a new version number.
- For PHP from a third-party source, and for official Docker images, match the upstream version instead.
- **Never list advisories one by one.** One old PHP package gave 68 hits, and a fixed one still gave 31. Show one row: "PHP 8.4 is behind. One update removes 37 advisories, 2 of them exploited."
- Hide advisories that have no fix from the distribution. Count them in one line.
- End of life counts as a finding. Source: endoflife.date.

**The common trap:** Ubuntu's default automatic updates cover only Ubuntu's own sources. PHP from a third-party archive, nginx.org and Docker packages are not covered. The pane shows these as "Not updated automatically", with the lines to add.

cState does not patch servers. It checks that automatic updates work, and gives the exact command when they do not cover something.

### 6.4 Server activity

The first report is the baseline. After that, cState compares.

| Signal | Level |
| --- | --- |
| New SSH key, new sudo member, new account with a shell | Push |
| SSH password login or root login turned on | Push |
| New PHP or JSP file in an upload folder | Push |
| Database, Redis or Docker port opened to all networks | Push |
| Login by a known user from a new network | Inbox |
| New cron job, service or listening port | Inbox. "Expected" keeps it quiet from then on |
| Failed logins | A number in the pane. Never an alert |

**AI, optional, once a day.** The cheap model reads the day's changes and writes two or three plain sentences. It gets fields, not raw logs, because an attacker can write text into a log. It has no tools. **It can explain an alert. It cannot remove one.**

**Honest limit, shown in the pane:** a person with root on the server can fake the report. This is not an intrusion detection product.

**Done when:** a server with an old PHP gives one push with one command, and the item closes by itself after the update and the restart. An added SSH key gives a push within an hour. A normal deploy gives no push.

## 7. Phase 3 — Attack surface

### 7.1 Discovery

1. The owner adds a main domain and proves it with a TXT record: `_cstate-verify.<domain>`.
2. cState reads certificate logs (crt.sh, with Cert Spotter as the second source), the DNS records, and a short list of common names.
3. It adds the hosts it already knows: monitors, status pages and servers from phase 2.
4. For each host: address, provider, certificate, sign-in page, software, response headers.
5. For verified domains only: about 100 common ports, at a slow rate.

Clocks: names every hour, hosts and certificates daily, ports daily.

**Ports must be checked from outside the server's own network.** cState uses a remote worker for this (`MONITORBOT_WORKERS`). Without one, the pane says "Checked from the same network" instead of a false "closed".

### 7.2 What it reports

- Dangling DNS: a name that points to a service nobody owns any more.
- A database, remote desktop, Docker or admin port that is open.
- A certificate that expires, or that a new issuer made.
- A forgotten host: no monitor, no change in 90 days, old software.
- Exposed files: `.git`, `.env`, backups, debug pages. Verified domains only.
- **Secrets in the site's own JavaScript files.** This reuses the secret formats from plan 023. The FBI report names this flaw.

Each host shows **why cState thinks it is yours**. Actions: "Meant to be public", "Not mine", **"Watch it"** (creates a monitor), "Copy the DNS fix".

### 7.3 Joining the parts

This is the reason to build all of it in one product. One host page answers: which repository deploys here, which server runs it, which software is old, and does the internet reach it.

Risk order for the whole Security pane:

1. Exploited now (KEV), used, and on a public host.
2. Exploited now, anywhere else.
3. Confirmed by the AI scan or a pentest, on a public host.
4. High or critical, used, with a fix.
5. Everything else goes to the digest.

### 7.4 Safety

- An unverified domain is read through public records only. No request goes to its ports.
- Private, loopback and cloud metadata addresses are refused after DNS resolution, for each request.
- A host behind Cloudflare or another CDN gets no port check. Those ports belong to the CDN.
- One stop button ends all outside requests.

### 7.5 Tools and licences

Checked on 2026-12-22 through the GitHub API.

| Tool | Licence | Use |
| --- | --- | --- |
| Own Node code on the existing HTTP, DNS, TLS and port checks | — | First version |
| subfinder, dnsx, httpx, naabu | MIT | Optional binaries, pinned by checksum, as with Gitleaks |
| nuclei and its templates | MIT | Later. Only the exposure and takeover templates, copied at a fixed version |
| can-i-take-over-xyz | CC BY 4.0 | Data for dangling DNS, with credit |

**Done when:** from one domain, cState lists every host that the owner knows and at least one that they forgot. A test port opened on a server shows up the next day. A test CNAME to a deleted service is flagged.

## 8. Phase 4 — Pentest on demand

### 8.1 The rule that decides the design

**An ordinary API key may not be enough for a live pentest.** The big AI vendors now block parts of this work.

| Vendor | Code review for bugs | Live pentest of your own system |
| --- | --- | --- |
| Anthropic | [Allowed](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories) | Needs the [Cyber Verification Program](https://support.claude.com/en/articles/14604842). The pentest level is for organizations only, and asks an in-house team for proof such as ISO 27001 or SOC 2 |
| OpenAI | Standard access covers code review and patching | [Daybreak Red](https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access) is invitation only. An individual approval has no API access. It must not power a product for customers |
| Open-weight models through OpenRouter or a local server | Allowed by the model | No vendor gate found. Quality and data handling differ by host |

So:

- cState must show a refusal as "The AI provider refused this step", never as "no findings".
- cState never tries to talk a model out of a refusal.
- The owner applies to these programs in their own name. cState links to the page.
- **The code-only pentest comes first. It works with an ordinary key.**

### 8.2 Three levels

| Level | What runs | Needs |
| --- | --- | --- |
| **A. Deep code review** | The existing map, hunt and verify steps over a whole repository or a chosen part, with the review model and a larger budget | A key |
| **B. Two-account check** | cState signs in as two test users and asks for user A's objects as user B. No AI makes the verdict | A verified staging host and two test accounts |
| **C. Live pentest** | An open-source agent attacks a staging copy in a sandbox | A verified staging host, Docker, and a key whose vendor allows it |

Level B is worth more than its size. Broken access control is common, a scanner cannot see it, and the test is simple: a response is either allowed or not.

### 8.3 Do not write an attack engine

**Decision: level C runs [Strix](https://github.com/usestrix/strix) and imports its results.**

- Apache-2.0, over 80,000 stars, updated daily. One person cannot keep pace with that.
- It has the needed switches: `--max-budget`, `--max-turns`, `--instruction-file`, `--non-interactive`.
- It runs in Docker with the owner's own key.

| Not used | Reason |
| --- | --- |
| Shannon, OpenHack | AGPL-3.0. An owner may run them and import the results as SARIF |
| CAI | Archived in August 2026 |
| Own engine | The models change every few weeks. The engine would be old before it was good |

cState owns what the engine does not have: the scope check, the budget, the stop button, the import, duplicates, the retest, and the link to repositories and hosts.

Rules for level C:

- Staging hosts only. A production host needs a second confirmation that names the risk.
- The run gets a **copy** of the checkout. Strix mounts a folder as writable and edits real files.
- The version is pinned by digest. A security tool with keys is a target: Trivy was compromised in March 2026.
- It runs on a machine that the owner picks, never on the MonitorBot server that holds the tokens.
- No scheduled live pentests in the first version. A person starts each one.

### 8.4 Before, during, after

- **Before:** scope, test accounts, `design-choices.md`, a budget, and an estimate as a range. Default budget $25.
- **During:** progress, spend, "Stop and keep findings".
- **After:** what was tested, what was not, findings with proof, cost. A finding without proof is marked "Not proven" and gives no push.
- **Retest:** one button per finding. It repeats only that attack.

**Done when:** a run against a deliberately vulnerable test app finds the planted access-control bug, stops at its budget, and states which routes it did not test. A run against a host that is not verified does not start.

## 9. Checklists for common bugs, built to be deleted

The user's point is right: as models improve, long prompts lose their use. So treat a checklist as something with an end date.

- One small file per bug class: when it applies, what to look for, one good and one bad example. 120 words at most.
- First set, from the FBI list and plan 023: access control between users (IDOR), missing sign-in on an API, SSRF, SQL injection, command and template injection, file upload, hardcoded credentials, unsafe XML, unsigned SAML, mass assignment.
- **Each checklist must earn its place.** Run the quality test set with it and without it. If the model finds the same bugs without it, delete it.
- Repeat this for each new model.

**This needs the fixed quality test set from plan 023, section 15. It is still not built.** Without it, nobody can say if a prompt, a model or a checklist helps. Build it first.

## 10. Data and API

New records in the MonitorBot security module:

| Record | Main fields |
| --- | --- |
| `security_policy` | `repo_id`, `mode` (`off`, `suggest`, `merge`), `cooldown_days`, `security_wait_hours`, `repair`, `repair_budget_cents`, `monitor_ids[]` |
| `security_update` | `repo_id`, `package`, `from`, `to`, `source` (`dependabot`, `renovate`, `cstate`), `pr_number`, `state` (`waiting`, `held`, `merged`, `confirmed`, `reverted`, `failed`), `reasons[]`, `advisories[]`, `cost_cents` |
| `security_server` | `id`, `name`, `token` (hash), `last_report_at`, `os`, `collector_version`, `repo_ids[]`, `host_ids[]` |
| `security_server_package` | `server_id`, `name`, `version`, `ecosystem`, `origin`, `auto_updated` |
| `security_server_event` | `server_id`, `at`, `kind`, `detail`, `level`, `state` (`new`, `expected`) |
| `security_domain` | `name`, `verify_token`, `verified_at` |
| `security_host` | `name`, `domain_id`, `addresses[]`, `provider`, `cert`, `ports[]`, `software[]`, `evidence[]`, `state` (`new`, `public_ok`, `not_mine`), `monitor_id` |
| `security_pentest` | `id`, `level`, `scope`, `budget_cents`, `spent_cents`, `state`, `covered[]`, `not_covered[]`, `finding_ids[]` |

`security_finding.kind` gains `server`, `surface` and `pentest`. `security_finding.state` gains `merged_unconfirmed`.

Reachability gains a reason: `development_only`, `build_only`, `not_imported`, `conditions_not_met`, `version_not_affected`.

New routes under `/v1/security`: `policies`, `updates`, `servers`, `servers/{id}/report` (server token only), `domains`, `hosts`, `pentests`. The `security` permission covers reading. Writing needs admin.

## 11. App design

No new top-level pane. The Security pane gets five tabs: **Findings, Updates, Servers, Surface, Repositories**. Setup moves behind the gear.

- The first line of the pane is the answer: "Nothing needs you" or "2 things need you". The list below holds only those.
- **Updates:** four groups. Needs you, Waiting (with the date it will merge), Merged this week, Held (with the reason).
- **Servers:** one row each. Name, "Up to date" or the one update to run, last report.
- **Surface:** "Needs you" first, then a searchable host list.
- Phone: "Needs you" and the approve, hold and "Expected" actions. No setup on the phone.
- CLI: `cstate security updates|servers|surface|pentest`. The MCP tools match.

## 12. Safety of the new parts

| Risk | Answer |
| --- | --- |
| cState can now merge code | Off by default. Per repository. Only manifests, lockfiles and its own repair. Branch rules always win. Each merge is written to an audit log. **That log must be built in 1a:** `logEvent` in `security/service.js` is an empty stub today |
| A malicious package is merged by a machine | Cooldown, hold list, `MAL-` records, no install on the cState server |
| Stolen MonitorBot | No SSH keys to servers, no command path to servers, short-lived GitHub tokens |
| Text from logs, packages or web pages tries to steer the AI | Marked as untrusted, no write tools, and the AI cannot close or lower a finding from it |
| cState used to scan somebody else | TXT proof, no port check without it, no live pentest without it |
| A pentest breaks something | Staging only by default, a copy of the code, a budget, a stop button |

## 13. Cost to run

- Autopilot layers 1 and 2, server watch without AI, and attack surface use **no AI**. All data sources are free.
- Repair: about $0.50 an attempt with Claude Sonnet 5.6 at list price ($2 in, $10 out per million tokens), if it reads 200,000 tokens and writes 10,000. This is an estimate, not a measurement.
- Daily server summary with Claude Haiku 5.5: well under $1 a month for each server.
- Live pentest: up to the budget. Borg asks $900 to $1,600 for a full run. The two are not equal: Borg also has human testers.

## 14. Order of work

| Phase | Content | Depends on |
| --- | --- | --- |
| 0 | Quality test set. "Commit statuses: read" on the App. Cloud deployed with the App values | Owner deploys Cloud |
| 1a | Judge and merge, Suggest mode, digest, "Fixed and confirmed" | Phase 0 App, or a fine-grained token |
| 1b | Monitor watch after a merge, revert PR | 1a |
| 1c | cState's own update PRs for npm and Composer | 1a |
| 1d | AI repair | 1c, quality test set |
| 2a | Collector, server software, automatic update check | — |
| 2b | Server activity, daily summary | 2a |
| 3a | Domains, hosts, certificates, dangling DNS | — |
| 3b | Ports, exposed files, secrets in JavaScript, joined host page | 3a, a remote worker |
| 4a | Deep code review, checklists, debrief | Quality test set |
| 4b | Two-account check | 3a |
| 4c | Strix runner and import | 4a, 3a |

Why this order: 1a removes the most work from the user. 2a is small and covers the hole that PHP and nginx showed. Attack surface is larger. The live pentest has the most risk and depends on vendor rules.

**Until 1a ships:** turn on Dependabot security updates and automatic server updates by hand. Neither needs cState.

## 15. Not checked

- X needs a sign-in, so only single public posts were read. No feed or search on X itself was used.
- No Borg account was opened. Its product was read from its site and documentation.
- Strix was not run. Its quality is not known here. OpenHack says it beats Strix on a benchmark that OpenHack wrote.
- The lockfile test used small sample projects, not the cState repositories.
- npm's "new publisher" and "lost provenance" signals exist in the registry data. How often they raise a false hold is not measured.
- How often Claude or OpenAI refuse steps of the existing code scan is not measured.

## 16. Decisions for the owner

1. **Can cState merge by itself?** The plan says yes, per repository, after two weeks in Suggest mode.
2. **Server collector as a push-only script.** The other choice is SSH from cState, which is easier to set up and much worse if MonitorBot is stolen.

Price is already settled in `cstate-web/PRODUCT.md`: free when self-hosted, with limits by plan when hosted.
