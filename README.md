# Tsotchke Diffusion: Chaos Mode in the browser
Static site, no server. Open `index.html` via any static host (GitHub Pages: Settings > Pages > deploy from branch `main`, folder `/`).
Locally: `python -m http.server` in this folder, then http://localhost:8000 (opening the file directly will not work because of fetch()).

- `models/*.onnx`: the two ~1M-param UNets (opset 17), exported from the desktop app with `tools/export_onnx.py`.
- `models/chaos_emb.f32` + `chaos_meta.json`: the character embedding table (row 0 = null token); JS does blending, CFG, noise, extrapolation.
- `models/qrng_presets.json`: strings/weights/seeds precomputed with the Tsotchke quantum_rng C library (classical simulation).
- `models/parity.json`: ONNX vs PyTorch max abs diff for one fixed input.
- `sampler.js`: DDPM/strided-DDIM sampler, shared by the page and the Node test.
- `sample_browser.png`: this page in headless Chrome (wasm), QRNG preset #3, CFG 5, 30 steps.
- `tools_node_test.mjs`: Node parity test (needs onnxruntime-web, x0.f32/py_out.f32 from Python).
- `sample_node_wasm.png`: produced by this exact sampler with onnxruntime-web (wasm) under Node. Top: Chaos (CFG 7, sum, extrapolate 2). Bottom: unconditional.
onnxruntime-web 1.31.1 loads from jsDelivr.
