# Environment & Configuration (`A33`)

No environment variables or secrets are required. Serve the repository root over HTTP (`python -m http.server 8000`) so `fetch()` can load `models/*.onnx`, `models/chaos_emb.f32`, and JSON metadata files.
