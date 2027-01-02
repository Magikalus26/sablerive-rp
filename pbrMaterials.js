import * as THREE from 'three';

const N = 512, K = N - 1, TAU = Math.PI * 2, NN = N * N;
const alea = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const borne = v => v < 0 ? 0 : v > 1 ? 1 : v, ss = (a, b, v) => { v = borne((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;

function bruit(px, py, oct, seed, gain = 0.5) {
  const out = new Float32Array(NN), xi = new Int32Array(N), xf = new Float32Array(N), r = alea(seed); let amp = 1;
  for (let o = 0; o < oct; o++) {
    const P = px << o, Q = py << o; if (P > N || Q > N) break; const lat = new Float32Array(P * Q).map(r);
    for (let x = 0; x < N; x++) { const g = x * P / N; xi[x] = g | 0; const f = g - xi[x]; xf[x] = f * f * (3 - 2 * f); }
    for (let y = 0; y < N; y++) { const g = y * Q / N, y0 = g | 0, f = g - y0, fy = f * f * (3 - 2 * f), a = y0 * P, b = ((y0 + 1) % Q) * P; for (let x = 0; x < N; x++) { const x0 = xi[x], x1 = (x0 + 1) % P, t = xf[x], u = lat[a + x0] + (lat[a + x1] - lat[a + x0]) * t, v = lat[b + x0] + (lat[b + x1] - lat[b + x0]) * t; out[y * N + x] += amp * (u + (v - u) * fy); } }
    amp *= gain;
  }
  let lo = 1e9, hi = -1e9; for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < NN; i++) out[i] = (out[i] - lo) / (hi - lo); return out;
}
function cellules(p, seed, warp, w) {
  const e = new Float32Array(NN), id = new Float32Array(NN), r = alea(seed), X = new Float32Array(p * p).map(r), Y = new Float32Array(p * p).map(r), I = new Float32Array(p * p).map(r);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = y * N + x, gx = x * p / N + (warp ? (warp[k] - 0.5) * w : 0), gy = y * p / N + (warp ? (warp[(k + 7777) % NN] - 0.5) * w : 0), ix = Math.floor(gx), iy = Math.floor(gy); let a = 9, b = 9, q = 0;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const c = ((iy + j + p) % p) * p + (ix + i + p) % p, dx = ix + i + X[c] - gx, dy = iy + j + Y[c] - gy, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; q = c; } else if (d < b) b = d; }
    e[k] = Math.sqrt(b) - Math.sqrt(a); id[k] = I[q];
  }
  return { e, id };
}

let ANISO = 4; const SOLS = new Set(['sand', 'asphalt', 'concrete', 'pave', 'floor', 'wood', 'plaster']);
const texture = (d, nom, { srgb, rg } = {}) => { const t = new THREE.DataTexture(d, N, N, rg ? THREE.RGFormat : THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = SOLS.has(nom) ? ANISO : 1; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.name = nom; t.needsUpdate = true; return t; };

function creuser(H, relief, R, S) {
  const T = new Float32Array(NN), M = new Float32Array(NN), r = 6, w = 1 / (2 * r + 1); for (let y = 0; y < N; y++) { let s = 0; for (let x = -r; x <= r; x++) s += H[y * N + (x & K)]; for (let x = 0; x < N; x++) { T[y * N + x] = s * w; s += H[y * N + (x + r + 1 & K)] - H[y * N + (x - r & K)]; } } for (let x = 0; x < N; x++) { let s = 0; for (let y = -r; y <= r; y++) s += T[(y & K) * N + x]; for (let y = 0; y < N; y++) { M[y * N + x] = s * w; s += T[(y + r + 1 & K) * N + x] - T[(y - r & K) * N + x]; } }
  for (let i = 0; i < NN; i++) R[i * S] = borne(1 - Math.max(0, M[i] - H[i]) * relief * 0.42) * 155 + 100;
}
function fabriquer(nom, [fn, relief, o = {}]) {
  const A = o.sansCouleur ? null : new Uint8Array(NN * 4), B = o.sansRelief ? null : new Uint8Array(NN * 4), H = new Float32Array(NN), v = [0, 0, 0, 0, 1, 0], R = o.rug === undefined ? new Uint8Array(NN * (o.metal ? 4 : 2)) : null, S = o.metal ? 4 : 2;
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) { fn(v, i, x, y); const j = i * 4; if (A) { A[j] = borne(v[0]) * 255; A[j + 1] = borne(v[1]) * 255; A[j + 2] = borne(v[2]) * 255; A[j + 3] = 255; } H[i] = v[3]; if (R) { R[i * S] = 255; R[i * S + 1] = borne(v[4]) * 255; if (o.metal) { R[i * S + 2] = borne(v[5]) * 255; R[i * S + 3] = 255; } } }
  if (R) creuser(H, relief, R, S);
  if (B) for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) { const g = x - 1 & K, d = x + 1 & K, h = (y - 1 & K) * N, b = (y + 1 & K) * N, l = y * N, dx = (H[l + g] - H[l + d]) * relief, dy = (H[h + x] - H[b + x]) * relief, q = 127.5 / Math.hypot(dx, dy, 1), j = i * 4; B[j] = 127.5 + dx * q; B[j + 1] = 127.5 + dy * q; B[j + 2] = 127.5 + q; B[j + 3] = 255; }
  return { map: A && texture(A, nom, { srgb: true }), normalMap: B && texture(B, nom), roughnessMap: R && texture(R, nom, { rg: !o.metal }), metalnessMap: null, rug: o.rug ?? 1, met: o.met ?? 0, metal: !!o.metal };
}

const CACHE = {};
async function creerTextures(avance, aniso = 4) {
  if (CACHE.macro) return CACHE; ANISO = Math.min(4, aniso || 4);
  const at = (f, x, y) => f[(y & K) * N + (x & K)], A = bruit(3, 3, 7, 1), B = bruit(8, 8, 6, 2), C = bruit(48, 48, 3, 3), D = bruit(128, 128, 2, 4), V = bruit(56, 3, 4, 5), G = bruit(3, 160, 2, 6), W = new Float32Array(NN).map(alea(9));
  const fente = cellules(4, 21, B, 0.55), fin = cellules(7, 29, B, 0.9), agregat = cellules(118, 22), gravillon = cellules(44, 37, C, 0.4), galet = cellules(22, 23, C, 0.3);
  const rgb = (o, r, g, b, k = 1) => { o[0] = r * k; o[1] = g * k; o[2] = b * k; };
  const RECETTES = {
    asphalt: [(o, i, x, y) => {
      const g = agregat.id[i], p = ss(0.03, 0.34, agregat.e[i]), clair = g > 0.9 ? p : 0, trou = g < 0.05 ? p : 0, m1 = ss(0.44, 0.60, at(A, x + 200, y + 130)), m2 = ss(0.44, 0.60, at(B, x + 90, y + 310)), c1 = (1 - ss(0.003, 0.018, fente.e[i])) * m1, c2 = (1 - ss(0.003, 0.026, fin.e[i])) * m2 * 0.6, c = Math.max(c1, c2), k = 0.345 + (g - 0.5) * 0.10 * p + clair * 0.115 - trou * 0.05 + (W[i] - 0.5) * 0.045 + (C[i] - 0.5) * 0.035 - (1 - p) * 0.028 - c * 0.17;
      rgb(o, k * 1.015, k * 0.99, k * 0.95); o[3] = p * (0.42 + g * 0.3) - trou * 0.7 + W[i] * 0.07 - c1 * 1.35 - c2 * 1.2; o[4] = mix(0.9 - p * (0.1 + g * 0.1), 0.96, c) + (W[i] - 0.5) * 0.05;
    }, 1.75],
    sand: [(o, i, x, y) => {
      const m = ss(0.25, 0.7, B[i]), f = (y + B[i] * 30 + at(A, x + 77, y) * 78) * 22 / N, s = f - Math.floor(f), r = s < 0.68 ? ss(0, 0.68, s) : 1 - ss(0.68, 1, s), q = gravillon.id[i], p = ss(0.925, 0.95, q) * ss(0.1, 0.36, gravillon.e[i]), P = 0.8 * ss(0.982, 1, galet.id[i]) * ss(0.12, 0.5, galet.e[i]), t = q > 0.96 ? 1 : 0;
      const k = 0.93 + (C[i] - 0.5) * 0.07 + (W[i] - 0.5) * 0.11 + (r - 0.5) * 0.075 * m, e = Math.max(p * 0.75, P); rgb(o, mix(0.815, t ? 0.68 : 0.52, e), mix(0.655, t ? 0.57 : 0.42, e), mix(0.47, t ? 0.45 : 0.335, e), k);
      o[3] = r * 0.95 * (0.3 + 0.7 * m) + C[i] * 0.2 + D[i] * 0.09 + W[i] * 0.1 + p * 0.5 + P * 0.75; o[4] = 0.955 - e * 0.18 + (W[i] - 0.5) * 0.04;
    }, 2.1],
    concrete: [(o, i) => {
      const c = (1 - ss(0.001, 0.008, fente.e[i])) * ss(0.56, 0.7, A[i]), p = ss(0.84, 0.96, C[i]), g = ss(0.8, 0.95, gravillon.id[i]) * ss(0.12, 0.4, gravillon.e[i]);
      rgb(o, 0.76, 0.722, 0.662, 0.9 + (B[i] - 0.5) * 0.075 + (D[i] - 0.5) * 0.07 + (W[i] - 0.5) * 0.06 - c * 0.2 - p * 0.09 - g * 0.05); o[3] = B[i] * 0.25 + D[i] * 0.2 + W[i] * 0.09 - c * 0.7 - p * 0.55 + g * 0.12; o[4] = 0.9 + (D[i] - 0.5) * 0.08 + p * 0.05;
    }, 1.6],
    pave: [(o, i, x, y) => {
      const u = Math.min(x & 255, 255 - (x & 255)), v = Math.min(y & 255, 255 - (y & 255)), b = Math.min(u, v) + (C[i] - 0.5) * 3.2 + (W[i] - 0.5) * 1.2, j = 1 - ss(1.6, 5.5, b), z = 1 - ss(4, 26, b), q = ((x >> 8) + (y >> 8) * 2) % 3 * 0.018, c = (1 - ss(0.001, 0.009, fente.e[i])) * ss(0.6, 0.7, A[i]), p = ss(0.86, 0.97, C[i]), g = ss(0.82, 0.95, gravillon.id[i]) * ss(0.12, 0.4, gravillon.e[i]);
      rgb(o, 0.775, 0.732, 0.662, 0.93 + q + (B[i] - 0.5) * 0.08 + (D[i] - 0.5) * 0.075 + (W[i] - 0.5) * 0.06 - z * 0.045 - j * 0.26 - c * 0.2 - p * 0.1 - g * 0.045); o[3] = B[i] * 0.22 + D[i] * 0.2 + W[i] * 0.08 - j * 1.7 - c * 0.75 - p * 0.5 + g * 0.14; o[4] = 0.87 + (D[i] - 0.5) * 0.09 + j * 0.09 + z * 0.03;
    }, 1.75],
    stucco: [(o, i) => { const c = (1 - ss(0, 0.01, fente.e[i])) * ss(0.5, 0.62, A[i]), t = ss(0.35, 0.65, B[i]), p = ss(0.78, 0.95, C[i]); rgb(o, 0.98, 0.96, 0.93, 0.87 + A[i] * 0.06 + t * 0.045 - c * 0.3 - p * 0.07 + (W[i] - 0.5) * 0.04); o[3] = t * 0.75 + C[i] * 0.5 + D[i] * 0.22 - c * 0.7; }, 1.5, { rug: 0.92 }],
    plaster: [(o, i) => { rgb(o, 0.97, 0.96, 0.94, 0.93 + A[i] * 0.06); o[3] = C[i] * 0.3 + B[i] * 0.3; }, 0.9, { rug: 0.88 }],
    wood: [(o, i, x, y) => { const j = 1 - ss(1, 4, Math.min(x & 127, 127 - (x & 127))), q = (((x >> 7) * 37) % 5) / 5, v = at(V, x + (x >> 7) * 61, y + (x >> 7) * 173 + B[i] * 14); rgb(o, 0.95, 0.86, 0.74, 0.62 + v * 0.34 + q * 0.1 - j * 0.45 - ss(0.75, 0.95, C[i]) * 0.07); o[3] = v * 0.7 - j * 1.6; o[4] = 0.8 - v * 0.14; }, 1.8],
    metal: [(o, i) => {
      const q = B[i] * 0.6 + C[i] * 0.32 + A[i] * 0.18, r = ss(0.86, 0.91, q), e = ss(0.8, 0.865, q) * (1 - r), s = ss(0.9, 0.99, at(V, i % N, (i / N | 0) * 2)) * 0.5;
      rgb(o, mix(0.95, 0.58 + C[i] * 0.2, r), mix(0.95, 0.35 + C[i] * 0.14, r), mix(0.945, 0.215 + C[i] * 0.06, r), 0.92 + (B[i] - 0.5) * 0.06 - e * 0.12); o[3] = -r * 0.5 + r * C[i] * 0.7 + D[i] * 0.11 + C[i] * 0.08; o[4] = mix(0.44 + B[i] * 0.2 + (D[i] - 0.5) * 0.06 - s * 0.1, 0.95, r); o[5] = e * 0.85;
    }, 1.5, { metal: 1 }],
    steel: [(o, i) => { rgb(o, 0.80, 0.79, 0.77, 0.82 + G[i] * 0.16); o[3] = G[i] * 0.3; o[4] = 0.3 + G[i] * 0.16 + A[i] * 0.12; }, 0.7, { met: 1 }],
    corr: [(o, i, x, y) => { const h = Math.cos(x * TAU * 6 / N) * 0.5 + 0.5, r = ss(0.56, 0.84, at(V, x, y) * 0.6 + A[i] * 0.52); rgb(o, mix(0.86, 0.58, r), mix(0.84, 0.36, r), mix(0.80, 0.22, r), 0.72 + h * 0.2 + B[i] * 0.08); o[3] = h * 9 + D[i] * 0.1; o[4] = mix(0.4 + B[i] * 0.12, 0.93, r); o[5] = 0.85 * (1 - r); }, 1, { metal: 1 }],
    bardage: [(o, i, x, y) => { const u = (x * 6 / N) % 1, a = Math.abs(u - 0.5) * 2, h = ss(0.3, 0.62, a), s = at(V, x * 2, y >> 1); o[3] = h * 8 + D[i] * 0.09 + C[i] * 0.06; o[4] = 0.4 + s * 0.2 + (B[i] - 0.5) * 0.12 + (1 - h) * 0.08; }, 1, { sansCouleur: 1 }],
    clay: [(o, i, x, y) => { const c = x >> 7, u = (x & 127) / 128, row = (y + (c & 1) * 40) % 171, t = row / 171, h = Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)), q = ((c * 7 + ((y + (c & 1) * 40) / 171 | 0) * 13) % 9) / 9; rgb(o, 0.76 + q * 0.12, 0.44 + q * 0.09, 0.30 + q * 0.05, 0.55 + h * 0.38 + B[i] * 0.12 - (t > 0.95 ? 0.25 : 0)); o[3] = h * 26 + (1 - t) * 8 + B[i] * 0.8; }, 0.42, { rug: 0.88 }],
    floor: [(o, i, x, y) => { const j = 1 - ss(0.5, 3, Math.min(Math.min(x & 127, 127 - (x & 127)), Math.min(y & 127, 127 - (y & 127)))), q = (((x >> 7) * 5 + (y >> 7) * 11) % 7) / 7; rgb(o, 0.93, 0.90, 0.85, 0.82 + q * 0.07 + B[i] * 0.07 - j * 0.3); o[3] = -j * 1.1; o[4] = 0.28 + j * 0.6 + A[i] * 0.16; }, 1.6],
    fabric: [(o, i, x, y) => { const a = x >> 3, b = y >> 3, u = (x & 7) / 7 - 0.5, v = (y & 7) / 7 - 0.5, q = (a + b) & 1, h = q ? 1 - u * u * 3 : 1 - v * v * 3, st = (y & 127) < 5 ? 0.3 : 0; rgb(o, 0.93, 0.91, 0.88, 0.62 + h * 0.3 + B[i] * 0.08 - st); o[3] = h * 1.3 - st * 5; }, 1.1, { rug: 0.93 }],
    rock: [(o, i, x, y) => { const s = Math.sin((y + B[i] * 70) * TAU * 7 / N) * 0.5 + 0.5, c = 1 - ss(0, 0.05, fente.e[i]); rgb(o, 0.78, 0.57, 0.41, 0.72 + s * 0.14 + B[i] * 0.2 - c * 0.18); o[3] = B[i] * 1.6 + C[i] * 0.5 - c * 1.2 + s * 0.5; }, 2.2, { rug: 0.93 }]
  }, noms = Object.keys(RECETTES);
  for (let i = 0; i < noms.length; i++) { CACHE[noms[i]] = fabriquer(noms[i], RECETTES[noms[i]]); avance?.((i + 1) / noms.length); await new Promise(r => setTimeout(r, 0)); }
  const m = new Uint8Array(NN * 4); for (let i = 0; i < NN; i++) { m[i * 4] = A[i] * 255; m[i * 4 + 1] = B[i] * 255; m[i * 4 + 2] = V[i] * 255; m[i * 4 + 3] = C[i] * 255; } CACHE.macro = texture(m, 'macro'); U.uMacro.value = CACHE.macro; HOP.an = ANISO; for (const k of DEHORS) { for (const _ of familleH(k)); await new Promise(r => setTimeout(r, 0)); } HOP.B = {}; return CACHE;
}

const FINITIONS = {
  brique: ch => { const { B, C, W, D } = ch; return [(o, i, x, y) => {
    const r = y >> 5, X = x + (r & 1) * 64 & K, b = X >> 7, u = X & 127, v = y & 31, q = Math.min(u, 127 - u, (v + 0.5) * 1.05, (31.5 - v) * 1.05) + (C[i] - 0.5) * 2.4 + (W[i] - 0.5) * 0.8, j = 1 - ss(1.8, 4.4, q), t = ((r * 37 + b * 101) % 17) / 17, n = 0.9 + (t - 0.5) * 0.24 + (B[i] - 0.5) * 0.2 + (W[i] - 0.5) * 0.09, f = ch.gris ? [0.56, 0.555, 0.545] : [0.66 + t * 0.06, 0.29 + t * 0.05, 0.2 + t * 0.03];
    o[0] = mix(f[0] * n, 0.78, j); o[1] = mix(f[1] * n, 0.74, j); o[2] = mix(f[2] * n, 0.67, j); o[3] = -j * 3 + B[i] * 0.5 + D[i] * 0.35 + W[i] * 0.12 + t * 0.3;
  }, 1.5, { rug: 0.9 }]; },
  briqueG: ch => { ch.gris = 1; const r = FINITIONS.brique(ch); r[2].relief = 'brique'; return r; },
  pierre: ch => { const { B, C, W, D, A } = ch, g = cellules(6, 71, B, 0.35); return [(o, i) => {
    const j = 1 - ss(0.035, 0.085, g.e[i] + (C[i] - 0.5) * 0.03), t = g.id[i], n = 0.82 + (t - 0.5) * 0.3 + (B[i] - 0.5) * 0.22 + (D[i] - 0.5) * 0.12 + (W[i] - 0.5) * 0.05; o[0] = mix((0.74 + t * 0.06) * n, 0.7, j); o[1] = mix((0.655 + t * 0.02) * n, 0.645, j); o[2] = mix((0.535 - t * 0.03) * n, 0.56, j); o[3] = -j * 4 + ss(0.05, 0.3, g.e[i]) * 2.2 + B[i] * 1.1 + C[i] * 0.4 + A[i] * 0.3;
  }, 1.6, { rug: 0.92 }]; },
  lames: ch => { const { V, C, W, B } = ch; return [(o, i, x, y) => {
    const l = y / 102.4 | 0, u = y - l * 102.4, j = 1 - ss(1.2, 5, Math.min(u, 102.4 - u)), z = V[((x + l * 97 & K) * N + (y + l * 61 & K))], t = ((l * 7) % 5) / 5, a = 1 - ss(0.4, 1.8, Math.abs(((x + l * 211 & K)) - 256)); const k = 0.66 + z * 0.26 + t * 0.1 - j * 0.4 - a * 0.3 + (W[i] - 0.5) * 0.04; o[0] = 0.96 * k; o[1] = 0.9 * k; o[2] = 0.82 * k; o[3] = z * 0.8 + (u / 102.4) * 5 - j * 3 - a * 1.5 + C[i] * 0.15 + B[i] * 0.2;
  }, 1.4, { rug: 0.76 }]; },
  ardoise: ch => { const { B, C, W, V } = ch; return [(o, i, x, y) => {
    const r = y / 64 | 0, X = x + (r & 1) * 42.67 + 512, c = (X % 512) / 85.34 | 0, u = (X % 512) - c * 85.34, v = y - r * 64, j = 1 - ss(0.6, 2.6, Math.min(u, 85.34 - u)), b = 1 - ss(0, 5, v), t = ((r * 29 + c * 53) % 13) / 13, k = 0.74 + (t - 0.5) * 0.24 + (V[i] - 0.5) * 0.14 + (B[i] - 0.5) * 0.1 - j * 0.4 - b * 0.32; o[0] = 0.96 * k; o[1] = 0.98 * k; o[2] = k; o[3] = (64 - v) / 64 * 5 - j * 2.4 - b * 2 + C[i] * 0.5 + W[i] * 0.1 + t * 0.6;
  }, 1.3, { rug: 0.66 }]; },
  zinc: ch => { const { B, C, D, V } = ch; return [(o, i, x, y) => { const u = Math.abs((x & 255) - 128), j = ss(115, 121, u), l = 1 - ss(0.5, 2.5, Math.abs(y - 256 - ((x >> 8) & 1) * 128)); o[3] = j * 6 - l * 1.2 + B[i] * 0.5 + D[i] * 0.05; o[4] = 0.42 + (V[i] - 0.5) * 0.14 + (B[i] - 0.5) * 0.18 + (C[i] - 0.5) * 0.06; }, 1.1, { sansCouleur: 1 }]; },
  graviers: ch => { const { B, C, W } = ch, g = cellules(26, 83, C, 0.4); return [(o, i) => { const t = g.id[i], h = ss(0.02, 0.42, g.e[i]), n = 0.5 + h * 0.42 + (t - 0.5) * 0.3 + (W[i] - 0.5) * 0.08; o[0] = (0.84 + t * 0.06) * n; o[1] = 0.81 * n; o[2] = (0.76 - t * 0.05) * n; o[3] = h * 4.2 + t * 1.4 + B[i] * 0.4; }, 1.3, { rug: 0.93 }]; },
  feuilles: ch => { const { B, C, W } = ch, g = cellules(30, 91, C, 0.8); return [(o, i) => { const t = g.id[i], h = ss(0.02, 0.38, g.e[i]), n = 0.28 + h * 0.52 + (t - 0.5) * 0.28 + (B[i] - 0.5) * 0.34 + (W[i] - 0.5) * 0.06; o[0] = (0.5 + t * 0.2) * n; o[1] = (0.74 + t * 0.08) * n; o[2] = 0.3 * n; o[3] = h * 6 + t * 5 + B[i] * 3; }, 1.1, { rug: 0.86 }]; }
};
function finition(nom) {
  if (CACHE[nom]) return CACHE[nom]; const m = CACHE.macro.image.data, ch = {}; ['A', 'B', 'V', 'C'].forEach((k, j) => { const F = ch[k] = new Float32Array(NN); for (let i = 0; i < NN; i++) F[i] = m[i * 4 + j] / 255; }); const r = alea(9); ch.W = new Float32Array(NN).map(r); ch.D = new Float32Array(NN); for (let i = 0; i < NN; i++) ch.D[i] = (ch.W[i] + ch.W[i & ~1] + ch.C[i]) / 3;
  const R = FINITIONS[nom](ch), o = R[2]; if (o.relief) o.sansRelief = 1; const s = fabriquer(nom, R); if (o.relief) s.normalMap = finition(o.relief).normalMap; return CACHE[nom] = s;
}

const vide = new THREE.DataTexture(new Uint8Array([176, 160, 0, 255]), 1, 1, THREE.RGBAFormat); vide.needsUpdate = true;
const U = { uMacro: { value: null }, uChamp: { value: vide }, uCadre: { value: new THREE.Vector4(0, 0, 1e-6, 1e-6) } };

const pbr = (nom, o = {}) => { const s = CACHE[nom], m = new THREE.MeshStandardMaterial({ ...(s.map ? { map: s.map } : {}), normalMap: s.normalMap, ...(s.roughnessMap ? { roughnessMap: s.roughnessMap, roughness: 1 } : { roughness: s.rug }), ...(s.metal ? { metalnessMap: s.roughnessMap, metalness: 1 } : { metalness: s.met }), vertexColors: true, ...o }); if (s.roughnessMap && m.roughnessMap === s.roughnessMap) m.defines = { ...m.defines, ORM: '' }; return m; };

const VERTEX = s => s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wq = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        wq = instanceMatrix * wq;
      #endif
      vW = ( modelMatrix * wq ).xyz;`);

const SOL = {
  route: { hors: '0.72, 1.0', tour: 3.1, ech: 0.16, couleur: `
      float us = smoothstep( 0.38, 0.76, mb.r * 0.62 + ma.b * 0.38 ) * ( 0.35 + 0.65 * tr ), se = smoothstep( 0.44, 0.92, ma.r * 0.6 + mb.g * 0.4 ), gr = dot( diffuseColor.rgb, vec3( 0.33 ) );
      float bo = 1.0 - smoothstep( -0.4, mix( 6.4, 3.3, tr ), ds + ( mb.g - 0.5 ) * 5.0 + ( mb.a - 0.5 ) * 2.6 );
      dst = bo * 0.95 + se * ( 0.50 - 0.26 * tr ) + ( 1.0 - tr ) * smoothstep( 0.40, 0.90, mb.b ) * 0.14; dst = clamp( dst * mix( 0.72, 1.18, smoothstep( 0.05, 0.13, gr ) ), 0.0, 0.92 );
      diffuseColor.rgb *= mix( 0.90, 1.12, ma.r ) * mix( vec3( 1.0 ), vec3( 0.84, 0.86, 0.90 ), us ) * mix( 1.0, 0.74, smoothstep( 0.72, 0.92, mb.a * 0.45 + mb.g * 0.55 ) * ( 1.0 - tr ) );
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.50, 0.365, 0.225 ) * ( 0.60 + gr * 3.0 ), dst * 0.74 ); rel = 1.0 - 0.55 * dst - 0.2 * us;`, rug: 'roughnessFactor = mix( mix( roughnessFactor, 0.56, us * 0.72 ), 0.95, clamp( dst * 1.15, 0.0, 1.0 ) );' },
  desert: { hors: '0.0, 1.0', tour: 0.42, ech: 0.2, couleur: `
      float du = smoothstep( 0.46, 0.74, ma.r * 0.55 + mb.r * 0.45 ), cl = smoothstep( 0.45, 0.75, mb.g ), pr = smoothstep( -4.2, -0.2, ds + ( mb.g - 0.5 ) * 3.4 );
      diffuseColor.rgb *= mix( vec3( 0.86, 0.845, 0.83 ), vec3( 1.10, 1.075, 1.03 ), ma.g ) * mix( vec3( 1.0 ), vec3( 0.93, 0.88, 0.82 ), du * 0.75 ) * mix( 1.0, 1.06, cl );
      diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.80, 0.79, 0.80 ), pr * 0.55 ); rel = mix( 1.0, 0.42, du * 0.8 ) * ( 1.0 - 0.45 * pr );`, rug: 'roughnessFactor = clamp( roughnessFactor - 0.07 * du + 0.03 * cl, 0.0, 1.0 );' },
  pelouse: { hors: '0.5, 1.0', tour: 3.1, ech: 0.18, couleur: `
      float se = smoothstep( 0.52, 0.86, ma.r * 0.5 + mb.g * 0.5 ); diffuseColor.rgb *= mix( 0.80, 1.14, ma.g ) * mix( vec3( 1.0 ), vec3( 1.14, 1.02, 0.74 ), se * 0.7 );`, rug: '' },
  dalle: { hors: '0.5, 1.0', dalle: 1, couleur: `
      float sa = smoothstep( 0.50, 0.82, ma.r * 0.5 + mb.g * 0.5 ); dst = sa * 0.42 + ( 1.0 - smoothstep( 0.0, 0.5, mb.b ) ) * 0.08;
      diffuseColor.rgb *= mix( 0.86, 1.10, ma.r ) * mix( 1.0, 0.92, mb.r ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.60, 0.44, 0.27 ), dst );`, rug: 'roughnessFactor = mix( roughnessFactor, 0.95, dst );' }
};
function solSansMotif(m, type) {
  const S = SOL[type]; m.userData.dust = { value: 0 }; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = VERTEX(s); const D = S.dalle; s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; uniform sampler2D uMacro, uChamp; uniform vec4 uCadre;
      mat2 tour( float i ) { float a = ${(S.tour || 0).toFixed(2)} * sin( i * 12.9898 ), e = 1.0 - ${(S.ech || 0).toFixed(2)} * fract( sin( i * 4.898 ) * 43.7585 ), c = cos( a ) * e, d = sin( a ) * e; return mat2( c, d, -d, c ); }`)
      .replace('#include <map_fragment>', `
      vec4 ma = texture2D( uMacro, vW.xz * 0.0117 ), mb = texture2D( uMacro, vec2( vW.z * 0.0439 + vW.x * 0.0107, vW.x * 0.0421 - vW.z * 0.0113 ) + 0.37 );
      vec2 cu = ( vW.xz - uCadre.xy ) * uCadre.zw, ch = mix( texture2D( uChamp, cu ).rg, vec2( ${S.hors} ), step( 0.499, max( abs( cu.x - 0.5 ), abs( cu.y - 0.5 ) ) ) ); float ds = ( ch.r - 0.5 ) * 16.0, tr = ch.g, dst = 0.0, rel = 1.0;
      ${D ? `float k0 = floor( vMapUv.x * 2.0 ) * 1.7 + floor( vMapUv.y * 2.0 ) * 2.3, h0 = fract( sin( k0 * 12.9898 ) * 43.7585 ); vec2 su = vMapUv + vec2( floor( h0 * 2.0 ), floor( fract( h0 * 7.13 ) * 2.0 ) ) * 0.5;
      vec4 co = textureGrad( map, su, dFdx( vMapUv ), dFdy( vMapUv ) ); vec3 nn = textureGrad( normalMap, su, dFdx( vMapUv ), dFdy( vMapUv ) ).xyz * 2.0 - 1.0;` : `float kk = ( ma.g * 0.62 + mb.r * 0.38 ) * 9.0, k0 = floor( kk ), fk = kk - k0; mat2 r0 = tour( k0 ), r1 = tour( k0 + 1.0 ); vec2 dx = dFdx( vMapUv ), dy = dFdy( vMapUv );
      vec2 u0 = r0 * vMapUv + fract( sin( k0 * vec2( 3.17, 7.31 ) ) * 17.3 ), u1 = r1 * vMapUv + fract( sin( ( k0 + 1.0 ) * vec2( 3.17, 7.31 ) ) * 17.3 );
      vec4 c0 = textureGrad( map, u0, r0 * dx, r0 * dy ), c1 = textureGrad( map, u1, r1 * dx, r1 * dy ); float wk = smoothstep( 0.24, 0.76, fk + ( dot( c1.rgb, vec3( 1.0 ) ) - dot( c0.rgb, vec3( 1.0 ) ) ) * 0.35 );
      vec4 co = mix( c0, c1, wk ); vec3 n0 = textureGrad( normalMap, u0, r0 * dx, r0 * dy ).xyz * 2.0 - 1.0, n1 = textureGrad( normalMap, u1, r1 * dx, r1 * dy ).xyz * 2.0 - 1.0; n0.xy = n0.xy * r0; n1.xy = n1.xy * r1; vec3 nn = mix( n0, n1, wk ); vec2 su = wk > 0.5 ? u1 : u0;`}
      diffuseColor *= co;`)
      .replace('#include <color_fragment>', `#include <color_fragment>${S.couleur}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        vec4 texelRoughness = textureGrad( roughnessMap, su, dFdx( vMapUv ), dFdy( vMapUv ) ); roughnessFactor *= texelRoughness.g;
      #endif
      ${S.rug}`)
      .replace('#include <normal_fragment_maps>', 'nn.xy *= normalScale * rel; normal = normalize( tbn * nn );');
  };
  m.customProgramCacheKey = () => 'sol' + type; return m;
}

function patiner(m, dust, mode = '') {
  if (SOL[mode]) return solSansMotif(m, mode); m.userData.dust = { value: dust };
  m.onBeforeCompile = s => {
    s.uniforms.uMacro = U.uMacro; s.uniforms.uDust = m.userData.dust; s.vertexShader = VERTEX(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uMacro; uniform float uDust;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 ma = texture2D( uMacro, vW.xz * 0.023 + vW.y * 0.011 ).rgb;
      ${mode ? '' : 'float mw = texture2D( uMacro, vec2( vW.x + vW.z, vW.y ) * 0.16 ).g;'}
      float dst = 0.0;
      ${mode === 'drift' ? `
      float al = smoothstep( 0.34, 0.8, diffuseColor.a + ( texture2D( uMacro, vW.xz * 0.31 ).g - 0.5 ) * 0.95 );
      diffuseColor.rgb = texture2D( map, vMapUv ).rgb * mix( 0.8, 1.12, ma.r ); diffuseColor.a = al * 0.94;` : mode === 'paint' ? `
      diffuseColor.a = smoothstep( 0.3, 0.46, texture2D( uMacro, vW.xz * 1.1 ).g * 0.7 + texture2D( uMacro, vW.xz * 0.21 ).g * 0.3 + max( diffuseColor.a - 1.0, 0.0 ) * 0.2 ) * 0.88;` : `
      float st = texture2D( uMacro, vec2( ( vW.x + vW.z ) * 0.083, vW.y * 0.05 ) ).b;
      diffuseColor.rgb *= mix( 0.84, 1.1, ma.r ) * mix( 1.0, 0.86 + 0.2 * st, min( uDust, 1.0 ) );
      dst = ( 1.0 - smoothstep( 0.05, 0.35 + mw * 1.3, vW.y ) ) * uDust * 0.75;
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.60, 0.40, 0.215 ), clamp( dst, 0.0, 0.85 ) );`}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${mode ? '' : 'roughnessFactor = clamp( roughnessFactor + ( mw - 0.5 ) * 0.16 + ( st - 0.5 ) * 0.10, 0.05, 1.0 );'}\nroughnessFactor = mix( roughnessFactor, 0.97, clamp( dst, 0.0, 1.0 ) );`);
  };
  m.customProgramCacheKey = () => 'w' + mode; return m;
}

function champDuSol(RS) {
  const G = RS.g, L = Math.round(G.w * G.c), H = Math.round(G.h * G.c), q = Math.round(1 / G.c), S = new Uint8Array(L * H), T = new Uint8Array(L * H).fill(255); for (let z = 0; z < H; z++) for (let x = 0; x < L; x++) { const v = G.d[Math.floor((x + 0.5) * q) + Math.floor((z + 0.5) * q) * G.w]; S[z * L + x] = v === 1 || v === 5 ? 1 : v === 2 || v === 4 ? 2 : 0; }
  const dist = f => { const D = new Float32Array(L * H).fill(99); for (let i = 0; i < D.length; i++) if (f(S[i])) D[i] = 0; const a = 1, b = 1.414; for (let z = 0; z < H; z++) for (let x = 0; x < L; x++) { const i = z * L + x; let d = D[i]; if (!d) continue; if (x) d = Math.min(d, D[i - 1] + a); if (z) { d = Math.min(d, D[i - L] + a); if (x) d = Math.min(d, D[i - L - 1] + b); if (x + 1 < L) d = Math.min(d, D[i - L + 1] + b); } D[i] = d; } for (let z = H - 1; z >= 0; z--) for (let x = L - 1; x >= 0; x--) { const i = z * L + x; let d = D[i]; if (!d) continue; if (x + 1 < L) d = Math.min(d, D[i + 1] + a); if (z + 1 < H) { d = Math.min(d, D[i + L] + a); if (x + 1 < L) d = Math.min(d, D[i + L + 1] + b); if (x) d = Math.min(d, D[i + L - 1] + b); } D[i] = d; } return D; }, IN = dist(v => v === 0), OUT = dist(v => v === 1), DUR = dist(v => v === 2);
  for (const p of RS.places || []) { const c = Math.cos(p.a), s = Math.sin(p.a); for (let u = -2.6; u <= 2.6; u += 0.5) for (let v = -1.4; v <= 1.4; v += 0.5) { const x = Math.floor(p.x - s * u + c * v - G.x), z = Math.floor(p.z + c * u + s * v - G.z); if (x >= 0 && z >= 0 && x < L && z < H) T[z * L + x] = 46; } }
  const M = 512, P = new Uint8Array(M * M * 4), lire = (F, x, z) => { x = Math.min(L - 1.001, Math.max(0, x)); z = Math.min(H - 1.001, Math.max(0, z)); const a = x | 0, b = z | 0, u = x - a, v = z - b, i = b * L + a; return (F[i] * (1 - u) + F[i + 1] * u) * (1 - v) + (F[i + L] * (1 - u) + F[i + L + 1] * u) * v; };
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = (i + 0.5) / M * L - 0.5, z = (j + 0.5) / M * H - 0.5, e = lire(IN, x, z), o = lire(OUT, x, z), k = (j * M + i) * 4, d = e > o ? e - 0.5 : 0.5 - o; P[k] = borne(0.5 + d / 16) * 255; P[k + 1] = lire(T, x, z); P[k + 2] = borne(lire(DUR, x, z) / 8) * 255; P[k + 3] = 255; }
  const t = new THREE.DataTexture(P, M, M, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.name = 'champ'; t.needsUpdate = true; U.uChamp.value = t; U.uCadre.value.set(G.x, G.z, 1 / L, 1 / H); return t;
}

const HOP = { T: {}, B: {}, etat: 0, pret: 0 }, hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), teinte = (o, a, b, t, k = 1) => { for (let j = 0; j < 3; j++) o[j] = (a[j] + (b[j] - a[j]) * t) * k; };
function* fbmT(n, px, py, oct, seed) {
  const out = new Float32Array(n * n), r = alea(seed); let amp = 1, lo = 1e9, hi = -1e9;
  for (let o = 0; o < oct; o++) { const P = px << o, Q = py << o; if (P > n || Q > n) break; const L = new Float32Array(P * Q).map(r), X = new Int32Array(n), F = new Float32Array(n); for (let x = 0; x < n; x++) { const g = x * P / n; X[x] = g | 0; const f = g - X[x]; F[x] = f * f * (3 - 2 * f); } for (let y = 0; y < n; y++) { const g = y * Q / n, y0 = g | 0, f = g - y0, e = f * f * (3 - 2 * f), a = y0 * P, b = (y0 + 1) % Q * P; for (let x = 0; x < n; x++) { const c = X[x], d = (c + 1) % P, t = F[x], u = L[a + c] + (L[a + d] - L[a + c]) * t, v = L[b + c] + (L[b + d] - L[b + c]) * t; out[y * n + x] += amp * (u + (v - u) * e); } if (y % 128 === 127) yield; } amp *= 0.5; }
  for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; } const k = 1 / (hi - lo); for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) * k; return out;
}
function* worleyT(n, p, seed, W, w) {
  const e = new Float32Array(n * n), id = new Float32Array(n * n), r = alea(seed), X = new Float32Array(p * p).map(r), Y = new Float32Array(p * p).map(r), I = new Float32Array(p * p).map(r);
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { const k = y * n + x, gx = x * p / n + (W ? (W[k] - 0.5) * w : 0), gy = y * p / n + (W ? (W[(k + 7777) % (n * n)] - 0.5) * w : 0), ix = Math.floor(gx), iy = Math.floor(gy); let a = 9, b = 9, q = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const c = (iy + j + p) % p * p + (ix + i + p) % p, dx = ix + i + X[c] - gx, dy = iy + j + Y[c] - gy, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; q = c; } else if (d < b) b = d; } e[k] = Math.sqrt(b) - Math.sqrt(a); id[k] = I[q]; } if (y % 24 === 23) yield; }
  return { e, id };
}
function* fonds(n) {
  if (HOP.B[n]) return HOP.B[n]; const q = n / 512, r = alea(91), c = {}; c.A = yield* fbmT(n, 3, 3, 6, 11); c.B = yield* fbmT(n, 9, 9, 5, 12); c.C = yield* fbmT(n, 48 * q | 0, 48 * q | 0, 3, 13); c.W = new Float32Array(n * n).map(r); c.D = new Float32Array(n * n); for (let i = 0; i < n * n; i++) c.D[i] = (c.W[i] + c.W[i & ~1] + c.C[i]) / 3; c.S = yield* fbmT(n, 40 * q | 0, 2, 4, 14); c.f = yield* worleyT(n, 4, 21, c.B, 0.6); c.g = yield* worleyT(n, 112 * q | 0, 22); c.p = yield* worleyT(n, 46 * q | 0, 23, c.C, 0.5); return HOP.B[n] = c;
}
const FAMILLES = {
  enduit: { n: 512, nn: 512, no: 256, tuile: 4, ns: 0.55, rel: 1.5, f: ({ A, B, C, D, W, S, f, g }, n) => { const a = hx('#d6d1c6'), b = hx('#dcd7ce'); return (o, i, x, y) => { const c = (1 - ss(0.001, 0.007, f.e[i])) * ss(0.6, 0.74, A[i]), t = ss(0.58, 0.9, S[i]) * ss(0.35, 0.7, B[i]), p = ss(0.02, 0.3, g.e[i]), s = ss(0.72, 0.92, B[i]); teinte(o, a, b, A[i], 1 + (B[i] - 0.5) * 0.05 + (W[i] - 0.5) * 0.035 - (1 - p) * 0.045 - c * 0.17 - t * 0.055 - s * 0.03); o[3] = p * (0.5 + g.id[i] * 0.35) + C[i] * 0.45 + W[i] * 0.06 - c * 1.1; o[4] = 0.86 + (D[i] - 0.5) * 0.1 + c * 0.04 - t * 0.03; }; } },
  soubassement: { n: 512, nn: 256, no: 256, tuile: 3, ns: 0.7, rel: 1.5, f: ({ A, B, C, D, W, S, f, g, p }, n) => { const a = hx('#6d6a64'), b = hx('#7b7770'), s = hx('#9a8a70'), L = n / 6; return (o, i, x, y) => { const v = y % L, j = 1 - ss(0.8, 2.6, Math.min(v, L - v) + (C[i] - 0.5) * 1.2), k = (y / L | 0) * 0.37 % 1, c = (1 - ss(0.001, 0.008, f.e[i])) * ss(0.58, 0.72, A[i]), h = ss(0.86, 0.96, p.id[i]) * (1 - ss(0.1, 0.32, p.e[i])), q = ss(0.55, 0.9, A[i] * 0.6 + S[i] * 0.4) * 0.28, e = ss(0.03, 0.3, g.e[i]); teinte(o, a, b, B[i], 0.98 + (k - 0.5) * 0.045 + (W[i] - 0.5) * 0.05 - (1 - e) * 0.05 - j * 0.13 - c * 0.2 - h * 0.12); for (let m = 0; m < 3; m++) o[m] += (s[m] - o[m]) * q; o[3] = e * 0.42 + B[i] * 0.35 + D[i] * 0.2 - j * 1.1 - c * 0.9 - h * 1.1 + k * 0.25; o[4] = 0.9 + (D[i] - 0.5) * 0.08 + q * 0.05; }; } },
  beton: { n: 512, nn: 512, no: 256, tuile: 4, ns: 0.5, rel: 1.4, f: ({ A, B, C, D, W, S, f, g, p }, n) => { const a = hx('#66686b'), b = hx('#6e7073'); return (o, i, x, y) => { const j = 1 - ss(1.2, 3.2, Math.min(x, n - x, y, n - y)), c = (1 - ss(0.001, 0.007, f.e[i])) * ss(0.6, 0.72, A[i]), h = ss(0.72, 0.9, B[i]) * ss(0.5, 0.8, A[(i + n * 91 + 47) % (n * n)]), t = ss(0.6, 0.86, S[i]) * 0.5, e = ss(0.02, 0.26, g.e[i]); teinte(o, a, b, B[i], 1 + (A[i] - 0.5) * 0.09 + (W[i] - 0.5) * 0.045 - (1 - e) * 0.03 - j * 0.34 - c * 0.2 - h * 0.17 - t * 0.05); o[3] = e * 0.2 + D[i] * 0.22 + B[i] * 0.2 - j * 2.2 - c * 0.8; o[4] = 0.87 + (D[i] - 0.5) * 0.12 - t * 0.5 - h * 0.14 + j * 0.06; }; } },
  terrazzo: { n: 512, nn: 256, no: 256, tuile: 2.4, ns: 0.35, rel: 0.7, f: ({ A, B, C, D, W, p, g }, n) => { const a = hx('#c8cbc8'), b = hx('#d4d6d1'), E = ['#a9b0ad', '#dedfda', '#b8a999', '#8f9a9b', '#c9bfae'].map(hx); return (o, i, x, y) => { const j = 1 - ss(0.5, 1.5, Math.min(x, n - x, y, n - y)), s = p.id[i] > 0.52 ? ss(0.1, 0.24, p.e[i]) : 0, u = g.id[i] > 0.8 ? ss(0.16, 0.36, g.e[i]) * (1 - s) : 0, q = E[Math.floor(p.id[i] * 977) % 5], r = E[Math.floor(g.id[i] * 977) % 5]; teinte(o, a, b, A[i], 1 + (B[i] - 0.5) * 0.03 + (W[i] - 0.5) * 0.018); for (let m = 0; m < 3; m++) { o[m] += (q[m] - o[m]) * s * 0.62 + (r[m] - o[m]) * u * 0.45; o[m] *= 1 - j * 0.16; } o[3] = C[i] * 0.12 + B[i] * 0.15 - j * 0.9 + s * 0.05; o[4] = 0.5 + (B[i] - 0.5) * 0.16 + (D[i] - 0.5) * 0.06 - s * 0.06 + ss(0.6, 0.9, A[i]) * 0.07; }; } },
  strie: { n: 256, nn: 256, sans: 1, tuile: 4, rel: 1.3, f: ({ C, D, B }, n) => (o, i, x, y) => { const u = ((x + Math.abs((y * 2 / n % 1) - 0.5) * 32) * 16 / n) % 1; o[3] = (ss(0.16, 0.36, u) - ss(0.64, 0.84, u)) * 2.4 + D[i] * 0.35 + B[i] * 0.3; o[0] = o[1] = o[2] = 0.5; o[4] = 0.9; } },
  carrelage: { n: 256, nn: 256, no: 128, tuile: 1.2, ns: 0.6, rel: 1.5, f: ({ A, B, C, D, W }, n) => { const L = n / 4, a = hx('#e0e4e2'), b = hx('#e9ebe7'), k = hx('#a2a5a1'); return (o, i, x, y) => { const u = x % L, v = y % L, d = Math.min(u, L - 1 - u, v, L - 1 - v), j = 1 - ss(0.5, 1.9, d), q = ((x / L | 0) * 5 + (y / L | 0) * 11) % 7 / 7; teinte(o, a, b, q, 1 + (A[i] - 0.5) * 0.03 - ss(0, 1, 1 - d / 5) * 0.03); for (let m = 0; m < 3; m++) o[m] += (k[m] * (0.95 + W[i] * 0.1) - o[m]) * j; o[3] = (1 - j) * 1.9 + ss(0, 5, d) * 0.35 + (q - 0.5) * 0.2 + B[i] * 0.1; o[4] = mix(0.24 + (B[i] - 0.5) * 0.1, 0.88 + (D[i] - 0.5) * 0.08, j); }; } },
  peinture: { n: 256, nn: 256, no: 128, tuile: 1.5, ns: 0.35, rel: 0.5, f: ({ A, B, C, D, W, p }) => { const a = hx('#f0eee9'), b = hx('#f6f4ef'); return (o, i) => { teinte(o, a, b, A[i], 1 + (B[i] - 0.5) * 0.02 + (W[i] - 0.5) * 0.01); o[3] = D[i] * 0.75 + C[i] * 0.35; o[4] = 0.76 + (D[i] - 0.5) * 0.1 + (B[i] - 0.5) * 0.06; }; } },
  plafond: { n: 256, nn: 256, no: 128, tuile: 1.2, ns: 0.35, rel: 1.2, f: ({ A, B, C, D, W, p }, n) => { const L = n / 2, a = hx('#dedcd6'), b = hx('#e6e4de'), m0 = hx('#d2d5d5'); return (o, i, x, y) => { const u = x % L, v = y % L, d = Math.min(u, L - 1 - u, v, L - 1 - v), t = 1 - ss(1.5, 2.6, d), r = ss(2.6, 4.2, d) - ss(4.2, 6.5, d), h = p.id[i] > 0.45 && d > 7 ? 1 - ss(0.16, 0.42, p.e[i]) * 1 : 0, q = (x % 8 - 3.5) ** 2 + (y % 8 - 3.5) ** 2 < 1.2 && d > 7 ? 1 : 0; teinte(o, a, b, A[i], 1 + (W[i] - 0.5) * 0.03 - r * 0.14 - q * 0.26); for (let m = 0; m < 3; m++) o[m] += (m0[m] - o[m]) * t; o[3] = t * 0.9 - r * 0.8 - q * 1.1 + C[i] * 0.3 * (1 - t); o[4] = t > 0.5 ? 0.9 : 0.94 + (D[i] - 0.5) * 0.05; }; } },
  inox: { n: 256, nn: 256, no: 128, tuile: 1, ns: 0.4, rel: 0.6, f: function (c, n) { const { A, B, W } = c, G = c.L; const a = hx('#bfc4c6'), b = hx('#cdd1d2'); return (o, i) => { teinte(o, a, b, G[i], 1 + (A[i] - 0.5) * 0.04); o[3] = G[i] * 0.5 + W[i] * 0.05; o[4] = 0.24 + G[i] * 0.12 + (B[i] - 0.5) * 0.06; o[5] = 0.92; }; } },
  galva: { n: 256, nn: 256, no: 128, tuile: 1.5, ns: 0.4, rel: 0.9, f: ({ A, B, C, D, W, S, p }) => { const a = hx('#a3a9ab'), b = hx('#b9bebf'); return (o, i) => { const s = ss(0.6, 0.9, S[i]) * 0.5; teinte(o, a, b, p.id[i] * 0.7 + B[i] * 0.3, 1 - s * 0.08 + (W[i] - 0.5) * 0.02); o[3] = p.id[i] * 0.3 + C[i] * 0.2; o[4] = 0.56 + p.id[i] * 0.1 + s * 0.08 + (D[i] - 0.5) * 0.06; o[5] = 0.84 - s * 0.12; }; } },
  bois: { n: 256, nn: 256, no: 128, tuile: 1.2, ns: 0.45, rel: 1, f: ({ A, B, C, D, W, S }, n) => { const a = hx('#a87d52'), b = hx('#c59c6e'); return (o, i, x, y) => { const v = Math.sin((x / n * 15 + B[i] * 0.3 + A[i] * 0.45) * TAU) * 0.5 + 0.5, f = S[i], k = ss(0.84, 0.98, C[i]); teinte(o, a, b, v * 0.55 + f * 0.45, 1 - k * 0.07 + (W[i] - 0.5) * 0.03); o[3] = v * 0.35 + f * 0.45 - k * 0.4; o[4] = 0.62 - v * 0.06 + (D[i] - 0.5) * 0.09 + k * 0.05; }; } },
  vinyle: { n: 256, nn: 256, no: 128, tuile: 0.36, ns: 0.35, rel: 0.7, f: ({ A, B, C, D, W, g: p }) => { const a = hx('#e9e8e4'), b = hx('#f2f1ed'); return (o, i) => { const e = ss(0.02, 0.24, p.e[i]); teinte(o, a, b, B[i], 1 - (1 - e) * 0.04 + (W[i] - 0.5) * 0.012); o[3] = e * 0.8 + C[i] * 0.2; o[4] = 0.6 + (1 - e) * 0.06 + (B[i] - 0.5) * 0.08; }; } },
  caoutchouc: { n: 128, nn: 128, no: 128, tuile: 0.4, ns: 0.5, rel: 0.9, f: ({ A, B, C, D, W }) => { const a = hx('#2b2c2e'), b = hx('#313234'); return (o, i) => { teinte(o, a, b, B[i], 1 + (W[i] - 0.5) * 0.08); o[3] = C[i] * 0.5 + W[i] * 0.2; o[4] = 0.89 + (D[i] - 0.5) * 0.1; }; } }
};
const carte = (d, n, nom, srgb, an) => { const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = an; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.name = nom; t.onUpdate = () => { t.onUpdate = null; t.source.data.data = null; }; t.needsUpdate = true; return t; };
function* familleH(nom) {
  if (HOP.T[nom]) return HOP.T[nom]; const F = FAMILLES[nom], n = F.n, c = yield* fonds(n); if (nom === 'inox') c.L = yield* fbmT(n, 2, 128, 1, 31); const fn = F.f(c, n), q = n - 1, H = new Float32Array(n * n), M = F.sans ? null : new Uint8Array(n * n * 4), P = F.sans ? null : new Float32Array(n * n * 2), o = [0, 0, 0, 0, 1, 0];
  for (let y = 0, i = 0; y < n; y++) { for (let x = 0; x < n; x++, i++) { o[5] = 0; fn(o, i, x, y); H[i] = o[3]; if (P) { P[i * 2] = o[4]; P[i * 2 + 1] = o[5]; M[i * 4] = borne(o[0]) * 255; M[i * 4 + 1] = borne(o[1]) * 255; M[i * 4 + 2] = borne(o[2]) * 255; M[i * 4 + 3] = 255; } } if (y % 32 === 31) yield; }
  let AO = null; if (P) { AO = new Float32Array(n * n); const r = 5, T = new Float32Array(n * n), w = 1 / (2 * r + 1); for (let y = 0; y < n; y++) { let s = 0; for (let x = -r; x <= r; x++) s += H[y * n + (x & q)]; for (let x = 0; x < n; x++) { T[y * n + x] = s * w; s += H[y * n + (x + r + 1 & q)] - H[y * n + (x - r & q)]; } } yield; for (let x = 0; x < n; x++) { let s = 0; for (let y = -r; y <= r; y++) s += T[(y & q) * n + x]; for (let y = 0; y < n; y++) { const i = y * n + x, a = AO[i] = borne(1 - Math.max(0, s * w - H[i]) * F.rel * 0.3) * 0.5 + 0.5; for (let m = 0; m < 3; m++) M[i * 4 + m] *= 0.72 + a * 0.28; s += T[(y + r + 1 & q) * n + x] - T[(y - r & q) * n + x]; } } yield; }
  const nn = F.nn, e = n / nn, N2 = new Uint8Array(nn * nn * 4), h = (x, y) => H[((y * e) & q) * n + ((x * e) & q)], K2 = F.rel / 4; for (let y = 0, i = 0; y < nn; y++) { for (let x = 0; x < nn; x++, i += 4) { const a = h(x - 1, y - 1), b = h(x, y - 1), d = h(x + 1, y - 1), f = h(x - 1, y), g = h(x + 1, y), k = h(x - 1, y + 1), l = h(x, y + 1), m = h(x + 1, y + 1), dx = (a + 2 * f + k - d - 2 * g - m) * K2, dy = (a + 2 * b + d - k - 2 * l - m) * K2, s = 127.5 / Math.hypot(dx, dy, 1); N2[i] = 127.5 + dx * s; N2[i + 1] = 127.5 + dy * s; N2[i + 2] = 127.5 + s; N2[i + 3] = 255; } if (y % 64 === 63) yield; }
  const an = ['enduit', 'beton', 'terrazzo', 'carrelage', 'plafond'].includes(nom) ? HOP.an || 4 : 1; if (F.sans) return HOP.T[nom] = { normalMap: carte(N2, nn, 'hop_' + nom + '_normale', 0, an) }; const no = F.no, k = n / no, R = new Uint8Array(no * no * 4); for (let y = 0, j = 0; y < no; y++) for (let x = 0; x < no; x++, j += 4) { let a = 0, r = 0, m = 0; for (let v = 0; v < k; v++) for (let u = 0; u < k; u++) { const i = (y * k + v) * n + x * k + u; a += AO[i]; r += P[i * 2]; m += P[i * 2 + 1]; } const d = 255 / (k * k); R[j] = a * d; R[j + 1] = borne(r / (k * k)) * 255; R[j + 2] = borne(m / (k * k)) * 255; R[j + 3] = 255; }
  return HOP.T[nom] = { map: carte(M, n, 'hop_' + nom + '_albedo', 1, an), normalMap: carte(N2, nn, 'hop_' + nom + '_normale', 0, an), orm: carte(R, no, 'hop_' + nom + '_orm', 0, an) };
}
const DEHORS = ['enduit', 'soubassement', 'beton', 'strie', 'inox', 'galva'], DEDANS = ['terrazzo', 'peinture', 'plafond', 'carrelage', 'bois', 'vinyle', 'caoutchouc'];
const pbrHopital = (nom, o = {}) => { const t = HOP.T[nom], F = FAMILLES[nom]; return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, normalScale: new THREE.Vector2(F.ns, F.ns), roughnessMap: t.orm, metalnessMap: t.orm, roughness: 1, metalness: 1, vertexColors: true, ...o }); };
const poidsHopital = () => Object.entries(HOP.T).map(([nom, t]) => { const L = [['albédo', t.map], ['normale', t.normalMap], ['ORM', t.orm]].filter(e => e[1]).map(([c, x]) => ({ c, n: x.image.width, o: Math.round(x.image.width ** 2 * 4 * 4 / 3), srgb: x.colorSpace === THREE.SRGBColorSpace, brut: !!x.source.data.data })); return { nom, tuile: FAMILLES[nom].tuile, L, o: L.reduce((s, e) => s + e.o, 0) }; });

const alleger = PR => { for (const [n, e] of Object.entries(CACHE)) { if (n === 'macro') continue; for (const t of [e.map, e.normalMap, e.roughnessMap]) { const i = t?.source.data; if (!i?.data?.length) continue; const D = i.data; if (t === e.map) { let r = 0, g = 0, b = 0, q = 0; for (let j = 0; j < D.length; j += 4 * 977) { r += (D[j] / 255) ** 2.2; g += (D[j + 1] / 255) ** 2.2; b += (D[j + 2] / 255) ** 2.2; q++; } i.moy = [r / q, g / q, b / q]; } const f = () => { t.onUpdate = null; i.data = null; }, p = PR.get(t); if (p.__webglTexture && p.__version === t.version) f(); else t.onUpdate = f; } } };

export { CACHE, U, alleger, champDuSol, creerTextures, finition, patiner, pbr, DEDANS, DEHORS, FAMILLES, HOP, familleH, pbrHopital, poidsHopital };
