# cState native app copies and server tools

Create independent cstate-ios and cstate-macos repositories from the existing Sleep Switch working tree, including current local source changes. Rename the copied apps to cState. Preserve the original checkout and cstate/cstate generator. The user explicitly chose private GitHub repositories under cstate.

Verify MonitorBot and cstate-cli are available in the development workspace. Establish their server use, close concrete headless workflow gaps, and investigate Node versus Go using actual code and current primary documentation. A rewrite is an investigation, not a mandate to replace the implementations.

Keep credentials, device state, build products, App Store submissions and deployments outside the new repositories. Do not publish apps, change production services, or touch the stable cState release. New bundle/helper/iCloud identities must not target the original Sleep Switch installation or its private data.
