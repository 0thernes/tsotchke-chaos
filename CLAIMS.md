# Claims Ledger (`CLAIMS.md`)

Every technical claim made by `0thernes/tsotchke-chaos` (`v1.0.0`), mapped to its verification method and refutation criterion (Build Standard `B04`, `B05`, `B42`).

| ID | Claim | Verification Command | What Would Prove Us Wrong (Falsification) |
|---|---|---|---|
| C1 | `sampler.js` computes a strictly decreasing cumulative $\bar{\alpha}_t \in (0, 1)$ schedule over `T = 400` steps and deterministic `sfc32` PRNG / Box–Muller draws from `seedFromBigInt`. | `node --test tests/sampler.test.mjs` | Non-monotonic $\bar{\alpha}_t$, out-of-range $\beta_t$, or divergent outputs for identical seeds. |
| C2 | `models/chaos_emb.f32` matches `(vocab.length + 1) * dim` float32 entries from `models/chaos_meta.json`, and `blend()` returns finite embeddings of dimension `dim`. | `node --test tests/sampler.test.mjs` | Byte-length mismatch or `NaN`/`Infinity` embedding outputs. |
| C3 | Recorded ONNX vs. PyTorch fixed-input parity (`models/parity.json`) reports `chaos_max_abs = 2.15e-6` and `uncond_max_abs = 1.91e-6`. | `models/parity.json` + `tools_node_test.mjs` (when `onnxruntime-web` + reference `.f32` tensors are supplied) | Re-running `tools_node_test.mjs` with `onnxruntime-web` and observing max absolute error exceeding `1e-4`. |

## Explicit Non-Claims
- This repository is a compact static browser diffusion demo (`~1M`-parameter UNets), **not** a peer-reviewed paper or formal proof repository (`0/2,000` open problems in `unsolved-problems-mega-atlas`).
- `models/qrng_presets.json` contains **classical simulation** presets (not physical quantum hardware randomness).
