# Work plan

- [x] Locate the app source and existing server tools; snapshot original tracked and untracked source state.
- [x] Confirm GitHub destination: private repositories under cstate.
- [x] Inspect existing app presentation before renaming.
- [x] Split platform build targets and rename product, identifiers, paths and metadata in independent copies.
- [x] Build both platforms and run relevant existing behavioral checks; inspect renamed UI where available.
- [x] Create private GitHub repositories and push verified initial app commits using Git.
- [x] Verify MonitorBot dependencies and server lifecycle; provide a bounded local smoke check.
- [x] Make CLI authoring usable without prompts and verify server/CI operation.
- [x] Group the related repositories in a workspace without nesting them in the generator.
- [x] Produce a source-backed architecture/language recommendation, with measured limits and migration costs.
- [x] Verify original source preservation, new repo state and remote SHA; report signing/runtime limitations precisely. Both app CI runs succeeded.
