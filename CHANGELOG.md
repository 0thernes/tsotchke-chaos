# Changelog

All notable changes to `0thernes/tsotchke-chaos` are documented here.

## [1.0.0] - 2026-11-27
### Fixed
- Replaced hardcoded `/workspace/tsotchke-pages/` paths in `tools_node_test.mjs` with portable relative `./sampler.js` and `new URL("./models/", import.meta.url)` lookups.
### Added
- Zero-dependency Node test suite (`tests/sampler.test.mjs`) and informational CI workflow (`.github/workflows/ci.yml`).
- Build Standard v1.2.0 core files (`VERSION`, `repo.yaml`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/build-standard.mdc`, `llms.txt`, `CLAIMS.md`, `LIMITATIONS.md`, `REPLICATION.md`, `SECURITY.md`, `CITATION.cff`, `docs/configuration.md`).
