# Native apps, server tools and the Go decision

25 October 2026. Implementation and bounded local verification, not a production deployment or App Store release.

## What exists now

| Component | Local checkout | Intended execution |
|---|---|---|
| cState generator | `.` | Hugo builds public/private pages; generated output remains static |
| MonitorBot | `../cstate-extra/monitorbot` | Node process on a server, in Docker, or under an external scheduler |
| cstate-cli | `../cstate-extra/cstate-cli` | One-shot authoring/build commands on a laptop, SSH host or CI worker |

The [multi-root workspace](../../../cstate.code-workspace) groups these checkouts without putting the backend or native code inside the generator. The original Sleep Switch checkout is untouched.

## Native apps

The native Mac and iOS apps live in separate private repositories and are not described here. They still use the existing private-CloudKit transport.

## MonitorBot is already server-side

The runtime already supports continuous checks (`cron`), one-shot checks (`single`) and API-only (`server`). API-only mode does not run the configured probes automatically; cron can run checks alongside the optional API. Existing Docker/Compose definitions run it as a service. This task also supplies a [systemd example](../../../cstate-extra/monitorbot/examples/systemd/README.md), with an explicit working directory, service user, private state path and editable environment file. No service was enabled on a real server.

Dependencies were already installed and `npm ls --depth=0` resolved them. All 23 existing tests passed, including actual process lifecycle, restart, API controls, publishing and Hugo compatibility. That is stronger evidence than just a package-install success, but remains local verification.

The dependency audit found `follow-redirects` 1.16.0, reached through Axios, affected by two reviewed credential-header redirect advisories. The locked transitive dependency was updated within Axios's existing range to 1.16.1; the subsequent audit reports zero advisories. No auth architecture or redirect configuration was redesigned. The CLI audit also reports zero advisories. [Array-header advisory](https://github.com/advisories/GHSA-q3jh-wrc6-jgq8), [custom-header advisory](https://github.com/advisories/GHSA-8r9p-f939-6h3c).

MonitorBot currently checks HTTP, TLS expiry, DNS, TCP ports and ICMP; it manages records, monitor controls and signed hooks. It is not yet a Linux CPU/disk/battery telemetry store, fleet enrollment service or native push provider. Its authenticated record API can publish operational records; that does not by itself supply a continuously refreshed hardware dashboard.

The native apps still use the existing private-CloudKit transport. Putting all repositories in one workspace does not connect those apps to MonitorBot. Adding that transport and host telemetry is separate product work and was not silently implemented in this rename.

## The CLI can run on servers

Node/Hugo commands do not require a local desktop. Existing build/serve paths already work on an SSH or CI host. The actual missing convenience was prompt-free authoring. The new command accepts a JSON file or stdin, selects a site directory, and returns machine-readable output:

```sh
node /path/to/cstate-cli/bin/cstate.js create \
  --input /path/to/incident.json --site /srv/status-site --json
```

It supports incidents plus all eight v7 record types, validates component/state/severity fields, preserves explicit instants and resolution chronology, and uses existing exclusive document creation. It writes the local document only; build, Git commit and push remain explicit. A caller without a terminal or JSON input gets actionable help. Existing interactive authoring is preserved.

All 15 CLI tests passed, including real subprocess authoring from stdin/files, every record type, quoted/literal values, invalid data, collision preservation, Hugo flag/exit behavior and real Hugo integration. The npm package main entry also no longer points at the absent `lib/index.js`. These are local v7 source changes; no npm release or CLI/MonitorBot remote push was performed.

## What a Go rewrite would improve

**The strongest reason is deployment simplicity.** A Go command or collector can be shipped as a platform-specific native executable. Go's gc toolchain ordinarily produces statically linked binaries including its runtime; cgo and external libraries need separate consideration. GOOS/GOARCH select target platforms. This can remove a Node/npm installation from a small VPS or fresh CLI host. It does not automatically remove Git, Hugo, trust roots or system probe requirements. [Go FAQ](https://go.dev/doc/faq#Why_is_my_trivial_program_such_a_large_binary), [target configuration](https://go.dev/doc/install/source#environment), [cgo](https://go.dev/blog/cgo).

**A CPU-throughput benefit has not been established here.** MonitorBot largely waits on network probes, DNS, filesystem writes and publishers. Node explicitly supports asynchronous I/O; its relevant limit is blocking or expensive work on its event loop, rather than the language label alone. The current monitor runtime awaits probes sequentially, and state persistence serializes JSON snapshots. A large fleet could therefore be limited by probe scheduling or persistence before JavaScript computation. This review did not add concurrency or a new storage layer; those changes need a measured workload and a concrete design decision. [Node guidance](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop), [current runtime](../../../cstate-extra/monitorbot/api/runtime.js), [state store](../../../cstate-extra/monitorbot/api/store.js).

The CLI mostly formats text and invokes Hugo, which is already a native Go program. Replacing its wrapper will not make Hugo rendering or upstream Git hosting intrinsically faster. The advantage would be simpler installation, startup and dependency distribution. Existing date/timezone, Unicode filename, YAML quoting and v7 record contracts still need preserving.

## Bounded measurements

[Reproducible script](benchmark-server.mjs), [raw observations](runtime-observations.json). Actual current implementations on this developer Mac, Node v26.8.1, Apple M4 Pro, Darwin arm64:

| Observation | Result |
|---|---|
| API process startup until listening | 211.81 ms |
| Process RSS after the small workload | 88.20 MiB |
| 40 authenticated localhost status requests | median 2.02 ms; p95 3.01 ms |
| 10 local record creates with persistence/publication | median 3.71 ms; p95 5.12 ms |
| 7 CLI help process launches | median 128.61 ms; p95 366.53 ms |

This is a small warm-filesystem localhost workload on a machine also used for native builds/simulator work. It has no remote probes, Git-provider latency, high concurrency, large retained state or Go counterpart. It is not a capacity forecast, production latency benchmark or proof that a rewrite cannot help. It gives an initial resource/deployment baseline without inventing a speedup.

Go was not installed in this environment, and no Go implementation was built or benchmarked. No claim of an actual Go/Node performance comparison is made.

## Recommendation

1. Keep the native Apple apps in Swift/SwiftUI. Their native APIs and signed helpers are not Node code that Go needs to replace.
2. Keep the working Node MonitorBot backend during the first native/telemetry integration. Preserve its tested API/publishing contracts; it currently contains roughly 1,954 implementation JavaScript lines across 30 files, with nontrivial behavior beyond the check loop.
3. If eliminating Node installation is the priority, the CLI is a smaller port candidate (roughly 856 implementation lines across eight JavaScript files). Define its file/output contract and reuse cross-language golden fixtures before replacing it. No rewrite was started in this task.
4. For a future lightweight Linux host collector installed on every server, prototype Go first. Measure real host telemetry, RSS, CPU and installation burden against a representative alternative. That is a better place to evaluate a small native binary than to rewrite a working API solely on presumed speed.
5. Consider porting the long-running backend when measured deployment/resource cost or throughput supports it. Include restart state, retry semantics, records, Git/FTP/providers, hooks and cross-platform behavior in the migration plan. A fast happy-path demo is not contract parity.

For production Node deployments, use a supported LTS release. The official release table currently lists Node 24 and 22 as LTS, Node 26 as Current and Node 20 as end-of-life. The packages' `>=20` syntax floor should not be mistaken for deployment advice; the updated READMEs recommend Node 24. The existing Docker image uses supported Node 22. [Node release status](https://nodejs.org/en/about/previous-releases).
