# cState on Apple Watch — plan, 2026-12-24

Status: **built, not released.** Phases 1 to 5 work on the watch simulator against a local Cloud with sample data. Nothing ran on a real watch. The pricing page still says "coming soon". Section 11 has the differences, the checks and the steps to the release.

The owner's words: a watch app that also works on watches that never connect to an iPhone and have only cellular. The inbox, the monitors and the figures of devices matter most. It is a paid feature.

![Six watch screens: page, inbox, monitors, devices, approval and watch face](assets/033-apple-watch.png)

## 1. What you can do when it is done

1. Your wrist taps you when a monitor goes down. You acknowledge the page with a double tap of two fingers.
2. You see everything that waits for you, from all your workspaces, in one list.
3. You turn the crown and go through your monitors, one arc of a ring for each.
4. You see the battery, heat, power, CPU and memory of your Macs, and the battery of your phones.
5. You read what an agent wants to do, and approve or deny it.
6. You do all of this without an iPhone, on Wi-Fi or cellular, from sign-in to the last screen.

## 2. Decisions

| Question | Decision | Why |
| --- | --- | --- |
| Kind of app | Independent watch app, shipped inside the iPhone app | It installs from the App Store on the watch, with or without the iPhone app |
| Minimum system | watchOS 26 | Widget pushes and controls start there |
| Where the data comes from | cState Cloud only | One connection is best on cellular. The watch never holds a Monitor token or a server address |
| Who may use it | Paid workspaces and admins, checked on the server | Section 6 |
| Code | Two new targets in `cstate-ios`, with their own small UI kit | The shared UI files have only an iOS and a Mac branch, so they do not compile for the watch |
| WatchConnectivity | Only as a shortcut at sign-in | It does nothing on a watch without an iPhone |

## 3. What exists and what is missing

| Part | Today | Needed |
| --- | --- | --- |
| Inbox, monitors, on call | Cloud reads them for the web portal (`App\Monitor`) | JSON answers for an app. Today they are web pages only |
| Acknowledge, resolve, approve, deny | Web routes with a browser session | App routes with a token |
| Devices and Mac commands | `MacView`, `PhoneView`, `MacCommander` | JSON answers, and memory in the figures |
| Sign-in with a 6-digit code | Works from any app | Nothing |
| Pushes | One per device of a person, topic from the bundle id | `watchos` as a platform, a widget push type, a column for the widget token |
| Paid check | `Team::hasAccess()`, `User::syncTeams()` | One method for the watch, used by each route and each push |
| Icons, colors, fonts | In the iPhone app | Add them to the watch targets |

## 4. Design

**Rule for each screen: one glance, one action.** Black background, Acari Sans, Phosphor icons, flat color. A colored dot comes first, then the word, as on the other apps.

The app has three pages, one below the other: **Inbox, Monitors, Devices.** Inbox opens first. When someone pages you, the page opens instead.

### Page

- The whole screen is red with white text. After you acknowledge, it is amber with black text and the button says Resolve.
- Double tap presses Acknowledge.
- The button works at once. If the network is slow, the screen says "Sending" until the server answers. It never says "Acknowledged" before that.

### Inbox

- Order: pages, approvals, cover requests, monitors that are down, alerts, low batteries.
- Swipe an alert to mark it as read.
- Empty state: "All clear", then who is on call and until when.

### Approval

- The whole text shows first. Approve comes after it, so you scroll past everything you approve.
- If the text is too long for the watch, it says "Read it on your iPhone or Mac". Only Deny is there.
- **Double tap never approves.** An accidental gesture must not run a command.

### Monitors

- Each monitor is one arc of a ring. Broken arcs are thicker as well as red, for people who do not see the colors.
- The crown moves from arc to arc with a tick. The name, state and answer time show in the middle.
- The ring opens on the first broken monitor. Tap for the last answers, availability and open incidents.
- Above 24 monitors, the ring groups them by workspace. A list is always one tap away.
- The ring is not the logo. The logo rules stay as they are.

### Devices

- A list with one main figure for each device. Tap for the tiles, the power trend of the last day and the actions.
- Safe actions: keep awake, cooling profile, display sleep. Lock, sleep, restart and shut down ask first.
- A Mac is Online when it reported in the last 5 minutes. An iPhone is never Online. It shows when it last reported.

### Watch face and Smart Stack

- **Monitors:** a small ring with the number that work.
- **Device:** battery, heat or power of the device you choose.
- **On call:** you or a teammate, and the end of the shift. It rises in the Smart Stack during your shift.
- **Inbox:** what waits, with an Acknowledge button for a page.
- **Control:** opens the newest page. It also works on the Action button of Apple Watch Ultra.
- Each widget shows the age of its data. When the wrist is down, titles of pages and approvals are hidden.

## 5. Architecture

```
MonitorBot servers ──► cState Cloud ◄── Macs and iPhones
                         │      ▲
             pushes (APNs)      │ HTTPS, one token for each watch
                         ▼      │
                      Apple Watch
```

### Watch side (`cstate-ios`)

- Targets `cStateWatch` (`com.uncascade.cstate.ios.watchkitapp`) and `cStateWatchWidgets` (`….watchkitapp.widgets`).
- Sources in `Sources/CStateWatch` and `Sources/CStateWatchWidgets`. The token is in a keychain group that both share.
- The app asks for one digest when it opens and every 30 seconds while the screen is on. It stops when the wrist goes down.
- The last digest stays on the watch, so the app opens at once. Without network it shows that digest and its age.
- Each action carries an `Idempotency-Key`. A second try on a bad network cannot act twice.
- An action that did not reach the server says so. The watch does not send it later by itself, because a late approval is dangerous.

### Cloud side (`cstate-cloud`)

| Route | Does |
| --- | --- |
| `GET /api/v1/watch` | The digest: access, workspaces, inbox, monitors, devices, on call. Answers 304 when nothing changed |
| `GET /api/v1/watch/workspaces/{id}/monitors/{monitor}` | At most 60 points, availability, open incidents |
| `GET /api/v1/watch/devices/{id}` | Figures, facts and the power trend |
| `POST …/pages/{page}` | Acknowledge or resolve |
| `POST …/asks/{ask}` | Approve or deny |
| `POST …/covers/{cover}/accept` | Accept a cover request |
| `POST …/devices/{id}/commands` | A Mac command, valid for 90 seconds as today |
| `POST /api/v1/watch/link`, `POST /api/v1/watch/link/{code}` | Sign-in with a short code (below) |

- The digest uses `MonitorBots`, `Inbox`, `OnCall`, `MacView` and `PhoneView`. It adds no second copy of their rules.
- Cloud asks all servers at the same time. One slow server must not hold the answer: it comes back as "cannot reach", with its last answer and age.
- Target: a digest under 30 KB for 5 workspaces, 50 monitors and 10 devices.
- The roles of the workspace decide what a person may do, as on the web.

### Sign-in without an iPhone

1. **Email and 6-digit code.** Typed or dictated on the watch. It works with the API of today.
2. **Short code.** The watch shows a code. You type it on cloud.cstate.app and confirm the name of the watch. The code works once and for 10 minutes. The person gets a sign-in alert.
3. **iPhone nearby.** If the iPhone app is signed in, the watch offers "Use your iPhone". The watch gets its own token, never a copy.

watchOS has no passkeys for apps, so passkeys are not offered. Each watch shows in "Signed in" and can be signed out there.

### Pushes

- Cloud sends each alert to the iPhone and to the watch. Apple says that the system then shows it on one of them.
- Pages use the time-sensitive level. Critical Alerts wait for Apple's approval, and then only for the person on call who turned them on.
- Buttons in the notification: Acknowledge on a page. Approve only when the alert shows the whole text, as on the iPhone.
- When a monitor changes state, Cloud sends a widget push. The system limits these, so the widgets show their age.

## 6. The paid check

**Rule:** the watch works when the person is an admin, or is in at least one workspace with a paid plan. Every role counts, also viewers.

- One method, `User::mayUseWatch()`: `isAdmin()` or `syncTeams()` is not empty. A trial and a payment in retry count as paid, as in the other apps.
- Every watch route answers 402 `subscription_required` without it. The app alone never decides.
- The digest shows only paid workspaces. An admin sees the workspaces that the web shows them.
- **Locked screen:** "The watch app comes with a paid workspace. This account has none." It has "Check again" and "Sign out". Since 2026-12-24, in the US App Store storefront only, it also has **Choose a plan**: it opens the `buy_url` that cState Cloud sends with the 402, and shows that address as text. In other storefronts it has no price, no link and no button to buy.
- **When access ends:** the watch gets one last notification that says alerts on this watch stopped. Then Cloud sends it nothing. Without this, silence would look like "all is well".
- Pushes to the iPhone do not change.

## 7. Phases

| Phase | What | Done when |
| --- | --- | --- |
| 1. Cloud | Digest, detail and action routes, paid check, `watchos` devices, link code | A request with a paid, an unpaid, a viewer and an admin account gets the right answer. A repeated action acts once |
| 2. App | Targets, sign-in, Inbox, Monitors, Devices, offline state, locked screen | A watch with its iPhone off signs in on cellular and shows all three pages |
| 3. Alerts | Pushes, page screen, notification buttons, double tap | A test monitor goes down, and the watch acknowledges it with the iPhone off |
| 4. Watch face | Widgets, On call in the Smart Stack, control, widget pushes | A state change reaches the face, and the age is right when it does not |
| 5. Devices | Mac commands, link code page on the web, dictated incident update | Keep awake works from the wrist. A dictated update shows its text before it is posted |
| 6. Release | Sample data for App Review, screenshots, privacy text, changelog, website | The app is in the App Store, and the website no longer says "coming soon" |

Phases 1 to 3 are the first version that is worth a TestFlight build. Phase 1 can go live alone, because nothing uses it yet.

### Website at release

- `cstate-web`: `src/lib/pricing.ts` and `src/pages/pricing.astro` lose "coming soon".
- Also `src/pages/app.astro`, `src/pages/private.astro`, `src/pages/roadmap.astro`, `src/data/downloads.ts`, `src/data/site.ts`, `src/data/use.ts`, `docs/aeo/facts.md` and the compare pages.

## 8. Limits to say openly

- The watch has no alarm that breaks through silent mode. watchOS has no AlarmKit, and Critical Alerts wait for Apple.
- Servers that Cloud cannot reach, for example behind a VPN, show "cannot reach". It is the same on the web.
- Agent chats stay on the Mac and iPhone. They never go through Cloud.
- Cloud has no history of temperature, so only power has a trend.
- Widgets are not live. The system decides how often they change.
- cState Monitor without a Cloud account has no watch app.

## 9. Risks

| Risk | Answer |
| --- | --- |
| App Review asks for in-app purchase (rule 3.1.1), because cState may not fit the free companion rule (3.1.3(f)) | The same risk exists for the iPhone app. The locked screen never sells. Plans in the App Store would remove the risk |
| The person gets the same alert twice, on iPhone and watch | Prove it on a real pair in phase 3, before TestFlight |
| Apple Watch For Your Kids: Apple's pages do not say if other apps get their own pushes there | Prove it on a real watch. Do not promise it before |
| Double tap is missing on some watches | The button is always on the screen |
| A lost watch can approve requests | The wrist lock protects it, and the session can be ended on the web and in the other apps |
| Many watches ask Cloud at the same time in an outage | 10-second cache for each server, 304 answers, own rate limit |

## 10. Answers of the owner, 2026-12-24

1. One watchOS simulator version is allowed, not more. watchOS 27.0 is installed, with one watch: Apple Watch Series 12 (46 mm).
2. There is no cellular Apple Watch for tests.
3. Build everything now.

## 11. What was built, 2026-12-24

### Different from the plan

| Plan | Now | Why |
| --- | --- | --- |
| An acknowledged page is amber with black text | Black, with an amber mark and an orange Resolve button | The clock of the system is white, so it was not readable on amber |
| Restart and shut down from the watch | On the watch since 2026-12-24, with a confirmation and no fresh proof | On the web they need a fresh proof of who you are. A watch cannot give one, so the Watch API sends these buttons without it |
| Swipe an alert to mark it as read | Swipe resolves it | The server has no "read" |
| `GET /watch/devices/{id}` and `/commands` | `GET /watch/macs/{id}`, `GET /watch/phones/{id}`, `POST /watch/macs/{id}/commands`, `POST /watch/phones/{id}/ping` | Macs and phones have separate ids |
| The code of an email is typed on the keyboard | Own number keys | The keyboard of the watch opens with letters |
| The iPhone app gives the watch a token | The iPhone confirms the short code. The watch gets its own token | No token leaves a device. The watch signs out when that iPhone signs out |

All routes are in the README of `cstate-cloud`, section Apple Watch.

### Seen working in the simulator

- Sign-in with the short code and with the email code. The web pages for the code. Sign-out.
- Inbox, page, approval, question, alert, monitors, incident update, Mac page with Lock, unpaid account.
- Notification: Acknowledge and Approve with the app closed. Without a server it says "Not sent: no connection" and offers the button again.
- Widgets in the Smart Stack: Inbox with Acknowledge, Monitors and Device. On call only in the widget gallery.
- The app reads every answer of the server for a paid account, a viewer and the App Review account.

### Not proven

- Cellular without an iPhone, notifications and widget pushes sent by Apple, double tap, and that a pair of iPhone and watch shows an alert once. These need a real watch.
- The control, the widgets in the corners of a watch face, and Always On.
- "Use your iPhone" at sign-in. The parts on both sides are built, but no iPhone and watch talked to each other.

### Steps to the release

1. Deploy `cstate-cloud` with the migration `2026_12_24_150000_add_watches`. The old apps do not notice it.
2. In the Apple developer account, register `com.uncascade.cstate.ios.watchkitapp` and `….watchkitapp.widgets`, with push notifications and the app group `group.com.uncascade.cstate`.
3. Upload a TestFlight build and prove the list above on a real cellular watch with its iPhone off.
4. App Store: watch screenshots, the new privacy text, and a line for the reviewer: sign in with the review account on the watch, with the email code.
5. Then change the website (section 7) and its privacy page. Show "Sign in a watch" on the account page to everybody (`account/show.blade.php` in `cstate-cloud`). Until then only admins, and people with a signed-in watch, see it.
