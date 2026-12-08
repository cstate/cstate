# Native cState Pro — 2026-10-31

Prepared the monthly App Store subscription flow in the existing `cstate-macos` and `cstate-ios` working trees. The requested price is **€9.99 / US$9.99 per month**. No App Store Connect product or price has been activated, and no subscription has been charged.

## Implementation

- Settings opens cState Pro: General on Mac; Subscription on iOS/iPadOS. Native capsule actions include purchase, restore and Apple's subscription-management link, plus privacy and terms links.
- Shared StoreKit 2 code loads the configured monthly auto-renewable product and its localized `displayPrice`. A missing or incompatible product disables purchasing.
- Only verified matching transactions grant Pro. Pending approval, cancellation, renewal cancellation, grace, billing retry, expiry, refund/revocation and transaction updates have distinct handling. Verified approval clears the pending message.
- Existing features stay available. The shared `hasPro` boundary is ready, but paid benefits have not been chosen. The Hugo theme, public static API and optional MonitorBot service gain no purchase dependency.
- Direct-download Mac builds make no subscription account requests. Bundle IDs, signing, iCloud identifiers, icons and existing functionality are preserved.
- Separate USD and EUR development schemes/configurations contain a one-month 9.99 product. The default scheme has no local StoreKit configuration, and test configurations are not app resources.

## Verification

Evidence: `/tmp/cstate-pro-20261031/`.

- Both fixture-based billing suites pass: price display, cancellation, approval/recovery, verified updates, revocation, restore, grace/expiry, overlapping refreshes, duplicate exclusion, unavailable products and direct-build isolation. They do not use an Apple Account, Keychain, network or a charge.
- Mac App Store target and iOS simulator app/extensions compile with signing disabled. Final logs end with `BUILD SUCCEEDED`.
- Shared billing/view/test/configuration copies match. Property lists, configuration JSON, generated scheme references, default-scheme isolation and resource exclusion pass structural checks.
- Baseline working-file hashes confirm changes are confined to subscription implementation, project integration, tests, privacy/setup notes and unreleased changelogs. No baseline file was deleted. Existing v7 work remains present; stable v6.0.2, master, releases and tickets were untouched.

Source/model checks and compilation do not prove an Apple transaction or a rendered screen. A standalone StoreKitTest attempt aborted before acceptance completed; it is not counted as passing purchase verification, and its temporary harness was removed. No GUI automation or rendered native check was performed after the user stopped CUA. Signed sandbox/device purchase, restore, renewal/refund behavior, account changes and native accessibility/layout acceptance remain unverified.

## Before live activation

The owner decisions still pending are **what Pro unlocks** and **whether one subscription covers both platforms**. Current platform bundle IDs remain separate. Identical local product IDs do not establish shared paid access. Apple's universal-purchase model uses one app record and bundle ID; retaining separate apps requires a deliberate alternative before advertising shared access.

Each native repository's `STOREKIT.md` records product setup, the requested manual US/euro price points, public legal-link requirements and sandbox acceptance. App Store Connect configuration, paid benefits and distribution remain separate from this local implementation.

Sources: [Apple subscriptions](https://developer.apple.com/app-store/subscriptions/), [subscription pricing](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/), [adding platforms and universal purchase](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-platforms), [current entitlements](https://developer.apple.com/documentation/storekit/transaction/currententitlements).
