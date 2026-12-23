# 030 — AI threats in the security center

Status: reviewed and corrected on 2026-12-23, built on the same day, not released. Repos: `monitorbot` (data and web console), `cstate-ios` and `cstate-macos` (apps, shared parts in `cstate-ios/Sources/CStateUI`), `cstate-web` (public guide at `/ai-threats/`). Builds on [028](028-security-autopilot.md).

## Goal

Security gets a new tab, **Threats**. It answers three questions in plain words:

1. Which AI threats concern me?
2. What do I do first?
3. What stops working when I do it?

The best first step is often to turn the thing off. A system that is off or offline cannot be attacked from the internet. So the first choice for each exposed thing is **"Who needs this online?"** with three answers: **Nobody**, **Only us**, **Everyone**. It comes before every other step, for a forgotten test site and for an office fridge. Part 4 shows the sheet.

It is not a news page, a course or a score. Plan 028 says that a part that adds a list to read has failed. This part passes only when a person can open it, close one hole and leave.

## 1. What we learned

### About the attacks

| Fact | What it changes here |
|---|---|
| The methods are old. AI adds speed and number ([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [NCSC UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)) | The steps are ordinary steps in a strict order. No "AI shield" |
| New decoy servers got their first AI-targeted exploit after a median of 107 minutes in 2026. In 2024 it was 19.5 hours ([AWS](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)) | Sign-in and network rules come **before** a thing goes online |
| Switzerland asks for critical fixes on internet-facing systems within 24 hours. If that is not possible, limit access or disconnect ([BACS, 16 Dec](https://www.admin.ch/de/newnsb/e49tO-t4z6Nk)) | "Take it offline until it is fixed" is a normal button, not an emergency |
| Some break-ins reached admin rights in under three hours ([FBI](https://www.ic3.gov/CSA/2026/261113.pdf)) | People decide in advance what cState may do alone |
| A full campaign costs about $145 to $1,500 in AI use ([Check Point, through CSA](https://cloudsecurityalliance.org/artifacts/aof)) | Small companies are worth attacking now. The page never says "you are too small" |
| Tools join small faults into one path ([CERT-EU](https://cert.europa.eu/blog/close-the-doors-before-the-break)) | A threat shows its low findings too, beside the high ones |
| Companies that cleaned up only part were broken into again within hours ([CSA](https://cloudsecurityalliance.org/artifacts/aof)) | Cleanup is a full list: evidence, keys, rebuild, test again |
| In one test, AI models that could contain attacks by themselves were wrong 45% to 82.5% of the time ([CSA](https://cloudsecurityalliance.org/artifacts/aof)) | Ask first, keep undo. The rule from 028 stays |
| Attack agents touched a decoy in 59 of 59 runs ([Tracebit](https://tracebit.com/blog/artex-still-hits-canaries), a seller of decoys, own test) | A decoy key is a cheap alarm. See part 6 |
| Routers and cameras took over 93% of attacks aimed at specific smart devices, mostly by old malware ([Zscaler](https://www.helpnetsecurity.com/2026/12/02/zscaler-iot-malware-attacks-report/)) | Devices belong here, but the page says that AI is not the cause |

### About advice that people follow

| Fact | What it changes here |
|---|---|
| 67 small firms got the same advice in three forms. A guide: 1.38 steps done. An article with actions: 1.48. A tool with steps to tick: **4.00** ([NCSC UK](https://www.ncsc.gov.uk/files/motivating-small-organisations-take-action.pdf)) | Steps with a state, not articles. The sample is small and paid |
| Experts called 118 different actions a "top five" ([Redmiles](https://www.usenix.org/conference/usenixsecurity20/presentation/redmiles)) | We choose. **At most three actions** show first |
| 7% of the steps that owners ticked were wrong or half done (same NCSC study, 133 steps) | Where cState can check, cState sets the tick |
| Owners read long pages quickly and believed that they had done the work (same study) | One threat fits one panel. Steps come before the story |
| AWS counts a hidden failure as passed in its score ([AWS](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-security-score.html)) | No score. An accepted risk stays visible as accepted |
| Real warnings must look different from routine notices ([Vance](https://www.usenix.org/conference/soups2019/presentation/vance)) | Red and amber mark open findings only, never advice |
| Apple says what stops working before you turn on Lockdown Mode ([Apple](https://support.apple.com/en-us/105120)) | Each step has a line "Stops:" before its button |

## 2. The 26 threats

The order is our judgement of harm to a small team, inside five groups. **Proof** has three values: *seen in real attacks*, *shown in tests*, *expected*. **AI's part** is one sentence, and it can say that AI is not the cause.

Each threat has the same six parts: what happens, what to do in order, what not to do, what cState sees today, what is missing, source. The texts below are drafts for the catalogue.

### Servers and websites

**1. Admin pages and ports open to everyone** · `open-door` · seen in real attacks
- **What happens:** AI tools try every address and every port. They find a forgotten panel in hours.
- **Do:** (1) Turn it off if nobody uses it. (2) If only you use it, let only your addresses or your VPN in. (3) If the public needs it, add a passkey sign-in and the newest version. (4) SSH: keys only, no passwords. (5) It was open? Look for new keys, users and jobs since that day.
- **Do not:** move it to another port and call it closed. Docker ports [go around `ufw`](https://docs.docker.com/engine/network/packet-filtering-firewalls/), so test from outside. Do not close SSH from your only session: keep it open and test from a second one.
- **cState today:** rules `port`, `admin`, `listing`, `file`, `origin`, `listener`, `firewall`, `ssh`. The shield `ip_gate` lets only your addresses in, for websites that go through your Cloudflare account. It cannot close Redis or SSH.
- **Missing:** a shield without an end time, and recipes that close a port on the server.
- **Source:** [CISA exposure guide](https://www.cisa.gov/resources-tools/resources/exposure-reduction).

**2. Updates that come too late** · `late-updates` · seen in real attacks
- **What happens:** Tools read a new fix and build the attack from it.
- **Do:** (1) Turn on automatic security updates. (2) Install critical fixes on internet-facing systems within 24 hours. (3) No fix yet, or no time? Take it offline, or let only you in. (4) If the hole was used in attacks, replace keys and end sessions after the update.
- **Do not:** stop at the update. Stolen keys still work after it ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)). Do not rush ordinary updates. They can wait a few days.
- **cState today:** advisories and the CISA list of used holes every 5 minutes, rules `software`, `version`, `updates`, `restart`, automatic updates by the runner.
- **Missing:** step 4 as a follow-up on each exploited finding.
- **Source:** [BACS](https://www.admin.ch/de/newnsb/e49tO-t4z6Nk), [NKSC](https://www.nksc.lt/doc/biuleteniai/Rekomendacijos%20d%C4%97l%20kintan%C4%8Dios%20kibernetini%C5%B3%20gr%C4%97smi%C5%B3%20aplinkos.pdf).

**3. Break-ins that run by themselves** · `agent-attack` · seen in real attacks
- **What happens:** An AI agent plans, tries, fails and tries another way. It can lose its access and return through a second hole.
- **Do:** (1) Decide today what cState may do without you. (2) Send logs to another machine. (3) Leave a decoy key where only an intruder looks. (4) During an attack, use this order, and use it for every taken machine in this plan: **cut the network and keep the power on, save evidence, remove what watches or restarts itself, replace keys from a clean machine, rebuild, test again**.
- **Do not:** wipe first. Do not remove one bad file and call it clean. Do not cut the network of a remote server that you can reach only over that network: use the console of the provider.
- **cState today:** signals `new-key`, `new-user`, `new-job`, `new-program`, `silent`, and the responses from 028.
- **Missing:** decoys. Not in this plan: an alert when a server connects to new places, and a "cut off this server" button. A cut also stops the runner, so cState could not undo it.
- **Source:** [CSA](https://cloudsecurityalliance.org/artifacts/aof), [CISA StopRansomware](https://www.cisa.gov/stopransomware/ransomware-guide).

**4. Forgotten sites and old systems** · `forgotten` · seen in real attacks
- **What happens:** Agents test an old demo site as carefully as the shop.
- **Do:** (1) Turn off staging, demo and old campaign sites. (2) Delete DNS names that point nowhere. (3) No more updates for it? Take it off every network, keep no important data on it and sign in to nothing. (4) Give each test system an end date.
- **Do not:** keep it "for now" without an owner.
- **cState today:** rules `dangling`, `tls`, `software-end`, new hosts and quiet hosts in Surface.
- **Missing:** the question "Still needed?" for a host with no owner after 90 days.
- **Source:** [ACSC end of support](https://www.cyber.gov.au/guidance/end-of-support), [NCSC obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products), [Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign).

**5. Weak doors in your own app** · `own-app` · seen in real attacks
- **What happens:** Agents try each reset form, each record number and each API address, and join small faults.
- **Do:** (1) List the entry points of your most important app: sign-in, sign-up, reset, upload, API, admin. (2) Check that each record belongs to the person who asks. (3) Limit requests per account and token. (4) Run a cState test.
- **Do not:** limit by address only. One agent used about 290 addresses and over 40 accounts ([Perplexity case](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/)).
- **cState today:** tests `access`, `idor`, `roles`, `injection`, `session`, the AI code scan, rules `api`, `cors`.
- **Missing:** a button that opens the test form with these checks ticked.
- **Source:** [FBI, 5 Dec](https://www.ic3.gov/PSA/2026/PSA261205).

**6. Old firewalls, routers and VPN boxes** · `edge` · seen in real attacks
- **What happens:** These boxes face the internet all day, and many get no more updates.
- **Do:** (1) Turn off management from the internet today. (2) Turn on automatic updates. (3) Replace a box without support.
- **Do not:** unplug or reset your only router before you have the sign-in details of your provider.
- **cState today:** rule `admin` knows Ivanti, Citrix, FortiGate, GlobalProtect and SonicWall pages.
- **Missing:** support end dates for these products.
- **Source:** [FBI on old routers](https://www.ic3.gov/PSA/2025/PSA250507), [FBI on router hijacks](https://www.ic3.gov/PSA/2026/PSA260407).

### Code and AI tools

**7. Keys left in code and files** · `keys` · seen in real attacks
- **What happens:** Tools read public code and its history. Microsoft saw five minutes from a GitHub search to data in a cloud vault.
- **Do:** (1) Treat a visible key as stolen. Revoke it, also if something stops for a while. If a machine was taken too, follow the order of threat 3 first. (2) Make a new one with fewer rights and an end date. (3) Read where the old key was used. (4) Turn on push protection.
- **Do not:** only delete the line. The key stays in the history.
- **cState today:** secret scan, `script-secret`, and `file` when the public file holds keys or a database copy.
- **Missing:** key replacement, step 6 of plan 028.
- **Source:** [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [GitGuardian](https://www.gitguardian.com/state-of-secrets-sprawl-report-2026).

**8. Poisoned packages** · `packages` · seen in real attacks
- **What happens:** A worm published 2,212 bad versions of 444 npm packages in under four hours.
- **Do:** (1) Use a lock file, and wait a few days with ordinary updates. (2) Block install scripts. (3) Keep long-lived keys out of build jobs. (4) Installed a bad version? Follow the order of threat 3. Replace the keys from a clean machine, last the GitHub token.
- **Do not:** revoke the stolen GitHub token first. One worm watches the token and [deletes the home folder](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/) when it stops working. Save evidence, remove the watcher, then revoke.
- **cState today:** package watch, and a hold on new install scripts, new publishers and lost provenance.
- **Missing:** the cleanup order as a response text.
- **Source:** [StepSecurity](https://www.stepsecurity.io/blog/chaindrop-npm-worm), [SANS](https://isc.sans.edu/diary/33218).

**9. Poisoned AI add-ons** · `ai-addons` · seen in real attacks
- **What happens:** Skills, MCP servers and project files run with all the rights of your AI tool. Snyk found a critical problem in 534 of 3,984 skills.
- **Do:** (1) Install add-ons from people you know, and pin the version. (2) Read `.claude/settings.json`, `.mcp.json` and `.vscode/tasks.json` before you open a stranger's project. (3) Open unknown projects in a container without keys.
- **Do not:** put keys into an MCP file.
- **cState today:** the secret scan reads these files.
- **Missing:** a scan rule for hooks, for keys in MCP files and for tasks that start when a folder opens. The same check before cState installs a skill (plan 025).
- **Source:** [Snyk](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/), [Check Point](https://research.checkpoint.com/2026/rce-and-api-token-exfiltration-through-claude-code-project-files-cve-2025-59536/).

**10. AI servers without a sign-in** · `ai-servers` · seen in real attacks
- **What happens:** Ollama, Open WebUI, Langflow and similar tools are often open. Of 36,769 that one scan reached, 2% asked for a sign-in.
- **Do:** (1) Let it listen on `127.0.0.1` only. (2) Reach it through a VPN or a tunnel with sign-in. (3) Was it open? Treat it as taken, and follow the order of threat 3. (4) Update Langflow, Flowise, LiteLLM and n8n first.
- **Do not:** trust an address that is hard to guess.
- **cState today:** knows n8n and Jupyter pages.
- **Missing:** the other products and ports 11434, 4000, 5678, 7860 and 8188.
- **Source:** [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-exposed-ai-endpoints-20260915-csa-styled/), [Wiz](https://www.wiz.io/blog/ai-infrastructure-honeypot), [Sysdig](https://www.sysdig.com/blog/jadepuffer-agentic-ransomware-for-automated-database-extortion).

**11. Stolen AI keys and surprise bills** · `ai-bills` · seen in real attacks
- **What happens:** Thieves sell your model access. One case cost over $100,000 in a day.
- **Do:** (1) Set a spending limit and an alert at each AI provider. (2) Use one key for each app, with only the models it needs. (3) Revoke keys that nobody uses.
- **Do not:** share one key across the team.
- **cState today:** finds leaked keys.
- **Missing:** an alert when AI use jumps.
- **Source:** [Google](https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models).

**12. AI agents with too much access** · `agent-access` · accidents seen, theft shown in tests
- **What happens:** An agent does what its keys allow. One coding agent deleted a company's production database and its backups in nine seconds. There was no attacker. Text on a web page or in a mail can also mislead an agent.
- **Do:** (1) Give each agent its own account with rights for its task only. (2) Make it ask before it deletes, pays, sends, publishes or changes access. (3) Keep production keys off the machines where agents work. (4) An agent that reads mail or web pages gets no keys for important actions.
- **Do not:** use a sentence in a prompt as the lock.
- **cState today:** the test check `agent`. The runner has a sandbox and named commands only.
- **Missing:** a check for tokens with full rights.
- **Source:** [The Register](https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442), [six agencies](https://www.cyber.gc.ca/en/guidance/careful-adoption-agentic-ai), [Unit 42](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/).

**13. AI-built apps with open data** · `ai-built` · seen in real attacks
- **What happens:** The app works, but the database answers everyone. One site showed 1.5 million API tokens this way.
- **Do:** (1) Sign in as a second user and try to open the first user's data. (2) Turn on access rules for each table (Supabase calls them row level security). (3) Check rights on the server, not in the page. (4) Keep the service key out of the page.
- **Do not:** ask the same chat that built the app if it is safe. Test it.
- **cState today:** finds an old-style Supabase admin token (`service_role`) in page scripts. Tests `access` and `idor`.
- **Missing:** the new Supabase key form `sb_secret_`, and tables that answer everyone.
- **Source:** [Wiz](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys).

### People and accounts

**14. Stolen sign-ins** · `sign-ins` · seen in real attacks
- **What happens:** AI writes good phishing mails. A stolen session or an approved app goes past the second factor.
- **Do:** (1) Use passkeys for mail, domain, hosting, GitHub and bank first. Save a second passkey on another device. (2) Keep a second admin account, so nobody is locked out. (3) Block sign-in by a typed code from another device (Microsoft calls it device code flow) if nobody needs it. (4) Remove apps that you do not know from your accounts. (5) Account taken? Block its sign-in from the second admin account and end its sessions. Take pictures of its mail rules, devices and apps, then remove them. Set a new sign-in.
- **Do not:** stop at a new password. It does not remove an app's access. Do not block your only admin account.
- **cState today:** nothing.
- **Missing:** identity watch, step 4 of plan 028.
- **Source:** [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/), [FBI](https://www.ic3.gov/PSA/2026/PSA260901).

**15. Suppliers with a key to your account** · `suppliers` · seen in real attacks
- **What happens:** Attackers took stored credentials from an Ivanti cloud service. They signed in to customers' Microsoft accounts as the Ivanti app.
- **Do:** (1) List the apps and suppliers that can enter your accounts. (2) Remove those you do not use. (3) Give the others fewer rights. (4) A supplier has a breach? Remove its access yourself, today.
- **Do not:** wait for the supplier's mail.
- **cState today:** supplier list, news and `supplier` findings.
- **Missing:** the permissions of each app (identity watch).
- **Source:** [Microsoft, 22 Dec](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/).

**16. Fake voices, faces and invoices** · `fakes` · seen in real attacks
- **What happens:** A few seconds of audio make a voice you know. The caller wants a payment or a new bank number.
- **Do:** (1) Call back on a number that you already have. (2) Let two people approve each new bank account. (3) Agree on a secret word. (4) Paid already? Call the bank first, then the police.
- **Do not:** use the phone number in the message.
- **cState today:** rule `mail` checks SPF and DMARC for your own domain. That stops forged mail from your name, not calls.
- **Missing:** nothing to build. This is a self-check.
- **Source:** [FBI](https://www.ic3.gov/PSA/2025/PSA251219), [FBI yearly report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf).

**17. Fake support and pasted commands** · `fake-support` · seen in real attacks
- **What happens:** A page or a caller gives you a command to paste, or asks for a sign-in reset.
- **Do:** (1) Tell the team: no real website asks you to paste a command. (2) Reset a sign-in only after a call back. (3) Pasted one? Disconnect, then change passwords from another device.
- **Do not:** blame the person. You want the next report fast.
- **cState today:** nothing. **Missing:** nothing to build. This is a self-check.
- **Source:** [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/), [CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a).

**18. Company data in private AI accounts** · `private-ai` · seen in surveys
- **What happens:** 67% of people who use AI at work do it with an account that the company does not control.
- **Do:** (1) Give the team one approved tool with company accounts. (2) Write one rule: no customer data, keys or contracts anywhere else. (3) Check the setting for training on your data.
- **Do not:** forbid AI without a replacement. People then hide it (our judgement).
- **cState today:** nothing. **Missing:** nothing to build. This is a self-check.
- **Source:** [Verizon DBIR 2026](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf).

**19. Bots that wear your site down** · `bots` · seen in real attacks
- **What happens:** AI crawlers, fake accounts and floods of requests cost money and time. AI is not the cause of most floods.
- **Do:** (1) Cache the pages that cost the most. (2) Limit costly actions per account. (3) Confirm the email address before anything costly. (4) Turn on Under Attack mode for an hour when it hurts.
- **Do not:** block all bots. Search engines and uptime checks are bots.
- **cState today:** monitors, the shield `under_attack`.
- **Missing:** nothing in this plan.
- **Source:** [Wikimedia](https://diff.wikimedia.org/2025/04/01/how-crawlers-impact-the-operations-of-the-wikimedia-projects/), [Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2026-q3/).

### Macs and iPhones

Added on 2026-12-23 after the first build. They show when someone answers yes or "Not sure" to "Do you or your team use Macs or iPhones?". A person ticks every step, because cState does not look into these devices.

**20. iPhones and Macs that miss updates** · `apple-updates` · seen in real attacks
- **What happens:** Criminals use ready-made kits against old iPhones. Google described two in March 2026, Coruna and DarkSword. Neither works on the newest iOS. On 21 December 2026 Apple fixed one more hole that attackers may have used.
- **Do:** (1) Install the newest update. (2) Turn on automatic updates and Background Security Improvements. (3) Replace devices without updates. After a spyware warning from Apple: check it at account.apple.com, then turn on Lockdown Mode.
- **Source:** [Apple](https://support.apple.com/en-us/150281), [Google on Coruna](https://cloud.google.com/blog/topics/threat-intelligence/coruna-powerful-ios-exploit-kit), [Google on DarkSword](https://cloud.google.com/blog/topics/threat-intelligence/darksword-ios-exploit-chain).

**21. Fake apps and other ways into a Mac** · `mac-fakes` · seen in real attacks
- **What happens:** Fake pages for ChatGPT and Claude Code give people a command to paste. It copies passwords, browser sign-ins, files and keys.
- **Do:** apps from the App Store or the maker, start-up items, browser extensions, firewall and sharing, a passphrase for SSH keys. One order for a Mac that is taken.
- **Source:** [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/05/06/clickfix-campaign-uses-fake-macos-utilities-lures-deliver-infostealers/), [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-macsync-clickfix-macos-ai-tool-infostealer/).

**22. A lost or stolen iPhone or Mac** · `apple-lost` · seen in real attacks, AI is not the cause
- **What happens:** A thief who saw the passcode can change the Apple Account and lock the owner out.
- **Do:** Stolen Device Protection, Find My, a backup, a longer passcode, FileVault with a fast screen lock, device management for companies. One order for a device that is gone.
- **Source:** [Apple on Stolen Device Protection](https://support.apple.com/en-us/120340), [Apple on a stolen iPhone](https://support.apple.com/en-us/120837).

**23. A stolen Apple Account** · `apple-account` · seen in real attacks
- **What happens:** A caller who says they are from Apple asks for the code that just arrived.
- **Do:** never give a code, remove unknown devices and numbers, a recovery contact, Advanced Data Protection, two security keys. One order for an account that is taken.
- **Source:** [Apple on fake calls](https://support.apple.com/en-us/102568), [Malwarebytes](https://www.malwarebytes.com/blog/news/2026/02/apple-pay-phish-uses-fake-support-calls-to-steal-payment-details).

**This Mac.** The Mac app reads four settings of its own Mac: FileVault, the firewall, macOS updates and the screen lock. They show in the block **This Mac** and in threats 20, 21 and 22, with a button that opens the right page of System Settings.

- The readings stay in the memory of that Mac. They go to no server and never tick a step, because a step counts for the whole team.
- The App Store version cannot read them. In its sandbox `fdesetup` says "Off" when FileVault is on. That version shows what each setting should be and opens the page.
- A screen lock counts as slow after more than one minute. A waiting new big macOS is not a missing update.

### Other devices at work and at home

**24. Cameras, TV boxes, fridges and other gadgets** · `gadgets` · seen in real attacks, AI is not the cause
- **What happens:** Old devices join botnets or give a way into the office network. Some cheap TV boxes come infected.
- **Do:** (1) Ask: does it warn anyone? If not, and it works without Wi-Fi, take it off Wi-Fi. (2) Unplug no-name TV boxes for good. (3) Put the rest on a guest network. (4) On the router, turn off remote access and automatic port opening (UPnP). (5) Replace it when updates end.
- **Do not:** disconnect a thing that warns or protects people: smoke, gas, carbon monoxide and water alarms, security cameras, lifts, medical devices, heating, door locks, card terminals, freezers and medicine fridges with a temperature alarm. Ask the person who runs them.
- **cState today:** nothing. **Missing:** the device list in part 3.
- **Source:** [Consumer Reports](https://innovation.consumerreports.org/the-last-hurrah-how-to-handle-and-harden-unsupported-iot-devices/), [NCSC UK](https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home), [FBI](https://www.ic3.gov/PSA/2026/PSA260312).

### Safety net

**25. Backups that an attacker can delete** · `backups` · seen in real attacks
- **What happens:** Attackers delete the backups first. With the same account, that takes one command.
- **Do:** (1) Ask: can the account that runs production delete the backups? If yes, fix this first. (2) Keep one copy offline or locked against changes. (3) Restore one file today, and the whole system once a quarter.
- **Do not:** count a copy on the same disk or in the same account.
- **cState today:** a heartbeat monitor can watch a backup job.
- **Missing:** a button that creates this monitor, and a reminder for the restore test.
- **Source:** [CISA StopRansomware](https://www.cisa.gov/stopransomware/ransomware-guide), [Sysdig](https://www.sysdig.com/blog/jadepuffer-agentic-ransomware-for-automated-database-extortion).

**26. Traffic saved today, read later** · `quantum` · expected, and the work starts now
- **What happens:** An attacker can store your encrypted traffic now and open it later with a quantum computer. AI brings the date closer: in December 2026 OpenAI and Anthropic each found weaknesses in the mathematics behind some cryptography in use today. The new post-quantum standards are not affected. The NSA asks for immediate work, and Microsoft moved its own target to the end of 2027.
- **Do:** (1) Start with one important service in the next 30 days. (2) SSH: use a current OpenSSH on both sides and check the key exchange. (3) Websites: TLS 1.3 with `X25519MLKEM768`, at the CDN **and** at your own server. (4) VPN: ask the vendor, or add a pre-shared key to WireGuard. (5) Ask suppliers what works in production today.
- **Do not:** turn off the classic exchange. Use both together, which is what "hybrid" means.
- **cState today:** nothing.
- **Missing:** both checks. We tested them on 2026-12-23, see part 6.
- **Source:** [OpenAI and Anthropic](https://openai.com/index/joint-statement-recent-advances-cryptography/), [NSA](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF), [CSA](https://cloudsecurityalliance.org/accelerating-pqc), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/).

**Left out on purpose:** malware that rewrites itself (few cases, no separate step for you), invented package names (tests only, step 8.1 covers it), fake job applicants (add it when a hiring team uses cState), faked-image blackmail (a personal emergency, not a dashboard row).

## 3. Can it go offline?

This is the picture of the page, like the ribbons in plan 029. Everything that cState knows stands in one of three lanes: **Everyone**, **Only you**, **Off**. The work is to move things to the right. What cState cannot prove stands in a fourth, quiet group under the lanes: **cState cannot tell**. It is never counted as safe.

### What goes where

| Thing | First choice | If it must stay online | What stops |
|---|---|---|---|
| Staging, demo, old campaign site | Off | Only you, with an end date | Old links. Leave a redirect |
| Admin page, database, SSH | Only you | Passkey sign-in, newest version | Access from new places until you add them |
| AI model server | Only this machine | VPN or tunnel with sign-in | Direct use from other devices |
| Fridge, washing machine, oven, kettle. First ask: does it warn anyone about temperature or water? If yes, leave it | Off Wi-Fi | Guest network | App control, alerts, updates |
| No-name TV box | Unplug it, do not use it again | No good option | The box |
| Camera without a security job, network storage | View it on your own network only | Own network, in through a VPN | Viewing from outside, cloud copies, updates |
| Printer, meeting screen, office TV | Block its internet access in the router | Own network | Scan to email, updates |
| Computer without updates | Off every network, no accounts on it | Alone on its own network | Mail and web on it |
| Router or firewall without updates | Turn off remote management today, then replace it | No good option | The internet, during the change |
| Card terminal, lift, heating, door lock, medical device, security camera, and every alarm: smoke, gas, water, burglar, freezer | **Leave it.** Ask who runs it | Own network, change it outside working hours | Ask first |
| Machine or building controller | Remove its direct internet or mobile link, with the operator | VPN with sign-in | Remote service until the VPN works |

Two rules under the table on the page:
- A device that is offline gets no updates. Before it goes online again, update it first.
- Some devices join a known Wi-Fi again after a power cut. Remove the network from the device, not only from the app.

The first rule and the second rule are our own practical advice. The sources support the choice, not these details. Test both with two devices before release.

### Close for a break

CERT-EU asks teams to decide before a holiday which systems to turn off. One button, **Close for a break**, opens a sheet:

1. The end date.
2. Everything in **Everyone** that is not "meant to be public". A site behind your Cloudflare account has a tick, and cState closes it. The other things are a list to turn off by hand, with a tick for the person.
3. Who is on duty, and what cState may do without a call.

On the end date cState **asks** before it opens anything again. Nothing reopens by itself. **Open again** works at any time.

## 4. The page

**Audience:** a developer or a small team, on a normal work day, with ten minutes. Not in the middle of an attack. That is the job of Responses.
**Mode:** a tool. Quiet, exact, familiar. The three lanes are the one visual idea. Everything else uses the parts that Security has.

### Place

- Web console: a tab **Threats** between Repositories and Setup. Mac: an area **Threats** between Code and Setup. iPhone: a row under "Areas" in Security.
- The Security overview gets one line when something is open: "3 holes to close first" with **Open threats**. No badge on the tab, no push, no weekly mail.
- The detail of a finding gets one row: "Part of: Admin pages and ports open to everyone".

### Web console

```
Findings  Responses 1  Updates  Servers  Surface  Tests  Repositories  Threats  Setup

Do first
 1  Decide who can open Grafana                                   5 min   [ Choose who gets in ]
    admin.example.com answers everyone, without a sign-in.
 2  Close Redis on web-1                                         10 min   [ Show how ]
    Port 6379 is open to the internet.
 3  Are there cameras, TV boxes or smart kitchen devices at work?         [ Yes ] [ No ] [ Not sure ]

Who can reach it                                       Checked 4 min ago  [ Close for a break ]
 Everyone  3                      Only you  3                     Off  3
 ──────────────────────────────   ─────────────────────────────   ────────────────────────────
 ▲ admin.example.com          ⋯   web-1 · SSH                 ⋯   staging.example.com       ⋯
   Grafana, no sign-in              Closed from outside              Off since 20 Dec
 ▲ web-1 · Redis 6379         ⋯   intern.example.com          ⋯ ▲ old-shop.example.com      ⋯
   Answers from outside             Only your addresses              Points to a name that is gone
   www.example.com            ⋯   Office camera               ⋯   Office fridge             ⋯
   Meant to be public               Own network, you said so         Off Wi-Fi, you said so
                                                                     + Add a device
 cState cannot tell  1
   db.example.com                                                    No answer from cState

Threats                                             [ All 26 | Open 3 | To answer 9 | Not for you 4 ]
 Servers and websites
 ◎  Admin pages and ports open to everyone            2 open                                      ›
 ⟳  Updates that come too late                        Nothing open, checked 4 min ago             ›
 ⌂  Forgotten sites and old systems                   1 open                                      ›
 Code and AI tools
 ⚿  Keys left in code and files                       Nothing open, checked 2 h ago               ›
 ▣  AI servers without a sign-in                      Your answer is needed                       ›
 Safety net
 ⛁  Backups that an attacker can delete               You said done, 23 Dec                       ›
```

### Detail, in the sheet at the side

```
Admin pages and ports open to everyone                                    ×
2 open. Checked 4 min ago.                               [ Check again ]

Here
 ▲ High       Grafana answers everyone           admin.example.com       ›
 ▲ Critical   Redis answers the internet         web-1 · port 6379       ›

Do this
 1  Turn it off if nobody uses it                                 10 min
    Stops: the page, for your team too.
    [ Show how ]                           cState checks this step itself
 2  Let only your addresses in                                     5 min
    Stops: access from new places until you add them.
    [ Choose who gets in ]                 cState checks this step itself

If it was open
 3  Look for someone who is already inside                        20 min
    Look for new keys, users and jobs since the day it opened.
    [ Open servers ]

Do not
 Do not only change the port number. Tools try every port.

Why now
 AI tools try every address and every port. New decoy servers got their
 first AI-targeted exploit after a median of 107 minutes in 2026.
 Seen in real attacks · AWS, 3 Dec 2026 ↗

 [ Accept this risk… ]   [ Hide this threat ]
```

### Who needs this online?

This sheet opens from **Choose who gets in** and from the menu of a row. It is the first choice for each exposed thing.

```
Who needs admin.example.com online?                                       ×
 ( ) Nobody            Turn it off. cState shows the steps and checks again.
 (•) Only us           Only your addresses can open it.
 ( ) Everyone          It is meant to be public.

 These addresses stay in
   203.0.113.0/24
   198.51.100.7
 Is the address that you use now in this list? If not, the site closes for
 you too. You can end this here at any time.
 cState checks this site from 192.0.2.4. That address is not in the list,
 so its monitors will report the site as down.

 Until   [ I end it | 1 hour | 1 day ]
 [ Let only us in ]
```

**Only us** has a button only when all of this is true. Else it shows how to do it by hand, and why cState cannot:

- the page goes through Cloudflare, and the site belongs to the connected Cloudflare zone,
- the connection has your addresses,
- the server behind it does not answer directly (no open `origin` finding),
- it is not the address of cState itself, because then nobody could end the gate.

After the gate is up, cState opens the page from its own address. The page moves to **Only you** only when Cloudflare refuses that request. When the address of cState is on the list, it stands under **cState cannot tell**: "The gate is on. cState's own address is allowed, so it cannot test it."

### iPhone

```
‹ Security        Threats
Do first
┌──────────────────────────────┐
│ Let only your team open      │
│ Grafana                      │
│ admin.example.com answers    │
│ everyone.                    │
│ [        Let only us in     ]│
└──────────────────────────────┘
 2 more                        ›
Who can reach it
[ Everyone 4 | Only you 3 | Off 2 ]
 ▲ admin.example.com           ›
 ▲ web-1 · Redis 6379          ›
Threats
 Servers and websites
  Admin pages and ports        ›
  open to everyone
  2 open
```

### Do first

- **At most three rows.** One of them can be a question, and it comes last.
- Order, with no number on the screen: a hole that is used in attacks, then "everyone can reach it", then the severity, then the order of the catalogue. An exposed thing always starts with "Who needs this online?".
- After the open holes and one question, free rows show the first steps that only a person can do, for example a passkey for the mail account.
- A thing that a response already works on does not count. Its row in the list says "cState is on it".
- Signs of a break-in never show here. They go to Responses, and this block says "A response needs you first" with **Open responses**.
- Only row 1 has a primary button. The other rows have secondary buttons.
- "No open holes in the last check" shows only when no critical or high finding is open **anywhere** in Security, also outside this tab, and at least one check ran. It never says "secure" or "protected". Without a check it says "cState has not checked anything yet".

### Questions

cState asks only what it cannot see. One question at a time, with **Yes**, **No**, **Not sure**. "Not sure" counts as yes. The answers hide the threats that do not concern the team. All answers can be changed under "What cState knows about you" at the end of the page.

1. Do other people work with you?
2. Does anyone use AI tools that can run commands or change files?
3. Do you run AI models or AI tools on your own machines?
4. Did an AI tool build an app that holds other people's data?
5. Do you or your team use Macs or iPhones?
6. Are there cameras, TV boxes or smart kitchen devices at work?
7. Do suppliers or apps have access to your Microsoft, Google or GitHub account?
8. Do you pay invoices by bank transfer?
9. Do you have backups?

Servers, code, domains and public sign-in pages need no question. cState knows them from its own data.

### States of a threat

The first state in this table that fits wins.

| State | Words in the row | When |
|---|---|---|
| Accepted | "Risk accepted by Ana until 1 Mar" | A person accepted it, with a reason and an end date of at most 180 days. It covers the findings of that day. A new finding opens the threat again |
| In work | "cState is on it" | A response is running for all of its open findings |
| Open | "2 open" with the worst severity | An open finding belongs to it. This also beats "Not for you", because a fact beats an answer |
| Not for you | in its own filter | The answers say so, or a person hid it |
| To answer | "Your answer is needed" | Its question has no answer |
| Not checked | "Not checked. Add a domain" | It has automatic checks, but no domain, server or repository that they can look at |
| Yours to check | "Nothing open, 2 steps for you" | A step without an automatic check has no tick |
| Done by you | "You said done, 23 Dec" | It has only steps for a person, and all have a tick. After 180 days it asks again |
| Nothing open | "Nothing open, checked 4 min ago" | Every check that can run did run. The time is the oldest of the last checks |

When a check failed, or a server is silent, the row adds "1 not reached". The sheet names it.

A person cannot tick a step while cState still sees the hole. The answer then says what it sees: "Port 6379 is open to the internet on db.example.com."

Steps that help only after a break-in stand in their own block, "If it happened". They have no tick and never count as open work.

### States of the page

| State | What shows |
|---|---|
| Loading | Grey rows of the same size (`Skeleton`, `CSMacSkeleton`) |
| No server, domain or repository yet | The questions and the threats work without any setup. The lanes show the device list and **Add a domain** |
| Read only | Everything is readable. Buttons that change something say who can do it |
| Check failed | "The last check of admin.example.com failed at 14:02." The old state stays, with its time |
| Old MonitorBot | The overview has no `threats` block, so the apps do not show the area. `Tab.older` is not enough: it only knows servers from before plan 028 |

### Look

- **Flat rows, hairlines between them, one surface.** No cards in the console and on the Mac, no shadows, no gradients. The iPhone uses the same flat rows.
- **Color means state.** Red and amber stand only beside open findings, always with an icon and a word. Lane titles, threat icons and advice are ink and grey. The one primary button uses the primary button of the app it is in: ink in the console, orange with black text on the Mac and the iPhone. While the sheet is open, only the sheet has one.
- **Size by use:** page title, then 18 px block titles, then 15 px row titles at weight 600, then 13 px notes. On the Mac: 21, 17 or 13, and 11 pt, from `CSMacKit`. No new sizes.
- **Reading width** of steps: 60 to 70 characters. Numbers use tabular figures.
- **Lanes:** three equal columns above 900 px. Between 700 and 900 px, **Off** folds to one line. Below 700 px, a segmented control. Each lane shows six rows, then "9 more".
- **Light and dark** come from the tokens in `style.css` and `CSMacKit.swift`. No new colors.

### Motion

- A thing that moves to another lane travels there in 220 ms (`settleRows` on the web, `CSMac.ease(0.22)` on the Mac). This is the only larger movement, because it shows the result of the work.
- Buttons answer on press. The sheet opens and closes on the same side.
- A finished step gets its tick in place. No confetti, no progress ring, no number that counts up.
- With reduced motion, things fade in 150 ms and do not travel.

### Access

- The lanes are three lists with headings. After a move, a screen reader hears: "admin.example.com moved to Only you."
- J, K, Return and Escape work as in Findings. Each lane row has a menu with **Choose who gets in**, **It is meant to be public** and **Open details**. No menu item claims to turn a thing off, because cState cannot do that. Dragging is never needed.
- The address holds the filter and the open threat, so a colleague can open the same place.
- Touch targets are at least 44 px. Text size settings of the Mac and the iPhone apply.

### Words

Rules: 15 words or fewer in a step. The verb first. Say what stops. No "AI-powered", "threat landscape", "attack surface", "posture" or "mitigate" on the screen.

| Not this | This |
|---|---|
| Reduce your attack surface | Turn off what you do not use |
| Critical exposure detected! | Redis answers the internet |
| Implement least privilege | Give it rights for this task only |
| You are protected | No open holes in the last check |
| Enable phishing-resistant MFA | Use a passkey |
| IoT hardening | Cameras, TV boxes, fridges and other gadgets |

### Shared parts to use

| Need | Web console (`ui.mjs`, `security-view.mjs`) | Mac and iPhone |
|---|---|---|
| Tab | `Tabs`, a new key in `ids` and `files` | `CSMacSecurityTabs.areas`, `CSMacSecurityModel.Tab`, `CSWork.Place` |
| Rows | `Row` with `.sec-finding` | `CSWorkRows`, `CSWorkRow`, `CSWorkLink`, `CSMark` |
| Block title | `section` | `CSWorkGroup` |
| Filter | `Tabs({mode:'radio'})` | `CSMacSegmented`, `CSSegmentedPicker` |
| Detail | `Sheet`, `sheetHead`, `facts`, `Disclosure` | `CSMacSide`, `CSWorkScreen` |
| Fix button | `Button`, `ConfirmAction` | `CSWorkFixButton`, `CSWorkAsk` |
| Commands to copy | `CodeExcerpt` | `CSWorkCode` |
| Menu on a row | the menu inside `SplitButton` (`.ui-menu`). Make it one shared `Menu` | `CSMacMoreButton`, `CSMenuItem` |
| Empty and loading | `EmptyState`, `Skeleton` | `CSWorkState`, `CSWorkEmpty` |

New parts: the lanes (`Lanes` in `ui.mjs`, `CSWorkLanes` in SwiftUI) and the step row with its number, time and "Stops:" line. Nothing else.

## 5. Data

```
threat-guide.js (texts, steps, rules) ─┐
findings, hosts, servers, responses ───┼─▶ guide.js ─▶ GET /v1/security/threats ─▶ console and apps
answers, ticks, accepted, devices ─────┘
        (security.json → main.threats)
```

`security/threats.js` exists and reads the news. The new files are `threat-guide.js` (catalogue, like `checklist` in `pentest.js`) and `guide.js` (state).

```js
// security/threat-guide.js
{ id: 'open-door', group: 'servers', title: 'Admin pages and ports open to everyone',
  happens: '…', ai: '…', proof: 'real',                    // real | tests | expected
  rules: ['surface:port', 'surface:admin', 'server:listener', 'server:firewall'],  // each rule has one owner
  needs: null,                                              // or the id of a question
  steps: [{ id: 'only-us', title: 'Let only your addresses in', minutes: 5, stops: '…', how: '…',
            check: ['surface:port', 'surface:admin'],       // cState sets this tick. Without it, the step is for a person
            after: false,                                   // true: only after a break-in, no tick
            action: 'reach' }],                             // reach, fix, test, monitor, decoy, break or a place to open
  avoid: ['…'], sources: [{ name: 'AWS', date: '2026-12-03', url: '…' }], reviewed: '2026-12-23' }
```

```js
// security.json → main.threats
{ answers: { devices: 'yes', ai_tools: 'unsure' },
  steps: { 'backups/separate': { state: 'done', by: 'usr-…', at: '…' },
           … },
  accepted: { edge: { by: 'usr-…', reason: '…', until: '2027-03-01', findings: ['fnd-…'] } },
  hidden: { bots: { by: 'usr-…', at: '…' } },               // "Hide this threat"
  gone: { 'staging.example.com': '2026-12-20T…' },          // hosts that left, for the lane Off
  decoys: [{ id, name, token, hits: [] }], breaks: [{ id, until, hosts, duty, state }],
  devices: [{ id: 'dev-…', name: 'Office fridge', kind: 'kitchen', lane: 'off', by: 'usr-…', at: '…' }] }
```

| Route | Rights | What |
|---|---|---|
| `GET /v1/security` | `security` | new block `threats {open, first}`. The apps show the area only when it is there |
| `GET /v1/security/threats` | `security` | `first` (0 to 3), `clear`, `reach {everyone, only_you, off, unknown}`, `threats [{id, group, title, state, open, worst, line}]`, `question`, `answers`, `break` |
| `GET /v1/security/threats/:id` | `security` | texts, steps with state and proof, its findings |
| `PATCH /v1/security/threats` | `security` and `admin` | `answers`. "Still needed?" is `PATCH /v1/security/hosts/:name {needed: true}` |
| `PATCH /v1/security/threats/:id` | `security` and `admin` | `steps` with `done` or `todo`, `accept {reason, until}` or `null`, `hidden` |
| `POST /v1/security/threats/:id/check` | `security` and `admin` | "Check again" for the domains, hosts and packages of this threat |
| `POST`, `PATCH`, `DELETE /v1/security/devices` | `security` and `admin` | the device list |
| `GET /v1/security/hosts/:name/gate` | `security` and `admin` | can cState close this host, why not, which addresses stay in |
| `POST /v1/security/hosts/:name/check`, `POST /v1/security/servers/:id/check` | `security` and `admin` | looks from outside now, after a step |
| `POST /v1/security/backup-job` | `security` and `admin` | a heartbeat monitor for the backup job |
| `POST`, `DELETE /v1/security/decoys`, `POST /v1/security/breaks`, `POST /v1/security/breaks/:id/open` | `security` and `admin` | decoys and breaks |
| `GET /v1/security/findings?threat=open-door` | `security` | new filter for the existing list |

What each button does, and how it goes back:

| Button | Route | Back |
|---|---|---|
| Let only us in | `POST /responses` with the shield `ip_gate`. Starting it by hand is the approval, so the sheet shows the addresses first | **End it** in the response and in the row menu |
| It is meant to be public | `PATCH /hosts/:name` | the same menu |
| Fix this | the start form of Responses, as on a finding | as in 028 |
| Test this | the test form, with the checks ticked | a test changes nothing |
| Watch a backup job | a heartbeat monitor | delete the monitor |
| Create a decoy | `POST /decoys` | delete the decoy |
| Close for a break | one `ip_gate` response for each site | **Open again**, or yes to the question on the end date |
| Turn it off, close a port, change a router | text only. cState cannot do it | the text says how |

Rules:
- **A finding belongs to at most one threat.** The catalogue gives each rule one owner, and a check at start refuses a second one. Two rules look at more than the name: `port`, `admin` and `listener` go to AI servers when the product is an AI product, and `file` goes to Keys when the file holds keys or a database copy.
- A finding without a threat stays in Findings only. Only `info` and `low` rules may be without one.
- **Everyone** needs an answer from outside: a page that opens, or a port that accepts a connection from cState. For a server, cState tries the public ports of the report itself, because Docker goes around `ufw` and the report reads only `ufw` rules.
- **Only you** needs a refusal from outside: a proven gate, or a port that is open on the server and closed for cState. Firewall settings alone never put a thing here.
- **Off** is a name without DNS that cState knew before, an alias to a name that is gone, or a device that a person marked.
- **cState cannot tell** is everything else, with the reason.
- A lane that a person set says "you said so". A person can set a lane only for a device, never for a host.
- A changed or removed step keeps its old tick in the file, but it no longer counts.
- A CI token cannot read these routes. The answers describe weak places.

## 6. New checks

Ordered by use for the work.

| Check | Change | Note |
|---|---|---|
| AI servers | `surface-data.js`: Ollama, Open WebUI, vLLM, LocalAI, Langflow, Flowise, Dify, ComfyUI, LiteLLM, Gradio, open MCP servers. Ports 4000, 5678, 7860, 8188, 11434. The same ports in `risky` in `servers.js` | One read request for each. Never a prompt to the model |
| Shield without an end | `responses.js`: `minutes` is 5 to 1,440 today. Allow `null` for `ip_gate` only | Refuse without `allow_ips` (it does today), for a host outside the zone and for the address of cState itself. The clean-up of old responses must keep one whose gate is still up, because only it can end the gate |
| Decoy key | A new address in MonitorBot, `/d/<token>`. The person puts the text into a private file that nobody opens, such as a note on a server or in a private repository. **Never in a web root**, where each passing bot would find it. A request makes a finding and one alert. It does not page the person on call and starts no response, because a link preview or a scanner can open it too. Known preview bots do not count | Catches only tools that try the address. A decoy cloud key needs a cloud account, so it is not in this version |
| Post-quantum SSH | `collector.sh`, also the copy in `cstate-cli/lib/runner/`, which the runner sends: add `kexalgorithms` to the `sshd -T` line. New rule `quantum` in `servers.js` | Severity `info`. Also readable from outside: the server lists its key exchanges before sign-in |
| Post-quantum TLS | New rule `quantum` in `surface.js`: one TLS 1.3 hello that offers only `X25519MLKEM768` | See the test below. Behind a CDN the row says "Cloudflare answers this. Your own server was not checked" |
| AI tool files | Scan rule for hooks in `.claude/settings.json`, keys in `.mcp.json`, `folderOpen` in `.vscode/tasks.json` | A hook is not a fault. Report it in repositories that are new to the workspace |
| Open data in AI-built apps | Key form `sb_secret_` of Supabase in page scripts | Access rules of tables need a request to the person's own project, so only in a live test |
| Backup job | Button **Watch a backup job** creates a heartbeat monitor | The monitor exists. It proves that the job ran, not that a restore works |
| Quiet host | After 90 days without an owner: "Still needed?" | One question for each host, once in 90 days |

**Test of the TLS check, 2026-12-23.** A small script opened a TCP connection and offered only the post-quantum exchange. Three local servers gave the right three answers: supported, not supported, TLS 1.2 only. cstate.app, cloudflare.com, google.com and three other public sites support it. The check needs no TLS library, so it does not depend on the Node version. The script was a throwaway and is not in a repository.

## 7. Privacy

- Answers, devices and accepted risks are a list of weak places. They stay in `security.json` of this MonitorBot. They never go to an AI provider, to a public page, to a widget or into a push.
- The log says who changed a threat, and not the reason text.
- cState sends no statistics about use of this page.
- cState does not scan the office network. The device list is what the person types.

## 8. Order of work

| Step | What | Files | Done when |
|---|---|---|---|
| 1 | Catalogue and state: 26 threats, routes, `threat` filter, answers and ticks, last success and failure of each check | `threat-guide.js`, `guide.js`, `routes.js`, `store.js`, `service.js`, `assets.js`, `surface.js`, `docs/security-v7.md` | With the two real servers and cstate.app, each open finding shows under the right threat. A wrong tick is refused |
| 2 | Web console: Do first, threat list, detail, questions | `security-threats.mjs`, `security-view.mjs`, `style.css` | A person who never saw it closes one hole on a test server without help |
| 3 | Mac and iPhone: the same three blocks | `CSSecurityWork.swift`, `CSSecurityWorkStore.swift`, `CSSecurityThreats.swift` (new), `CSMacSecurityWork.swift`, `CSSecurityPreviewData.swift` | Works in light, dark, narrow window and with an old server |
| 4 | Lanes with the device list, shield without an end | `guide.js`, `responses.js`, `connections.js`, `ui.mjs`, the files of 2 and 3 | `admin.example.com` moves to **Only you**, answers 403 from a phone network, and undo brings it back |
| 5 | Checks: AI servers, post-quantum SSH and TLS, decoy key, AI tool files | `surface-data.js`, `surface.js`, `servers.js`, `collector.sh` here and in `cstate-cli`, `rules.js` | An Ollama on a test server is found from outside. A request to the decoy makes a finding and one alert |
| 6 | Close for a break | `guide.js`, `responses.js`, the console and the apps | A break of one day closes two hosts and asks before it opens them |
| 7 | Public page on cstate.app from the same catalogue, for people without cState | `cstate-web` | Every claim has its source. No sentence names a part that is not released |

Steps 1 and 2 are a useful release alone. The button **Let only us in** ships with step 4, never before it: until then a gate opens again after a day at most. Step 4 makes it the page that you asked for. Plan 028 must be released first, because each button here runs through it.

## 9. Checks

- The catalogue: each threat has a source, a "Do not", and "Stops:" on each step. Each rule name exists. A small script reads this at build time.
- Two findings on one host with the same threat. A finding with no threat. A host that no longer exists. An accepted risk that ends today.
- A tick while the hole is still open. A tick by a person without admin rights.
- A gate must refuse without `allow_ips`, outside its zone, and on the address of cState itself. This is the one mistake here that locks a customer out. A gate from 600 responses ago must still end.
- 200 hosts, a name with 60 characters, no hosts at all.
- Nine tabs at 1,040 pt on the Mac and at 1,180 px on the web. `CSMacSecurityTabs` falls back to a menu when they do not fit. If that happens at normal size, put Tests under Code.
- One look in light, dark, phone width, and with reduced motion.
- Five people who run a server. Ask: "What would you do first?" The answer should come within ten seconds.

## Risks

- **It becomes a list to read.** Then remove the threat list from the first screen and keep Do first and the lanes.
- **Advice gets old.** Each threat shows the month of its last review. The review is part of each MonitorBot release. After six months without one, the row says so.
- **A step breaks something.** Each step says what stops. Each button that changes something shows what it will do and has a way back (table in part 5). Steps on real-world devices have no button, only text.
- **False calm.** cState cannot see mail accounts, offices or people. Those rows say "you said so", never "checked". A firewall setting is not a proof either: only a refused connection is.
- **Fear sells.** Words stay calm, numbers have a source, and no row counts how many attacks "we blocked".
- **Vendor numbers.** AWS, Snyk, Zscaler, Tracebit and CrowdStrike sell security. The page names the source beside each number.

## Not proven

- The Australian guide for small firms did not open here, so this plan uses only its search summary. Read it before step 1: [ASD, July 2026](https://www.cyber.gov.au/publication/defending-against-ai-enabled-cyber-attacks-guidance-for-small-businesses).
- No study shows that three first actions beat five. The number is our choice.
- We found no official warning that asks people to unplug all smart devices, and no proof of an AI-run botnet of such devices.
- Who can read what in the console was read in the code, not tested.
- Contacts for reporting an attack are checked for [Lithuania](https://www.nksc.lt/pranesti.html), [Switzerland](https://report.ncsc.admin.ch/) and the [US](https://www.ic3.gov/) only.

## Decisions to confirm

1. The tab is called **Threats**, and it stands before Setup: yes in this plan.
2. No score and no percentage: yes in this plan.
3. Smart devices are included, typed by hand, without a scan of the office network: yes in this plan.
4. "Let only us in" can stay on without an end: yes in this plan. Today a shield ends after 24 hours at most.
5. The decoy key is in this plan and not in its own: yes in this plan. The review asked for its own plan. It stays, with a finding and one alert instead of a page.
6. The public page on cstate.app comes last: yes in this plan.

## What the review changed

An independent review on 2026-12-23 found 14 faults. The largest: the gate works only behind Cloudflare, a firewall setting is no proof of "Only you", open holes could sit under "No open holes", and the first question of the goal had no screen. Parts 2 to 6 have the corrections. It would remove threat 22 first, because nobody can close it in one visit. It stays: agencies ask for the start now, and the two checks cost one request each.

## Sources

Read on 2026-12-23, in full or in the part that is used. Two research helpers read about a fifth of the pages. Their main numbers were checked again on the page where it opened.

- **Agencies:** [CISA alert](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks) · [CISA exposure](https://www.cisa.gov/resources-tools/resources/exposure-reduction) · [CISA update rules](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) · [FBI, 5 Dec](https://www.ic3.gov/PSA/2026/PSA261205) · [NCSC UK, 24 Nov](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks) · [NCSC UK, 1 Dec](https://www.ncsc.gov.uk/blogs/major-step-change-in-ais-offensive-cyber-capability-demands-response) · [CERT-EU, 16 Dec](https://cert.europa.eu/blog/close-the-doors-before-the-break) · [ENISA and Europol, 18 Dec](https://www.enisa.europa.eu/news/joint-statement-on-the-increased-level-of-cyber-threat-activities-across-the-union) · [BACS, 24 Nov](https://www.bacs.admin.ch/de/26-ki-agenten-1-de) and [16 Dec](https://www.admin.ch/de/newnsb/e49tO-t4z6Nk) · [BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/261126_agentische-KI.html) · [NKSC](https://www.nksc.lt/doc/biuleteniai/Rekomendacijos%20d%C4%97l%20kintan%C4%8Dios%20kibernetini%C5%B3%20gr%C4%97smi%C5%B3%20aplinkos.pdf)
- **Attack reports:** [AWS](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence) · [CSA, The Third Wave](https://cloudsecurityalliance.org/artifacts/aof) · [Google](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks) · [Microsoft, 21 Dec](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) · [CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) · [Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign) · [Sysdig](https://www.sysdig.com/blog/jadepuffer-agentic-ransomware-for-automated-database-extortion) · [Wiz](https://www.wiz.io/blog/ai-infrastructure-honeypot)
- **Breaks and decoys:** [Kaspersky](https://www.kaspersky.com/blog/business-festive-season-cyber-resilience-2027/58905/) · [Tracebit](https://tracebit.com/blog/artex-still-hits-canaries) · [games as decoys](https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/)
- **Advice and design:** [NCSC UK study](https://www.ncsc.gov.uk/files/motivating-small-organisations-take-action.pdf) and [toolkit](https://www.ncsc.gov.uk/cyber-action-toolkit) · [Redmiles](https://www.usenix.org/conference/usenixsecurity20/presentation/redmiles) · [Vance](https://www.usenix.org/conference/soups2019/presentation/vance) · [Alahmadi](https://www.usenix.org/conference/usenixsecurity22/presentation/alahmadi) · [Apple Safety Check](https://support.apple.com/guide/personal-safety/how-safety-check-works-ips2aad835e1/web) · [1Password Watchtower](https://support.1password.com/watchtower/)
- **Post-quantum:** [ONCD, NSA and CISA](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NCSC UK dates](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) · [OpenSSH](https://www.openssh.org/pq.html) · [Cloudflare to origin](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/)
