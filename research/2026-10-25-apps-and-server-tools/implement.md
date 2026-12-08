# Execution boundaries

Only new app copies and specifically related CLI/server documentation/features may change. The original macos-sleep-switch repository contains uncommitted iOS work; do not reset, clean, commit, regenerate or modify that original checkout. Preserve the static generator and stable release.

Prefer a direct platform split with copied shared protocol/model sources to inventing another framework or repository. Preserve existing behavior and tests. New native identities separate the new app from the original app; Apple provisioning is a separate verification boundary and must not be claimed completed by unsigned builds.

No speculative race/security machinery. Do not replace Node implementations merely because Go can produce native binaries. Identify the concrete deployment/performance issue and measured workload first. Keep the CLI a command-line tool and MonitorBot the optional backend.
