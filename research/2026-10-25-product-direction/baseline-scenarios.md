# Complete substitute scenarios

25 October 2026. These are documented configuration paths and cost anchors, not installed/benchmarked stacks. They are designed to make the future comparison fair. Current plan entitlements and device behavior remain to be checked with the operator before any setup.

## Scenario 1: the founder already pays for Ploi and an agent provider

**Job:** leave a Mac doing work, receive a server resource alert only when sustained, and notice when an agent requests input.

The smallest existing-tool path uses the current Sleep Switch utility/companion for local machine behavior, Ploi's server monitoring and mobile channel, and a supported provider phone client or free cross-provider client. Ploi documents channel creation, a test, attaching the channel to Server → Monitor, thresholds, 10–60-minute duration and optional recovery. Creating a channel alone is insufficient. Existing plan coverage must be verified; do not assume every Ploi plan includes it. [Ploi notifications](https://ploi.io/documentation/notifications/how-do-notifications-work), [plans](https://ploi.io/pricing).

Claude and Codex document mobile work/decision/result paths; Happy/Happier add cross-provider options. They have different pairing/relay/host-availability requirements. Existing provider fees should not be claimed as savings if the new product still depends on the same subscriptions. [Agent comparison](agent-supervision.md).

**Marginal purchase:** potentially none for those existing entitlements, but this is not a claim that the entire stack is free. A Pushover receiver license can add $4.99 once on iOS; the source integration still has to exist and use the desired priority. Sentry-to-Pushover was not verified as a native checkbox. [Pushover](https://pushover.net/pricing).

**What still might be awkward:** separate source identity, cross-project decisions, machines becoming stale, reconstructing errors around a deployment, and knowing which events need action. These are things to observe, not proven gaps in every client. The new product should reduce one of them without recreating server management or an entire agent terminal.

**Fair comparison:** record total setup/help time and actual repeated checks with a bounded competent configuration. A proposed service should not win merely because current notifications were left disabled.

## Scenario 2: one Mac and two commercial VPSs, starting with hardware visibility

| Path | Software/service price anchor | Setup and remaining responsibility |
|---|---|---|
| Cores Advanced | 3×$2.99 = $8.97/month for three devices, calculated from advertised business per-device rate | Install collectors, activate/connect, pair viewer; actual Mac/Linux unattended push parity unverified. The $9.99 personal license is a different offer. [Source](https://www.coresmonitor.com/) |
| System Stats Pro | €7/month or €60/year, with room for25 machines | Account/device registration plus collectors; alerts included on Pro. Existing Stats can feed Mac data. Native iPhone app not established, though mobile web/notification integrations exist. [Source](https://www.system-stats.com/pricing) |
| HetrixTools free allocation | $0 service within15 uptime monitors/attached server agents; regular-login condition | Install hosted-account agents, configure resource warnings/channels; first-party phone/hardware scope differs. No extra15 independent hosts should be inferred from the attached-agent allowance. [Source](https://hetrixtools.com/pricing/uptime-monitor/) |
| Beszel + free linked iPhone client | $0 core/client software for the identified free app; hosting/maintenance remain | Operate reachable hub, pair collectors and phone, configure notification webhook/relay. “Free software” is not a zero-effort service. [Setup](https://beszel.dev/guide/getting-started), [clients](https://beszel.dev/guide/third-party-integrations/mobile-apps) |
| Netdata commercial Cloud | 3×$6 = $18/month monthly; 3×$4.50×12 = $162/year, from advertised per-node rates | Collectors, cloud claim/configuration and alert routing; personal noncommercial tiers are not this commercial scenario. [Source](https://www.netdata.cloud/pricing/) |

None of these prices buys exactly the same hardware coverage, native phone UX, history, notification semantics, agent integration or public communication. This is a price/switching baseline, not a cheapest-winner calculation.

## Scenario 3: Sentry and existing monitors should reach one phone inbox

Pushover, ntfy, Apprise and existing incident services already aggregate outside events. PagerTree's Basic plan advertises up to five users with push/email/Slack, unlimited integrations and native phone clients. Its Sentry guide traces a real documented route: create the target integration, create a Sentry internal integration, enable Alert Rule Action, select it in an alert rule and complete its shared-secret configuration. Its five-minute setup estimate is vendor-authored, not measured here. [Pricing](https://pagertree.com/pricing/), [Sentry integration](https://pagertree.com/docs/integration-guides/sentry).

ilert also advertises a free small-team offer with phone push and one status page; advanced grouping/workflows and billable tiers must not be assumed free from a flattened pricing table. [Pricing](https://www.ilert.com/pricing).

**Implication:** a new webhook receiver and notification list are not an empty market. The possible gain is a more comprehensible personal workflow with less setup, better context and fewer missed decisions. The study did not test whether those services can be configured to satisfy the user's whole current stack.

## Scenario 4: a small business wants to publish incidents without Hugo operations

The direct hosted baseline includes Instatus/Pulsetic/HetrixTools and public-page offers from other monitoring vendors. Free allowances can already be generous; the meaningful distinctions are custom domain/brand, subscribers, nontechnical authoring, privacy/access and supported workflow—not merely serving HTML. [Status comparison](servers-alerts-status.md).

The portable-publishing baseline includes free Publii and paid Simply Static. Publii builds locally and syncs finished output to FTP/FTPS/SFTP; it is not a hosted incident editor. Simply Static's $99/year one-site Pro offer supplies SFTP deployment around WordPress. A cState service could be purpose-built for incident state, authoring from a phone and an existing static host, but willingness to buy that combination remains untested. [Publii](https://getpublii.com/docs/server-configuration.html), [Simply Static](https://simplystatic.com/pricing/).

The existing MonitorBot FTP function accepts one document and a supported content path and uploads source Markdown. It does not establish generation/synchronization of a complete public HTML site. The required publishing job is build → publish generated pages/assets → show the page operator the outcome. No deployment or implementation was performed.

## Keep comparison burden bounded

Do not require the founder to evaluate twenty apps before acting. For the first personal test, select the existing stack plus one closest hardware/phone substitute and one dominant-harness mobile route. For the public-page test, select one hosted competitor and the current cState workflow. A small recorded comparison can reveal a recurring problem; a feature checklist alone cannot.
