# AGENTS.md — Tsotchke Diffusion: Chaos Mode (`0thernes/tsotchke-chaos`)

Single source of truth for AI agents and human contributors.

## Purpose
Static in-browser ONNX (`onnxruntime-web` WASM) DDPM/DDIM diffusion demo serving two ~1M-parameter exported UNets (`models/chaos_unet.onnx`, `models/uncond_unet.onnx`) and shared JS sampler (`sampler.js`).

## Hard Rules (Build Standard v1.2.0, R1–R8)
- **R1–R2:** Commit and push directly to `main`. No PRs, no feature branches, no GPG signing, no git hooks.
- **R3–R4:** CI is informational only; never add Dependabot, Renovate, CodeRabbit, PR templates, `.github/copilot-instructions.md`, or `FUNDING.yml`.
- **R6:** Never fabricate parity numbers or test runs.
- **Author / Legal Hygiene:** Alexander Stephen Donahue (`0_0@0thernes.art`, ORCID `0009-0006-8168-9648`, Independent Researcher, Spokane, WA, USA). Never assert `"0thernes LLC"`.
- **Privacy Firewall:** Never reference private repository names in this public repository.

## Canonical Verification Commands
```bash
node --check sampler.js app.js tools_node_test.mjs
node --test tests/sampler.test.mjs
```
