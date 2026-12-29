# 040 — Widgets for iPhone, iPad and Mac

Status: **plan only**, 2026-12-29.

The owner's words: the apps miss a lot of the widgets that the website shows. Many widgets can be one, for example Mac status: hold it, edit it, and choose heat, or heat and power. Keep them clean, as they are now.

![The proposed widgets: On call, Monitors, one Mac widget with one to four values, Devices, AI usage and the Lock Screen](assets/040-app-widgets.png)

This is a drawing with the app's fonts and sizes. It is not a screenshot of the apps.

## 1. What is wrong today

| Widget | Website | iPhone and iPad | Mac | Watch |
| --- | --- | --- | --- | --- |
| Status of the workspace | Yes | Yes | Yes | As Inbox |
| **On call** | Yes | **No** | **No** | Yes |
| **Monitors, one row each** | Yes | **No** | **No** | Yes, as a ring |
| One Mac | No | **Seven widgets** | No | Yes, one value |
| All Macs | No | No | Yes | No |
| Batteries of all devices | No | No | Yes | No |
| AI usage | No | No | Yes | No |

- The website picture (`WidgetStill.astro`) shows three widgets. The apps have one of them.
- The seven Mac widgets on the iPhone differ in one number only. They fill the gallery and hide the rest.
- The website lists "Mac mini, 54 °C" as a monitor. In the apps a Mac is a device, not a monitor.
- On the home page, "See the widgets" opens `/widgets/`. That page is about badges for websites, not about the apps.
- Nobody can choose anything in the Mac app's widgets.
- A click on a Mac widget opens cState but not the right page. The Mac app has no code that reads the link (read from the code, not tried).
- **Wrong person on call:** when no shift is on now, `CSWorkspace.onCallNow` returns the first shift in the list. The Status widget then names a person who is not on call.

## 2. The new set

Six widgets, with the same names and the same look on iPhone, iPad and Mac.

| Widget | Shows | You can edit | Sizes |
| --- | --- | --- | --- |
| **Status** | What needs attention, as now | Nothing | Small, medium, Lock Screen |
| **Monitors** | Small: how many are down, and which. Larger: one row each, with the answer time | Which monitors: the ones that need you first (default), or your own choice | Small, medium (4 rows), large (10 rows), Lock Screen |
| **On call** | Who, and until when. Medium adds who is next | Nothing | Small, medium, Lock Screen |
| **Mac** | One to four values of one Mac | Mac, values and their order, name on or off | Small, medium, Lock Screen (first value) |
| **Devices** | One row for each Mac, iPhone and iPad | The value: battery (default), heat, power or agents | Small (3 rows), medium (4), large (8) |
| **AI usage** | The limits of Claude and Codex, the closest first | Agent: all (default), Claude or Codex | Small, medium, Lock Screen ring |

- iPhone: from eight widgets to six. Mac: from four to six.
- **Mac** replaces Mac status, Mac battery, Mac temperature, Mac fan, Agent activity, Mac power and Mac connection.
- **Devices** replaces Macs and Batteries on the Mac.
- Control Center controls, Live Activities and the watch widgets stay as they are.

## 3. The Mac widget

Hold it (on the Mac: right-click), then **Edit Widget**:

| Field | Choice | Default |
| --- | --- | --- |
| Mac | Any Mac of the account | The selected Mac. On a Mac: this Mac |
| Values | Battery, Heat, Power, Fan, CPU, Memory, Agents. Add, remove and drag | Battery and Heat. For a Mac without a battery: Heat and Power |
| Show name | On or off | On |

What the number of values does in the small size:

- **One:** the large number, its name, and "Online" or the age. This is today's layout.
- **Two:** two numbers, one above the other.
- **Three or four:** a grid of two by two.

The medium size puts up to four values in one row. There is no large size: one Mac does not fill it.

**Connection** is not a value. Each Mac widget always shows if the Mac is online: a green dot, or the age in words when the reading is old. A dot without words appears only when all is well, and VoiceOver reads it.

**Power** is watts here. Charging shows as a bolt next to the battery.

## 4. Design rules

- Keep: system widget background, Acari Sans, SF Symbols, a small grey title, one strong number, a lot of empty space.
- One name for each value everywhere: **Heat**, not "Temperature" on one device and "Heat" on another.
- Red only for down, low and close to a limit, and always with a word or a number. Orange only fills the usage bar. Orange is never text.
- No charts, no logo, no borders and no second background inside a widget.
- An old reading never looks new. After 5 minutes a Mac shows its age. After 45 minutes Monitors stops saying that all is well and says "Last answer 14:05". The watch does this already.
- Each empty widget says what to do: "Connect a status page", "Nobody on call", "No Mac yet".
- A tap opens what it shows: the monitor, the on-call page, that Mac, the usage page.
- The widgets must work in the tinted and clear styles of iOS. Red disappears there, so the word "Down" carries the state.

## 5. Data

| Copy in the app group | Change |
| --- | --- |
| `CSStatusSummary` | Add `rows` (id, name, state, answer time; the broken ones first, 60 at most) and `shifts` (name, me, from, until; now and next). Both optional, so an old copy still loads |
| `CompanionWidgetSnapshot` (iPhone) | Add `watts`, `cpu`, `memory`. The Mac already sends them |
| `CSDeviceWidgetData` | The Mac adds fan, CPU and memory. The iPhone starts to write it too: the devices and the AI limits that it already receives |

No token and no address goes into these copies, as now.

**How fresh Monitors can be on the iPhone**

- The app writes the state when it runs. Alone, that is not enough: the widget could say "all up" while the API is down.
- cState Cloud already reloads the watch widgets with a push when something changes. Step 6 does the same for iPhone and iPad, from iOS 26. The widget then asks Cloud for the news with the account token that it already has.
- A workspace that Cloud cannot reach stays as fresh as the app, and the widget shows the time.
- iOS limits these pushes, so a widget can still be late. The alert stays the thing that wakes you.

On the Mac the app always runs in the menu bar and writes each change.

## 6. Steps

1. **Data, and the on-call fix.** The fields of section 5. `onCallNow` returns nobody when no shift is on now.
2. **Monitors and On call** on iPhone, iPad and Mac. After this step the website is true.
3. **The Mac widget** with values. First prove one thing in the simulator: a list of choices with a limit for each size (`@Parameter(size:)`). The SDK has it for iOS 17 and macOS 14. If the edit screen is not good, use four fields: First, Second, Third and Fourth value. Then delete the six other Mac widgets.
4. **Devices and AI usage** on both. Delete Macs and Batteries on the Mac.
5. **Links and styles.** The Mac app opens the right page after a click. Check dark, tinted, clear, the Lock Screen and large text.
6. **Pushes from cState Cloud** for iPhone and iPad: the platform in `RefreshWatchWidgets`, a widget token for phones, and one route with monitors and on call.
7. **Website and docs.** Draw `WidgetStill` again from the real widgets, take the Mac out of the monitors, send "See the widgets" to the app page, and update `docs/apps/iphone.md` and `docs/apps/mac.md`.

Steps 1 to 5 need no server change. The widget code is one set of files, the same in `cstate-ios` and `cstate-macos`, as `CSWorkspaceWidget.swift` is now.

## 7. Decisions and risks

| Question | Decision | Why |
| --- | --- | --- |
| One widget for everything, or six? | Six, each with one subject | The gallery shows a picture of each. Inside one widget, nobody finds On call |
| Keep the old Mac widgets for people who use them? | No | The app is not in the App Store. **Testers must add the removed widgets again** |
| The ID of the Mac widget | Keep `CStateStatusWidget` and its settings type | A placed Mac status widget should keep its Mac. Check this with a build of 2.6.0 first |
| Choose a workspace in a widget | Not now | The app keeps the state of the open workspace only |
| Buttons in widgets | Not now | Acknowledge is already on the Live Activity and the alert |

## 8. Done when

- Each widget on the website exists in the apps, with the same content.
- On the iPhone, you change a Mac widget from battery to heat and power without opening cState.
- A monitor goes down while cState is closed, and the widget says so after the push (step 6, on a real iPhone).
- With no shift now, On call says "Nobody on call".
