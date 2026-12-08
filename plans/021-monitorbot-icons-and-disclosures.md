# MonitorBot icons and disclosures — 2026-11-01

Refined the existing v7 MonitorBot web console and the Astro website's brand guidance. The brand page already named Phosphor Regular; the console had not adopted it. No new product identity, backend feature, native app change or release was introduced.

## Changes

- Self-hosted Phosphor Regular navigation, action and monitor-detail icons, using the official `@phosphor-icons/core` 2.1.1 SVG geometry and included MIT notice. Inline symbols require no CDN, icon font, extra browser dependency or server restart.
- Consistent trailing chevrons on native disclosure rows, including nested/diagnostic forms. Right indicates closed, down indicates open. Native keyboard semantics, full-row activation, visible focus and reduced motion remain.
- Capsule action controls with 44px targets, readable labels, aligned row detail cues and adaptive narrow layouts. Existing navigation, scopes, forms, monitor control and phone View selection remain.
- Compact refresh and last-check ages replace long second counts and dense date strings. Exact check times remain in semantic `time` elements and hover titles. Both ages advance while the page stays open.
- `/brand/#icons` now includes 16/20/24px usage, text-label/currentColor/accessibility rules and a working keyboard-operable disclosure example. Fixed a pre-existing 320px overflow in the brand logo samples.

## Verification

Temporary evidence and scripts: `/tmp/cstate-monitor-design-20261101/`. Testing used a separate headless Chromium session with intercepted local fixture API responses; it did not read tokens or mutate the existing demo backend. No CUA, native-app automation, account/provider access or publication was used.

- Before/after desktop and phone screenshots, followed by one batched correction/confirmation pass. Monitor console checked in light/dark, with expanded nested forms; brand guidance checked at desktop/phone sizes.
- **23 browser assertions passed:** dashboard and brand overflow checks through 320px, keyboard disclosure open/close, monitor-detail navigation, preserved accessible button names, included SVG references, 44px visible control targets and simulated 18-hour age advancement/recovery.
- MonitorBot: **106 passed, 0 failed, 1 existing Caddy-dependent skip**. New age-format regression covers seconds, minutes, hours, days and invalid timestamps. Astro website: **3 tests passed**; production build passed.
- Impeccable's final scan found **0 primary findings**. Remaining advisories concern literal type/radius values in existing styles; they are not reported as a clean zero-advisory scan.
- Source/whitespace and preservation checks retained all baseline files and existing dirty work. Native/IAP work, stable v6.0.2, master, releases and tickets were untouched.

This verifies local source and headless Chromium behavior. It does not establish deployment, real backend/provider operations, physical assistive-technology testing or other browser engines.
