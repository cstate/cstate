# 026 — iPhones and iPads in Devices, second version

First version: 2026-12-19. Second version: 2026-12-22.

Status: **built on 2026-12-22, in all phases, with passkey sign-in in both apps. Not deployed and not tested on a real iPhone.** Section 7 says what was checked.

## 1. Goal

- Sign in to cState on the Mac and on the iPhone, and both show in Devices. No pairing step.
- iCloud does the same for a person with no account.
- Devices says what is true for this person now, and the one next step.
- The Mac can do what iOS allows. It does not hint at more.

## 2. Why the iPhone never shows

Read in the code on 2026-12-22. "Confirmed" means the code says so. No real iPhone was tested.

| # | Finding | Where | State |
| --- | --- | --- | --- |
| 1 | The main window opens the old pane, `CSMacDevices`. It lists This Mac and demo devices only. The new `CStateDevicesPane` has no path to it. | `cstate-ios/Sources/CStateUI/CSMacScreens.swift:288` | Confirmed. The cause. |
| 2 | The iCloud text is false. No code sends an iPhone's status to iCloud, and no code on the Mac reads one. | `CSMacScreens.swift:1154`, `CompanionCloudStore.swift` | Confirmed |
| 3 | An iPhone reports only when it is signed in to cState. The Add device sheet on the iPhone names only iCloud. | `CSPhoneDevices.swift:428` | Confirmed |
| 4 | A failed report is silent. `lastError` and `lastReport` are stored and never shown. | `CSDevices.swift:334` | Confirmed |
| 5 | A report with an old `push_device_id` gets 422, so the whole status is lost. Cloud deletes that id when Apple says the token is gone. The app registers again only at launch or sign-in. | `PhoneController.php:47` | Confirmed, rare |
| 6 | Sign-out on the iPhone leaves its row on the account. | `CSCloud.swift`, `signOut()` | Confirmed |
| 7 | "Can push" means that Cloud has a token. With notifications off, Ping still says "Ping sent" and the iPhone shows nothing. | `LinkedPhone::toApi()` | Confirmed |
| 8 | iPhone 17e, 18 Pro, 18 Pro Max and Duo show as "iPhone". Every iPad shows as "iPad". | `CSPhoneReporter.modelName` | Confirmed |
| 9 | A signed-in iPhone loses Mac history and results. When the Cloud status is the newer one, the app skips both, also when iCloud has them. | `CompanionApp.swift:384` | Confirmed |
| 10 | Files from the iPhone to the Mac go only through iCloud. | `CompanionApp.swift:864` | Confirmed |
| 11 | Each Mac status in iCloud wakes the iPhone with a silent push, about one a minute. Apple advises two or three an hour. Refresh probably suffers from this. | `ensureStatusSubscription()` | Likely, measure it |

The Cloud route is live: `GET /api/v1/phones` answers 401 without a token, and an unknown route answers 404. The Mac app on the test Mac holds a signed-in account.

**Confirmed by the owner on 2026-12-22:** the account page on cloud.cstate.app lists the iPhone. So sign-in and reporting work, and only finding 1 hides it on the Mac.

## 3. What an App Store app can do on an iPhone

### Works

| Want | How | Limit |
| --- | --- | --- |
| Battery, charging, Low Power Mode, storage, heat, network, model, iOS version | UIKit, Foundation, Network | Only while cState runs or iOS wakes it |
| Ask for a fresh status | Background push | Apple: no more than two or three an hour, no delivery guarantee. A force quit drops a held push |
| Ping, link, text | Alert push | Needs notifications allowed. The person taps to open or copy |
| Break through a Focus | Time-sensitive push | The app has no time-sensitive capability today. Add it and confirm on a real iPhone |
| Report on a schedule or a system event | An App Intent in a Shortcuts automation | Time of Day, Battery Level, Charger, Wi-Fi, Low Power Mode, Do Not Disturb and Airplane Mode can run without asking |
| Give a person that shortcut ready-made | iOS 27 shares a shortcut with its automations, by iCloud link. One shortcut can hold several triggers | The automations arrive switched off. The person turns each one on. On iOS 17 to 26 the person builds the automation by hand |
| Show live progress on the Lock Screen | Live Activity, updated by push | For a task with a start and an end, up to 8 hours. A start by push must include a visible alert |
| The real device name | Apple entitlement `user-assigned-device-name` | Apple must approve. This feature fits the rules: many devices of one person, name visible in the app |

### Possible, not proven

| Want | How | Unknown |
| --- | --- | --- |
| Run something on the iPhone on request | iOS 27 Shortcuts trigger "When I receive a notification", for one app, with a filter on title, subtitle or message | Apple documents only the name. MacStories, a Home Assistant user and one developer on iOS 27.2 report that it works for other apps, also while locked. One run came 3 minutes late |
| Ring a silent iPhone | AlarmKit, iOS 26 and later. An alarm overrides silent mode and Focus | The app must run to set it. A notification extension reportedly cannot. The Shortcuts trigger above may start the app's Ring intent |
| Report from a widget | A cState widget already asks for new data every 15 minutes. The same run could send the iPhone's status | Apple: 40 to 70 reloads a day for a widget that is often seen. Not tested: battery values inside the widget, and the account token there |
| Ring a silent iPhone for on-call pages | Critical Alerts entitlement | Apple must approve. The case is on-call pages, not Ping |
| Change settings from the Mac: Focus, volume, Low Power Mode | The same Shortcuts trigger starts a shortcut the person made | Focus is reported to work while locked. The others are not tested |

### Not possible

Lock, erase, restart, see the screen, list or open apps, change settings directly, or show a live "online" state. Lock, erase and settings need device management (MDM) of an organization. That is another product.

### Checked and rejected

| Idea | Why not |
| --- | --- |
| A quiet, permanent Live Activity | Apple's guidelines ask for a defined start and end, eight hours at most, and an end as soon as the task ends. A push update wakes only the widget extension, to draw. So it breaks the guidance and gives the app no steady run time |
| Our own VPN to keep the app alive | App Review 2.5.1 and 2.5.4 allow an API and a background service only for its purpose. Apple lists two uses for a tunnel: reach a private network, or secure traffic. Neither is device status |
| Our own real VPN | Allowed only from an organization account (5.4), with rules on data and local licences. It is a second product, and it competes with the person's own VPN, because iOS runs one personal VPN at a time |
| Alarms as a timer that wakes the app | An alarm rings. It is for the person, not for background work |
| Local push connectivity | For networks with no internet access, and Apple must approve it |

Not planned: location. Find My does it, and Apple gives the location push entitlement to location-sharing apps.

## 4. Design

### 4.1 One device list, two ways in

- **Rule:** the same cState account on two devices links them. iCloud links devices of one Apple Account when there is no cState account.
- With both, the app merges by device id and shows the newest status. The iPhone does this for Macs today. The Mac does the same for iPhones.
- Each kind of data has its own source. A newer Cloud status must not switch off history or results from iCloud (finding 9).
- The person does not choose a transport. The device detail has one line: "Linked through your cState account" or "Linked through iCloud".

### 4.2 Devices on the Mac

Sections: This Mac, Other Macs, iPhones and iPads. The info box goes away. An empty section shows the one next step:

| State | Text | Button |
| --- | --- | --- |
| Signed out | "Sign in here and on your iPhone. It then shows in this list." | Sign in |
| Signed in, no iPhone | "Open cState on your iPhone and sign in as {email}." | Show QR code |
| Load failed | The error | Try again |
| No report for 24 hours | "Last seen 2 days ago. Open cState on it to update." | None |
| Notifications off | "Notifications are off on this iPhone. Ping and Send need them." | None |

- The QR code opens the App Store page of cState, or the app when it is installed. It holds no sign-in secret.
- iPhones show under Devices in the sidebar, as This Mac does. At most three, then the Devices pane has the rest.
- Every value shows its age. The list never says "online".

### 4.3 Devices on the iPhone

- The switch "Show this iPhone on my other devices" gets a line: "Last sent 2 min ago", or the error and Try again.
- The Add device sheet starts with the cState account, then iCloud. Both ways are one list with a check mark for each done step.
- Sign-out removes this iPhone from the account before it drops the token.

### 4.4 Cloud: the same reach as iCloud

| Data | Today | Change |
| --- | --- | --- |
| Mac status, commands | Cloud and iCloud | None |
| iPhone status | Cloud | Also iCloud, phase 6 |
| Mac history | iCloud | `PUT` and `GET /api/v1/macs/{id}/history`. One encrypted row for each Mac, replaced on each send |
| Results and files, both directions | iCloud | None. Owner's decision, 2026-12-22 |

- **Files stay in iCloud.** Cloud gets no file storage and no `device_transfers` table. Without iCloud, the file and result actions are hidden or say "Needs iCloud on both devices".
- **Status with an unknown `push_device_id`:** Cloud keeps the status, clears the id and answers `push_device: "unknown"`. The app then registers its token again.
- **`can_push`** stays. The apps also read `notifications` in the status before they offer Ping and Send. Refresh needs only the token.
- **Refresh:** three silent pushes an hour for each phone, in place of one in 5 minutes. The button shows when the next one is possible.
- **Scheduled check.** Cloud's scheduler runs every 10 minutes. It sends a silent push to a phone that has not reported for 60 minutes. It shares the limit of three an hour, stops after 6 pushes without an answer, and starts again on the next report.
- **Privacy:** Cloud encrypts this data with its own key, so the server can technically read it. The privacy text must say so. iCloud stays the way for a person who does not want that.

### 4.5 Fresher status

1. **Fewer silent pushes.** A signed-in iPhone removes the iCloud status subscription and reads from Cloud. Without an account, the Mac writes to a separate wake record only on a real change: agent state, charging or heat level.
2. **Several sources, one rule.** Each source calls the same report. Cloud keeps the newest and drops a repeat within 5 minutes with no change.

| Source | Setup by the person | Expected freshness |
| --- | --- | --- |
| The app opens | None | Now |
| Scheduled check from Cloud | None | About an hour, not guaranteed |
| Background refresh, exists today | None | iOS decides |
| Widget reload, if test D passes | A cState widget on the Home Screen | 15 to 60 minutes for a widget often seen |
| "cState on this iPhone" shortcut | Add it once, turn on its automations | On each event |
| Check now from the Mac, if test B passes | The same shortcut, iOS 27 | Seconds, sometimes minutes |

3. **The shared shortcut, "cState on this iPhone".** One iCloud link, opened from cState on the iPhone, from the QR code and from cstate.app. It holds:
   - Triggers: charger on and off, battery under 20%, Wi-Fi joined, and Time of Day at 08:00, 13:00, 18:00 and 22:00.
   - On iOS 27, also: a notification from cState whose title is "cState check".
   - One action: "Send status to cState". It runs in the background and calls `report(force: true)`. All logic lives in the app, so an update never needs a new shortcut.
   - cState shows a checklist: Add, Turn on automations, Allow when locked. A step gets its mark when a report arrives from the shortcut.
   - Time of Day is a fixed time, so four entries stand in for a cron job.
4. **Check now.** The Mac's Refresh sends a visible but silent notification "cState check". The shortcut runs, and the action then removes that notification. Only for a phone that has already reported through the shortcut. Other phones get the silent push.
5. **Low battery on the Mac.** When a report says 20% or less and not charging, the Mac shows one notification for each discharge.

### 4.6 Control

- **Now:** Ping, Send, Refresh, with honest states.
- **Ring**, only if test A passes. The path is: push, shortcut, "Ring" action, AlarmKit. The iPhone asks for alarm permission in Settings, not at launch. The same action can sound an on-call page, if the person turns that on.
- **Run on iPhone**, only if test B passes. The Mac lists actions the person named on the iPhone. A tap sends a push with that name, and the person's shortcut does the work. Off by default. cState never adds an action the person did not name.

### 4.7 Live Activities

The iPhone already has one that follows a Mac. Cloud cannot update it, because the app starts it with `pushType: nil`.

- Give it a push token and let Cloud send updates, so it stays current while the app is closed.
- Start it for things that end: an agent task on a Mac, an open incident, an on-call page. Never for "this iPhone is linked".
- End it at once when the task ends. Keep the switch to turn it off.
- One simple button each, for example Acknowledge on a page.

### 4.8 Tailscale, as an extra source

For a person who already uses Tailscale. On the test Mac, `tailscale status --json` lists iPhones with `Online` and `LastSeen`.

- The Mac app from cstate.app reads it on request and shows "On Tailscale, last seen 5 min ago" on a phone the person matched by hand.
- It says only that the phone's VPN is connected. It gives no battery, and it is old when Tailscale is stopped on the Mac.
- The App Store build is sandboxed and probably cannot run the command. It would need the Tailscale API and a key, so it is not planned there.
- Small and optional. It comes last.

## 5. Phases

| # | Phase | Repos | Done when |
| --- | --- | --- | --- |
| 1 | **Make it show.** Findings 1, 2, 4, 5, 6, 7, 8. The demo keeps the old pane. | cstate-ios, cstate-macos, cstate-cloud | A real iPhone on the same account shows on the Mac with its battery, and gets a Ping |
| 2 | **Account first.** Empty states, QR code, Add device sheet, sidebar rows, all iCloud-only text | cstate-ios, cstate-macos | A new person links an iPhone with only the text on screen |
| 3 | **Cloud reach.** Finding 9 first, then Mac history | all three | A signed-in iPhone shows history and results. With iCloud off, history still arrives |
| 4 | **Fresher status.** Section 4.5: scheduled check, action, shared shortcut, time-sensitive capability | cstate-ios, cstate-macos, cstate-cloud, cstate-web | The iPhone reports on plug-in while cState is closed. A new person sets up the shortcut from the link in under 2 minutes |
| 5 | **Control.** Tests A, B and D on a real iPhone, then build what passes. The tests can run right after phase 1 | cstate-ios, cstate-cloud | The results are written in section 7 |
| 5b | **Live Activity by push.** Section 4.7 | cstate-ios, cstate-cloud | It changes on a locked iPhone while cState is closed |
| 6 | **iPhones through iCloud.** Record type `PhoneStatus`, read by the Mac | cstate-ios, cstate-macos | An iPhone with no cState account shows on the Mac |
| 7 | **Privacy.** App Store answers, privacy texts, website | cstate-ios, cstate-macos, cstate-web | The texts name the data and who can read it. Must ship with the phase that sends the data |
| 8 | **Tailscale.** Section 4.8, optional | cstate-macos | A matched phone shows its last seen time |

Phase 1 comes first and ships alone. Phase 3 starts with finding 9, because it is a bug for signed-in people today.

### Tests on a real iPhone

- **B first, Check now:** on iOS 27, add a shortcut from an iCloud link with a notification trigger for cState and a title filter. Send 20 pushes over a day, half while locked. Pass: 18 reports arrive within a minute, without a question. Also note if a notification with no sound and low priority still starts it.
- **A, Ring:** the same path with the Ring action and the iPhone silent. Pass: nine of ten ring within 30 seconds.
- **C, Silent pushes:** count the refresh pushes that arrive with the iCloud subscription on, then off.
- **D, Widget:** log a report from the widget reload for one day. Pass: battery values are right, and at least one report arrives in most waking hours.

### Built, and what differs from the plan

- **No storage value.** Apple's required-reason rule 85F4.1 does not let an app send disk space over the internet. The iPhone no longer collects it.
- **Passkeys** are new: sign in, add and remove in both apps. The buttons hide in a Mac build whose profile has no associated domain.
- **Shared shortcut:** the link is in `CSPhoneSetupSheet.shortcutLink`. It holds the action and three triggers: charger, time and notification. The time, the app and the title filter are empty, so the person fills them in. On iOS 17 to 26 the person makes the automation and picks the shortcut.
- **Shortcuts on the Mac** is new: ring, send, run a shortcut and ask for a status (`CSMacIntents.swift`). `build.sh` now makes the App Intents metadata. Without it the direct build showed no actions.
- **Run a shortcut** is a notification with the title "cState run". The person's own automation starts on it.
- **Files** go only through iCloud. A Mac that comes only from the account is not offered as a receiver.
- **Not built:** a Live Activity for an incident, because cState Monitor sends Cloud no incident events. A VPN, see section 3.

## 6. Steps only the owner can do

- Deploy cState Cloud with its three new migrations. The scheduler must run `phones:check`. Until then production lists no app for passkeys.
- Make a Developer ID provisioning profile for the direct Mac build. The App IDs have Associated Domains and Time Sensitive Notifications since 2026-12-22, and a development profile exists.
- Run tests A to D on a real iPhone.
- Request the `user-assigned-device-name` entitlement. It needs screenshots of Devices, so after phase 2.
- Request Critical Alerts for on-call pages, if wanted.
- Update the App Store privacy answers, phase 7.

## 7. Test results

2026-12-22, in the iOS 27.1 Simulator with a local cState Cloud:

- Sign-in with a code works. The iPhone reports at once and shows on the account.
- A ring push sounds an alarm with the sender's name while cState is open. The Simulator does not deliver a push to a closed app.
- A page push decodes in the app's Live Activity types.
- The shared shortcut opens from its link on iOS 18.6 and runs the cState action.
- The CloudKit schema is in Development and Production since 2026-12-22. No real record was tested.
- Both apps build in full. Cloud tests for phones, Macs, pushes and passkeys pass.

Not tested: a real iPhone, a real passkey, iCloud records, Live Activity pushes from Apple, the widget report and the Mac screens with a live account. Tests A to D are open.

## 8. Risks

- **Stale data.** iOS decides when the app runs. The age is always visible.
- **Two sources.** An old iCloud status must not replace a newer Cloud one. Merge by time and device id.
- **The Shortcuts trigger is not ours.** Apple can change it, and a person can switch it off. cState falls back to silent pushes and shows the age.
- **Check pushes can annoy.** They are visible for a moment. They go only to phones with a working shortcut, and only on a tap, never on the schedule.
- **Name lists go stale.** An unknown model shows its hardware id beside "iPhone", so a gap is visible.

## 9. Sources

- [Background pushes and their limits](https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app)
- [Device name entitlement](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.device-information.user-assigned-device-name)
- [AlarmKit overrides silent mode and Focus](https://developer.apple.com/documentation/alarmkit/scheduling-an-alarm-with-alarmkit)
- [Forum: AlarmKit from a notification extension](https://developer.apple.com/forums/thread/863185)
- [Critical alerts](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/critical)
- [Shortcuts automations that run without asking](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios)
- [New automations in iOS 27](https://support.apple.com/en-us/149045)
- [Location push extension](https://developer.apple.com/documentation/corelocation/creating-a-location-push-service-extension)
- [Device management](https://developer.apple.com/documentation/devicemanagement)
- [CloudKit schema deployment](https://developer.apple.com/documentation/cloudkit/deploying-an-icloud-container-s-schema)
- [Live Activities guidelines](https://developer.apple.com/design/human-interface-guidelines/live-activities)
- [Live Activity pushes](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications)
- [What a VPN tunnel is for, TN3120](https://developer.apple.com/documentation/technotes/tn3120-expected-use-cases-for-network-extension-packet-tunnel-providers)
- [App Review Guidelines: 2.5.1, 2.5.4, 5.4](https://developer.apple.com/app-store/review/guidelines/)
- [Widget reload budget](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date)
- [MacStories on iOS 27 automations: shared, off by default, notification trigger](https://www.macstories.net/stories/ios-and-ipados-27-review/13/)
- [Home Assistant user: a push starts a shortcut while locked](https://www.derekseaman.com/2026/08/ios-27-flips-the-script-home-assistant-can-now-control-your-apple-devices.html)
- [Notifdex: notification trigger tested on iOS 27.2](https://github.com/notifdex/notifdex/issues/96)
