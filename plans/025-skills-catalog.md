# Every agent skill in cState, through `npx skills` — plan, 2026-12-19

Status: **in progress.** Decisions of 2026-12-19:

- **App Store build:** Install copies the `npx skills` command (4.7). No Swift installer.
- **Telemetry:** off by default. A setting turns it on (4.8).
- **One home for cState skills:** `cstate-ai-skills`. The copies in `cstate-cli/skills/` and the static Cloud picks are deprecated and then removed (4.6, phase 6).
- **Upstream:** phase 7 stays in the plan. The pull request to vercel-labs/skills is opened only after a last check with Mantas.

## 1. Goal

One search in cState finds every agent skill: the skills on this Mac, the team's skills, the server's skills, the staff picks and the public catalogue on skills.sh. From the result, the person installs, updates or removes the skill for any agent. cState and the `skills` command (`npx skills`) see the same state at all times. What one installs, the other lists, updates and removes.

## 2. What exists today

| Part | Has | Does not have |
| --- | --- | --- |
| Mac app, Skills pane (`CSSkills.swift`, `CSMacSkills.swift`) | Tabs Team, Server, Staff picks, This Mac. One search field over name, description, slug, category. Install into `~/.claude/skills`, `~/.codex/skills`, `~/.agents/skills` | Public catalogue, other agents, project skills, plugin skills, lock files, source tracking, updates for skills from outside cState |
| Mac app, Operator index (`OperatorSkillIndexer.swift`) | Scans `~/.codex/skills` and `~/.agents/skills` at any depth. Favourites, tags, use counts in `Operator.sqlite` | `~/.claude/skills`. Description. Rows for removed skills are never deleted |
| iPhone and iPad (`CSPhoneSkills.swift`, `CompanionOperatorScreen.swift`) | Read-only Team, Server, Staff picks. The Mac's Operator skills through CloudKit | Search of the catalogue. Install on the Mac |
| cState Cloud (`skills` table, `StaffPicks.php`) | Team skills (max 200, encrypted files). Nine static staff picks in `resources/skills/` | Search, source fields, links to the catalogue |
| MonitorBot (`api/skills.js`) | Server skills as folders, same checksum rule | Anything public |
| `cstate` CLI | `cstate skills list, show, pull, push, rm` against MonitorBot. MCP tools `cstate_list_skills`, `cstate_get_skill` | Catalogue, cloud, local installs |
| `cstate-ai-skills` | 16 skills, installed with `npx skills add cstate/cstate-ai-skills` | It is not the source of the staff picks. Five skills are duplicated in `cstate-cli/skills/` with different text |

The two Mac indexes share no code and no data. Neither reads `~/.agents/.skill-lock.json` or `skills-lock.json`. The agent ids differ: the Skills pane says `claude`, the agent tracker and `skills` say `claude-code`.

## 3. What `skills` 1.11.0 gives us

Checked against the package source and live endpoints on 2026-12-19.

- **Node API.** `getSupportedAgents`, `detectAgents`, `searchSkills`, `installSkills`, `listSkills`, `removeSkills`, `resolveSource`. ESM only, Node 22.20 or later. No API for `check` or `update`.
- **JSON output.** `add --json` (needs `-y`) and `list --json`. `remove`, `check` and `update` print text only.
- **Agents.** 80 ids with project and global folders, read from the package at run time. The next release moves 44 agents to `.agents/skills` (vercel-labs/skills PR #3126). A hard-coded table will break.
- **Layout.** One canonical copy in `~/.agents/skills/<name>` (or `<project>/.agents/skills/<name>`), relative symlinks from each agent folder. `--copy` writes one copy per agent.
- **Lock files.** Global `~/.agents/.skill-lock.json` (version 3, `skillFolderHash` is the GitHub tree SHA). Project `skills-lock.json` (version 2, `computedHash` is SHA-256 over `path\0len\0content`).
- **Search.** `GET https://skills.sh/api/search?q=<query>[&owner=]`, no token, rate-limited per IP. Returns `{id: "owner/repo/slug", source, skillId, name, installs}`. There is no full listing without a Vercel OIDC token (`/api/v1/*`).
- **Files before install.** `GET https://skills.sh/api/download/{owner}/{repo}/{slug}` returns `{files: [{path, contents}], hash}`. The CLI uses it only for a few owners. Phase 0 checks it for any public repository.
- **Audits.** `GET https://www.skills.sh/tele/audit?source=o/r&skills=a,b` (summary) and `GET https://skills.sh/api/v1/skills/audit/{o/r}/{slug}` (detail, no token). Providers: Gen Agent Trust Hub, Socket, Snyk.
- **Telemetry.** Searches and installs are reported to `skills.sh/tele/t`. Install counts on skills.sh come only from this. `--no-telemetry` or `telemetry: false` turns it off.
- **Licence.** MIT. The skills.sh terms allow caching on our own servers and say skills belong to their authors under their repository licences.

## 4. Design

### 4.1 One source of truth

The files on disk and the two `skills` lock files are the only state. cState keeps no install database of its own. It keeps only what `skills` does not know: favourites, tags, use counts and the team or server a skill came from.

### 4.2 Writes go through `skills`, reads are native

- **Reads in Swift.** The Mac scans folders, resolves symlinks and parses both lock files itself. This is fast, works without Node and works in the App Store build.
- **Writes through `skills`.** Install, remove, check and update run the pinned `skills` package. The symlinks and lock entries are then exactly what `npx skills` writes.
- **The helper.** A small Node program in `cstate-cli` (`cstate _skills-helper`, internal) takes one JSON request on stdin and prints one JSON result. It calls the `skills` API for `agents`, `installed`, `search`, `add` and `remove`. For `check` and `update` it runs the CLI and reads the lock files before and after, until the upstream change in phase 7 lands.
- **Bundled.** The Mac app ships the helper and the pinned `skills` package in its Resources folder. Nothing is downloaded from npm at run time.
- **Node.** The helper runs with the person's Node, found with the same login-shell lookup the agent launcher uses. Without Node 22.20 or later, the app falls back to the App Store behaviour in 4.7.
- **Clean environment.** The helper removes `CLAUDECODE`, `CODEX_THREAD_ID`, `CURSOR_AGENT`, `AI_AGENT` and the other agent markers. Otherwise `skills` installs only for the agent it thinks it runs in.
- **No global config changes.** cState passes flags. It never edits `~/.config/skills/config.yaml`.

### 4.3 One local index

One `CSSkillIndex` replaces `OperatorSkillIndexer` and `CSSkillDisk`.

- **Agent table.** From the helper (`getSupportedAgents`, `detectAgents`). A snapshot generated at build time covers the App Store build and Macs without Node.
- **Folders.** Every detected agent's global folder, `~/.agents/skills`, plugin caches (`~/.claude/plugins/cache/*/skills`) and project folders.
- **Projects.** Folders where agents ran recently (from the agent tracker) and folders the person adds. Each is scanned for agent project folders and `skills-lock.json`.
- **One row per real folder.** Symlinks resolve to one skill with a list of agents and scopes, as the Skills pane does today one level deep.
- **Tracking state.** The same four states as `skills list`: tracked, modified, untracked, missing. Plus "update available" after a check.
- **Managed by.** The symlink target names the manager: `skills` (`~/.agents/skills`), cState (its mirror, 4.5), a plugin, or another tool (for example `~/.orchestra/skills`, which holds about 230 of the skills on this Mac).
- **Search.** SQLite FTS5 in the existing `Operator.sqlite` over name, description and the body of `SKILL.md`.
- **Live.** FSEvents on the skill folders and lock files. A change in a terminal shows in cState within a second.
- **Migration.** Favourites, tags and use counts move from the path hash to the canonical folder path. Rows for missing skills are deleted.

### 4.4 Sources in one search

| Source | How cState searches it | Install path |
| --- | --- | --- |
| This Mac | FTS5, local | Already installed |
| Team (Cloud) | Client-side filter (max 200 skills) | Mirror, 4.5 |
| Server (MonitorBot) | Client-side filter | Mirror, 4.5 |
| Staff picks | Catalogue ids from Cloud, 4.6 | `skills add owner/repo --skill <slug>` |
| skills.sh | `/api/search` straight from the app, 250 ms debounce, results cached for 10 minutes | `skills add owner/repo --skill <slug>` |

- Results merge by catalogue id (`owner/repo/slug`). A public skill that is also installed shows once, with its local state.
- The local match uses the lock entry: `source` plus `skillName` or the folder name.
- An empty search shows staff picks, then recent installs. A full public listing needs a Vercel token, so there is none.
- No Cloud proxy for search in this plan. Per-IP limits then fall on each person, not on our server. Phase 0 measures the limit.

### 4.5 Team and server skills through a mirror

Team and server skills have no public source, so `skills` cannot fetch them. cState keeps a mirror:

- `~/Library/Application Support/cState/Skills/<team|server>/<id>/<slug>/` holds the current files of each team or server skill that the person installed.
- Install runs `skills add <mirror folder> --skill <slug> -g -a <agents> -y --json`. The lock records a local source.
- `skills` 1.11.0 locks a local source with `sourceType: local` and no `skillPath`, and `skills check` and `skills update` skip it as "Local path" (phase 0, item 1: no). So cState finds team and server updates itself, by checksum, as the Skills pane does today. It applies an update by refreshing the mirror and running `add` again. The terminal does not report these updates until upstream checks local sources (phase 7).
- When a skill leaves the team, cState shows "Removed from team" and offers Remove. It never deletes on its own.

### 4.6 Cloud and staff picks

- **Staff picks become references.** `resources/skills/` holds one `picks.json`: catalogue id, category, systems and a short cState note. `GET skills/featured` returns these. The files come from skills.sh.
- **One cState source.** `cstate-ai-skills` holds every cState skill. `cstate-security` moves into `cstate-ai-skills`. `cstate-cli/skills/` keeps only a README that points there for one release, then goes. The cState picks point at `cstate/cstate-ai-skills/<slug>`.
- **Deprecation order.** 1) `cstate-ai-skills` gets every skill and the newest text. 2) Old copies point there. 3) The Cloud picks switch to references. 4) The old copies are deleted.
- **Origin on team skills.** New nullable columns on `skills`: `origin_source`, `origin_skill`, `origin_hash`. "Add to team" from a public skill fills them. The team page then shows "Update from vercel-labs/agent-skills" when the public hash changes.
- The apps are not released with the account yet, so the `skills/featured` shape can change without a version.

### 4.7 App Store build

The sandbox gives the App Store build read-only access to the home folder. Today its Install and Move to Trash buttons write there and fail.

- **Decided.** The App Store build searches, shows details and audits, and lists installed skills. Install copies the exact command, for example `npx skills add vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code,codex -y`. FSEvents shows the result when the person runs it. Remove copies `npx skills remove`.
- **Not chosen.** A Swift writer that copies the `skills` layout and lock format. It would work in the sandbox with a read-write bookmark, but it must follow every upstream change by hand.

### 4.8 Security and privacy

- **Untrusted text.** A public skill is instructions and scripts that an agent will run. Before install, cState shows the source, the licence, the file list, any scripts and the `SKILL.md` text.
- **Audits.** cState fetches the audit summary for every public result and shows the worst risk. Medium or higher needs a second confirmation with the findings and links. Audits are noisy (Vercel's own `find-skills` is rated critical by Snyk), so they warn but never block.
- **Telemetry off by default.** The helper passes `telemetry: false`. A setting, "Count my installs on skills.sh", turns it on. Search queries still go to skills.sh, because search needs them. `PRIVACY.md` of both apps says so.
- **Other managers.** cState removes only through `skills remove`, and only skills that `skills` or cState installed. For any other skill it offers Move to Trash with a confirmation that names the manager.

### 4.9 UI

**Mac** (CSMacKit parts, as the Mac mockup):

- The Skills pane gets an **All** tab first. Search spans every source there; the other tabs stay as filters.
- Columns: Name, Source (`owner/repo`, Team, Server, This Mac), Installs, Audit, On this Mac (agents, or Update).
- Filters: agent, scope (global or a project), state (tracked, modified, untracked, update available), managed by.
- Detail: facts, file viewer, audit findings, and Install with an agent picker. The picker preselects the detected agents and offers global or one project.
- Actions: Install, Update, Update all, Remove (danger colour), Add to team, Show in Finder, Copy command.
- Shortcuts: ⌘F search, Return opens, ⌘I install, ⌘U update, ⌘⌫ remove.
- The Operator window's skill section reads the new index; its favourites and tags appear in the Skills pane too.

**iPhone and iPad:**

- The Skills screen searches every source, the catalogue included.
- Detail offers **Install on Mac** when a paired Mac has the helper. Global scope only.
- The Mac snapshot sends the merged index with states (cap 300 rows, as today).

### 4.10 Interfaces

Helper request and result (stdin and stdout, one JSON object each):

```json
{"op": "add", "source": "vercel-labs/agent-skills", "skills": ["web-design-guidelines"],
 "agents": ["claude-code", "codex"], "scope": "global", "project": null, "telemetry": false}
```

```json
{"ok": true, "results": [{"name": "web-design-guidelines", "status": "installed",
 "path": "~/.agents/skills/web-design-guidelines", "agents": ["claude-code", "codex"],
 "mode": "symlink", "hash": "…", "security": {"risk": "low"}}]}
```

Ops: `agents`, `installed`, `search`, `add`, `remove`, `check`, `update`. Errors: `{"ok": false, "code": "node_too_old" | "network" | "audit_blocked" | "not_found" | "conflict", "message": "…"}`.

New companion action: `CompanionRemoteAction.skillInstall {catalogID | teamSkillID | serverSkillSlug, agents[], scope: "global"}` with result `{status, name, message}`. A medium or higher audit risk needs a confirmation on the Mac.

New public CLI command: `cstate skills search <query> [--json]` over the catalogue, the team and the server. New read-only MCP tools: `cstate_search_skills`, `cstate_skill_detail`.

## 5. Phases

Size: S is up to 2 days, M up to 4, L up to 7.

| # | Phase | Repos | Size | Done when |
| --- | --- | --- | --- | --- |
| 0 | Check the unknowns in section 7 | scratch only | S | Each item has a yes or no in this plan |
| 1 | One local index (4.3) | cstate-ios (`CStateUI`), cstate-macos | L | cState shows the same skills, agents and states as `npx skills list -g --json`, plus project and plugin skills |
| 2 | Catalogue search and detail (4.4, 4.8 audits) | CStateUI, cstate-macos | M | A search for "postgres" shows local, team and skills.sh results in one list, with audits |
| 3 | Helper, install, remove, check, update (4.2) | cstate-cli, cstate-macos | L | Install in cState, then `npx skills list -g` shows it tracked. Remove in the terminal, and cState drops it within a second |
| 4 | Team and server skills through the mirror (4.5) and origin columns (4.6) | cstate-macos, cstate-cloud | M | A team edit makes `npx skills check -g` report an update |
| 5 | iPhone and iPad search and Install on Mac (4.9) | cstate-ios, cstate-macos | M | A phone install appears in the Mac's `~/.agents/.skill-lock.json` |
| 6 | Staff picks as references, one cState skills repo, CLI search and MCP tools (4.6, 4.10) | cstate-cloud, cstate-ai-skills, cstate-cli | M | `GET skills/featured` returns catalogue ids. `cstate-cli/skills/` is gone |
| 7 | Upstream: follow #664 (`check --json`), #958 (`outdated --json`), #1443 (local-folder updates) and #2906 (`checkUpdates`, `updateSkills`). Our own PR adds only `--json` for `remove` and `update`: vercel-labs/skills#3220, open  vercel-labs/skills | S | The helper drops its text parsing |
| 8 | App Store build (4.7), privacy texts, website and docs | cstate-macos, cstate-ios, cstate-web | S | The App Store build writes nothing to the home folder. `skills.astro` describes only what ships |

Phases 1 and 2 can run at the same time after phase 0. Phase 3 needs phase 1. Phases 4 and 5 need phase 3. Phases 6 and 7 can run at any time.

### Progress, 2026-12-19

- **Phase 3, helper:** built. `cstate _skills-helper` (or `node lib/skills-helper.js`) takes one JSON request with `op` = version, agents, installed, search, add, remove, check or update. The direct Mac build bundles it in `Contents/Resources/cstate-skills` with the pinned packages. Check and update read the CLI text, so their states other than `updated` are approximate.
- **Phase 2, catalogue:** the Browse tab in the Mac Skills pane lists popular and trending skills (`/api/skills/all-time/0` and `/api/skills/trending/0`, no token, no documentation), filters them, shows makers (`/api/search?owner=`) and searches, shows audits and files, and installs through the helper. The App Store build and a Mac without Node 22.20 copy the command. The single merged list with local, team and server results waits for phase 1.
- **Phase 6, in part:** `cstate skills search` and the MCP tool `cstate_search_skills` ship in the CLI. `cstate-security` moved to `cstate-ai-skills`, and `cstate-cli/skills/` holds only a README that points there. Staff picks as references wait for the labels work in Cloud.
- **Phase 7:** comments of support on #664, #958 and #1443 posted 2026-12-19. A PR for `remove --json` and `update --json` is in preparation.
- **Not started:** phases 1, 4, 5 and 8.

Later, not in this plan: Spotlight items for installed skills, an App Intent "Find a skill", a Cloud search cache if per-IP limits hurt, and a cState Security scan of a skill before install.

## 6. Risks

- **Unofficial endpoints.** `/api/search`, `/tele/audit` and `/api/download` have no documentation and can change. One Swift client holds them. On failure, the public section says "skills.sh search is unavailable" and local search keeps working.
- **Upstream changes.** The agent table and folders change between releases. cState pins one `skills` version, reads the table at run time and bumps the pin on purpose, with the phase 3 check.
- **Node.** The direct build needs Node 22.20 or later for writes. Without it, the app copies commands.
- **Other managers.** About 230 skills on this Mac belong to another tool. A wrong remove would break it. Section 4.8 limits removes.
- **Rate limits.** Unknown per-IP limit on search. Debounce, cache and a back-off on HTTP 429.
- **Privacy.** Search queries leave the Mac. Telemetry stays off unless the person turns it on.

## 7. Coordination

On 2026-12-19 another session adds labels to skills and prompts in `CStateUI` (`CSSkills.swift`, `CSMacSkills.swift`, `CSPhoneSkills.swift`, `CSCloud.swift`) and staff-pick cards in Cloud. New skill code goes into new files first. The Skills pane is changed after that work is committed.

## 8. Check in phase 0

1. `skills add <local folder>` records a source that `skills check` and `skills update` can read again later, including a path with a space (`Application Support`). **No:** see 4.5.
2. `/api/download/{owner}/{repo}/{slug}` returns files for any public GitHub repository, not only the fast-path owners.
3. The per-IP limit of `/api/search` at one request per 250 ms of typing.
4. `skills update <name> -g -y` updates one skill without prompts, and its exit codes.
5. What the undocumented `add --metadata <json>` writes, and whether it can carry the cState origin.
6. The Node versions on a clean Mac with Homebrew, nvm, fnm, Volta and mise, and how the login-shell lookup finds each.
