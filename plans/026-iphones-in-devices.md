# iPhones and iPads in Devices — plan, 2026-12-19

Status: **in progress.**

## 1. Goal

The Devices pane on the Mac shows every device of the person's cState account: this Mac, the other Macs, and each iPhone and iPad. Each phone shows its battery, storage and state. From the Mac, the person can ping a phone, send it a link or text, and ask it for a fresh status.

## 2. What exists today

- **Mac Devices pane** (`cstate-macos/Sources/CState/CStateLocalWorkspace.swift:80`) shows one row: This Mac.
- **Mac relay** in Cloud (`linked_macs`, `mac_commands`, `/api/v1/macs`). A Mac reports its status as opaque JSON. The iPhone reads it and queues commands. Cloud stores both encrypted and never reads them.
- **Push devices** in Cloud (`devices`): one row per APNs token, with platform, bundle id and name. Used only for MonitorBot pages, asks and security results.
- **APNs sender** (`app/Push/HttpApnsClient.php`) sends alert pushes only (`apns-push-type: alert`, priority 10).
- **iPhone app** has the `remote-notification` background mode and a `BGTaskScheduler` task. It never reports its own status anywhere.
- **CloudKit** pairing is one way: the Mac writes `MacStatus`, the iPhone writes `RemoteCommand`.

## 3. What iOS allows

| Want | Possible | How |
| --- | --- | --- |
| Battery level and charging | Yes | `UIDevice.batteryLevel`, `batteryState` |
| Low Power Mode | Yes | `ProcessInfo.isLowPowerModeEnabled` |
| Storage free and total | Yes | `volumeAvailableCapacityForImportantUsage`, `volumeTotalCapacity` |
| Thermal state | Yes | `ProcessInfo.thermalState` |
| Network kind | Yes | `NWPathMonitor`: Wi-Fi, cellular, wired, none; expensive; constrained |
| Model, iOS version, app version | Yes | `utsname`, `UIDevice.systemVersion`, the bundle |
| The name the person gave the phone | Only with an Apple entitlement | `UIDevice.name` says "iPhone" without it. The app shows the model and lets the person rename it |
| Status at any time | No | iOS runs the app when it is open, on a background refresh, or on a background push (a few per hour) |
| Ping with sound | Yes | Alert push, time-sensitive |
| Send a link or text | Yes | Alert push. Open and Copy act on a tap |
| Lock, ring a silent phone, change settings, see the screen | No | iOS gives no app this power |

## 4. Design

### 4.1 Cloud: linked phones

A new pair next to the Mac relay, with the same rules.

- **Table `linked_phones`:** `user_id`, `device_id` (64), `name` (120), `push_device_id` (nullable, the `devices` row of this phone), `status` (encrypted object, opaque), `status_updated_at`, timestamps. Unique on `user_id` and `device_id`. At most 20 per account.
- **Routes** (Sanctum, own throttle):
  - `GET /api/v1/phones` → `{phones: [{device_id, name, status, updated_at, can_push}]}`.
  - `PUT /api/v1/phones/{deviceId}` with `{name, status, push_device_id?}`. The first report links the phone. A `push_device_id` of another account is refused.
  - `DELETE /api/v1/phones/{deviceId}`.
  - `POST /api/v1/phones/{deviceId}/actions` with `{action: "ping" | "send" | "refresh", from?, title?, text?, url?}` → 202 `{sent: true}`. 409 `no_push` when the phone has no push device.
- **Push payloads.** Ping: alert "Ping from <Mac>", sound, time-sensitive, category `CS_PHONE_PING`. Send: alert with the title and text, `url` in the payload, category `CS_PHONE_SEND`. Refresh: background push (`content-available: 1`, `apns-push-type: background`, priority 5), `kind: "phone.refresh"`.
- **Limits.** Ping and send: 6 a minute per phone. Refresh: one in 5 minutes per phone; a second one in that time answers 202 and sends nothing.
- **Privacy.** Cloud does not store the text or link of a send. It logs only the action kind.

### 4.2 iPhone and iPad: report and answer

- **Status JSON** (`CSPhoneStatus`): `model`, `modelName`, `kind` (phone or pad), `system`, `appVersion`, `battery` (0–1 or null), `batteryState` (unplugged, charging, full, unknown), `lowPower`, `thermal` (nominal, fair, serious, critical), `storageFree`, `storageTotal`, `network` (wifi, cellular, wired, none), `expensive`, `constrained`, `notifications` (allowed, off), `reportedAt`.
- **Device id.** A UUID made once and kept in the Keychain, so it survives a reinstall.
- **When it reports.** On launch and on return to the foreground. When battery level, charging or Low Power Mode changes while the app runs. On the background refresh task. On a `phone.refresh` push. At most once a minute, except on a push.
- **Setting.** "Show this iPhone on my other devices" on the Devices screen. On by default when signed in. Off deletes the row (`DELETE`).
- **Answers.** `CS_PHONE_PING` shows a plain alert. `CS_PHONE_SEND` offers Open (for a link) and Copy. A tap on the alert opens the link.

### 4.3 Mac: Devices pane

- **Sections.** This Mac. Other Macs (from `GET macs`, without this Mac). iPhones and iPads (from `GET phones`).
- **Phone row.** Icon (phone or tablet), name, model, battery with a charging mark, "Updated 4 min ago". Over 1 hour: the row text is secondary and says "Last seen".
- **Phone detail.** Battery (level, state, Low Power Mode), Storage, Device (model, iOS, cState version), Network, Thermal state, Notifications. One line under the title: "iOS sends this when cState runs or wakes."
- **Actions.** Ping, Send link or text (sheet), Refresh, Remove from account (danger colour, with a confirmation). Shortcuts: ⌘R refresh, ⌘P ping.
- **Polling.** `GET phones` every 30 seconds while Devices is open, else every 5 minutes.
- **Signed out.** The iPhones section says "Sign in to see your iPhones and iPads" with a Sign in button.

### 4.4 iPhone and iPad: Devices screen

- A "This iPhone" row with the same facts, and a list of the other phones and tablets of the account. Ping and Send work between phones too.

## 5. Phases

| # | Phase | Repos | Done when |
| --- | --- | --- | --- |
| 1 | Cloud: `linked_phones`, routes, actions, background push | cstate-cloud | A feature test links a phone, lists it and sends each action through a fake APNs client |
| 2 | iPhone: status, reporter, setting, push answers | cstate-ios | The iPhone build reports a status that `GET phones` returns |
| 3 | Mac: Devices sections, phone detail, actions | cstate-macos, CStateUI | The Mac lists a linked phone and sends a ping |
| 4 | iPhone Devices screen | cstate-ios | This iPhone and other phones show |
| 5 | Without an account: a `PhoneStatus` record in CloudKit for paired devices | cstate-ios, cstate-macos | A paired iPhone shows on a Mac with no account. Needs the CloudKit schema deployed in the CloudKit Console |
| 6 | Privacy texts, App Store privacy answers, website | cstate-ios, cstate-macos, cstate-web | Texts name the new data: battery, storage, device model |

### Progress, 2026-12-19

- **Phases 1 to 4:** built, and both apps compile. Not yet checked with a real iPhone, a real APNs push or two devices on one account.
- **Phases 5 and 6:** not started.

## 6. Risks

- **Stale data.** iOS decides when the app runs. The Mac always shows the age of the data and never says "online".
- **Background push limits.** Apple drops background pushes when it sees too many. Refresh is limited to one in 5 minutes per phone.
- **App Store privacy.** The App Store privacy answers must add "device information" linked to the account. The app does not use it for tracking.
- **Device name.** Without the entitlement, the name is the model until the person renames the phone.
