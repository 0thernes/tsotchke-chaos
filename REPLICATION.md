# Replication Protocol (`REPLICATION.md`)

## Offline Sampler & Asset Verification (Zero Dependencies)
Requires **Node.js 20+**:

```bash
git clone https://github.com/0thernes/tsotchke-chaos.git
cd tsotchke-chaos
node --check sampler.js app.js tools_node_test.mjs
node --test tests/sampler.test.mjs
```

## Local Browser Preview
```bash
python -m http.server 8000
# Open http://localhost:8000 (file:// cannot fetch models/*.onnx)
```

## Replication Log

| Date | Environment | Version | Result |
|---|---|---|---|
| 2026-11-27 | Windows 11, Node.js (local clean verification) | `v1.0.0` | `tests/sampler.test.mjs` 4/4 PASS + JS syntax clean |
