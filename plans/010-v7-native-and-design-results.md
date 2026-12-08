# v7 native and design follow-up — 2026-10-31

Local, unreleased work. Existing v7 changes are retained; no push, release, issue reply/label or stable-v6 mutation was performed. This report supersedes broader implications of complete native validation in older reports.

## Native product and design

cState is the Mac/iOS client and retains the Sleep Switch-derived Mac menu bar, Operator, AI-session and machine tools, Insights and Settings. Monitoring is one workspace. MonitorBot remains the optional Node CLI/service; public static pages remain credential-free.

- Exact canonical wordmark at 96pt, no platform subtitle, 192pt sidebar, orange/ember selection and quiet SF Symbols.
- Contextual compact toolbar, flat incident/page/monitor/shift rows and consistent first baselines. Section headings match the 12pt toolbar rail; row text and separators share a 32pt inset. Monitor columns retain their alignment under long names and largest text.
- Explicit secondary-text contrast: 6.79:1 on paper and 9.95:1 on ink. Semantic state assets retain readable light/dark treatment.
- Settings opens with Cmd+,. Appearance begins with independent Dock/menu-bar switches, then Standard/Larger/Largest text choices. Text commands are available in View. Visibility choices were exercised and retained when Settings reopened.
- A true two-layer Icon Composer package preserves canonical geometry. Default uses black/orange; Dark specializes the outline to system-light; Mono supplies the clear/tinted material. Mac and iOS Xcode logs show the .icon as an asset-compiler input. Compiled renditions include Aqua, DarkAqua, tintable, vectors and icon-image stacks.
- API credentials are read off the main thread; static connections avoid Keychain reads. Legacy protected credentials fail without automatic approval UI; no protected credential access was granted.

## Suite repairs

- Widget/theme metrics now use timestamped observation bars, a zero-inclusive scale, visible ruler/time context and explicit missing observations. The rejected disconnected strokes are removed; zeros, negative values, sparse/one-point data and real time gaps retain meaning.
- Widget source changes clear the old payload immediately; generated detached install elements start hidden. Actual browser fixture: 21 checks passed. Node widget tests: five passed.
- Connected dashboard authentication collapses into connection details; each view retains one refresh action. Mobile Last check remains visible; requested covers are not falsely labeled Accepted for viewers.

## Verification boundaries

| Surface | Current local evidence |
| --- | --- |
| Theme | Hugo 0.158/0.167, modern/classic and metric opt-in/out; record/API/public-metric verifiers pass. |
| Widget | Five Node tests and 21 actual browser fixture checks; desktop/mobile configurator and metric fixtures inspected. |
| MonitorBot | 101 passed, 0 failed, one existing Caddy skip. Dashboard desktop/mobile inspected. |
| Support bridge | Four tests passed; real provider installation/delivery not exercised. |
| Website | Astro check: 37 files, zero errors/warnings, one existing hint; 29-page build passed. |
| Native source | Mac Xcode target, full local Mac shell and iOS simulator SDK builds passed. Both Xcode builds compile AppIcon.icon. Client/model acceptance passes. |
| Native interaction | Local connection save, sidebar/detail navigation, real monitor run/history, Back, drafts, incident/page/cover actions and Settings text/visibility controls were exercised across the repair pass. Standard/Largest and light/dark captures are provided. |
| Unproved | Full signed startup/services, CloudKit pairing, hardware helpers, APNs/provider delivery, native distribution, iOS rendered interaction, physical resize and captured status-menu-popup interaction. |

The local Mac UI build uses the real app delegate/menu/preferences/workspace sources, with compile-time local-preview startup disabling CloudKit, automatic power actions, helper startup and login-item registration. It uses separate preferences and history databases. It does not prove the production signed app or its services. Simulator.app is absent from the installed Xcode bundle; SDK compilation cannot replace a device/simulator screen test.

## Current review

The independent Impeccable review accepted the visible Mac hierarchy, alignment, typography, material, palette, contrast and Settings, and found one native command bug: Cmd+R targeted shell refresh. It has been rerouted through the responder chain and the Monitoring view's onCommand. Focused GUI confirmation passed: with Monitoring focused, Cmd+R changed the displayed monitor name from the old fixture to Public API and reset Updated from 33 sec to 0 sec. The toolbar refresh was not clicked. The independent reviewer scored the fix resolved, with no introduced visible regressions and **disposition: ship** for the scored fix. This is not whole-suite, resize, status-popup, iOS-device or signed-service approval.

Final packaging verification also asserts `CFBundleIconName = AppIcon` in both the direct/local bundle and Xcode-built Mac bundle, alongside the legacy icon fallback. The .car inspection contains 23 icon-related renditions with Aqua, DarkAqua and tintable appearances.

All eight repository HEADs are unchanged; the before-manifest comparison finds zero missing files and zero changed research files. Whitespace checks pass across all eight repositories. No commits, pushes or publication were performed.

The final Mac local preview at `/tmp/cstate-native-brand-20261031/complete-final/cState.app` and Icon Composer remain open for review. Its disposable loopback demo on ports 8205–8207 remains running so the connected preview works; other temporary web/proxy/fixture servers were stopped. These are foreground-development processes, not installed services.

## Captures

- [Aligned light minimum-width workspace](assets/v7-design-recheck-20261031/aligned-light-minimum.png)
- [Dark workspace](assets/v7-design-recheck-20261031/aligned-dark.png)
- [Largest text](assets/v7-design-recheck-20261031/aligned-largest-dark.png)
- [Long name at largest text](assets/v7-design-recheck-20261031/aligned-long-largest.png)
- [Monitor detail](assets/v7-design-recheck-20261031/aligned-detail.png)
- [Cmd+R native evidence](assets/v7-design-recheck-20261031/cmd-r-native-proof.txt) and [capture](assets/v7-design-recheck-20261031/final-cmd-r.png)
- [Visibility and text preferences](assets/v7-design-recheck-20261031/final-visibility-settings.png)
- [Icon Composer light](assets/v7-design-recheck-20261031/icon-composer-light.png), [dark](assets/v7-design-recheck-20261031/icon-composer-dark.png), [clear](assets/v7-design-recheck-20261031/icon-composer-clear.png)

Detailed logs and the before-worktree manifest remain at `/tmp/cstate-recheck-20261031/`. The Mac DESIGN.md and sidecar record the built system at the native repository boundary. Research and earlier work are preserved.
