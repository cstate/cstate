# cState, Sleep Switch and the paid product: competitor analysis

Research date: 25 October 2026. Final synthesis; at least sixty minutes of research completed excluding the interruption. See [timing and verification](documentation.md).

The user wants to preserve free static cState, simplify the commercial offer, and explore a useful hosted product for remote Mac hardware, servers, coding agents and iPhone alerts. The follow-up explicitly reserves `cstate/cstate` for the public/private page generator, allows the cState brand to extend, and keeps Uncascade as the quiet backing company. All three audiences below enterprise are considered: personal Mac owners, solo technical operators, and small businesses already using status pages. FTP means publishing generated cState output to an existing host.

## Decision in brief

People demonstrably pay for narrow monitoring and status communication. The evidence does not yet establish demand for the proposed combined subscription. Several close competitors already cover the suggested hardware/phone/privacy/agent features, including combinations that sounded distinctive in the initial discussion.

Preserve cState as independently useful static software. Treat managed cState publishing and private machine/work supervision as separate buying jobs while testing them. Reuse Sleep Switch where it actually saves work, but do not turn a code-reuse opportunity into a reason to launch a platform. A new name and a completed Kit catalogue cannot substitute for a useful repeated outcome.

For the founder's personal need, the next useful step is a bounded comparison using the existing stack and one close Mac/phone alternative. Repairing an advertised download is necessary before judging Sleep Switch adoption; completing every planned companion feature is not a prerequisite to deciding the business. A broader paid service is justified if people value the finished workflow, its easier setup or its continuing maintenance enough to keep paying. This is a recommendation about evidence and sequencing, not a conclusion that a crowded market cannot support another good product.

## The assumptions the research changed

### There are buyers for a boring service

Instatus's own open dashboard reports $50,105 MRR and 1,354 paying customers; it says “Updated August 25” without a year. Treat this as an unaudited company disclosure, not a current financial audit or a forecast for cState. Its current public pricing includes free Starter, $20/month Pro ($15/month equivalent with annual billing), Business and Enterprise. It is not exclusively an enterprise competitor. [Open figures](https://instatus.com/open), [pricing](https://instatus.com/pricing), [settled public UI observations](workflow-observations.md).

Healthchecks is an even more relevant model for a small independent business: its about page, explicitly updated 2 October 2026, reports 1,236 paying accounts, $26,000 MRR and a sustainable profitable one-person company. Its job remains monitoring missed check-ins. In a dated 2024 account, the founder deliberately declines enterprise procurement work and expansion into uptime/status/APM. In February 2026 he explains that check limits, rather than team-size limits, drive upgrades, and removes the latter to reduce complexity. These are first-party reports, not a general causal law. [Current disclosure](https://healthchecks.io/about/), [dated scope choice](https://blog.healthchecks.io/2024/07/running-one-man-saas-9-years-in/), [upgrade evidence](https://blog.healthchecks.io/2026/02/unlimited-team-sizes-for-all/).

**Implication:** boring can be valuable when someone accepts a continuing responsibility. Adding adjacent categories is optional. Small businesses can have a real budget without being enterprise; consumer utility expectations are a different price anchor.

### Much of the desired workflow already exists

The sustained-resource part of the user's example is documented in Ploi: CPU/RAM/disk limits, “Only notify when sustained for” 10–60 minutes, recovery notifications and Mobile App/Pushover channels. Monitoring must be installed and channels attached; the user's actual plan/settings were not inspected. This does not establish a combined interpretation of Sentry errors, machine conditions and agent work. Ploi also documents once-only delivery without retries. Existing capabilities and limitations both matter. [Notification path](https://ploi.io/documentation/notifications/how-do-notifications-work).

Mac + VPS hardware on iPhone is also not an empty category. Cores' public screenshots depict a PC, Mac Mini and Hetzner VPS together. System Stats already extends a free local Mac utility into hosted cross-platform monitoring. Happy/Happier and first-party provider clients already deliver remote agent decisions; Happier explicitly markets a unified attention inbox. These establish strong substitutes for component jobs and partial combinations, not one tested replacement for the entire proposed workflow. [Cores](https://www.coresmonitor.com/), [System Stats](https://www.system-stats.com/), [Happier](https://happier.dev/).

Ploi and Sentry also supply official MCP connections for production investigation inside existing assistants. Ploi advertises this on Pro and up; Sentry exposes issues and analysis and now documents alert/metric-monitor management. On-demand investigation is different from proactively deciding when to interrupt someone, but an additional AI dashboard cannot claim exclusive access to that context. No account connection was made. [Ploi](https://ploi.io/features/mcp), [Sentry](https://mcp.sentry.dev/), [dated Sentry update](https://sentry.io/changelog/sentry-mcp-2026-09-15-to-2026-09-30/).

## Closest competitors and price anchors

Prices observed on the research date; retain displayed currencies. Annual equivalents require an annual commitment. Personal licenses, commercial restrictions and free self-hosting are not interchangeable. No purchase or runtime installation was performed.

| Competitor | Job covered | Advertised price / limit | Boundary that matters |
|---|---|---|---|
| [Cores](https://www.coresmonitor.com/) | Remote hardware on web/iPhone across Mac/Linux/Windows | $9.99 once for personal use/up to 5 devices; business/personal Advanced $2.99/device/month | Mac download is Apple Silicon; full unattended Mac/Linux push/action parity unverified. Web viewer offers code pairing before login; synchronization is separate. |
| [System Stats](https://www.system-stats.com/pricing) | Hosted machines, containers, endpoints and sustained alerts, fed by Stats/statsd | Free 5 machines without alerts; Pro €7/month or €60/year, 25 machines/3 members | Especially close business-model analogue; native iPhone app not established in reviewed sources. |
| [Beszel + phone client](https://beszel.dev/guide/third-party-integrations/mobile-apps) | Self-hosted machine history, battery/temperature and alerts with native phone views | Core free; one linked iOS client free | Hub/reachability plus phone notification webhook/relay need setup. Separate clients have different capabilities and prices. |
| [HetrixTools](https://hetrixtools.com/pricing/uptime-monitor/) | Hosted machine/service/uptime monitoring and status pages | Free 15 uptime monitors with attached agents; paid $9.95/month or $99.95/year | macOS supported; free plan already has partial white label/custom domains. Native agent-work context not established. |
| [Netdata](https://www.netdata.cloud/pricing/) | Rich machine/app metrics with central access, alerts and an official iPhone client | Commercial Business $6/node/month or $4.50/node/month annual | Free personal Cloud allowances must not be substituted for commercial use; exact mobile feature/delivery parity was not tested. |
| [Ploi](https://ploi.io/pricing) | Server management, persistent resource alerts and phone access | Existing-plan-dependent; Pro listed €13/$16 monthly with server monitoring | Already in the user's stack; a new app normally adds spending rather than replacing server management. |
| [Temperatura](https://www.psaico.it/temperatura/en/) | Mac thermal state/heat alerts on iPhone via private iCloud | Free listing | Apple Silicon/same Apple Account, awake Mac and roughly minute-scale remote updates; narrow job. |
| [Usage](https://usage.pro/) | Mac hardware/sensors with iCloud phone sync | Free plus annual/lifetime IAP offers; storefront/current offer varies | Sensor helper and sync setup; emergency delivery was not verified. |
| [Awake Qubit](https://apps.apple.com/us/app/awake-qubit-agent-monitor/id6782208125) | Mac keep-awake, remote phone control, battery/heat/disk/sleep alerts | Free core; Pro $1.99/month or $49.99 lifetime in reviewed listing | Closely overlaps Sleep Switch; one Mac/app-presence scope, not semantic completion detection. |
| [CC Monitoring](https://apps.apple.com/us/app/cc-monitoring/id6753342838) | Coarse Claude activity plus Mac CPU/RAM on iPhone | US$0.99 one-time listing | Presence/CPU view is weaker than authoritative job state; Firebase data path; adoption unestablished. |
| [Happy](https://happy.engineering/) | Phone approvals/results and agent work across machines | Free core; optional paid voice | E2EE sync still has relay metadata; voice changes data flow. Shipping review evidence includes praise and friction. |
| [Happier](https://happier.dev/) | Cross-harness sessions, approvals and one attention inbox | Free/MIT relay/client path; optional selfhost | Existing-session observation is experimental and host-dependent; strong substitute nonetheless. |
| [Vicoa](https://vicoa.ai/) | Multi-machine coding-agent control, automation and phone access | Free single-machine allowance; Pro $12/month or $108/year | Hosted conversation/data path differs from E2EE competitors; self-hostable source is another option. |
| [Conductor](https://www.conductor.build/) | Agent work on Mac plus shipping iPhone client | Free local Mac app; $50/month Pro lists mobile/cloud | Remote Mac control is experimental; exact entitlement for local phone control was not established. |
| [Agent Deck](https://github.com/asheshgoplani/agent-deck) | Agent sessions, external-event watchers and phone escalation | Free/MIT | DIY setup and supported event adapters matter; cross-source attention is already represented. |
| [Claude Remote Control](https://code.claude.com/docs/en/remote-control) / [Codex mobile](https://learn.chatgpt.com/docs/mobile) | First-party remote progress, decisions and results | Relevant existing provider plan/availability | Authoritative source state and existing distribution; not proof every user's entitlement is enabled. |
| [Pushover](https://pushover.net/pricing) | Phone push and repeated acknowledgment-based emergency messages | $4.99 once per receiving platform for individuals | Cheap delivery baseline; sender allowance and exact adapter support matter. |
| [Instatus](https://instatus.com/pricing) | Hosted public/private status, monitoring and response | Free Starter; public Pro $20/month or $15/month equivalent annually; private Pro $50/month or $37.50/month equivalent annually | Small-business competitor; private status communication still differs from private Mac hardware supervision. |
| [Pulsetic](https://pulsetic.com/pricing/) | Uptime/alerts/status bundle | Solo $9/month or $90/year | Direct low-cost hosted alternative; not a full machine/agent supervisor. |
| [Healthchecks](https://healthchecks.io/pricing/) | Hosted missed-job/check-in alerts | Free 20 jobs; Business $20/month or $192/year | Narrow ongoing responsibility with first-party commercial evidence. |
| [Publii](https://getpublii.com/docs/server-configuration.html) | Visual static-site generation and FTP/FTPS/SFTP publishing | Free desktop CMS | Generic publishing convenience exists; not a hosted incident workflow or monitoring app. |
| [Simply Static](https://simplystatic.com/pricing/) | WordPress-to-static deployment, including SFTP | Pro advertised $99/year for one site | Existing CMS and generation prerequisites; different authoring model from Hugo/cState. |

For deeper limits, current distribution, private-data paths and source links, see [Mac/phone report](mac-phone.md), [servers/alerts/status report](servers-alerts-status.md), and [agent report](agent-supervision.md). Additional reviewed alternatives include iStatistica, PingKit, ServerCat/ServerBox, HAPI, Vicoa, wattop, Conductor, Agent Deck, Omnara, OpenStatus, Better Stack, Checkly, hosted Gatus and Statuspage. They are not all equivalent substitutes.

Netdata's first-party-linked App Store listing verifies an actual free iPhone alerts app by Netdata Inc, rather than only a mobile-web claim. Its current website advertises AI triage, routing and critical interruption; those exact claims were not tested against the installed binary. Do not dismiss Netdata as desktop metrics with exclusively third-party phone delivery. [Mobile product](https://www.netdata.cloud/product/mobile-apps/), [distributed app](https://apps.apple.com/in/app/netdata-mobile/id6474659622).

[Crit Alarm](https://critalarm.app/) is another unusually close notification comparator: a free allowance, $4.99/month hosted tier, webhooks and a recently released iPhone app. Its source and marketing describe alarm-style delivery, but release/source parity and actual background delivery were not tested; Android is on a waitlist. The upstream monitor still decides whether a condition persisted for twenty minutes. A new alarm receiver alone is therefore a weak differentiation claim. [Detailed review](servers-alerts-status.md).

The [complete substitute scenarios](baseline-scenarios.md) combine these ingredients into bounded existing-stack, commercial Mac/VPS, alert-inbox and static-publishing comparisons. This avoids treating twenty disconnected feature checklists as twenty required product evaluations.

## What people actually complain about

Public user accounts support real problems: notification fragmentation, iOS delivery/reconnect trouble, stale state, missing server identity, excessive agent messages, helper setup and subscription fatigue. They also contain satisfied free users and inexpensive alternatives that work for years. These accounts are qualitative evidence from self-selected people, not a demand survey. [Buyer evidence](buyer-evidence.md), [dated agent reviews/issues](agent-supervision.md).

A particularly close person routes Kuma, Beszel and other events into Discord, wants fewer apps, and questions running another service merely to eliminate one. Another wants an event history without notifications. Other replies are satisfied with ntfy/Apprise/Pushover. This supports the founder's problem while directly challenging the assumption that a new subscription is the best answer. [Discussion](https://www.reddit.com/r/selfhosted/comments/1r20fp2/notifiication_aggregation_solution/).

“One place” has two meanings: a destination to inspect and a system trusted to interrupt at the right time. A new feed can become another review obligation. The meaningful unit is an intervention episode: the condition, decision, source and next action. Fewer notifications alone can mean useful filtering or missed work; more daily opens can mean value or anxiety.

## Three audiences, three buying jobs

| Circumstance | Desired progress | Likely offer to test | Main objection |
|---|---|---|---|
| Personal Mac left working | See whether the computer/work needs help while away | Existing free Mac utility plus a straightforward companion | Free/lifetime rivals; occasional metric viewing may not justify a subscription |
| Solo founder with Macs, agents and production services | Stop reconstructing several sources to catch the few important decisions/failures | A bounded hosted private attention workflow using existing tools | Integration setup and incremental spending may exceed saved effort |
| Small business publishing incidents | Let the responsible person update customers quickly and clearly | Managed cState editor/build/hosting or export to the existing static host | Strong free hosted tiers and deliberately self-hosted cState users |

One founder may occupy all three circumstances. That does not make one product page or mandatory bundle easy for three different buyers to understand. “Below enterprise” still contains materially different budgets, trust expectations and purchase jobs.

## Product directions that survive the first pass

### Test the existing Mac/phone offer

Sleep Switch already contains relevant local implementation and a companion description, although remaining delivery work was not estimated here. The public source audit found the advertised Mac release download returning 404 while the iPhone listing remains available. Repairing and testing that path enables adoption testing; weak distribution must not be mistaken for weak demand. No distributed feature-parity test occurred here. [Current local description](/Users/mantas/Git/uncwo/macos-sleep-switch/README.md), [parent distribution recheck](release-path-recheck.json), [initial public observations](mac-phone-assets/first-use-observations.json).

The research does not authorize those fixes; it identifies them. A few $2.99 companion sales would validate a small purchase, not a $10/month service.

### Test managed cState publishing as its own offer

A clear job is author/update an incident from a browser or phone and publish it without learning Hugo/Git operations. Hosting can be included; FTP/SFTP can send complete generated output to an existing host. Free cState remains independent. Publii/Simply Static establish that static ownership and easier publishing can coexist, while free hosted status plans establish a tough baseline. The specific cState advantage and willingness to pay are unvalidated.

The existing community requests support this narrower usability problem. [#344](https://github.com/cstate/cstate/issues/344) requests prebuilt containers or a one-step installation and includes a community Docker effort. [#348](https://github.com/cstate/cstate/issues/348) demonstrates form-based incident authoring that hands generated content to GitLab/GitHub. [#198](https://github.com/cstate/cstate/issues/198) asks for automated site checks or a write path to update status. These are concrete workflow requests, not purchase commitments or evidence that those users want a hardware/agent bundle. Preserving good free setup and editing should not depend on buying a new hosted service.

MonitorBot's current FTP publisher sends source Markdown. A host serving only static files needs generated HTML/assets. Do not claim the existing transport already completes the user's requested hosted build-and-publish workflow. No live FTP/SFTP deployment was performed.

### Keep the private hosted product conditional

The strongest hypothesis is one repeated decision that benefits from machine, agent and service context: fewer return-to-desk checks or faster recognition of an intervention. Generic sensor charts, quota totals, a “needs attention” badge and push delivery are already competitive territory.

An observation-focused phone product could link to authoritative tools without replacing Ploi/Sentry/harnesses. Its scope should follow a repeated episode that existing configured tools handle poorly. An LLM summary does not establish better timing, accuracy or decisions. A Linux collector is a smaller initial commitment than a native Linux desktop application; that is a scope option, not an implementation plan.

Execution can be sufficient differentiation: a clear installation, trustworthy stale/offline state, legible source identity and an excellent phone interaction can matter even when every ingredient exists elsewhere. The test need not demand a novel AI correlation algorithm. It does need to show that the finished workflow is worth adopting relative to a close substitute.

The phone-alert promise needs precise wording. Apple's Time Sensitive level can interrupt Focus and notification summaries when the user allows it. Critical Alerts can also bypass mute, require an approved Apple entitlement and user permission, and are already supported by Pushover. A repeated acknowledgment alert is another behavior again. Advertising a generic emergency webhook cannot guarantee all of these. This is a product capability constraint, not a request to build speculative safety machinery. [Apple Time Sensitive](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/timesensitive), [Apple Critical](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/critical), [Pushover implementation](https://blog.pushover.net/posts/2020/2/ios-critical-alerts).

### Choose the experiment by the immediate goal

| Immediate goal | Recommended next choice | Evidence that would change it |
|---|---|---|
| Solve the founder's own problem | Use the current stack plus one close hardware/phone alternative; record real interventions | The existing tools remain awkward after bounded setup, or an existing companion solves the need well enough |
| Find a cState-related paid offer | Explore managed incident editing/build/publishing with current page operators | Operators already publish easily, refuse ongoing payment, or value a specific portable workflow enough to buy |
| Build a recurring private monitoring business | Test one delivered phone workflow for a narrow operator cohort | People keep relying on it and paying for the reduced setup/maintenance or better decisions |
| Launch a unified Mac/Linux/iOS/server/agent/public-status platform | Defer the combined scope | Repeated evidence that the same buyers need and will fund the combined responsibility |

These are alternative next choices, not a recommendation to run four projects. For the business decision, begin with conversations about real current work; no full Mac rewrite or brand migration is needed first.

## Why the current Kit offer is weak

The homepage leads with broad operational-record/AI language and a Kit purchase; the price page mixes free software, a one-time workflow pack and custom implementation work. The buyer is asked to understand internal packaging before seeing a simple delivered outcome. Screenshots support that presentation diagnosis; no conversion analytics were accessed. [Observed pages](workflow-observations.md), [current site](https://cstate.uncascade.com/).

The orange palette is not itself proof of a commercial problem. Instatus also uses assertive design. A more serious offer would show a real completed workflow, a clear free/paid boundary, the exact installation burden and one comprehensible purchase. Rewriting the website before choosing that job would risk making the same ambiguity more polished.

The rechecked desktop viewport is dominated by a large abstract promise, a six-output description, Kit/demo buttons and badges; the useful product view is below the fold. A saturated blue parent-brand strip competes with the orange product surface. Emotionally it reads as an expansive launch, while the buyer needs confidence about one responsibility being handled. The primary issue is product framing and hierarchy, with copy density and competing brand emphasis contributing. This is a screenshot-based design judgment, not a measured conversion finding. [Rechecked viewport](assets/cstate-home-recheck.jpg).

The AI material does describe a real output: publishing inspectable Markdown reports, evals and decisions. That can remain useful optional cState functionality. Publishing an agent report is a different job from knowing whether a running agent needs approval, has failed, or is stale. Promoting both as one broad AI proposition obscures this distinction. [Local README](/Users/mantas/Git/uncwo/cstate/README.md), [current homepage](https://cstate.uncascade.com/).

## Pricing and operating model

The evidence supports several models, not one correct price: free local tools; one-time companions; hosted monitoring by fleet/check capacity; and public incident communication subscriptions. Recurring payment is easier to explain when ongoing hosting, checks, history, useful delivery and maintained integrations are doing continuing work.

Use a clearly stated unit and total bill. Avoid a collector price plus phone price plus webhook price plus adapter price. A personal plan and a larger small-team allowance could be tested; no exact allowance/price is validated. Healthchecks' check-capacity upgrade evidence is a useful example of simplicity, not a rule that every product should bill per check.

At €9/month, 100 paying accounts produce €900/month gross and 500 produce €4,500. Those are arithmetic scenarios, not forecasts. At 15 minutes support per account each month, the same examples consume 25 or 125 hours monthly before product work; that support assumption is deliberately a sensitivity test. Payment/store fees, tax, hosting, delivery and maintenance are excluded. Cheap telemetry hosting does not establish a sustainable business if setup remains bespoke. [Business model and alternatives](business-options.md).

## Names, domains and search

Keep existing cState status-page URLs and search intent intact while validating the paid job. No Search Console or paid SEO dataset was accessed, so this report does not quantify the user's reported organic strength. Reusing recognition may help discovery; it does not establish that free-Hugo-search visitors want a Mac app.

Registry observations found existing records for cstat.us and seestate.com, and no records at the checked endpoints for cstate.app, seestate.app, seestat.us and seestatus.app. A no-record response is not a registrar availability/price guarantee, eligibility finding or name clearance. No domain was purchased. [Initial observations](domain-checks.json), [parent recheck](domain-recheck.json).

cState Hosted is descriptive if the paid job is managed page publishing. After the user's naming clarification, **cState Monitor** is the recommended working name for the private app: one descriptive sibling, with Uncascade as a small maker attribution. cState Operator implies more active control and overlaps the existing Uncascade curriculum; it is an alternative, not an additional app to sell. The free generator need not be renamed Core or Pages to accommodate the extension. [Detailed naming and pricing review](brand-and-pricing.md).

SeeState is readable but is effectively a spoken homophone of cState; two spellings as separate siblings can add confusion. The follow-up also verified an existing SeeState Prototype software listing in the Chrome Web Store. Punctuation-dependent names such as cStat.us need a hear-and-type test. Preserve established URLs while testing the new job. If a later URL migration is chosen, Google recommends staged changes, mappings and permanent redirects, with temporary ranking fluctuations expected. [Existing SeeState listing](https://chromewebstore.google.com/detail/seestate-prototype/ppnjnnliffpmkbamnopmbgeogjbghbaf), [Google guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## The next experiment should be allowed to kill the idea

Compare three conditions: A, the actual current workflow; B, the same tools competently configured; C, one narrow proposed paid workflow. If C matches B's features but removes setup, maintenance or support work, that convenience can still justify payment, including a subscription when the service keeps accepting that responsibility. Compare total customer effort and the delivered result; do not disqualify a product because an expert can assemble an equivalent. Configuration effort for B should be bounded, not an unlimited consulting project. None of these conditions was executed during this research.

For each intervention episode, record the necessary decision, checks performed, elapsed decision effort, useful/missed/noisy alerts, setup/help burden and original-tool action. Observe whether people leave it enabled and voluntarily rely on it. A quiet week does not prove alert reliability; a replay or benign exercise can test comprehension separately from live delivery.

Study the buying circumstances separately and reconstruct recent actual incidents/purchases. The landscape includes all three audiences; the first test should choose one. Avoid pitching the feature list or asking hypothetical “would you pay” questions. A small paid pilot after demonstrated usefulness can test acceptance and continued use; it cannot establish a whole market from three friendly buyers. Stop or narrow if the configured baseline is satisfactory and people do not value outsourcing its upkeep, the new feed adds a review step, only one-time widget value remains, or bespoke adapter work overwhelms the price. [Independent challenge and protocol](red-team.md). The configuration-parity argument in those working notes is qualified by this final synthesis: easier setup and continuing maintenance are potential products in their own right.

## Evidence and remaining unknowns

The research used official pages, pricing, docs/source, App Store distribution/reviews, founder disclosures, public discussions and public browser flows. Newly discovered Competitor Profiling, Jobs to Be Done, Business Model Canvas and Brand Architecture skills were read and applied; no global packages were installed. Detailed method and confidence boundaries are in [skills-and-method.md](skills-and-method.md).

No device installation/pairing, background push test, private account inspection, interview, paid pilot, checkout, code change or publishing occurred. Demand for the intersection, retention, acquisition cost, support load, exact customer price and the actual convenience advantage remain unmeasured. A market-size/revenue forecast would be invented at this stage. The research establishes strong existing substitutes, concrete user problems and a better way to choose the next small commercial test.
