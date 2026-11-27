import * as ort from "onnxruntime-web"; ort.env.wasm.numThreads = 1; import fs from "fs";
import * as S from "./sampler.js";
const M = new URL("./models/", import.meta.url);
const meta = JSON.parse(fs.readFileSync(new URL("chaos_meta.json", M))); const b = fs.readFileSync(new URL("chaos_emb.f32", M));
const emb = { W: new Float32Array(b.buffer, b.byteOffset, b.length / 4), dim: meta.dim, vocab: meta.vocab };
const sess = await ort.InferenceSession.create(new Uint8Array(fs.readFileSync(new URL("chaos_unet.onnx", M))));
const xb = fs.readFileSync("x0.f32"); const x0 = new Float32Array(xb.buffer, xb.byteOffset, xb.length / 4);
const rng = S.makeRng([1, 2, 3, 4]);
const conds = [emb.W.slice(meta.dim, 2 * meta.dim), S.blend(emb, "ᚻ譨", { extrap: 2.0, rng })];
let x = await S.sample(ort, sess, { n: 2, conds, nullVec: emb.W.slice(0, meta.dim), steps: 20, guidance: 3, eta: 0, rng, x0 });
const pb = fs.readFileSync("py_out.f32"); const py = new Float32Array(pb.buffer, pb.byteOffset, pb.length / 4);
let mx = 0, mean = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - py[i]); mx = Math.max(mx, d); mean += d; }
console.log(JSON.stringify({ js_vs_py_max_abs: mx, mean_abs: mean / x.length }));
// stochastic browser-path sample: chaos (crypto seed) + uncond
const r2 = S.makeRng(S.cryptoSeed()); const str = Array.from({ length: 5 }, () => meta.vocab[Math.floor(r2.u() * meta.vocab.length)]).join("");
const cs = Array.from({ length: 4 }, () => S.blend(emb, str, { mode: "sum", noise: 0.5, extrap: 2, rng: r2 }));
const t0 = Date.now(); x = await S.sample(ort, sess, { n: 4, conds: cs, nullVec: emb.W.slice(0, meta.dim), steps: 50, guidance: 7, eta: 1, rng: r2 });
fs.writeFileSync("js_chaos.f32", Buffer.from(x.buffer)); console.log("chaos", str, Date.now() - t0, "ms");
const us = await ort.InferenceSession.create(new Uint8Array(fs.readFileSync(new URL("uncond_unet.onnx", M))));
x = await S.sample(ort, us, { n: 4, steps: 50, eta: 1, rng: r2 }); fs.writeFileSync("js_uncond.f32", Buffer.from(x.buffer)); console.log("uncond ok");
