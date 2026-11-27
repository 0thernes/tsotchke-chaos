# Limitations & Scope Boundaries (`LIMITATIONS.md`)

1. **Compact Demo Models:** `chaos_unet.onnx` and `uncond_unet.onnx` are ~1M-parameter 64×64 UNet models exported for interactive static browser inference, not general-purpose image generation models.
2. **Classical PRNG Presets:** `models/qrng_presets.json` holds precomputed classical simulation seeds/presets; no physical quantum hardware is claimed.
3. **External CDN Runtime:** `index.html` loads `onnxruntime-web@1.31.1` from jsDelivr at runtime; full browser inference requires network access to fetch the ONNX Runtime WASM bundle (unlike `tests/sampler.test.mjs`, which runs offline in Node.js).
4. **Full ONNX Parity Test Prerequisites:** `tools_node_test.mjs` requires installing `onnxruntime-web` and providing local reference `x0.f32` / `py_out.f32` tensors exported from the upstream training environment.
5. **License Status (Owner Decision Pending):** No root `LICENSE` file has been added yet; all rights remain with Alexander Stephen Donahue until an explicit license is chosen by the owner.
