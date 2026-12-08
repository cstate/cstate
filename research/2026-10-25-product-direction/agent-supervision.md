# AI coding-agent supervision: competitor research

Research date: **25 October 2026**. Owner: agent-supervision research lane. This is a source-backed desk investigation, not an installation or paired-device test. Prices below are publicly listed US prices unless specified. Provider subscriptions, API usage, tax, and managed compute are separate unless a source explicitly includes them. Nothing was purchased or published.

**Product boundary from the user:** cState's repository and free product remain a static public status-page publisher. Any paid monitoring application, collector, relay, account service, or notification backend belongs to a separately identified product. Its optional cState integration is publication of selected information, not conversion of the static theme into a monitoring platform. Uncascade's backing should not require customers to learn a suite of named modules. Naming is handled in the parent strategy report.

## What changes the product decision

1. **Phone access to coding agents is already a crowded, often free capability.** Claude and Codex both have their own mobile control surfaces. Happy, Happier, HAPI, Vicoa, and other clients compete across providers. A paid application needs a narrower advantage than “see and approve agents from your phone.” [Claude Remote Control](https://code.claude.com/docs/en/remote-control), [Codex mobile](https://learn.chatgpt.com/docs/mobile), [Happy](https://happy.engineering/mobile-app/).
2. **A unified attention inbox is also existing competitive territory.** Happier explicitly documents one inbox for permission requests, questions, and unread sessions across agents and machines. Its stated core price is free. This directly challenges the proposed “one place for everything needing you” differentiator when “everything” only means coding-agent sessions. [Happier](https://happier.dev/), [notification routing](https://docs.happier.dev/extras/notifications-routing).
3. **Combining hardware with agent monitoring is not wholly new.** Awake Qubit is especially close to the Sleep Switch direction: a shipping Mac/iPhone keep-awake companion with hardware alerts. CC Monitoring sells an iPhone companion for $0.99 and documents Claude process status plus CPU/RAM and completion alerts. wattop combines Claude/Codex session information with Mac power, thermals, fans, and per-process load, but its documented product is a local terminal monitor. These establish partial substitutes, not proof that the user's whole workflow is solved. [Awake Qubit](https://apps.apple.com/us/app/awake-qubit-agent-monitor/id6782208125), [CC Monitoring listing](https://apps.apple.com/us/app/cc-monitoring/id6753342838), [CC support](https://wwwery-good-apps.de/support-cc-monitorin/), [wattop](https://wattop.app/docs/).
4. **There are paid offers around $10–12/month, but published prices do not establish demand.** Vicoa lists $12/month for unlimited machines and automations above a free single-machine plan. Drover advertises $9.99/month, but its homepage still describes the iPhone application as coming to the App Store. No revenue, retention, or paid-conversion evidence was found for either. [Vicoa pricing](https://vicoa.ai/pricing), [Drover terms](https://drover.ertyurk.com/terms/), [Drover launch stage](https://drover.ertyurk.com/).
5. **Privacy alone is insufficient positioning.** Happy and Happier document content encryption before relay storage; HAPI offers a user-operated history hub and encrypted transport. A new service must say precisely what additional data it collects and what practical convenience it buys. [Happy mobile](https://happy.engineering/mobile/), [HAPI architecture](https://hapi.run/docs/guide/why-hapi).
6. **The remaining candidate is an unvalidated combination:** hardware conditions, trustworthy agent lifecycle events, and infrastructure/application incidents in one small-operator workflow. The reviewed agent products did not establish a complete Mac battery/thermals + Linux resource alerting + Sentry context + public static publishing workflow. That is a bounded finding from these sources, not a claim that no competitor can do it or that users will pay for it.

## Closest competitors and substitutes

“Documented” means supported by the product owner's current materials; it does not imply independently tested behavior.

| Product | Documented job | Cost and distribution | Consequence for cState/Sleep Switch |
|---|---|---|---|
| Claude Code Remote Control | Local Claude sessions on phone/web, permissions and completion/input push | Included with eligible Claude subscriptions; official mobile client | Strong default for Claude-only users; no separate monitoring client required. [Docs](https://code.claude.com/docs/en/remote-control) |
| Codex mobile | Connected computers/cloud tasks, progress, approvals, diffs, results, multiple hosts | Official ChatGPT mobile surface; availability depends on rollout/workspace | Strong default for users already working primarily in Codex. [Docs](https://learn.chatgpt.com/docs/mobile) |
| Happy | Desktop orchestration plus encrypted iOS/Android sessions and remote machines | Free MIT core; optional paid voice. App Store verified | Broad free replacement for a paid phone-only agent product. [Mobile](https://happy.engineering/mobile-app/), [voice](https://happy.engineering/voice/) |
| Happier | Multi-agent/multi-machine inbox, mobile control, existing-session discovery | Free MIT clients and relay; App Store verified | Explicitly occupies cross-provider attention and observation. Some direct-session behavior is experimental. [Site](https://happier.dev/), [direct sessions](https://docs.happier.dev/sessions/continuing-a-session) |
| HAPI | Self-hosted hub, native/PWA/Telegram control and notifications | Free AGPL; CLI binaries available. Native source/build paths documented; App Store distribution not established here | Strong technical-user alternative; operating a hub remains work. [FAQ](https://hapi.run/docs/guide/faq), [native apps](https://hapi.run/docs/guide/native-apps) |
| Vicoa | Cross-device multi-agent IDE, notifications, approvals, tasks, automations | Free one machine/10 automations; $12 monthly or $108 annually Pro; App Store verified | A real hosted offer at the proposed general price level, with a substantial free baseline. [Pricing](https://vicoa.ai/pricing), [listing](https://apps.apple.com/us/app/vicoa-claude-code-codex-ide/id6751626168) |
| Awake Qubit | Mac keep-awake, remote control, phone health alerts | Free core; $1.99 monthly / $19.99 annually / $49.99 lifetime Pro | Direct Sleep Switch/phone substitute; app presence is not job completion. [Listing](https://apps.apple.com/us/app/awake-qubit-agent-monitor/id6782208125) |
| CC Monitoring | Passive Claude-process discovery, Mac CPU/RAM, iPhone completion alerts | $0.99 one-time iPhone listing; Mac companion required | Direct low-price comparison for a coarse Mac-and-agent companion. [Listing](https://apps.apple.com/us/app/cc-monitoring/id6753342838), [support](https://wwwery-good-apps.de/support-cc-monitorin/) |
| wattop | Local Claude/Codex sessions alongside Mac power/thermal/process data | MIT, Apple Silicon macOS terminal binary | Challenges novelty of hardware + agents, with material accuracy/platform limits. [Overview](https://wattop.app/docs/), [limitations](https://wattop.app/docs/limitations/) |
| Omnara | Legacy remote agent client; current product is durable managed agents | Remote product claims free unlimited sessions; current platform $0 plus optional managed resources | Platform/provider convergence is a significant durability threat to generic agent-control products. [Remote](https://remote.omnara.com/), [current pricing](https://www.omnara.com/pricing/) |
| Drover | iPhone inbox and terminal for agents on Mac/Linux; relay | Listed $9.99 monthly / $79.99 annually Pro; iPhone launch still announced | Relevant positioning/pricing reference, not a verified shipping iPhone substitute. [Site](https://drover.ertyurk.com/), [terms](https://drover.ertyurk.com/terms/) |
| Conductor | Parallel agents, code review, managed cloud, experimental Mac-to-iPhone control | Free local Mac tier; $50/month Pro lists mobile/cloud/API; shipping iOS app | A broader paid workspace competitor now includes keep-awake and remote work. Verify local-remote plan entitlement rather than assuming every phone path requires Pro. [Pricing](https://www.conductor.build/pricing), [remote docs](https://www.conductor.build/docs/reference/remote-control) |
| Agent Deck | Local multi-agent TUI/web view, phone conductor, external-event watchers | MIT; operator installs and configures services/bots | Strong DIY substitute for agent attention plus outside events. [Repository](https://github.com/asheshgoplani/agent-deck) |
| VibeTunnel | Browser terminal access to Mac/Linux, including arbitrary jobs | MIT; Mac app and npm server; native iOS marked work in progress | Generic remote-terminal baseline already covers much of “check a long-running job.” [Repository](https://github.com/amantus-ai/vibetunnel) |

## Deepest substitutes

### 1. Official provider mobile clients: the default to beat

Claude Remote Control keeps execution and filesystem access on the user's machine, supports Pro/Max/Team/Enterprise, and offers mobile push for requested decisions and long-running completion. Concurrent server-mode sessions exist; the older blanket claim that only one session can be controlled is obsolete. Transcripts are stored on Anthropic servers while connected. API-key/gateway configurations have restrictions. The local process and machine must remain available. [Current official requirements, notification behavior, and limitations](https://code.claude.com/docs/en/remote-control).

Codex's current mobile documentation covers cloud or connected Mac/Windows tasks, device pairing, progress, requested-action approval, and result/diff review. It explicitly shows work across hosts. The provider already owns task identity, approvals, and authoritative context, making it a particularly strong substitute for its own users. Its documentation qualifies availability by rollout and workspace settings; a third party should not promise a universal entitlement based only on a launch announcement. [Codex mobile](https://learn.chatgpt.com/docs/mobile). The developer guide also describes remote host/workspace selection and steering/review workflows. [Remote engineering guide](https://developers.openai.com/blog/mastering-codex-remote-for-engineering).

**Implication:** a paid product cannot rely on either provider permanently lacking mobile, approvals, multi-host visibility, or rich results. Cross-provider operation remains a distinction, but it already has specialized competitors.

### 2. Happy: a powerful free core, with voice funding

Happy's current desktop route starts its own runtime, finds existing provider sign-ins, and offers phone pairing during onboarding. Its original terminal wrapper remains available in maintenance mode. Treat these as two product paths, rather than describing the whole current product as merely a wrapper. [Quickstart](https://happy.engineering/quick-start/), [repository layout](https://github.com/slopus/happy).

The phone can answer permission requests, send instructions, inspect files/diffs, and start sessions. Sync content is encrypted between devices; the relay still sees machine/session existence and activity timing. That is more specific than “no data leaves your machine.” [Mobile access](https://happy.engineering/mobile/).

The free monitoring/control core is distinct from the US App Store's optional $19.99 monthly “Plus Plus” purchase. Happy says voice receives 20 free minutes per 30 days and five hours on subscription; users can also bring an ElevenLabs agent. Voice sends decrypted session context and audio to ElevenLabs, so it changes the data path. [App Store](https://apps.apple.com/us/app/happy-codex-claude-code-app/id6748571505), [voice limits and data flow](https://happy.engineering/voice/).

Apple's public lookup API returned iOS version 1.8.0, updated 7 October 2026, free download, 1,041 US ratings and approximately 4.87/5 on the research date. Ratings indicate engagement, not paid customers. [Apple metadata](https://itunes.apple.com/lookup?id=6748571505&country=us).

### 3. Happier: unified inbox and existing sessions already exist

Happier is a separate MIT project with a free hosted-relay path and optional self-hosting. Its account setup includes a client-created key/account, a local CLI/background service, relay selection, machine registration, and provider authentication. Vendor documentation estimates about ten minutes; this was not timed independently. [Setup](https://docs.happier.dev/getting-started), [download distribution](https://happier.dev/download/).

It documents permission/answer/completion notifications, server-aware routing, and a shared attention inbox. Some notification preview options are development-build-only, so screenshots of the latest branch should not be treated as universal stable behavior. [Notifications](https://docs.happier.dev/extras/notifications-setup), [routing](https://docs.happier.dev/extras/notifications-routing).

Crucially, its Direct sessions can browse/follow existing Claude, Codex, and OpenCode sessions without first importing their history. These sessions need the host online, have observation/control distinctions, and are explicitly experimental. “Keep your original harness and only observe it” is therefore not untouched territory. [Continuing sessions](https://docs.happier.dev/sessions/continuing-a-session). The project warns that repository `dev` can precede stable by weeks. [Release channels](https://docs.happier.dev/releases).

Apple metadata returned free version 0.2.19, updated 23 October 2026, with 15 US ratings. This establishes actual distribution but a much smaller rating sample than Happy. [Apple metadata](https://itunes.apple.com/lookup?id=6758554297&country=us), [App Store](https://apps.apple.com/us/app/happier-remote-claude-codex/id6758554297).

### 4. HAPI: user-owned hub, with real operational responsibility

HAPI's documented path is install CLI, start `hapi hub --relay`, launch an agent through HAPI, and pair a client. Hub history remains on infrastructure the user operates; the optional relay transports encrypted traffic. This is a different custody model from encrypted conversation storage on a shared account relay. [Quickstart](https://hapi.run/docs/guide/quick-start), [architecture](https://hapi.run/docs/guide/why-hapi).

Its notifications cover input, permissions, failure and completion through native push, Web Push, Telegram and other channels. Official native push uses an encrypted relay without requiring the user to configure Firebase/APNs. Self-built native applications have provider/signing requirements. [Notifications](https://hapi.run/docs/guide/notifications).

The native guide provides Xcode/signing and Android build instructions; it did not establish a public iOS Store listing in this investigation. The repository release API returned v0.30.7 dated 15 September 2026, with Mac/Linux/Windows CLI archives. HAPI's free price should therefore be compared against actual setup and maintenance, not assumed to mean a managed turnkey service. [Native clients](https://hapi.run/docs/guide/native-apps), [persistent deployment](https://hapi.run/docs/guide/deployment), [release](https://github.com/tiann/hapi/releases/tag/v0.30.7).

### 5. CC Monitoring: close to the coarse companion use case

CC Monitoring's support page describes automatic discovery of Claude processes, multiple Macs per phone, CPU/RAM/status/timestamp sync through Firebase, and FCM alerts for completion/nonresponse. It says prompts, code and results are not collected; transport encryption is documented, but that does not establish application-layer E2EE. No new account is required according to the vendor. [CC support](https://wwwery-good-apps.de/support-cc-monitorin/).

This is a weaker semantic model than an agent's own approval/completion protocol: the App Store's “progress bar” is visual CPU use. The support introduction mentions token spend, but its future-feature FAQ still lists usage/cost insights as upcoming. The support page's iOS requirement also differs from the current Store metadata. These are reasons to test rather than fill the uncertainty with confident feature checkmarks. [Listing](https://apps.apple.com/us/app/cc-monitoring/id6753342838).

Apple metadata returned version 1.0 released 7 October 2025, US $0.99, iOS 18.5+, and zero US ratings. There is a shipping purchase path, but no review/revenue evidence sufficient to call it commercially successful. [Apple metadata](https://itunes.apple.com/lookup?id=6753342838&country=us).

### 6. wattop: hardware and agents together, with explicit limits

wattop's local terminal dashboard shows Claude/Codex session and subagent activity beside Apple Silicon power, temperature, fans, memory and per-process load. It requires macOS 14+ on Apple Silicon, not Linux/Intel. Its JSON stream offers integration potential, but the documented native surface is a terminal dashboard, not a hosted iPhone service. [Overview](https://wattop.app/docs/).

It reads agent transcripts and process details locally, with its documented network request limited to a pricing-table refresh. JSON exports can contain working directories and command arguments. [Privacy](https://wattop.app/docs/privacy/).

The limitations page is unusually useful evidence: Codex lifecycle/PID binding and subagent status are inferred; sensor support varies; cost estimates ignore subscriptions; some metrics have known reliability limits. These are real difficulties in combining passively observed agent activity with machine telemetry, not proof that an all-green dashboard is trustworthy. [Known limitations](https://wattop.app/docs/limitations/). The release API returned v0.3.1, published 28 September 2026. [Release](https://github.com/jasonm4130/wattop/releases/tag/v0.3.1).

## Additional economic and platform threats

**Awake Qubit directly overlaps the proposed Sleep Switch expansion.** It provides phone start/extend/stop/lock, watched apps, battery/heat/disk/sleep alerts and private iCloud sync. Pro unlocks remote control and richer alert details; basic keep-awake and safety alerts are free. It explicitly cannot detect work completion inside a running app, wake a sleeping Mac, or manage multiple Macs. Its privacy claim is user-owned CloudKit with extra encryption for sensitive fields; the separate privacy page returned HTTP 403, so its detailed policy was not inspected. [App Store](https://apps.apple.com/us/app/awake-qubit-agent-monitor/id6782208125). Apple metadata confirms version 1.3 updated 27 September 2026, one US rating, and free download with purchases. This is shipping distribution, not evidence of sustained paid demand. [Apple metadata](https://itunes.apple.com/lookup?id=6782208125&country=us).

**Vicoa is the clearest nearby listed subscription.** It documents mobile/web control, many agent adapters and a free one-machine tier; paid multi-machine/automation expansion costs $12 monthly or $108 annually. Self-hosting is available under AGPL. Its privacy policy explicitly includes stored conversations, account information and service analytics; do not infer E2EE from the phrase “secure sync.” [Pricing](https://vicoa.ai/pricing), [privacy](https://vicoa.ai/privacy), [open-source release notes](https://vicoa.ai/updates). The iOS listing was current at version 1.7.15, updated 12 October 2026, with 27 US ratings. [Apple metadata](https://itunes.apple.com/lookup?id=6751626168&country=us).

**Omnara demonstrates how quickly the category is moving.** Its founder's 21 October 2026 HN launch describes the earlier phone-remote product and explains the new cloud-resident durable-agent model. This is an actual founder explanation of product direction, not proof that phone monitoring cannot sustain a business. The current platform has a $0 platform fee; optional machines are billed by runtime/retention and optional models by usage. [Founder launch](https://news.ycombinator.com/item?id=50183892), [pricing](https://www.omnara.com/pricing/). Its separate remote site still advertises free unlimited Claude/Codex sessions and optional cloud continuation. [Legacy remote product](https://remote.omnara.com/). Old comparison pages quoting a $20 Omnara Pro plan are not suitable current pricing evidence.

**Drover is an announced pricing comparator.** Its terms list $3.99/week, $9.99/month or $79.99/year for extra hosts, push and Live Activity; free use covers one host. However, the homepage still says the iPhone app is coming to the App Store and labels many assets as design previews. Distinguish its available Mac/Linux companions from its announced iPhone proposition. [Terms](https://drover.ertyurk.com/terms/), [launch page](https://drover.ertyurk.com/).

**Conductor has already moved into mobile.** Its 2 October changelog announced iOS cloud workspaces; the 23 October release details experimental local Mac control and keeping a plugged-in Mac awake while the phone is connected. This supersedes older “mobile coming soon” snippets. [Dated release notes](https://www.conductor.build/changelog). Local pairing requires the same account, a QR scan and an awake, online Mac running Conductor. Its relay traffic is documented as E2EE; cloud workspace history has different custody and is stored on Conductor's servers. [Remote setup/privacy](https://www.conductor.build/docs/reference/remote-control), [cloud pricing/privacy FAQ](https://www.conductor.build/pricing). Apple metadata confirms free iOS version 1.1.1 updated 24 October 2026, requiring iOS 26, with 11 US ratings. Free download does not establish plan entitlement. [Metadata](https://itunes.apple.com/lookup?id=6791228564&country=us).

**Agent Deck is a capable DIY attention system.** The `asheshgoplani/agent-deck` project is distinct from other products using that name. It runs on Mac/Linux/WSL, manages agent sessions, and adds a persistent conductor that can escalate through Telegram, Slack, Discord or Mattermost. Setup involves the CLI, a running conductor, and bot/channel configuration. [Owner repository](https://github.com/asheshgoplani/agent-deck). Its watcher guide documents incoming generic HTTP, GitHub, ntfy and Slack adapters; events trigger the conductor, which decides what to do. An external-event/agent combination therefore already exists, albeit with operational setup. [Watcher guide](https://github.com/asheshgoplani/agent-deck/blob/main/docs/WATCHER-SETUP.md). Usage telemetry is explicitly opt-in and off by default; chat-platform/model data paths still depend on the integrations chosen. [Telemetry policy](https://github.com/asheshgoplani/agent-deck/blob/main/TELEMETRY.md).

**Cost dashboards are a commodity adjacency.** CodexBar exposes provider quotas in a menu bar; ccusage reads retained local logs across agents to report usage/cost. This does not itself establish user-attention state, remote machine health or reliable incident escalation. “All your token totals” is weak stand-alone differentiation. [CodexBar source](https://github.com/steipete/CodexBar), [ccusage Codex data source](https://github.com/ccusage/ccusage/blob/main/docs/guide/codex/index.md).

**LLM observability is related but different.** Langfuse traces Claude Code through hooks/plugins, collecting conversation/tool/timing data for debugging and evaluation. It genuinely covers coding agents, so it should not be dismissed as unrelated. Its documented primary job is detailed trace/evaluation analysis rather than a phone-first machine-and-job attention queue. [Official Claude integration](https://langfuse.com/integrations/developer-tools/claude-code), [plugin source](https://github.com/langfuse/claude-observability-plugin).

## Direct user evidence: useful, anecdotal, and dated

These examples establish kinds of friction. They do not establish prevalence, market size, willingness to pay at a particular price, or that an old bug remains in the latest release.

| Date / source | Observation | What it supports | What it does not establish |
|---|---|---|---|
| 27 February 2026, Happy US App Store review | A reviewer found setup too complicated for their needs. | Simplicity has concrete value even for a nominally simple free product. | Current setup failure rate or paid demand. [Apple review feed](https://itunes.apple.com/us/rss/customerreviews/id=6748571505/sortBy=mostRecent/json) |
| 12 May 2026, Happy review | A user valued the capability but reported navigation breakage and slow long-chat recovery. | Reliability and continuity can matter more than extra features. | Present defect status. [Review feed](https://itunes.apple.com/us/rss/customerreviews/id=6748571505/sortBy=mostRecent/json) |
| 12 May 2026, Happy issue #1259 | User wanted only input/completion alerts, not every new message. Issue closed 15 May. | Alert selectivity is a direct user need. | That Happy still has this issue. [Issue](https://github.com/slopus/happy/issues/1259) |
| 19 May 2026, Happy issue #1308 | Report described missed mobile updates and incorrect push suppression after backgrounding. API still showed open on research date. | Background delivery and presence handling are central to the product promise. | That the latest code reproduces the report. [Issue](https://github.com/slopus/happy/issues/1308) |
| 19 September 2026, Happy issue #1817 | User reported an awake Mac with a shut lid could not reconnect until physically opened. Still open on research date. | Keep-awake and actual remote availability can diverge. | That the current version reproduces it or every Mac can run with its lid shut. [Issue](https://github.com/slopus/happy/issues/1817) |
| 20 September 2026, Happy issue #1823 | Reporter traced absent Claude tool results to schema/mapper behavior. Still open. | A visible session may lose useful result context during normalization. | Independent confirmation or a current-version defect verdict. [Issue](https://github.com/slopus/happy/issues/1823) |
| 24 September 2026, Happy issue #1841 | Reporter measured roughly 20% idle CPU from repeated transcript scans. A proposed fix opened 23 October remained unmerged on the research date. | An observation layer can itself hurt machine health; low-overhead operation matters. | A general performance benchmark. [Issue](https://github.com/slopus/happy/issues/1841), [proposed fix](https://github.com/slopus/happy/pull/1915) |
| 5 October 2026, Conductor US App Store review | Reviewer liked the initial app and requested a job-done notification. | Completion alerts matter independently of the ability to open a remote workspace. | The latest app's notification coverage or willingness to buy. [Listing review](https://apps.apple.com/us/app/conductor-build/id6791228564) |
| 21 April 2026, r/ClaudeCode | User had tried several remotes, wanted existing subscription use and work surviving a closed laptop. Other participants were satisfied with official Remote Control or SSH/tmux. | Both the pain and strong existing substitutes are visible. | General dissatisfaction, or subscription willingness. [Discussion](https://www.reddit.com/r/ClaudeCode/comments/1srwmpj/what_tool_do_you_use_to_vibe_code_from_your_phone/) |
| 28 June 2025, r/ClaudeAI | One commenter said they would pay if a VM were included; author cited mobile editing/SSH friction. | A concrete, conditional willingness-to-pay statement tied to managed compute. | A purchase, retention, or willingness to pay for monitoring alone. [Discussion](https://www.reddit.com/r/ClaudeAI/comments/1lmrl7q/heres_my_claude_code_mobile_setup/) |
| 22 October 2026, Omnara HN comments | Readers asked what the actual product was, how it differed, and whether it could be bought. Another described an already-working GitHub-issue workflow. | Packaging confusion and “existing workflow is sufficient” are real objections. | Conversion or broad demand. [Discussion](https://news.ycombinator.com/item?id=50183892) |

The Happy and Vicoa Apple review feeds also contain positive accounts of working away from a desk. Negative examples were not the only sentiment encountered. The sample was not random, and reviews may reflect older application versions.

## Meaningful job state is a narrower problem than activity

Providers expose better information than CPU or process presence. Codex app-server distinguishes a completed, failed, or interrupted turn and publishes a waiting-for-approval runtime flag. The notification named `turn/completed` can carry a failure or interruption; the event name alone is not a success verdict. [App-server lifecycle](https://learn.chatgpt.com/docs/app-server).

Claude's hooks likewise distinguish API-error stops, permission requests, idle prompts, task completion and subagent activity. Some notification events are deliberately delayed or depend on user activity; an idle prompt is not an immediate completion signal. These mechanisms allow targeted integrations without assuming every existing terminal session has a universal live monitoring interface. [Hook reference](https://code.claude.com/docs/en/hooks).

ACP is also standardizing client-agent communication, including tool progress and permission requests. It lowers some integration burden for participating agents; its own introduction still qualifies full remote support as work in progress. It should not be presented as passive discovery of every arbitrary process already running on a machine. [ACP introduction](https://agentclientprotocol.com/get-started/introduction), [architecture](https://agentclientprotocol.com/get-started/architecture), [tool calls](https://agentclientprotocol.com/protocol/v1/tool-calls).

The distinctions matter commercially:

| Signal | Defensible interpretation | Unsupported leap |
|---|---|---|
| An app/process is present | The process exists | The user's job is progressing or finished |
| New transcript text | An observed session produced data | The work is useful or a deployment succeeded |
| Agent turn completed | The harness finished that turn, subject to its status | The requested business outcome was achieved |
| Permission/answer requested | A specific decision is blocking supported work | Every other agent is also blocked |
| Provider usage limit | That connected account reports limited capacity | The user's entire machine or service is unavailable |

Happier already provides outgoing ready/permission/user-action webhooks to a chosen HTTP endpoint. Message previews can be withheld. This creates an integration option for a separate attention service; it also means “we have webhooks” is not a sufficient differentiator. [Notification channels](https://docs.happier.dev/extras/notifications-setup).

**Confirmed limits versus unknown integrations:** Awake Qubit explicitly limits itself to one Mac and app presence; wattop explicitly limits its native host coverage and discloses inferred state. Those are confirmed scope boundaries. Whether Happy, Happier, HAPI or Vicoa can be configured to join Sentry, Ploi, resource alerts, GitHub and public status publishing into this user's exact workflow remains untested. Their extensibility makes an absolute absence claim especially weak. A future comparison should measure end-to-end setup and daily checking effort, rather than infer an unmet market from omitted homepage feature names.

## What remains uncertain, and how to test it

### Candidate distinction worth testing

An individual running both development work and a few real services may value an *observational* phone view that combines:

- machine battery/power/thermal/resource conditions;
- explicit agent states such as needs-input, failed, completed, or provider-limited;
- service/application signals such as persistent disk pressure and Sentry errors;
- a short path to the authoritative original tool;
- optional publication to a cState page hosted elsewhere, including FTP.

The reviewed products already cover most individual pieces, and several cover multiple pieces. The question is whether their combination removes enough setup, checking, and notification noise for one identifiable buyer. No source reviewed proves that yet. This is a proposed testable job, not an implementation recommendation or a proven market gap.

### Claims a new product should not make from weak signals

- A hot/high-CPU machine is not automatically a broken machine or a stalled agent.
- Recent transcript activity is not proof of useful progress.
- An agent finishing a response is not proof that tests passed or deployment succeeded.
- API-equivalent token cost is not necessarily the user's subscription invoice.
- A cached last-known state is not current reachability.

The distinctions above are grounded in the explicit observational limits disclosed by wattop and the more authoritative event/approval models documented by provider clients and remote harnesses. They are product-trust questions, not a request to add speculative robustness machinery.

### Short falsification protocol before building a new platform

1. Try the existing official phone client for the user's dominant harness and Happy or Happier for a second harness. Measure setup, missed/irrelevant alerts, and number of return-to-desk checks for a week. This is proposed future validation; it was not performed here.
2. Pair the existing Sleep Switch companion and compare its actual machine-state utility with Awake Qubit and the low-price CC Monitoring proposition. Test battery/thermal cases separately from job-state cases.
3. Add one real server and one application-error source to the same daily attention workflow using existing tools. Record where cross-tool reconstruction genuinely costs time.
4. Ask a small number of similarly situated users to demonstrate their current workflow and the last time it failed. Ask what they already pay for and what they would stop paying for. Avoid asking whether a long hypothetical feature list sounds useful.
5. Offer a narrowly scoped paid pilot only after the above shows repeated unmet work. A free competitor's feature count is not a reason to race it; it is a reason to verify the remaining job.

## Evidence boundary and provenance

Primary materials consulted include current official documentation, owner repositories and release APIs, App Store listings and Apple's public metadata/review APIs. Source access and metadata snapshots occurred on 25 October 2026. Raw read-only snapshots for this lane are in `/tmp/cstate-agent-competitors-20261025/`; they contain public product/issue/review data, not user credentials. They are temporary evidence, not a durable product dependency.

No live app pairing, background push test, phone notification delivery test, cloud migration, paid checkout, trial account, or production integration was performed. Self-reported privacy and performance statements remain vendor claims. No revenue, retention, or market-size claim should be inferred from listed prices, GitHub stars, or ratings.
