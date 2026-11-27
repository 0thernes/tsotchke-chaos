import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as S from "../sampler.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MODELS = path.join(ROOT, "models");

test("schedule returns strictly decreasing cumulative alpha-bar in (0, 1)", () => {
  const { betas, ab } = S.schedule();
  assert.equal(betas.length, S.T);
  assert.equal(ab.length, S.T);
  for (let i = 0; i < S.T; i++) {
    assert.ok(betas[i] > 0 && betas[i] < 1);
    assert.ok(ab[i] > 0 && ab[i] < 1);
    if (i > 0) assert.ok(ab[i] < ab[i - 1], `ab must decrease at ${i}`);
  }
});

test("makeRng and seedFromBigInt are deterministic", () => {
  const s1 = S.seedFromBigInt(1234567890123456789n);
  const s2 = S.seedFromBigInt(1234567890123456789n);
  assert.deepEqual(s1, s2);
  const r1 = S.makeRng(s1);
  const r2 = S.makeRng(s2);
  for (let i = 0; i < 32; i++) {
    assert.equal(r1.u(), r2.u());
    assert.equal(r1.randn(), r2.randn());
  }
});

test("embedding table, metadata, presets, parity, and ONNX weights are intact", () => {
  const meta = JSON.parse(fs.readFileSync(path.join(MODELS, "chaos_meta.json"), "utf8"));
  const buf = fs.readFileSync(path.join(MODELS, "chaos_emb.f32"));
  const W = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  assert.equal(W.length, (meta.vocab.length + 1) * meta.dim, "embedding float count matches (vocab+1)*dim");
  const emb = { W, dim: meta.dim, vocab: meta.vocab };
  const rng = S.makeRng([1, 2, 3, 4]);
  const vNull = S.blend(emb, "", { rng });
  assert.equal(vNull.length, meta.dim);
  const vMix = S.blend(emb, meta.vocab.slice(0, 3).join(""), { mode: "sum", extrap: 2.0, rng });
  assert.equal(vMix.length, meta.dim);
  assert.ok(vMix.every(Number.isFinite));

  const parity = JSON.parse(fs.readFileSync(path.join(MODELS, "parity.json"), "utf8"));
  assert.ok(parity.chaos_max_abs < 1e-4 && parity.uncond_max_abs < 1e-4);
  const presets = JSON.parse(fs.readFileSync(path.join(MODELS, "qrng_presets.json"), "utf8"));
  assert.ok(Array.isArray(presets) ? presets.length > 0 : Object.keys(presets).length > 0);
  assert.ok(fs.statSync(path.join(MODELS, "chaos_unet.onnx")).size > 100000);
  assert.ok(fs.statSync(path.join(MODELS, "uncond_unet.onnx")).size > 100000);
});

test("toRGBA maps [-1, 1] CHW tensor to [0, 255] opaque RGBA bytes", () => {
  const S2 = S.RES * S.RES;
  const x = new Float32Array(3 * S2);
  x.fill(-1);
  x[0] = 1;
  const rgba = S.toRGBA(x, 0);
  assert.equal(rgba.length, 4 * S2);
  assert.equal(rgba[0], 255);
  assert.equal(rgba[1], 0);
  assert.equal(rgba[2], 0);
  assert.equal(rgba[3], 255);
});
