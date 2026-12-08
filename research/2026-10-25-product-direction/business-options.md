# Business options and validation

Decision research, 25 October 2026. All product proposals, prices and validation thresholds in this document are hypotheses or proposed decision rules. No interviews, pilot sales, conversion experiment or device comparison was performed.

## The three buying jobs

| Circumstance | Progress the person wants | Current strong substitutes | Commercial implication |
|---|---|---|---|
| Leaving a Mac working unattended | Know that work can continue and hear when intervention is needed | Sleep Switch itself; Cores; Usage; Temperatura; Awake Qubit | Free and one-time competitors set a low price anchor. Recurring value needs a continuing service or a clearly valued ongoing workflow. |
| Running agents alongside a few real services | Notice the few decisions/failures that matter without reconstructing nine tools | Ploi + Sentry + provider mobile clients; Happy/Happier; System Stats; Pushover | Founder pain is concrete; willingness to pay for another integrator remains unknown. Keeping the current stack is a formidable competitor. |
| Owning customer-facing services | Publish a credible incident and notify customers with minimal setup | Instatus; Better Stack; HetrixTools; hosted/static open-source alternatives | Public communication is a separate purchase job. Native Mac hardware views may be irrelevant to this buyer. |

These are circumstances, not mutually exclusive demographics. The same founder may perform all three jobs. That does not establish that three unrelated visitors understand or want one bundled purchase. [Mac/phone evidence](mac-phone.md), [server/status evidence](servers-alerts-status.md), [agent evidence](agent-supervision.md), [buyer evidence](buyer-evidence.md).

## Brainstorming: twelve candidates before convergence

| Candidate | Why it might be useful | Strongest reason to reject or constrain it |
|---|---|---|
| Managed cState hosting and web editor | Removes Hugo/Git/deployment setup for an existing public-page job | Strong hosted free tiers; current cState users may deliberately avoid recurring services |
| Hosted cState publishing to the customer's FTP/SFTP host | Retains static ownership while outsourcing authoring/building | FTP is currently founder-specified, not established external demand; credential/support cost may exceed its appeal |
| Mac-only paid remote companion | Close to work already present in Sleep Switch | Free Temperatura, low-price Cores/Usage/Qubit; little justification for a large new backend |
| Hosted Mac + VPS hardware view | One useful phone view across local and cloud machines | Cores, System Stats, HetrixTools, Beszel and Netdata already cover much of it |
| Remote AI-agent control app | Approvals, completion and continued work from a phone | Strong free specialists and first-party clients; large ongoing harness/UI surface |
| Cross-provider token/usage dashboard | Consolidates quotas and estimates | Commodity adjacency, estimates differ from subscriptions, weak stand-alone purchase job |
| Agent-aware unattended-work protection | Machine power/heat/availability contextualized around real work | Awake Qubit/wattop/Sleep Switch already overlap; accuracy and actual alert value must be tested |
| Cross-source attention inbox | Groups meaningful events from machines, agents and services with original-tool links | Existing agent inboxes/monitoring rankings/notification aggregators; integrations may become the complexity the user wants to escape |
| Hosted notification relay only | Makes push available away from a private network | Pushover/ntfy and existing integrations establish very cheap substitutes |
| Managed monitoring setup service | Customers pay once to have Ploi/Beszel/alerts/cState configured | Consulting/support workload; not automatically a scalable app business |
| Agency status publishing for many clients | Repeated branded/static deployments and shared incident authoring | Different target from personal Mac users; multi-tenant/support demand not established |
| Improve existing products and use other tools | Solves the founder's immediate problem with less development | Does not itself create a new recurring business; may nevertheless be the best next action |

Generating options is not recommending twelve products. Most should be parked. No candidate earns priority because code can be reused or because its name sounds good.

## Four options worth an actual decision

### 1. Finish and distribute the existing Mac/phone product

**Best reason:** this is the nearest deliverable to the user's personal need and existing implementation. The local Sleep Switch README describes Mac keep-awake, agent detection, energy/activity history and an iOS companion. The existing marketing plan describes a free Mac utility plus a one-time paid companion. These are local product records, not proof of current distributed feature parity or sales. [README](/Users/mantas/Git/uncwo/macos-sleep-switch/README.md), [marketing proposal](/Users/mantas/Git/uncwo/macos-sleep-switch/MARKETING_PLAN.md).

**What to test:** actual pairing, state freshness, notification usefulness and continued use against Cores/Usage/Qubit/Temperatura. Find out whether buyers value unattended work protection, hardware viewing or agent status; the purchase message should follow the result.

**Do not assume:** another sensor chart, token counter, new name or subscription improves this offer. Preserve existing purchase promises if a hosted add-on is introduced; the research did not inspect sales or billing accounts.

### 2. A separate hosted private operator product

**Best reason:** the founder's cross-project attention problem is concrete and spans local work plus real services. A native phone experience could reduce reconstruction effort if the grouped events are trustworthy and actionable.

**Biggest threat:** the proposed pieces already exist, and some multi-piece combinations are cheap/free. System Stats already prioritizes machine problems; Happier already prioritizes agent decisions; Ploi already delays resource alerts; Pushover already repeats until acknowledged. The mere words "needs attention" do not establish a product gap.

**Smallest defensible hypothesis:** a person with one working Mac, a few production services and multiple agent tools will pay for fewer interruptions and less reconstruction, using their existing tools. The candidate should be compared with a configured current stack, not an intentionally awkward pile of unconfigured apps.

**Boundary:** `cstate/cstate` remains static and independently usable; private monitoring has its own optional backend. A separate repository or account is an implementation choice, not an established requirement. Selected events can be published to a cState page. A Linux collector service is a smaller initial commitment than a native Linux desktop application. Existing client/collector code may be reused where appropriate; that is an implementation advantage, not demand evidence.

**Do not assume:** replacing terminals, harnesses, Ploi, Sentry, GitHub or customer communication is necessary. Every integration creates another setup/support obligation. Start with the actual repeated failure revealed by the baseline test.

### 3. Managed public cState publishing

**Best reason:** the free project already has recognition and users explicitly ask for easier setup/automation. A hosted editor/build/deploy workflow is a comprehensible convenience offer. FTP/SFTP export could let a customer retain their existing host.

**Biggest threat:** #344 and #198 are feature requests, not purchase requests. Strong free hosted plans, existing static hosting and satisfactory DIY setups weaken a generic "$10 status page" offer. A Mac hardware app is not required to solve this buying job.

**What could distinguish it:** demonstrably better incident authoring for small nontechnical teams, portability/static ownership, or repeated client deployments. These remain hypotheses. Do not sell a templates/Kit abstraction to someone who wants to publish one incident.

**Boundary:** managed service wraps the static generator; hosting elsewhere remains possible. FTP needs complete generated output, assets and deletion/update behavior, not merely uploading incident Markdown to a static server. Exact operational design is outside this research.

### 4. Managed configuration rather than a new platform

**Best reason:** direct evidence shows that much of the desired workflow exists already. A bounded service could configure the current tools, identify actual missing pieces and earn revenue sooner than a large platform.

**Biggest threat:** manual work can consume the margin and distract from software. Sell a clearly bounded outcome if tested; do not promise generic ongoing operations at a utility-app price.

## Provisional business model canvas: private hosted operator

This is a hypothesis map. It is not a validated business plan, market-size estimate or revenue forecast.

| Block | Concrete hypothesis | Unknown that could change the decision |
|---|---|---|
| Customers | Initial cohort: solo technical operators with both unattended Mac work and a few production services | How common and accessible is this overlap, and who has budget? |
| Value | Fewer checks, fewer irrelevant alerts, clear original-tool action when a persistent condition or decision needs attention | Does consolidation actually reduce effort once current tools are configured? |
| Channels | Existing cState/Sleep Switch users, focused demonstrations, relevant developer/Mac communities | Audience overlap and purchase conversion are unmeasured; stars are not leads |
| Relationships | Self-service pairing/setup, clear troubleshooting, bounded email support | Can a solo maintainer support varied machines/harnesses and notification problems? |
| Revenue | Flat personal subscription for a bounded allowance; a public higher allowance for small teams; optional metered expensive delivery only if offered | Price, limits, retention and willingness to pay are unvalidated |
| Resources | Existing project credibility/code, native app skills, hosted service and integration maintenance | Reuse quality, release parity and sustainable maintenance capacity |
| Activities | Accurate collection, source-state mapping, useful routing, app distribution, support | Which adapters break most often and how much work do they create? |
| Partners | Apple push/store/iCloud where used, hosting, user-selected provider tools and event sources | Platform changes, permission limits and provider mobile features |
| Costs | Hosting/history storage, monitoring/notification delivery, App Store/payment fees, support and integration upkeep | No measured per-user cost or support load exists yet |

## Pricing tests, not a price recommendation

The reviewed anchors span free software, low-cost one-time utilities, and continuing hosted services. Cores lists $9.99 personal once versus $2.99/device/month business; System Stats lists €7/month for 25 machines; Pushover lists $4.99 once per platform; Instatus Pro is $20/month monthly or $15/month equivalent annually; Healthchecks Business is $20/month monthly. Each buys a different outcome and has different limits. The row-level source links and caveats are in the lane reports and public workflow notes.

Use one plainly named paid service and a clearly stated unit. A possible test could compare a personal allowance and a larger small-team allowance, rather than charge separately for a collector, agent adapter, webhook, phone app and static publisher. FTP is an export destination, not a reason for another product brand. Do not silently mix per-seat, per-device and per-project pricing.

Simple arithmetic shows the scale required without predicting it: at €9/month, 100 paying accounts produce €900/month gross; 500 produce €4,500/month gross. This excludes tax, payment/store fees, hosting and support. If average support takes 15 minutes per account per month, those scenarios require 25 or 125 hours monthly. That support assumption is deliberately a sensitivity test, not a measured workload. At low prices, reducing setup/support burden can matter more than adding another pricing tier.

Recurring fees are easier to explain when the service keeps doing work: externally checking availability, retaining usable history, delivering alerts and maintaining integrations. A mostly local utility can be sold once, with later paid upgrades if that matches the actual offer. Neither model is inherently correct for all three audiences.

## Validation sequence and stop conditions

### Ask about completed episodes

For the selected first cohort, reconstruct one recent event before describing the proposed product:

- What happened the last time work or a service needed attention while you were away?
- Which notification or check first told you, and what did you open next?
- What was already configured, and what did you still have to maintain or repair?
- What did you pay for to solve it, and what have you stopped using?
- If the existing tools were configured well, which responsibility would you still want someone else to take over?

Then demonstrate one complete alternative and ask the person to perform the relevant task. Separate an initial purchase from continued use and renewal. These are proposed research prompts; nobody was contacted during this task.

1. **Existing-tool baseline, founder first:** use the strongest available current tools on the actual Mac/VPS/jobs and record missed events, unnecessary checks, noise, reconnects and time spent reconstructing context. The study did not install or configure them. This is a proposed next experiment.
2. **Separate discovery cohorts:** ask a small group from each of the three buying jobs to reconstruct their most recent incident/unattended-work problem and show their current configuration/purchases. Avoid hypothetical feature-list approval. No interviews were conducted during this research.
3. **Compare one complete proposed workflow:** observe whether it removes a specific repeated task that the configured baseline cannot handle adequately. Include recovery and stale/offline visibility, not only the first successful notification.
4. **Paid pilot after useful operation:** offer a concrete, bounded delivered workflow at a stated price. Measure continued use and renewal, not just willingness-to-pay answers or email signups. No pilot outreach or billing action is authorized by this report.

Example decision gates, chosen as practical learning thresholds rather than statistical proof: five relevant operators complete setup; at least three continue using the workflow after two weeks and can identify a replaced check or avoided missed event; at least three pay for continued access to the delivered scope. Revise thresholds before running a real test if the cohort changes.

**Stop or narrow** if existing tools solve the job after modest configuration and customers do not value outsourcing their upkeep; users want only a cheaper Mac widget; useful alerts require repeated bespoke setup that overwhelms the price; the public-page and private-monitor audiences cannot understand a common offer; or no one continues after the novelty period. Feature parity does not rule out paid simplicity or continuing maintenance. Stronger competitor capabilities should change the test, not trigger a larger feature checklist.
