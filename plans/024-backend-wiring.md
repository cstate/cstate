# Backend wiring — plan, 2026-12-13

Status: **plan.** No earlier backend plan exists in any repository. The earlier one lived only in a chat. This document replaces it and records what the code holds today.

## 1. The parts

| Part | Repository | Role | State |
| --- | --- | --- | --- |
| cState Cloud | `cstate-cloud` (Laravel 13, SQLite, Sanctum) | Accounts, teams, seats, billing, push, skills | Built locally. **Not deployed** |
| MonitorBot | `cstate-extra/monitorbot` (Node) | Checks, incidents, on-call, asks, server skills, the app API | Built. Self-hosted only |
| Status page | `cstate` (Hugo theme) | Public and private pages | Built. Self-hosted only |
| Apps | `cstate-ios`, `cstate-macos` | Client of MonitorBot and of Cloud | Built. Not released with the account |
| Website | `cstate-web` | Sells the plans | `/start/` ends in "Email for early access" |
| Device control | CloudKit | Mac and iPhone pairing | Works. Needs no cState server |

**What the site sells and the code does not have yet:** "Let cState host it" — a hosted private page with checks, from €13 a month. Nothing provisions a hosted page or a hosted MonitorBot today. This is the largest open part.

## 2. What cState Cloud has today

- Passwordless sign-in: one email with a link (web) and a 6-digit code (apps), passkeys, no passwords. Added 2026-12-13, see section 4.
- Teams, members, roles, invitations, seats.
- Billing through Revolut: checkout, saved card, renewals with retries on day 0, 3 and 7, invoices in one number sequence, VAT with VIES.
- Workspaces: a team's connection to one MonitorBot server (address, admin token, role tokens, webhook secret, all encrypted).
- Push: device registration, APNs sender, the signed MonitorBot webhook.
- Skills for teams and the featured skills.
- API for the apps under `/api/v1`.

## 3. How the parts talk

```
website /start ──► Cloud: sign in by email ──► checkout (Revolut) ──► team has a plan
                                                        │
                                                        ▼
                                        provision a hosted workspace (new)
                                                        │
app: sign in by code ──► GET teams, workspaces ──► app adds each workspace as a connection
app ──► MonitorBot API (role token from Cloud)          │
MonitorBot ──signed webhook──► Cloud ──APNs──► iPhone, Mac
```

- The apps never show a purchase screen. They open Cloud's billing and team pages in the browser.
- The app in **local-only mode** uses none of this. No account, no server.

## 4. Sign-in

**Server (done in code, not deployed)**

| Route | Result |
| --- | --- |
| `POST /api/v1/auth/email {email, device_name}` | 202 `{"sent": true}`, the same for a known and an unknown address |
| `POST /api/v1/auth/email/verify {email, code, device_name}` | 200 `{token, user}`; 422 wrong or old code; 429 too many tries |
| `POST /api/v1/auth/passkeys/options`, `/verify` | Passkey sign-in |
| `GET, POST, DELETE /api/v1/passkeys…` (with token) | List, add and remove passkeys |
| `POST /api/v1/auth/login` | 410 `{"code":"passwordless"}` |

- Codes and links are stored hashed, last 15 minutes, work once and lock after 5 wrong tries.
- The first proof of an unknown address creates the account.

**Apps (done in code):** the sign-in sheet asks for the email, then for the 6-digit code.

**Open**

1. **Native passkeys in the apps.** Needs the live domain, `/.well-known/apple-app-site-association` with the team id and bundle ids, the Associated Domains entitlement (`webcredentials:cloud.cstate.app`) and `ASAuthorizationController` code. Do it after the deploy.
2. **Account deletion in the app.** App Review requires a way to delete the account in the app. `DELETE /api/v1/me` is built (2026-12-14). The Settings row in the apps is **not built**.
3. A real passkey ceremony with a device was not tested.
4. **Fixed 2026-12-13.** Only the invited address accepts an invitation. Another signed-in address sees "sign out, then sign in as …" and the accept request is refused.
5. **Fixed 2026-12-13.** `POST /passkeys/options`, `POST /passkeys` and `DELETE /passkeys/{id}` need a token from a sign-in in the last 10 minutes. An older token gets 428 `{"code":"confirmation_required"}` and the app asks the person to sign in again.
6. The web account page deletes an account (it asks to type the email address). The API route exists since 2026-12-14.

## 5. Work packages

### A. Deploy cState Cloud

- **Decided 2026-12-14:** the existing Netcup server, managed with Ploi. PHP 8.5, the queue worker, cron `schedule:run`, nginx with TLS from Ploi.
- Database: SQLite with a continuous backup to object storage (Litestream), plus a daily restore test. Move to Postgres only when one server stops being enough.
- **`APP_KEY` backup.** It encrypts workspace tokens and skill files. Losing it loses them.
- **Decided 2026-12-14:** all mail is transactional, through the Postmark `outbound` stream, from `transactional.cstate.app`. No marketing mail.
- Secrets on the server only: Revolut keys, the APNs `.p8`, the mail token.
- **Decided 2026-12-14:** no staging server. One production server, `cloud.cstate.app`.
- Error tracking, uptime checks by cState's own MonitorBot, a public status page for cState itself.

**Done when:** a new address signs in on staging by link and by code, and the email arrives in an inbox, not in spam.

### B. Website to paid team

- `/start/?plan=&users=&pages=&monitors=` must end in Cloud, not in a mail link: email → code or link → billing details → review → Revolut card form.
- Cloud must read the plan query and keep it through sign-in.
- **Mismatch to fix:** the site prices pages (€5 an extra page), monitors and history days. `config/billing.php` knows seats only. Add `pages`, `monitors`, `history_days` and the extra-page price to the plan data, to the subscription and to the invoice lines.
- One source for prices. Today `pricing.ts` and `billing.php` repeat them by hand. Generate one from the other, or add a test that compares them.

**Done when:** a sandbox card buys Team with 2 extra users and 1 extra page, and the invoice shows three lines.

### C. Plan limits

- Cloud is the source of the limits. It sends them to the team's MonitorBot: `PUT /api/limits {monitors, pages, history_days, seats, security_repos, until}`, signed.
- MonitorBot enforces them: refuses the monitor over the limit, trims history, says why in the API answer.
- A self-hosted MonitorBot with no Cloud link has no limits.
- When a subscription ends: the hosted workspace goes read-only for 14 days, then stops. Data is kept 30 days, then deleted. State these numbers in the terms.

### D. Hosted workspaces (the missing part)

**Replaced 2026-12-24 by [plan 035](035-connections-and-monitors.md): a workspace holds many monitors and status pages, with one container per workspace. The text below is the old decision.**

**Decided 2026-12-13: one status page = one workspace.** A workspace is one status page and the MonitorBot behind it. A team owns as many workspaces as its plan has pages: Starter 1, Team 3, and each extra page (€5) is one more workspace.

**It follows: one container per workspace.** (My reading of the decision. A multi-tenant MonitorBot stays the alternative below.)

- MonitorBot is a single-tenant Node service with a Docker image. A container per workspace needs no rewrite and keeps the pages apart.
- The `pages` limit of a plan is the count of hosted workspaces. **Decided 2026-12-14:** the `monitors` and `history_days` limits apply to each workspace. A Team plan with 3 pages has 3 × 50 monitors.
- One host to start, a reverse proxy with on-demand TLS, addresses `<page>.cstate.page` (or the customer's own domain by CNAME).
- A provisioning job in Cloud: create the data volume and the config, start the container, wait for health, create the admin and role tokens, store them in the `Workspace` record, send the limits.
- The status page: MonitorBot already publishes with the local deployer. The same container serves the built page.
- **Private page access:** the proxy asks Cloud. A visitor signs in with the same email-code flow and must be a member or an invited viewer of the team. A viewer seat is free and read-only. This needs a `viewer` role and a small `forward-auth` endpoint in Cloud.
- Backups of each volume, per-container memory and CPU limits, a kill switch per workspace.

**Done when:** a paid sandbox team gets a working address for each page of its plan, an invited viewer opens the private page, and a stranger gets the sign-in screen.

**Alternative, not proposed:** make MonitorBot multi-tenant. Cheaper to run at 1,000 teams. Much more work now and a larger blast radius.

### E. Push, end to end

- Code exists on all three sides. It was never run with a real APNs key.
- Test: a monitor goes down on a hosted workspace → MonitorBot webhook → Cloud → APNs → the page alert on a real iPhone and Mac.
- Check: token refresh, a removed device, a member removed from the team, quiet hours, critical alerts entitlement (needs Apple's approval).

### F. Apps and the account

- Release order: TestFlight with the account against staging, then production.
- **Decided 2026-12-13: one subscription, two ways to pay.**
  - A person buys the individual plan in the app with the App Store. It is the same plan as Starter on the web (€13 a month on the site), with the same 5 seats.
  - Team and Business are sold on the web only (Revolut). The apps show them with a link to the site and no price button.
  - A team has one subscription from one payer. Cloud refuses a second one and says where the first is managed.
- Work for the App Store route:
  - Rename the product of plan 020 from "cState Pro" (€9.99) to the Starter plan. **Decided 2026-12-14:** the App Store price is €12.49 a month. That is about €10.32 after 21% VAT, before Apple's 15 to 30%.
  - Cloud: `subscriptions.provider` (`revolut` or `apple`), a route that takes the signed StoreKit transaction, and the App Store Server Notifications V2 endpoint for renewals, refunds and expiry.
  - The purchase needs a cState account. The app asks for the email code before the purchase, so the plan belongs to a team and works on the web and on every device.
  - Extra seats and extra pages are web only. A team that needs them moves to the web: it cancels in the App Store and Cloud starts the web plan when the paid period ends.
  - Restore purchases, Manage subscription and the legal links stay in the app, as App Review requires.
- Local-only mode stays free and needs no account.
- Account deletion and native passkeys from section 4.

### G. Security service (plan 023)

Cloud's share is small: the GitHub App webhook and its relay to the team's MonitorBot, the `security_repos` limit (Starter 3, Team 15; a self-hosted MonitorBot has none), and two push kinds. Phase 1 of plan 023 can start before this plan ends.

### H. Legal and operations

- Terms, privacy and subprocessor pages already exist on the site. Add the mail provider, the host and Revolut to the subprocessor list. Add the retention numbers from package C.
- A data processing agreement page for teams.
- Data export and deletion per team.
- Rate limits exist on sign-in, hooks and the API. Add alerts on their counters.

## 6. Order

| Step | Packages | Depends on |
| --- | --- | --- |
| 1 | A (deploy, staging first) | Server, domain, mail provider |
| 2 | B (checkout from the site), account deletion | 1 |
| 3 | D (hosted workspaces), C (limits) | 1 |
| 4 | E (push), F (TestFlight) | 1, 3 |
| 5 | Production switch: Revolut live keys, live APNs, `/start/` goes live | 2, 3, 4 |
| 6 | Native passkeys, G | 5 |

Plan 023 phase 1 (advisory watch, self-hosted) runs next to steps 1 to 3.

## 7. Not verified today

- Revolut with real sandbox keys, APNs with a real key, and mail delivery were never run. The tests use fakes.
- A passkey ceremony with a real authenticator.
- The apps against a deployed Cloud.

## 8. Decisions

**Decided 2026-12-13**

1. One status page = one workspace. Hosted: one MonitorBot container per workspace.
2. One subscription. The individual plan (Starter) is sold in the apps through the App Store and on the web. Team and Business are web only.
3. Security: no repository on a free hosted plan. A self-hosted MonitorBot scans for free. Starter 3 repositories, Team 15. AI always on the customer's key.

**Decided 2026-12-14**

4. The App Store price of Starter is €12.49 a month (about €10.32 after 21% VAT).
5. The App Store Starter has the same 5 seats as the web Starter. A sixth person means the team moves to the web plan; the apps sell no extra seats.
6. `monitors` and `history_days` count per workspace.
7. Host: the Netcup server, managed with Ploi. Mail: Postmark, transactional only.

**Open**

1. The address of hosted pages: `<page>.cstate.page` or another domain.
2. ~~Viewer seats.~~ **Decided 2026-12-14:** viewer seats are free, in a team with a plan.

## 9. State on 2026-12-14

### Done in `cstate-cloud` (deployed to `cloud.cstate.app`)

- **Plan data:** `pages`, `monitors`, `history_days`, `security_repos`, €5 extra page. Invoice lines for seats and pages. A test compares `config/billing.php` with `pricing.ts`.
- **Website checkout:** `GET /start?plan=&users=&pages=&monitors=` keeps the choice through sign-in, team and billing details.
- **Plan changes:** more seats, more pages or a larger plan apply at once and are charged pro rata. Smaller terms and a new billing cycle apply at renewal. A trial changes at once, free. A past-due team pays first. A difference under €0.50 is not charged.
- **One subscription:** `subscriptions.provider` (`revolut`, `apple`). A second purchase is refused and says where the first one is managed.
- **Account:** email change, passkeys, sessions and app tokens with revoke, data export, deletion (web and API), new-device alert.
- **Roles:** kept as `owner`, `editor`, `responder`, `viewer`, to match MonitorBot. A viewer is free.
- **Mail:** 19 transactional cases through the `outbound` stream, from `accounts@transactional.cstate.app`. Marketing mail was removed.
- **Limits sender:** signed `PUT {workspace}/api/limits` with `{seats, pages, monitors, history_days, security_repos, state, until, issued_at}`, header `X-CState-Signature`. Only for hosted workspaces.
- **Operations:** nightly `db:backup` (keeps 14), SQLite WAL, security headers.

### Production

- One server only: Ploi server `netcup`, site `cloud.cstate.app` (system user `cloud-j0gmx`, PHP 8.5). No staging server.
- Repository `cstate/cstate-cloud` through a read-only deploy key. Let's Encrypt TLS. One queue worker. `schedule:run` every minute.
- Database and backups in `/home/cloud-j0gmx/cstate-data`. Daily logs. Health check `/up`.
- DNS: `cloud` `A` record (DNS only), `_dmarc` `v=DMARC1; p=none;`, DKIM and Return-Path for `transactional.cstate.app` (verified in Postmark).

### Not verified

- Real mail delivery, Revolut, APNs, a real passkey, Outlook and Gmail rendering.
- MonitorBot has no `/api/limits` endpoint yet.

### Next

1. **Owner:** sign in once at `cloud.cstate.app` to confirm mail delivery.
2. **Owner:** paste the live Revolut Merchant API secret key and deploy. `billing:webhooks` does the rest. Back up `APP_KEY`.
3. Off-site copy of the database (the nightly copy stays on the same disk).
4. StoreKit transaction route and App Store Server Notifications V2.
5. Legal: add Postmark, Netcup and Revolut to the subprocessors. State the 14 and 30 day numbers in the terms.
6. Not built with the App Store route: the move to a web plan that starts when the App Store period ends (section F).

### Server environment

The non-secret values are set in Ploi, with `REVOLUT_MODE=prod`. Secrets, pasted by the owner: `POSTMARK_TOKEN` (set), `REVOLUT_MERCHANT_SECRET_KEY`, the APNs `.p8` with `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_KEY_PATH`. The webhook secrets need no typing.
