# cState Security — plan, 2026-12-13

Status: **MonitorBot module and web console built on 2026-12-15 (phases 1 to 3, the fix-diff and hand-off routes of phase 4, reachability and batch mode). Website pages built. Apps, CLI, GitHub App and cState Cloud relay built in a second round (section 19).** Build status is in sections 18 and 19. The next part is [plan 028](028-security-autopilot.md). Research date: 2026-12-13. Prices, limits and model names change fast. Check each one again before the phase that uses it.

## 1. What it is

A fourth part of cState, next to status pages, monitoring and on-call.

cState watches the code repositories of a team and tells the team when something needs a person:

1. **Advisories.** A new CVE or advisory hits a package that the team ships.
2. **Updates.** Dependencies that are behind, and which update removes which advisory.
3. **Secrets and known bad patterns.** Found without AI.
4. **AI code scan.** The team's own AI key reads the code and reports confirmed vulnerabilities, in the background, with progress.

Findings arrive where incidents already arrive: the Inbox, a push to iPhone and Mac, and the on-call route when the finding is critical.

## 2. Market

AI code scanning is crowded. Do not sell "an AI scanner". Sell "security findings reach the person on call, at a flat price, with your own key".

| Product | What it does | Price signal | Gap for a small team |
| --- | --- | --- | --- |
| Snyk | SCA, SAST, IaC, containers, agentic fix | Free 100 code tests a month; Team from $25 a developer | Per developer; no own key |
| GitHub Advanced Security | CodeQL, Autofix, secrets, Dependabot | $30 + $19 per committer a month; free on public repos | GitHub only; per committer |
| Semgrep | SAST, SCA, secrets, AI triage | Free to 10 contributors; $30 a contributor | Own AI provider only on Enterprise |
| Aikido | SCA, SAST, secrets, IaC, cloud, autofix | Free 2 users and 10 repos; $300 a month for 10 users | Price jump after free |
| Socket | Dependencies, malicious packages | Free 1 seat; $25 a seat, 5 minimum | Dependencies only |
| Corgea | AI SAST, logic bugs | Free 2 members; $39 a developer, 5 minimum | No own key |
| ZeroPath | AI SAST, any git URL | $1,000 a month + $60 a developer | Too costly for a solo operator |
| DeepSource | SAST, AI review | $24 a user; AI review $8 per 10K lines | Own key only on Enterprise |
| Claude Security (plugin) | Multi-agent scan with verifier agents, SARIF | Uses your Claude usage | Local tool. No watching, no push |
| Codex Security | Threat model, sandbox validation, patches | Research preview | Bound to one vendor |
| Vercel deepsec | Regex pre-pass, agents, revalidation | Free, own keys | Local tool. No watching, no push |
| Dependabot, Renovate | Update PRs | Free | No phone alert, no risk order |

Not checked: Arnica, Jit, the later price of Codex Security and CodeMender.

**Where cState differs**

- **Flat price and the customer's own AI key.** Every hosted competitor that allows an own key puts it in the Enterprise plan.
- **Continuous watching with push.** The free local tools (Claude Security, deepsec) run when a developer starts them.
- **One inbox with incidents and pages.** No status-page or uptime product offers this. The research found none on 2026-12-13.
- **Self-hosted first.** Code and keys stay on the customer's MonitorBot server.
- **Other scanners are welcome.** cState imports SARIF. A team that runs Claude Security or CodeQL in CI sends the result to cState and gets the same inbox, push and on-call route.

## 3. What the evidence says about AI scanning

- Whole-project LLM scanning is noisy. One 2026 study measured 21–33% recall on known bugs and 85–100% false findings on real projects. The main cause was weak reasoning across function calls.
- Shipping products use the same shape: map the architecture, hunt, then verify each finding with a separate agent.
- Cost has a wide range: $0.90 for a small Python audit, $451 for 206K lines, tens of thousands of dollars for 1.8M lines without scoping.
- Cheap first passes cut cost by orders of magnitude (about 48K input tokens a project against 45M for a full agent run).

**Design rules that follow**

1. Nothing unverified reaches a person. A finding needs a source-to-sink trace and a second, adversarial pass.
2. AI reads only what a cheap pass marked, or what changed.
3. Every scan has a money cap. The app shows an estimate before a full scan.
4. The value starts before any AI key exists (advisories, updates, secrets).

## 4. Where the scanner runs

**Decision: the scanner is a module of MonitorBot.** One implementation, three places to run it.

| Place | Who | Code and key location |
| --- | --- | --- |
| Self-hosted MonitorBot | Default | Customer's server |
| MonitorBot on the user's Mac (Homebrew service) | Solo operator, local repos | The Mac |
| Hosted MonitorBot (plan 024) | Paid hosted teams | cState's server, per team |

Reasons: MonitorBot already runs jobs, holds encrypted tokens, has roles, an API, a webhook to cState Cloud and a push path. The apps already talk to it. cState Cloud stays an account server and holds no customer code.

**Limit:** the app's local-only mode (no connection) shows no Security pane. Security needs a MonitorBot connection, which can be on the same Mac.

**Later option:** the Mac app starts the scanner itself in local-only mode, so "own computer" needs no separate MonitorBot setup. Decide after phase 3.

## 5. Building blocks and licences

| Need | Choice | Reason |
| --- | --- | --- |
| Advisory match | OSV.dev HTTP API (`/v1/querybatch`) | Plain HTTP from Node, no stated rate limit, covers npm, Packagist, PyPI, Go, crates, RubyGems, Maven, NuGet, SwiftURL, and `MAL-` malicious-package records |
| Exploit likelihood | FIRST EPSS API | Free, no key |
| Known exploited | CISA KEV JSON feed | Free, no key |
| CVE detail when OSV lacks it | NVD API 2.0 with a key | 50 requests per 30 s with a key |
| Versions and update data | deps.dev API; Packagist API for Composer | No key, caching allowed |
| Secrets | Gitleaks (MIT), run as a binary | Licence allows shipping |
| Pattern pre-pass | Opengrep engine (LGPL-2.1), run as a binary, **with rules that cState writes** | Semgrep's rule licence forbids shipping or serving its rules |
| Result format | SARIF 2.1.0 in and out; CycloneDX out | Open formats |

**Do not use**

- Semgrep registry rules: the licence forbids it.
- Trivy: a supply-chain compromise in March 2026, and OSV covers the need.
- Renovate inside the product: AGPL-3.0. cState computes update data itself and links to Renovate or Dependabot for the PRs in the first phases.
- TruffleHog: AGPL-3.0.

Binaries are optional. Without Gitleaks or Opengrep on the server, that step reports "not installed" and the scan continues. The Docker image ships both, pinned by checksum.

## 6. Repositories and git hosts

**Phase 1: any git URL.**

- HTTPS with a read-only token: GitHub fine-grained token (Contents: read, Metadata: read), GitLab deploy token (`read_repository`), Bitbucket repository access token, Gitea or Forgejo token.
- SSH with a read-only deploy key.
- A local path, for MonitorBot on the same machine.
- Change detection by `git ls-remote` every 5 minutes. No webhook, so it works behind NAT.

**Phase 4: GitHub App "cState Security".**

- Permissions: Contents read, Metadata read. Later, by choice: Pull requests write and Checks write.
- cState Cloud receives the webhook and relays `push` and `pull_request` events to the team's MonitorBot. Self-hosters without an account keep the token and polling route.
- Limit: 5,000 API requests an hour per installation. A scan uses `git fetch`, so the limit matters little.

**Checkout rules (the checkout is untrusted input)**

- Shallow clone into the MonitorBot data folder. Hooks off (`core.hooksPath=/dev/null`). No submodules by default. No LFS smudge.
- **Never install or build.** No `npm install`, no `composer install`, no scripts. Lockfiles are parsed as text.
- Limits: repository size, file size (default 400 KB), file count, wall time. A scan over a limit ends as "partial" and says which limit.
- "Delete checkout" removes the code from the server. Findings keep only short excerpts.

## 7. Scan pipeline

One job per repository and commit. Steps run in this order. Each step publishes its results when it ends, so the apps fill in while the scan runs.

| Step | AI | Output |
| --- | --- | --- |
| 1. Fetch | No | Commit, changed files since the last scanned commit |
| 2. Inventory | No | Languages, frameworks, manifests, lockfiles, routes, file hashes. Skips vendored, generated and binary files |
| 3. Dependencies | No | Component list (SBOM), advisory matches with EPSS and KEV, update list |
| 4. Secrets | No | Gitleaks findings, redacted |
| 5. Patterns | No | Opengrep hits = "hot spots", plus a few as direct findings (high-confidence rules only) |
| 6. Map | Cheap model | Architecture and threat model: entry points, trust boundaries, sign-in and role model, data stores. Stored per repository. The owner can edit it. Remade only when the structure changes |
| 7. Hunt | Review model | Candidate findings per unit (a route, controller or module with its hot spots and the code it calls) |
| 8. Verify | Review model, separate call | Each candidate is attacked: the verifier reads more files through read-only tools and tries to refute it |
| 9. Record | No | Fingerprint, de-duplicate, compare with the last scan, alerts |

**Dependency step, in detail**

- Lockfiles, phase 1: `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `composer.lock`, `Gemfile.lock`, `poetry.lock`, `uv.lock`, `requirements.txt`, `go.mod` and `go.sum`, `Cargo.lock`, `Package.resolved`.
- Later: Dockerfile base images, GitHub Actions `uses:` pins.
- **Advisory watch runs without a push.** Every 30 minutes MonitorBot asks OSV about every stored component. A CVE published today alerts today, for a repository nobody touched in a year.
- Risk order: in KEV, then EPSS above 10%, then severity, then direct before transitive.
- Update list: current version, newest version in range, newest version, the advisories it removes, and a warning when the newest version is younger than 7 days.
- **Reachability check (phase 5, AI, cheap):** for a high advisory, ask the model one narrow question with the advisory text and the grep hits: "does this code call the vulnerable function?" It turns many alerts into "installed, not used".

**Hunt and verify, in detail**

- Output is JSON under a strict schema: `title`, `cwe`, `severity`, `file`, `start_line`, `end_line`, `source`, `sink`, `trace[]`, `exploit`, `fix`, `confidence`.
- The verifier has three tools: `read_file`, `grep`, `list_dir`, all bound to the checkout, at most 12 calls. No shell, no network.
- Verdicts: **confirmed** (shown), **plausible** (kept in a closed "Unconfirmed" list, never pushed), **refuted** (dropped, counted).
- The prompt prefix (rules, map, schema) is the same for every unit, so provider prompt caching cuts most of the input cost.
- Incremental scan on a push: changed units and the units that import them. Full scan: weekly by default, and on demand.
- Dismissed findings teach the next scan. The reason ("test fixture", "accepted risk", "wrong") goes into the repository's notes, which the hunt prompt includes.

**Finding identity**

- Fingerprint = kind + rule or CWE + file path + hash of the normalized code excerpt. A finding keeps its id when lines move.
- States: `open`, `fixed` (set by a scan that no longer finds it), `dismissed` (with reason and person), `snoozed` (until a date).

## 8. AI providers (own key)

| Provider | Wire format | Notes |
| --- | --- | --- |
| Claude (Anthropic) | Native Messages API | Needed for prompt caching and strict tool schemas. The OpenAI-compatible layer drops both |
| OpenAI | OpenAI API | Cached input, batch at half price |
| Gemini | OpenAI-compatible endpoint | Context caching has a storage fee |
| DeepSeek | OpenAI-compatible endpoint | Cheapest; cache hits at about 2% of the price; retention terms unverified |
| OpenRouter | OpenAI-style | One key for many models; `provider.zdr: true` per request |

- Two adapters cover all five: Anthropic native and OpenAI-compatible.
- Two model slots per provider: **triage** (map, reachability) and **review** (hunt, verify). MonitorBot reads the model list from the provider. Model ids are settings, never constants in code.
- A price table (per million tokens, with cache and batch rates) ships as data and updates with MonitorBot. The owner can override it.
- **Batch mode** for full scans on Claude, OpenAI and Gemini: half price, result within a day. Default for the weekly full scan.
- A provider test button sends one small request and reports the model, the latency and the retention note.
- "No AI" is a valid setting. Steps 1 to 5 still run.

List prices on 2026-12-13, input/output per million tokens: Claude Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50, Opus 5.5 $4/$20; OpenAI gpt-6.2-sol $2/$10, gpt-6-luna $0.10/$0.50; Gemini 3.1-pro-preview $2/$12; deepseek-v4-pro $0.66/$1.98 off-peak.

## 9. Money control

- Caps: per scan, per repository a month, per workspace a month. Defaults: $2 a scan, $20 a repository a month.
- Before a full scan the app shows an estimate: in-scope tokens × passes × the price table, as a range.
- At a cap the scan stops, keeps what it confirmed and ends as "partial: budget".
- The usage screen shows spend by repository, step and model. The numbers are estimates from token counts. The provider's invoice is the truth.

## 10. Background work and progress

- Job states: `queued → fetching → inventory → dependencies → secrets → patterns → mapping → hunting (n of m) → verifying (n of m) → done | partial | failed`.
- One scan per repository at a time. A new push during a scan queues one follow-up scan for the newest commit.
- A scan survives a MonitorBot restart: finished units are stored, the job resumes.
- The apps poll every 30 s, as today. A scan screen polls every 5 s while a job runs.
- Mac menu bar line while scanning: "Scanning api · 14 of 60".

**Alert rules (defaults, editable)**

| Event | Inbox | Push | On-call page |
| --- | --- | --- | --- |
| Advisory in KEV, or critical with a fix | Yes | Now | Optional, off by default |
| Confirmed critical or high finding | Yes | Now | Optional, off by default |
| Secret in the default branch | Yes | Now | No |
| Medium or low finding, new updates | No | Daily or weekly digest | No |
| Scan failed or stopped at a budget | Yes | No | No |

Push text on the lock screen carries no detail: "1 critical finding in api".

## 11. Data model (MonitorBot)

| Record | Fields |
| --- | --- |
| `security_repo` | `id`, `name`, `url`, `auth_kind` (`token`, `ssh`, `app`, `local`), `secret` (encrypted), `default_branch`, `schedule`, `ai_enabled`, `budget_month_cents`, `notes`, `map`, `last_commit`, `last_scan_id` |
| `security_scan` | `id`, `repo_id`, `commit`, `kind` (`full`, `incremental`, `advisory`), `state`, `step`, `done_units`, `total_units`, `started_at`, `ended_at`, `end_reason`, `tokens_in`, `tokens_out`, `cost_cents` |
| `security_component` | `repo_id`, `ecosystem`, `name`, `version`, `direct`, `manifest_path` |
| `security_advisory` (cache) | `id` (OSV id), `aliases[]`, `summary`, `severity`, `cvss`, `epss`, `kev`, `fixed_versions`, `published_at`, `fetched_at` |
| `security_finding` | `id`, `repo_id`, `fingerprint`, `kind` (`advisory`, `secret`, `pattern`, `ai`, `import`), `severity`, `title`, `cwe`, `file`, `start_line`, `end_line`, `excerpt`, `trace[]`, `exploit`, `fix`, `verdict`, `verifier_note`, `state`, `state_reason`, `state_by`, `snoozed_until`, `first_scan_id`, `last_scan_id`, `advisory_id`, `component` |
| `security_event` | `finding_id`, `at`, `kind` (`opened`, `fixed`, `reopened`, `dismissed`, `snoozed`, `sent_to_agent`), `by` |
| `security_provider` | `id`, `kind`, `base_url`, `key` (encrypted, write-only), `key_hint` (last 4), `triage_model`, `review_model`, `batch`, `zdr` |
| `security_usage` | `month`, `repo_id`, `provider_id`, `step`, `tokens_in`, `tokens_out`, `cached_in`, `cost_cents` |

MonitorBot keeps its state in its own store (`api/store.js`). Findings and components can reach tens of thousands of rows. **Step 0 of phase 1 decides: keep the JSON store, or add SQLite for the security module only.**

## 12. API (MonitorBot, existing bearer tokens)

| Route | Role | Result |
| --- | --- | --- |
| `GET /api/security` | security | Counts by severity and state, running scans, month spend |
| `GET /api/security/repos`, `POST`, `PATCH /{id}`, `DELETE /{id}` | read: security; write: admin | Repository list and settings. Secrets are write-only |
| `POST /api/security/repos/{id}/scans` `{kind}` | admin | 202 with the scan |
| `GET /api/security/scans/{id}` | security | State, step, progress, cost |
| `DELETE /api/security/scans/{id}` | admin | Stops the scan |
| `GET /api/security/findings?repo=&state=&severity=&kind=` | security | Finding summaries, paged |
| `GET /api/security/findings/{id}` | security | Full finding with events |
| `PATCH /api/security/findings/{id}` `{state, reason, snoozed_until}` | security | Changes the state |
| `POST /api/security/findings/{id}/fix` | admin | Asks the review model for a patch; returns a diff |
| `GET /api/security/repos/{id}/components`, `/updates` | security | SBOM and update list |
| `POST /api/security/repos/{id}/sarif` | admin or a CI token | Imports SARIF findings |
| `GET /api/security/repos/{id}/export?format=sarif\|cyclonedx` | security | Export |
| `GET /api/security/providers`, `POST`, `PATCH`, `DELETE`, `POST /{id}/test` | admin | AI providers |
| `GET /api/security/usage?month=` | admin | Spend |

- **New permission `security`.** Owner and admin have it. Other roles get it by choice. A responder without it sees no finding and gets no security push.
- The existing MonitorBot webhook to cState Cloud gains the event kinds `security.finding` and `security.scan`. Cloud forwards them as pushes. The payload holds severity, repository name and count only.
- CLI: `cstate security repos|scan|findings|upload <file.sarif>`.

## 13. App design

**Mac: new pane "Security"** (shield icon, after On-call). Tabs with `CSMacSegmented`:

- **Findings.** Sections by severity. Row: severity badge, title, `repo · file:line`, age. Filters: repository, kind, state.
- **Dependencies.** Advisories in risk order, then updates. Row: package, version → fixed version, KEV and EPSS marks.
- **Repositories.** Row: name, branch, last scan, a progress line while a scan runs, month spend. Actions: Scan now, Edit, Delete checkout.
- **Setup.** AI providers, budgets, alert rules.

**Finding sheet:** what it is, where (excerpt with line numbers), the trace as steps, why it is confirmed (the verifier's note), the fix as a diff. Actions:

- **Send to agent**: starts a Codex or Claude Code chat on this Mac with the finding as the task. The AI pane already runs these agents. No competitor has this hand-off on the desktop.
- Copy as prompt, Open in the git host, Dismiss (with reason), Snooze.

**iPhone:** no sixth tab. Security is a row on Overview with the open count, a full screen behind it, Inbox items and pushes. Triage works on the phone (dismiss, snooze). Scan now works. Fix actions stay on the Mac.

**Changed on 2026-12-25:** the iPhone has a Security tab. Without a server, it shows the Security of a connected Mac, over the direct connection (`/v1/desk/v1/security` on the Mac's engine, owner's own devices only).

**First run:** Add repository → URL and token → the first advisory result in about a minute, with no AI key. Then one row: "Add an AI key to scan the code".

**Texts must not promise safety.** An empty list reads "No open findings in the last scan", never "Secure".

A team skill ships with it: `fix-security-finding`, so every member's agent fixes findings the same way.

## 14. Security of the feature itself

| Risk | Control |
| --- | --- |
| Prompt injection from repository text | The model has read-only tools inside the checkout, no shell, no network. Output must pass the JSON schema. Model output never starts an action. A fix or a PR always needs a person |
| A verifier talked into "safe" by a comment in the code | Refuted findings are counted and listed per scan. The pattern step is independent of the model |
| Malicious repository content | No install, no build, no hooks, no submodules, size and time limits |
| Secrets sent to an AI provider | Gitleaks runs first. Matched values are masked in every prompt, excerpt and API answer |
| AI key theft | Encrypted at rest with the MonitorBot secret, write-only in the API, never in logs, never sent to cState Cloud or the apps |
| Findings read by the wrong person | `security` permission, no finding detail in push payloads, nothing on a public page |
| Code kept by the provider | The provider row shows the retention note. OpenRouter requests can set `zdr`. "No AI" mode exists |
| Scanning code without the right to | The add-repository form states that the user must have the right to scan it |
| Supply chain of the scanner | Binaries pinned by checksum, no rule downloads at run time |

## 15. Quality bar

- A fixed test set: 3 open training apps with known bugs, plus cState's own repositories with planted bugs.
- Measured per release and per provider: share of confirmed findings that are real (target ≥ 80%), share of planted bugs found (report it; no target in phase 3), cost per 10K lines, time per scan.
- MonitorBot tests use recorded model answers. No live AI call in CI.
- A provider or model below 60% real confirmed findings gets a warning in Setup.

## 16. Phases

| Phase | Content | Done when |
| --- | --- | --- |
| **0. Spike** (1 week) | Run steps 6–8 by hand on `cstate-cloud` and `monitorbot` with Claude and one cheap provider. Decide the store (JSON or SQLite) | Cost per 10K lines and the share of real confirmed findings are written down. Go or no-go for phase 3 |
| **1. Advisory watch** (2–3 weeks) | Repositories by URL, token or path; lockfile parsers; OSV, EPSS, KEV; the 30-minute watch; findings API; `security` permission; Mac pane with Dependencies and Repositories; iPhone row; push | A planted old package alerts on the phone within 30 minutes with no AI key |
| **2. Updates, secrets, patterns, SARIF** (2 weeks) | Update list and digest; Gitleaks; Opengrep with the first 40 own rules (PHP, JS and TS, Python); SARIF import and export; CLI | A CI job uploads a Claude Security SARIF file and the findings show in the Inbox |
| **3. AI scan** (4 weeks) | Providers and both adapters; map, hunt, verify; budgets and estimates; resumable jobs with progress; Findings tab and sheet; quality set | The quality bar holds on two providers. A full scan of `cstate-cloud` stays under its cap |
| **4. Fix flow and GitHub App** (3 weeks) | Send to agent; fix diff; GitHub App with the cloud relay; optional PR check on changed files; optional fix PR | A finding goes from push to an agent chat on the Mac in two clicks |
| **5. Later** | Reachability check; watchlist of server software against KEV and NVD; Dockerfile and Actions pins; hosted runner; update PRs | Decided after phase 4 |

Phase 1 needs nothing from plan 024 for self-hosters. Push for security events needs the deployed cState Cloud.

## 17. Open decisions

1. **Plan limits — decided 2026-12-13.** No repository on a free hosted plan. A MonitorBot that the customer runs on an own server or computer scans for free, with no repository limit from cState. Starter 3 repositories, Team 15. AI cost always on the customer's key.
2. **Name on the site — decided 2026-12-15.** "Security", a feature of cState Monitor, at `/monitor/security/`. No new product lockup.
3. **Hosted AI.** Proposal: never resell AI. Own key only.
4. **Fix PRs.** Proposal: not before phase 4, and off by default.
5. **Store — decided 2026-12-15.** Plain JSON files with atomic writes, one file per repository. No SQLite in the first release. Revisit above about 50,000 findings in one repository.

## 18. Build status, 2026-12-15

Built in MonitorBot (`monitorbot/security/`, contract in `monitorbot/docs/security-v7.md`, routes under `/v1/security`):

- Repositories by HTTPS token, SSH deploy key or local path; shallow untrusted checkout; change detection with `git ls-remote` every 5 minutes.
- Lockfile parsers for npm, pnpm, Yarn, Composer, Bundler, Poetry, uv, pip requirements, Go, Cargo and Swift Package Manager; OSV, EPSS and KEV; the 30-minute advisory watch; update list from deps.dev and Packagist.
- Secrets (10 built-in token formats; Gitleaks when installed), patterns (38 own rules; Opengrep when installed), SARIF 2.1.0 import and export, CycloneDX export.
- AI scan: Anthropic native adapter and an OpenAI-compatible adapter (OpenAI, Gemini, DeepSeek, OpenRouter); map, hunt and verify with read-only tools (12 calls); price table, three budget caps, estimate, resumable jobs, quality warning per provider.
- `security` permission, alert rules, `security.*` outbound events, cState Cloud webhook push title, optional on-call page, digest.
- Fix diff (`POST /findings/{id}/fix`) and the hand-off prompt (`POST /findings/{id}/agent`).
- Reachability (phase 5 in the plan, built early): a text search for npm, Go and Rust, and a triage-model question for the rest. `not_used` stops the push but keeps the finding.
- Batch mode (Claude, OpenAI, Gemini): one job each for the map, the hunt and the verify pass. The scan waits without a slot and carries on by itself. The verifier has no tools in this mode.
- Web console Security view. Website page `/monitor/security/` and the Security pane in the working Mac and iPhone demos.

Not built: the fixed quality test set and its recorded runs (section 15), Opengrep rules beyond 6 YAML rules (the 38 built-in rules always run), incremental scan of the units that import a changed file (only changed files and their hot spots run), a reverse proxy and private-page sign-in for hosted workspaces, and hosted scanning on cState's servers (the provisioning code exists and is off). Not run against the real services: the GitHub API, a deployed cState Cloud, Docker, APNs, and the Gitleaks and Opengrep binaries in the image.

Differences from the plan: routes sit under `/v1/security` (the API prefix is `/v1`); the SARIF route also takes a token with `security` and `ci`; the Dependencies update column uses "newest in the same major" instead of "newest in range"; the secret step has built-in token formats when Gitleaks is missing.

## 19. Build status, second round, 2026-12-15

Built after section 18:

- **GitHub App and PR checks (phase 4).** MonitorBot: repositories link to an installation, signed events queue push scans and PR checks (Check Run "cState Security", 50 annotations at most, new findings only, fail level, fork PRs ignored), fix PRs (off by default, 5 files at most), `PUT /api/limits` with `security_repos`, `read_only` and `stopped`, scans with `ai: false`, a CI token role that starts static scans, `first_scan_id`. Cloud: the GitHub webhook and relay, installation linking with OAuth proof, short-lived tokens for MonitorBot, the three security push kinds, hosted workspace provisioning behind a driver (off by default).
- **CLI.** `cstate security` with scan, findings, deps, providers, budget, SARIF, SBOM, `ci` and MCP tools.
- **Apps.** The Security pane in the Mac app (Findings, Dependencies, Repositories, Setup, finding sheet, Send to agent through Terminal) and the Security row and screens in the iPhone and iPad app, built on the real API.
- **Docker image.** Gitleaks 8.30.1 and Opengrep 2.1.0 pinned by SHA-256.

The GitHub App "cState Security" exists since 2026-12-20: owned by the cstate organization, App ID 6311575, slug `cstate-security`, private. Webhook, callback with OAuth during install, permissions (Contents write, Metadata read, Pull requests write, Checks write) and events (Push, Pull request) were read back from github.com and match. Owner steps before PR checks work for anyone: set the `GITHUB_APP_*` variables in Cloud (the values are in the App settings), deploy Cloud, then make the App public under Advanced so other accounts can install it. The `HOSTING_*` variables stay off until a proxy exists.
