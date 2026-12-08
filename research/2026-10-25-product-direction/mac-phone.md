# Remote Mac, phone and personal-compute competitors

Research date: 25 October 2026. Product boundary: cstate/cstate stays a purely static status-page project; any private hosted monitoring product is separate, with Uncascade a quiet backer. Lane: personal Mac / iPhone hardware supervision, with mixed Mac + VPS and adjacent recurring-service comparisons. This report separates first-party claims, available distribution, source inspection, user anecdotes and inference. No competitor app was installed, no account was created, and no device/push performance was tested.

## Finding that changes the decision

A combined Mac + VPS hardware monitor on a phone is already a product category. **Cores** is the closest direct substitute; **System Stats**, developed by the established free Stats project, is the closest business-model analogue. **Temperatura Monitor** makes the narrower “see whether my Mac is hot from my iPhone, privately, away from home” use case free. A proposal justified only by combining hardware readings, privacy and remote access would enter a crowded field.

The parallel [agent-supervision research](agent-supervision.md) also identifies **Awake Qubit** as a shipping Mac/iPhone agent-aware keep-awake and alerting substitute. Read its platform and completion-detection limits there before treating Sleep Switch’s combination as unique.

A more distinctive attention workflow might still exist across machine state, agent state and application errors. This research does not establish that whitespace or willingness to pay. It identifies the substitutes the proposed product must beat in actual use.

## Closest shortlist

| Product | What it covers | Price observed | Setup / delivery boundary | Evidence strength |
| --- | --- | --- | --- | --- |
| **Cores** | Windows/Linux/macOS hardware monitoring; iPhone app and web dashboard; remote actions; sensor thresholds advertised | Website: personal Pro **$9.99 once**, up to 5 devices; personal/business Advanced **$2.99/month/device**; 7-day trial | Desktop install, account, remote connection enabled; code-based WebRTC connection. Mac download is Apple Silicon. Mac/Linux unattended push parity remains unverified. | Live website and App Store; actual release assets; selected source paths inspected |
| **System Stats + Stats** | Hosted Mac/Linux/Windows/Docker monitoring, endpoints, incidents and alert rules; existing free local Mac utility | Live pricing: Free 5 machines; Pro **€7/month**, or **€60/year** (€5/month equivalent), 25 machines/3 members | Account + agent/device approval. Native service can run before desktop login; Stats menu app requires desktop login. Phone web/push integrations; native iPhone app not established here. | Live browser pricing/docs, official OSS README and maker affiliation |
| **Temperatura Monitor** | Mac temperatures/thermal state on iPhone/iPad, local live view, iCloud remote view and heat alerts | **Free** App Store download, no IAP shown | Same Apple Account; Apple Silicon macOS 15+, iOS18+; Mac awake, app open, internet. Vendor says roughly one-minute remote updates and heat alerts at least ten minutes apart. | App Store release/listing and detailed official FAQ; no live-device test |
| **Usage Device Monitor** | Mac CPU/RAM/storage/network/battery/sensors and iCloud device sync; configurable widgets/menu bar | Free + yearly and lifetime offers; US listing describes **$7.99–$13.99/year**, **$14.99–$29.99 once**, exact active offer in app | Mac sensor/process details need a separate notarized Helper; iCloud sync. Automatic emergency phone alerts not verified. | Official site/helper/privacy docs; current App Store listing |
| **iStatistica Pro** | Mac system/sensor metrics, threshold actions, mobile-friendly web view and JSON API | US Mac App Store **$9.99** | Remote documentation explicitly describes **LAN** access; outside-LAN convenience is not established. Sensors require a separate plugin. | Official product/API and helper instructions; App Store |
| **PingKit Agent + Guardian** | Mac-based network supervision, iCloud phone view, remote uptime checks/certificates and phone alerts | Guardian **$2.99/month or $24.99/year**; Plus **$9.99/month iOS**, **$4.99/month Mac** (annual alternatives) | Mac gathers local network data while awake. Cloud uptime checks can continue with Mac off. Same Apple Account carries purchase/sync. | Detailed official pricing/support and product pages; no live-device test |

Sources for the table: [Cores](https://www.coresmonitor.com/), [System Stats pricing](https://www.system-stats.com/pricing), [System Stats docs](https://www.system-stats.com/docs/), [Temperatura](https://www.psaico.it/temperatura/en/), [Temperatura App Store](https://apps.apple.com/us/app/temperatura-monitor/id6816390943), [Usage US App Store](https://apps.apple.com/us/app/usage-device-monitor-status/id1561788435), [Usage Helper](https://usage.pro/mac/helper), [iStatistica Pro US App Store](https://apps.apple.com/us/app/istatistica-pro/id1447778660), [iStatistica Pro](https://www.imagetasks.com/istatistica/pro/), [PingKit pricing](https://pingkit.app/pricing/).

Prices are observations, not quotes or forecasts. Currency is retained as displayed; a dollar sign alone does not establish local VAT treatment. App Store offers vary by country, platform and promotion. The Cores personal license should not be assumed to cover a founder’s business fleet.

## Cores: direct substitute, with important proof boundaries

The public iPhone screenshots explicitly show **Home PC, Mac Mini M4 and Hetzner VPS in one device list**. This is unusually close to the user’s proposed device mix. Other screenshots show component charts and remote controls. The website advertises end-to-end WebRTC monitoring without port forwarding, with a user account and connection code. Its [0.43.0 release](https://github.com/Levminer/cores/releases/tag/0.43.0), published 1 September 2026, contains an Apple-Silicon Mac DMG, Linux packages, Windows installers and headless Linux arm64/x64 archives. This is stronger distribution evidence than a landing page alone. [Website](https://www.coresmonitor.com/), [iPhone listing](https://apps.apple.com/us/app/cores-remote-hardware-monitor/id6751188015).

Source inspection was read-only at current repository commit `12c10802a1de4d52ccbefa5debd5f44486d676ea`, not an installed release test. The Windows service evaluates how long a sensor has exceeded its threshold and sends a hosted push request. The inspected Unix daemon samples, records and streams metrics, but did not establish an equivalent notification evaluator. Its sleep action uses Linux `systemctl`; therefore generic remote-action marketing does not prove Mac-specific action parity. Treat unattended Mac/Linux push and actions as **unverified**, not universally broken. [Windows evaluator](https://github.com/Levminer/cores/blob/12c10802a1de4d52ccbefa5debd5f44486d676ea/platforms/windows/service/Notification.cs), [Unix daemon](https://github.com/Levminer/cores/blob/12c10802a1de4d52ccbefa5debd5f44486d676ea/platforms/unix/daemon/src/main.rs).

The source also supplies self-hosted signaling/dashboard instructions. Its hosted notification endpoint passes notification titles/bodies through its server to Expo, and the iOS privacy label declares linked contact info plus unlinked usage/diagnostics. E2E monitoring is not the same claim as no account or no server-visible notification data. These are privacy distinctions, not a security vulnerability finding. [Repository](https://github.com/Levminer/cores), [push endpoint](https://github.com/Levminer/cores/blob/12c10802a1de4d52ccbefa5debd5f44486d676ea/platforms/interface/web/src/routes/api/notification/%2Bserver.ts), [App Store privacy](https://apps.apple.com/us/app/cores-remote-hardware-monitor/id6751188015).

**Decision implication:** run Cores on the actual Mac/VPS pair before rebuilding this baseline. A phone attention inbox would need to beat device selection, reconnect friction and separate graphs with demonstrated useful context.

## System Stats: closest free-utility-to-paid-cloud analogue

The Stats project’s [support page](https://mac-stats.com/support/) directly says System Stats is developed by the same team and subscriptions support Stats. The free local utility can therefore remain useful while the paid service adds ongoing remote operation. Current live pricing includes 5 machines/15 containers/5 checks/14-day history free without alerts; Pro adds 25 machines, 50 containers, 25 checks, six-month history and three members. This substantially undercuts a novelty claim for a cheap hosted cross-machine dashboard. [Pricing](https://www.system-stats.com/pricing).

The live public demo ranks full disks, unhealthy containers, memory pressure and stale agents as things needing attention. Official marketing describes sustained thresholds, automatic incident resolution and many delivery channels. That is already close to the “tell me when it has been broken for a while” concept, although cross-tool agent/Sentry correlation was not established. [Product](https://www.system-stats.com/).

Its current docs distinguish a Mac system LaunchDaemon from the login-session Stats app; Linux installation requires systemd/root or sudo. Remote control defaults on in statsd but can be disabled while metrics continue. Its pricing FAQ claims EU storage, encryption at rest and TLS, which is a hosted custody model rather than private-iCloud custody. These details create real setup/support tradeoffs even when the entry point is one install command. [Docs](https://www.system-stats.com/docs/), [pricing FAQ](https://www.system-stats.com/pricing).

**Decision implication:** copy the clear free/paid boundary as a model to test, not its entire feature scope. A new service would need a specific reason for this audience to choose it over an established collector ecosystem at €7/month.

## Narrow Mac privacy: already inexpensive or free

Temperatura’s actual App Store listing positions phone heat alerts for unattended AI tasks, exports and long builds. It supports multiple Macs and an iCloud view; the vendor says data stays in the user’s iCloud. Its public FAQ clearly discloses awake/online requirements, remote cadence and sensor limitations. There are too few reviews on the inspected US listing to establish adoption. It is nevertheless a shipping free substitute for the narrow heat-check use case. [App Store](https://apps.apple.com/us/app/temperatura-monitor/id6816390943), [FAQ](https://www.psaico.it/temperatura/en/).

Usage is a broader Apple-device monitoring alternative. Its site markets private iCloud sync; the privacy policy separately discloses anonymous app analytics, Bugsnag diagnostics, RevenueCat purchase analytics and affiliate infrastructure. Device-performance data is described as excluded from those analytics. A privacy-focused product comparison should explain this distinction instead of treating all “private” claims as identical. [Usage](https://usage.pro/), [policy, updated 24 September 2025](https://usage.pro/privacy-policy).

**Decision implication:** “privacy focused” and “Mac readings on iPhone” are baseline comparisons, not established differentiators. The important test is whether pairing, freshness, unattended notifications and useful interpretation are noticeably better for a specific user.

## Local controls and old remote products

- **Amphetamine** is free, with app-running, CPU, battery, network and other keep-awake triggers. This is a strong baseline against charging simply for automated sleep prevention. [Mac App Store](https://apps.apple.com/us/app/amphetamine/id937984704).
- **Macs Fan Control** has a free version with sensor/RPM views and manual/sensor-based fan controls; custom presets are part of its offer. [Official site](https://crystalidea.com/macs-fan-control).
- **iStat Menus** covers local hardware, duration-based rules and fan behavior with a privacy-focused promise. Its live site did not expose the direct checkout price reliably in this research; do not use a guessed number. [Official site](https://bjango.com/mac/istatmenus/).
- **Stats** is free/MIT, with broad local readings. Its README explicitly calls fan control legacy/unmaintained and describes the difficulty of changing sensor keys across Apple SoCs. This is first-party evidence of maintenance burden, not proof that every control app is unsafe. [README](https://github.com/exelban/stats).
- **iStat View** historically monitored Mac/Windows/Linux from iOS with a server agent and port-forwarding setup. Bjango’s current product page explicitly says it is no longer for sale. The reason was not established; its discontinuation does not prove the market is unviable. [Current status](https://bjango.com/ios/istat/), [old getting-started guide](https://diagnostics.bjango.com/help/istat3/gettingstarted/).
- **Pinelet** markets Mac hardware metrics and remote actions on iPhone/web, but explicitly labels itself an MVP in preparation, says push infrastructure is pending and iOS publication is forthcoming. A linked public GitHub releases location returned 404 during this pass. Treat it as evidence of competing intent, not a verified installed alternative. [Official status](https://pinelet.app/).

## User evidence: useful, small and non-representative

1. **Cores, US App Store, 12 December 2025:** a reviewer asks to avoid repeatedly tapping Connect after selecting an already-added device. A 26 June review praises an uncluttered remote temperature display. The inspected storefront has only four ratings. This supports investigating connection friction and simple phone visibility; it does not prove a large paying market. [Reviews](https://apps.apple.com/us/app/cores-remote-hardware-monitor/id6751188015).
2. **Mac Performance Monitor thread, 11–12 September 2026:** a user asks for iPhone access, even a small mobile-friendly web dashboard over VPN. The developer discusses adding remote access. On 2–4 September, another user asks to acknowledge/delete alerts; the developer says some alerts are too trigger-happy. These are concrete remote-access and alert-fatigue anecdotes, not willingness-to-pay evidence. [Original discussion](https://www.reddit.com/r/MacOSApps/comments/1vx31y6/i_made_a_free_open_source_performance_monitor_for/).
3. **Usage, US App Store, 6 January 2025:** a reviewer values convenient menu-bar visibility and describes lifetime pricing as reasonable while saying they have not yet bought it. An August 2025 review disputes helper/sensor accuracy. These show price framing and trust/support concerns; purchase intent is not a completed sale and individual reports do not establish current defects. [Reviews](https://apps.apple.com/us/app/usage-device-monitor-status/id1561788435).
4. **MacBook Pro discussion, 24 September 2024:** one user objects to paying monthly to see Mac stats, followed by clarification about a one-time alternative. This is consistent with strong free/lifetime competition but cannot be generalized to all developers or small businesses. [Original discussion](https://www.reddit.com/r/macbookpro/comments/1fnx497).

## What the research supports testing

- **Remote-Mac owners:** compare a low-cost or one-time companion against Temperatura/Usage/Cores before assuming recurring willingness to pay. The desired outcome is confident unattended work, not a larger sensor grid.
- **Solo founders:** test one Mac + one business VPS + one agent against System Stats and Cores’ business tier. Find the event whose absence actually causes repeated checking or a missed intervention. Ordinary hardware thresholds are already available.
- **Small businesses:** test whether cState publishing plus alerts removes an existing setup/support task. FTP/SFTP is a status publishing destination, not a differentiator in a Mac hardware monitor.
- Keep machine/activity collection separate from prompt/source-code collection. Expose fresh, stale and unavailable states clearly. These are product trust requirements from the observed workflow, not permission to build speculative security machinery.
- Test first useful alert, missed-alert behavior, acknowledge/snooze, recoveries, cross-device reconnect and five-minute return usage. A pretty unified dashboard that still requires nine checks has not solved the stated problem.

## Visual evidence retained

Browser screenshots document only public marketing/pricing/App Store presentation, not hands-on operation:

- [System Stats live monthly pricing](mac-phone-assets/system-stats-monthly.jpg)
- [Cores overview](mac-phone-assets/cores-overview.jpg)
- [Cores phone screenshots: Mac Mini + Hetzner VPS](mac-phone-assets/cores-phone-screenshots.jpg)
- [Temperatura App Store](mac-phone-assets/temperatura-app-store.jpg)

## Follow-up checks before a build decision

1. Install/test Cores and System Stats only with explicit user agreement to the actual software/access scope; this report did not do so.
2. Test notifications with the iPhone locked and both apps backgrounded, and repeat after network changes and Mac sleep/wake.
3. Validate actual Mac model sensor support and remote action permissions; do not inherit a generic feature matrix as proof.
4. Ask prospective users to choose a working alternative and show their most recent missed event. A missing feature list is weaker evidence than an observed broken workflow.
5. Compare a native iPhone attention workflow with the existing web + push solutions. Native UI alone is not enough to establish differentiation.


## Demand evidence and commercial traction follow-up

### What public evidence does and does not establish

| Product | Evidence found | Reasonable commercial inference | Still unavailable |
| --- | --- | --- | --- |
| Cores | On 3 March 2025, a non-maintainer opens a support issue explicitly naming the $9.99 paid version, provides diagnostics and says they love the app. Their intended use is a tower/OSD display and customization. | At least one public purchase self-report for hardware monitoring; a real supported customer workflow. | Verified transaction, paid-customer count, MRR, profit, retention or unattended Mac/VPS segment size. |
| System Stats | Shipping account/agent flow and paid plans attached to an established free Stats project; first-person bug reports show people connecting Macs and Docker hosts. | Real use of the remote product and an existing distribution channel. | Public verified revenue, paid conversion, paid-customer count or whether those reporters pay. |
| Usage | Maker’s guest article reports 1.6 million cumulative downloads; recent Apple reviews include paid/lifetime/subscription self-reports. | Genuine broader device-monitor demand and examples of continued paid use. | Audited downloads/revenue, remote-Mac usage share, active paying population or a viable $10/month opportunity. |
| PingKit | Published App Store apps and recurring tiers. No usable paid-customer or revenue disclosure found in this bounded search. | A competitor has packaged the same local-collector/phone/hosted-check hypothesis commercially. | Verified paid adoption or business viability. No US written reviews in the inspected iOS feed is not evidence of zero customers worldwide. |

Sources: [Cores customer issue #33](https://github.com/Levminer/cores/issues/33), [customer’s intended OSD use](https://github.com/Levminer/cores/issues/33#issuecomment-2695795393), [System Stats remote-use report #3666, 5 October 2026](https://github.com/exelban/stats/issues/3666), [remote installation reports #3693–3695, 17 October 2026](https://github.com/exelban/stats/issues/3693), [Usage maker guest article, 2 July 2026](https://blog.sentry.io/apple-update-breaks-app/), [Apple Usage Mac review feed](https://itunes.apple.com/us/rss/customerreviews/id=1561788435/sortBy=mostRecent/json), [Apple PingKit review feed](https://itunes.apple.com/us/rss/customerreviews/id=6759291812/sortBy=mostRecent/json).

The Usage maker article is first-person disclosure published by a commercial vendor, not an independent audit. It also says Apple API changes repeatedly break readings and describes the resource cost of monitoring a machine without burdening it. Its cumulative downloads concern the broader Usage app ecosystem; the older iOS app (bundle 970353453) and Mac/universal app (1561788435) must not be silently merged into remote-Mac paid adoption.

### Three conflicting customer experiences worth retaining

Apple’s US most-recent feed returned 50 reviews for Usage’s Mac/universal app. The examples below were selected deliberately to include positive paid use, purchase reluctance and the exact cross-device pain; they are not a representative satisfaction sample. Dates are feed timestamps.

1. **Continued paid use, 28 June 2026:** a reviewer reports being a satisfied paying customer for 18 months and says the developer quickly resolved a cross-device subscription-sync issue. A 13 June review separately praises the one-time Pro fee and support. This contradicts a blanket assumption that nobody pays for monitoring convenience.
2. **The user’s exact reliability problem, 4 August 2026:** a reviewer with both Mac and iPhone versions says readings update slowly and iCloud sometimes displays hours-old information, with insufficient docs and email support pending. This suggests a concrete test for a new product: a glance must establish freshness as well as show values. It does not establish that the issue persists in the current version.
3. **Unclear value and purchase boundaries, 30 September / 31 July 2026:** one reviewer says the basic tier did not establish confidence in buying Pro; another self-reports a lifetime purchase that failed to unlock other devices. These point to simple trial/entitlement design and support obligations, not additional metrics.

All three: [Apple’s public Usage review feed](https://itunes.apple.com/us/rss/customerreviews/id=1561788435/sortBy=mostRecent/json).

Cores supplies an important counterweight: its 26 June 2026 iPhone review says a simple remote temperature display already meets the reviewer’s need. The December 2025 reviewer wants less reconnect friction, not more hardware data. The narrow need can already be satisfied cheaply for some people. [Apple Cores review feed](https://itunes.apple.com/us/rss/customerreviews/id=6751188015/sortBy=mostRecent/json).

### Revenue estimates deliberately rejected

No public verified revenue or paid-customer totals for these closest products were located. A discovered ASO directory explicitly derives download estimates from ratings multiplied by a fixed factor; other directories attach estimated revenue without transaction evidence. Those values are excluded from the business recommendation. Pricing pages prove an offer exists, reviews can supply self-reported payment, and download totals can indicate reach; none alone establishes profitable demand for the proposed separate product.

## First-use benchmark: one Mac, one VPS, one iPhone

This is a **documented-path comparison**, not a timed installation benchmark. Nothing was installed, no account was created, no administrator approval was requested, and no physical phone/background-delivery test was performed. A terminal command appearing in documentation is not proof that the complete setup takes one step.

| Path | What a new user has to do | What can be obtained today | Price choice and unresolved boundary |
| --- | --- | --- | --- |
| **Cores** | Download the native Mac package and Linux/headless package. Sign in with Google or Apple, enable remote connections, then connect from the phone/web dashboard with the machine's connection code. No port forwarding is advertised. A license key activates the purchase. | Shipping Mac/Linux releases and an iOS client; hardware views across both machines. The public phone screenshots explicitly show a Mac Mini and Hetzner VPS together. | Seven-day trial. Personal-only Pro $9.99 once/5 devices; Advanced $2.99/device/month permits business use, so two machines would be **$5.98/month**. Installer privilege prompts and unattended Mac/Linux alert parity were not established; do not mark them friction-free. |
| **System Stats** | Create an account. On Mac, either authorize the existing Stats app and enable Monitoring, or install the administrator-level statsd LaunchDaemon. On Linux, install its systemd service with root/sudo, open its device-authorization link in a browser and approve the machine. Check actual dashboard delivery. | Hosted Mac/VPS hardware, containers and endpoints, with a phone-accessible web dashboard. Native service survives desktop logout; the Stats menu app starts with desktop login. | Free covers five machines without alerts. Pro is €7/month or €60/year for 25 machines. Paid alert rules still need a delivery destination. A first-party native iPhone client was not verified. |
| **Beszel + native iOS companion** | Run the hub on a reachable machine, create its admin account, then connect Mac and VPS agents using the hub key/token. Mac has a Homebrew service path; Linux has an install/service path. Install the iOS client, enter the hub URL and authenticate. The phone must be able to reach the hub away from home. | A self-operated Mac/VPS dashboard and native phone charts/alerts without buying a hosted fleet service. Hub operation, updates and reachability remain the user's work. | Beszel and the official-docs-linked iOS client are currently free. Hosting costs depend on the user's infrastructure. Phone push adds a webhook/relay setup described below; it is not automatic merely because charts load. |
| **Existing Sleep Switch companion** | Obtain a compatible released Mac build; run it awake and online. Install the paid iPhone app, enable iCloud with the same Apple Account and retry pairing. Additional direct-build controls have their own Mac permissions; do not treat the free App Store and direct Mac builds as interchangeable. | The current Store listing describes private-iCloud machine status, history and named remote controls. This directly tests the founder's Mac-to-phone need, with no new product account or hosted backend. | Apple metadata currently lists **$2.99 once**, version 2.4.0 released 10 September 2026. The advertised direct Mac download currently returns **404**, so the public acquisition path cannot be treated as a working funnel. Linux/VPS collection is not established by this companion path. |

Sources: [Cores setup/pricing](https://www.coresmonitor.com/), [actual Cores releases](https://github.com/Levminer/cores/releases/tag/0.43.0), [System Stats agent](https://www.system-stats.com/agent), [authorization and platform instructions](https://www.system-stats.com/docs/), [Beszel hub/account setup](https://beszel.dev/guide/getting-started), [Beszel Mac/Linux agents](https://beszel.dev/guide/agent-installation), [documented iOS clients](https://beszel.dev/guide/third-party-integrations/mobile-apps), [Sleep Switch public listing](https://apps.apple.com/us/app/sleep-switch-remote-control/id6800694858), [current Apple metadata](https://itunes.apple.com/lookup?id=6800694858&country=us), [local Mac documentation](/Users/mantas/Git/uncwo/macos-sleep-switch/README.md).

### Beszel phone alerts have a specific extra setup

The official Beszel guide links **Beszel by Bruno Durand, app ID 6747600765**. This is distinct from the separately published **Beszel : Dashboard, app ID 6762127312**. Apple's current metadata reports the former free, version 26.9.4 released 28 September 2026, with 16 US ratings. Do not merge the two apps' pricing, features or reviews. [Linked client](https://apps.apple.com/us/app/beszel/id6747600765), [other client](https://apps.apple.com/us/app/beszel-dashboard/id6762127312).

Read-only inspection of client source at `3165bb835fa00adc16cf3a7f959319e60e60485c` shows the actual push setup: enable notifications and grant iOS permission, generate a webhook in the app, then add its URL as a Generic Webhook in Beszel Settings → Notifications. The default is the developer's notification relay; a custom self-hosted Cloudflare Worker is an alternative. This is source evidence of the setup and data path, not a runtime delivery/privacy audit. [Notification settings](https://github.com/Loriage/Beszel-Swift-App/blob/3165bb835fa00adc16cf3a7f959319e60e60485c/Beszel-companion/UI/Screens/Settings/NotificationSettingsView.swift), [user-facing instructions](https://github.com/Loriage/Beszel-Swift-App/blob/3165bb835fa00adc16cf3a7f959319e60e60485c/Beszel-companion/Localizable.xcstrings), [APNs registration](https://github.com/Loriage/Beszel-Swift-App/blob/3165bb835fa00adc16cf3a7f959319e60e60485c/Beszel-companion/Services/PushNotificationService.swift).

The client README also discloses SSO redirect restrictions and missing widgets when sideloaded. These are documented setup considerations, not reasons to claim ordinary email/password setup fails. [README](https://github.com/Loriage/Beszel-Swift-App).

### Sleep Switch distribution must be repaired before interpreting market response

On 25 October 2026, public GitHub metadata reports latest release `v2.3.4`, published 29 August, with no attached binary assets. A HEAD request to the README/product-page link redirects to `/releases/download/v2.3.4/Sleep-Switch.zip` and returns HTTP 404. Separately, Apple's live US metadata reports the phone app as **Sleep Switch: Remote Control**, $2.99, version 2.4.0, with zero ratings. Zero ratings is not zero sales; no sales account was inspected. [GitHub release API](https://api.github.com/repos/mistermantas/macos-sleep-switch/releases/latest), [advertised download](https://github.com/mistermantas/macos-sleep-switch/releases/latest/download/Sleep-Switch.zip), [Apple metadata](https://itunes.apple.com/lookup?id=6800694858&country=us).

The live public product page still links that Mac download and offers no companion/App Store link. Its broad local/no-helper description also differs from newer optional functionality in the local README; released-build parity needs a specific check before marketing those newer controls. This establishes a concrete delivery/message problem. It does not establish how long the download has been broken or explain all prior sales. [Public page](https://www.uncascade.com/products/sleep-switch/).

This makes the existing companion a smaller **business experiment**, not an already-validated business: repair the promised delivery path, demonstrate a real paired session, compare it with the strongest substitutes, and observe paid/repeat use. A successful $2.99 utility sale would validate that narrow purchase; it would not validate a future $10/month cross-source service.

### Recent first-person evidence: context matters, free alternatives can satisfy

- **23 October 2026, Beszel iOS review:** the reviewer likes the companion but wants the notification to identify which server it concerns. This is an unusually concrete context problem for an attention product to test. It is one self-report, not independent reproduction or proof the current client universally omits names.
- **12 October 2026, the same client:** another reviewer says it works well and looks better than the web interface. A free native companion already satisfies some users; a new product cannot assume a beautiful phone view is absent.
- **17 October 2026, Stats issues #3693–3695:** users reported remote authorization/keychain/device-ID setup trouble; maintainers closed the reports. These show the support work behind a small agent install, not current universal failures or paid conversion.

Sources: [Apple's dated Beszel review feed](https://itunes.apple.com/us/rss/customerreviews/id=6747600765/sortBy=mostRecent/json), [Stats authorization issue](https://github.com/exelban/stats/issues/3693), [keychain issue](https://github.com/exelban/stats/issues/3694), [device-ID issue](https://github.com/exelban/stats/issues/3695). Selected metadata, HTTP status and review timestamps are retained in [first-use observations](mac-phone-assets/first-use-observations.json).

### Close rivals checked against the agent lane

**Awake Qubit** is shipping and directly overlaps keep-awake + phone control + free health alerts. The Store lists $1.99/month, $19.99/year and $49.99 lifetime Pro, one Mac, private iCloud and explicit app-presence rather than job-completion detection. Its detailed setup, administrator requirements and exact account/pairing steps were not verified; the separate site was inaccessible. Do not fill those gaps with assumed Apple-platform behavior. [Store](https://apps.apple.com/us/app/awake-qubit-agent-monitor/id6782208125), [agent report](agent-supervision.md).

**Conductor** now ships iOS and experimental local Mac control. Setup is enable the Mac experiment, add a device, sign into the same account on iPhone, scan the QR and confirm pairing. The Mac must remain awake, online and running Conductor; traffic uses its encrypted relay. Its current price page places mobile under $50/month Pro, but the exact entitlement for the new experimental local-remote path remains unresolved. It is an existing agent workspace purchase, not a $50 hardware-monitor comparison. [Remote setup](https://www.conductor.build/docs/reference/remote-control), [pricing](https://www.conductor.build/pricing), [dated changes](https://www.conductor.build/changelog).

**Critical implication:** collecting these sources into one screen is a feature bundle until it demonstrably removes a repeated decision/reconstruction task. The most defensible next comparison is one real unattended Mac session plus one real production alert, using the configured tools above. Measure whether the person knows what needs attention, which machine/project it concerns, how fresh the evidence is and where to act. More integrations and a new umbrella name do not themselves establish that advantage.
