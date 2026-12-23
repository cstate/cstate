# 027 — Floating Panel, second version

Status: built 2026-12-22, not released. Repo: `cstate-macos`. Shared parts live in `cstate-ios/Sources/CStateUI`.
Main file: `cstate-macos/Sources/CState/CStateFloatingPanel.swift`.

## Goal

A small panel that one person can shape: which tabs it has, what each tab shows and what the pill says.
Each row is readable at a glance. Each control says what it does.

## What is wrong now, and why

| Problem | Cause in the code |
|---|---|
| Changing tabs looks broken | Three motions run at once. The old tab vanishes, the new tab fades and rises, and the window changes height on a separate timer (`fit`, `CSMacReveal`). In the lower half of the screen the content also holds on to the bottom edge while the window holds on to the top (`corner.alignment`), so the header slides. |
| No tooltips | The buttons have tooltip text, but macOS shows tooltips only for the app in front. The panel floats over other apps, so they stay hidden. Very likely fix: `allowsToolTipsWhenApplicationIsInactive`. Confirm it in step 1. |
| Notes are hard to read | Body text on solid orange. The brand guide keeps orange for stages and small marks. |
| The note icons are unclear | Four bare icons: copy, save as prompt, delete, new note. |
| The pill does not match the Inbox | The pill counts unread items that need you. The tab lists every item that needs you, read ones too. |
| Memory would warn all the time | The warning starts at 80% used. macOS fills memory on purpose, so 80% is normal. |
| Prompts waste space | Two lines a row, a button that is not full width, and no way past the first eight. |

## Names

- **Panel:** the open window with tabs.
- **Pill:** the small black shape, such as "4 need you". It is the panel after a click on the minus button. A click opens the panel again.

## Layout

```
 Prompts                      Inbox                        Mac •
┌──────────────────────────┐ ┌──────────────────────────┐ ┌──────────────────────────┐
│ cState          ⚙  –  ×  │ │ cState          ⚙  –  ×  │ │ cState          ⚙  –  ×  │
│ [Prompts] Inbox 4  Mac • │ │ Prompts [Inbox 4]  Mac • │ │ Prompts  Inbox 4 [Mac •] │
│ ★ Design            copy │ │ Unread            Filter │ │ CPU  43%     Memory  38GB│
│ ★ Review            copy │ │ ✳ AI meal photo  3m   ✓  │ │ ▂▃▅▂▇▃       ▅▅▆▆▅▆      │
│ ★ Release notes     copy │ │   Move Helium to last?   │ │ Swap 2.1GB   Disk 38 free│
│   … up to 8 rows         │ │ ✳ Feastcal polish 7m  ✓  │ │ ▁▁▂▂▃▃       ██████████• │
│ ‹        1 of 7        › │ │   Copy the label data?   │ │ • Disk almost full  Seen │
│ [      Open Prompts    ] │ │ [      Open Inbox      ] │ │ Keep awake          ( ○ )│
└──────────────────────────┘ └──────────────────────────┘ └──────────────────────────┘
```

Three tabs by default. Notes move into Prompts, because both are text you keep and copy. Notes can also be a tab.

## 1. Motion and tooltips

- One tab size. The panel keeps the height of its tallest enabled tab, up to a limit. A tab change then moves no edge and no button.
- Longer content scrolls inside the tab. The person can pick **Fit each tab** instead; the height then changes at once, with no window animation.
- Tab change: only the selected segment slides and the content cross-fades for 0.12 s. Nothing rises.
- Content always holds on to the top edge while the panel is open. The corner matters only for pill to panel.
- Pill to panel: the shape grows from its corner for 0.24 s, and the content fades in during the second half.
- Tooltips work while another app is in front, after the normal macOS delay.
- Reduce Motion: fades only. Key presses: no motion.

## 2. Prompts

- One line a row: star, title, copy icon. No preview. The tooltip shows the first lines of the text. Row height 32 pt instead of 44.
- A click anywhere on the row copies it. The icon turns into a check and the row says "Copied" for a moment.
- Pages of eight with **‹ 1 of 7 ›** at the bottom. A two-finger swipe and the arrow keys also change the page. The last page keeps its height, so the arrows stay under the pointer.
- Order: favorites, then most used. Setting: **Favorites only**, **Favorites first** or **Most used**.
- With more than eight prompts a search button shows beside the page arrows. It searches titles and text.
- **Open Prompts** is full width.
- Drag to reorder favorites is not in this version. Their order comes from the time each was starred and syncs with the account; a new order needs a change in cState Cloud.

## 3. Notes are prompts

Changed 2026-12-23: a note and a prompt were the same thing with two names, so there is only the prompt.

- **Open all** and **New** stand side by side under the rows. **New** opens an empty prompt in the panel, with **Back**, a title, the text, **Copy** and **Done**.
- A title is not required. The first line of the text is the title until the person writes one.
- A right-click on a row has **Copy**, **Add to Favorites**, **Edit…**, **Duplicate**, **Share Text…**, **Open in cState** and **Delete**. Delete keeps its Undo.
- Saved notes (`csNotesV1`) become prompts at the first start, with their text and ids. They stay on that device until the person presses **Sync**, because notes never left the device before.
- The server, the web and the command line never had notes, so nothing changes there.

## 4. Inbox

- The tab lists exactly what its number counts. The pill, the tab and the sidebar badge use one rule.
- Setting, also in the tab's **Filter** menu:
  - **Unread that need you** (default)
  - **All that need you**
  - **All unread**, with finished chats
- Rows: app logo, title, age and one line with the question. A click opens the chat and marks it read, so it leaves the list.
- An item that leaves fades for 0.15 s and the rows close the gap.
- Raw Markdown such as `**Q3:**` is removed from the question line. The main Inbox gets the same fix.
- Empty: "All clear", with **Open Inbox**.

## 5. Mac: compact stats

Tiles in two columns. Each tile has a name, one large number and a small graph of the last two minutes.

| Tile | Number | Graph | Source | Default |
|---|---|---|---|---|
| CPU | percent | history | exists: `SystemLoadSampler` | on |
| Memory | GB used, pressure in words | history | used exists; pressure is new | on |
| Swap | GB used | history of the traffic to and from the disk | new: `vm.swapusage` | on |
| Storage | GB free | bar | exists: `CStateStorageSnapshot` | on |
| Cooling | °C, or fan RPM | history | exists, not on every Mac | off |
| Battery | percent, watts in use | one line, dots from the charger to the Mac | exists | on for laptops |
| Network | up and down | history | new: interface counters | off |

- Tile styles: **Graph**, **Ring** or **Number only**, one choice for the whole tab.
- **Customize** shows the real tiles. Drag one to move it, press its size (**Half**, **Wide**, **Large**) to change it, and × to remove it. The buttons under the tiles add one back.
- A reading that this Mac does not have hides its tile. cState never shows a made-up zero.
- Below the tiles: the controls the person picks (keep awake, lid closed, display awake, blackout display, cooling). Default: keep awake and blackout display.
- A click on a tile opens **This Mac**.
- Graphs are ink on a grey track. Orange shows only when the tile needs attention, always with words.

### The orange dot

The **Mac** tab and the tile get a small brand-orange dot when something needs attention.

| Reading | Dot starts when | Dot ends when |
|---|---|---|
| CPU | 90% or more for 5 minutes | under 75% for 1 minute |
| Memory | macOS reports high memory pressure for 1 minute | pressure is normal |
| Swap | swap grows by 2 GB or more in 10 minutes while memory pressure is raised | the growth stops |
| Storage | under 10% free | over 12% free |
| Temperature | macOS reports a serious thermal state | the state is fair or better |
| Battery | 20% or less, not charging | charging, or over 25% |

- One line under the tiles says what is wrong, for example "Disk almost full · 38 GB free".
- **Seen** clears the dot until it gets worse: storage loses another 2% of the disk, or another reading starts. Your disk is 96% full now, so without this the dot would never leave.
- Each alert can be turned off. The limits are fixed in this version.
- The pill shows the same dot after its text. No sound and no notification.
- This Mac uses the same memory rule, so its "High usage" line at 80% goes away.

### Cost

- With the Mac tab visible: one sample every 2 s. Otherwise: one every 30 s, only for the dot, and none with all alerts off or the panel closed.
- History stays in memory and is not saved or sent.
- Target: under 1% CPU with the tab open.

## 6. Customize

The gear in the header opens **Customize** inside the panel. Changes show at once. The same options are in Settings > Floating Panel.

- **Tabs:** turn each of Prompts, Inbox, Notes and Mac on or off, and drag to reorder. One tab always stays on. With one tab, the tab bar hides.
- **Prompts:** order, rows a page (5, 8 or 12), show notes here.
- **Inbox:** which items, question line on or off.
- **Mac:** which tiles, their order, tile style, which controls, which alerts.
- **Pill:** what it shows: **Needs you**, **CPU**, **Memory**, or **Logo only**. The attention dot is on or off.
- **Panel:** width (Small 280, Medium 320, Large 400), height (same for all tabs, or fit each tab), stay on top, show over full-screen apps, snapping, fade to 60% while not in use.
- **Shortcut:** a global key to show or hide the panel. Off by default, so it takes no key from another app.
- **Reset to default**, with Undo.

The whole cState menu moves from the three dots to a right-click on the header or the pill, and to a row at the end of Customize.

### Saved settings

One JSON value in the app's defaults, `csPanelLayoutV1`:

```json
{
  "tabs": ["prompts", "inbox", "mac"],
  "prompts": { "order": "favoritesFirst", "perPage": 8, "notes": true },
  "inbox": { "show": "unreadNeedsYou", "note": true },
  "mac": { "tiles": ["cpu", "memory", "swap", "storage"], "style": "graph",
           "controls": ["keepAwake", "sleepDisplay"], "alertsOff": [] },
  "pill": { "shows": "needsYou", "dot": true },
  "window": { "width": "medium", "sameHeight": true, "onTop": true, "fullScreen": true, "snap": true, "fade": false }
}
```

Unknown names are ignored and missing ones get the default, so a later version can add tabs and tiles.
The layout stays on this Mac. Sync is not in this version.

## Shared components

All go in `CSMacKit.swift`, and the main window uses them too.

- `CSMacPager`: arrows, "1 of 7", swipe and keys.
- `CSMacCopyRow`: one line, a click copies. Prompts and notes.
- `CSMacStatTile` and `CSMacSparkline`: also for This Mac and Devices.
- `CSMacAttentionDot`: tab, tile, pill and sidebar.
- `CSMacReorderList`: switches with a drag handle, for Customize.
- `CSMacSegmented` gets an optional dot. Full-width buttons become an option of `CSButtonStyle`.

## Order of work

Each step ends in a build you can use.

1. **Fix what is broken:** tab motion, tooltips, readable notes with labelled buttons, title-only prompts, full-width button, one Inbox rule.
2. **Prompts at scale:** pages, swipe, search, order.
3. **Mac stats:** tiles, swap, memory pressure, history.
4. **Attention:** rules, dot, line, Seen, pill dot.
5. **Customize:** layout value, in-panel editor, Settings page, pill choices, shortcut.
6. **Reuse:** the tiles and the memory rule in This Mac and Devices, changelog, `DESIGN.md`.

## Checks

- Tab motion: record the window frame during ten tab changes. With one tab size it must not change.
- Tooltips: hover over each button while another app is in front.
- Prompts: 0, 1, 8, 9 and 50 favorites, and a very long title.
- Inbox: the pill, tab and badge numbers equal the number of rows for each filter.
- Attention rules: a throwaway script feeds made-up readings, with short spikes and values that move around the limit.
- Stats: compare CPU, memory, swap and disk with Activity Monitor.
- Layout value: an empty, an old and a damaged value all open a usable panel.
- Cost: CPU use of cState with the panel closed, open on Prompts and open on Mac.

## Risks

- Swap and memory pressure need a check in the sandboxed App Store build. A reading that is blocked there hides its tile.
- An always-visible graph can distract. Number only is one click away.
- Many options can bury the good ones. The default must work with no setup.

## Not in this version

Several panels at once, custom alert limits, notes on iPhone, layout sync, reordering favorites, and running agents from the panel.

## Decisions, 2026-12-22

1. Notes are a list inside Prompts. They can also be a tab.
2. Mac tiles show graphs. The Small width shows rings with numbers. Customize can fix one style.
3. Each tab keeps its own height, not one shared height. The header and tabs stay still, only the content fades, and the window follows in 0.16 s. There is no height option.
4. The header also has a button that opens the cState window on the matching pane.
5. The saved layout is one flat JSON object with the same names as `CSPanelLayout`.
