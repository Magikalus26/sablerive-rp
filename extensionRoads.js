import * as THREE from 'three';
import { BLANC, Kit, M, Reseau, TILE, addMat, letters, lit, macroTex, panneau, planche, plaque, polygones, rnd, text, weathered } from './world.js';

const PI = Math.PI, Y = 0.02, YT = 0.155, H2 = Math.hypot, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, D2 = [-1, 1];
const { I, D, union, moins, inter, ferme, ouvre, net, disque, expoly } = polygones;
const POTEAU = '#7d878b', BETON = '#cdc1ac', CLAIR = '#dacfba', SOMBRE = '#a99e8c', TEMPS = { value: 0 };
const dedans = (P, x, z) => { let o = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o; return o; };
const aire = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);

class Riviere {
  constructor(c, m) {
    Object.assign(this, { eau: c.eau, fond: c.fond, berge: c.berge, lit: c.lit, nom: c.nom }); const P = new THREE.CatmullRomCurve3(c.p.map(q => { const [x, z] = m(q); return new THREE.Vector3(x, 0, z); }), false, 'centripetal').getSpacedPoints(900); this.z0 = -720; this.n = 1441; const X = this.X = new Float32Array(this.n), C = this.C = new Float32Array(this.n);
    for (let i = 0, j = 0; i < this.n; i++) { const z = this.z0 + i; while (j + 2 < P.length && P[j + 1].z < z) j++; const a = P[j], b = P[j + 1]; X[i] = a.x + (b.x - a.x) * clamp((z - a.z) / (b.z - a.z || 1), -20, 20); } for (let i = 0; i < this.n; i++) { const a = X[Math.max(0, i - 3)], b = X[Math.min(this.n - 1, i + 3)]; C[i] = 1 / Math.sqrt(1 + ((b - a) / 6) ** 2); }
  }
  en(z) { const u = clamp(z - this.z0, 0, this.n - 1.001), i = u | 0, t = u - i; return [this.X[i] + (this.X[i + 1] - this.X[i]) * t, this.C[i] + (this.C[i + 1] - this.C[i]) * t]; }
  d(x, z) { const [a, c] = this.en(z); return (x - a) * c; }
  large(x, z) { return 1 + 0.1 * Math.sin(z * 0.021 + 1.3) * Math.sin(z * 0.0113) + 0.035 * Math.sin(z * 0.11 + x * 0.05); }
  creux(x, z) { const a = Math.abs(this.d(x, z)); if (a > this.berge * 1.16) return 0; return ss(this.berge, this.lit, a / this.large(x, z)); }
}

class ReseauExtension extends Reseau {
  constructor(game, plan, ville) { const f = ville.id.n10, e = f.at(f.L), P = plan.routes.map(r => r.id !== 'n10' ? { ...r, m: plan.m } : { ...r, m: p => p, ph: f.L % 9, p: [0, 10, 22].map(d => [e.x + e.dx * d, e.z + e.dz * d]).concat(r.p.map(plan.m)) }); super(game, { ...plan, routes: P }); this.ville = ville; this.bout = e; }
  noeuds() {
    this.rv = new Riviere(this.plan.riviere, this.m); this.RP = this.plan.ronds.map(q => { const [x, z] = this.m(q.p); return { ...q, x, z }; }); super.noeuds(); for (const n of this.N) n.rp = this.RP.find(q => H2(q.x - n.x, q.z - n.z) < 4) || null;
    this.PT = this.plan.ponts.map(o => { const q = this.id[o.r], w = q.h + q.t + o.marche; let a = null, b = null, ca = null, cb = null; for (let s = 0; s < q.L; s += 0.5) { let c = 0; for (const e of [-w, 0, w]) { const p = q.at(s, e); c = Math.max(c, this.rv.creux(p.x, p.z)); } if (c > 0.004) { a ??= s; b = s; } const p = q.at(s); if (-this.rv.creux(p.x, p.z) * 4.4 < -1.95) { ca ??= s; cb = s; } } return { ...o, q, w: w + 0.36, s0: a - 1.5, s1: b + 1.5, ca, cb }; });
  }
  degage(b) { const o = b.n.rp; if (!o) return super.degage(b); const { r, s, e } = b, n = o.r + 22; let ok = 0; for (let d = o.r - 1; d < n; d += 0.5) { const p = r.at(s + e * d, r.h + 0.55), q = r.at(s + e * d, -r.h - 0.55); if (this.cl(p.x, p.z) !== 1 && this.cl(q.x, q.z) !== 1) { if (++ok > 2) return d - 1; } else ok = 0; } return n; }
  rond(q, s) { return q.n.some(e => e.n.rp && Math.abs(e.s - s) < e.n.b.find(b => b.r === q)?.c); }
  vide(x, z) { return this.rv.creux(x, z) > 0.004; }
  sauf(p, q) { const e = this.bout; return this.vide((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) || H2((p[0] + q[0]) / 2 - e.x, (p[1] + q[1]) / 2 - e.z) < 9.4 && Math.abs((p[0] - q[0]) * e.dx + (p[1] - q[1]) * e.dz) < 0.5; }
  surfaces() {
    const A = [], W = []; for (const r of this.R) { A.push(r.bande(0, r.L, r.h)); if (r.t) W.push(r.bande(0, r.L, r.h + r.t)); } for (const p of this.PT) if (p.marche) W.push(p.q.bande(p.s0 - 2, p.s1 + 2, p.q.h + p.marche));
    for (const n of this.N) if (!n.a.every(e => e.r.cl === 'acc')) for (const { r } of n.a) { A.push(disque(n.x, n.z, r.h)); if (r.t) W.push(disque(n.x, n.z, r.h + r.t)); } const L = []; for (const q of this.RP) { A.push(disque(q.x, q.z, q.r, 72)); W.push(disque(q.x, q.z, q.r + 2, 72)); L.push(disque(q.x, q.z, q.i, 56)); }
    const R = moins(ferme(union(A), 5.5), L); this.A = net(R, 0.5); const V = this.PT.map(p => p.q.bande(p.s0, p.s1, p.w + 6)); this.W = net(union([...ouvre(moins(ferme(union(W), 3.6), this.A), 0.35)]), 1.2); this.chaussee = this.A; this.place = []; this.parc = []; this.allees = []; this.pelouse = []; this.pk = []; this.PK = [];
    this.parcelles = this.plan.parcelles.map(o => { const P = o.p.map(this.m), c = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length], a = this.id[o.acces], e = a.at(a.L), B = [Math.min(...P.map(p => p[0])), Math.max(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[1]))]; return { ...o, P, c, B, entree: { x: e.x, z: e.z, dx: e.dx, dz: e.dz }, surface: Math.round(aire(P)) }; });
  }
  grille() { super.grille(this.plan.grille); this.dehors = []; }

  champ() {
    const L = this.plan.limites, F = this.F = { x: 610, z: L.z0 - 16, c: 4 }, w = F.w = Math.ceil((L.x1 - F.x) / 4) + 5, h = F.h = Math.ceil((L.z1 - L.z0) / 4) + 9, d = F.d = new Float32Array(w * h).fill(99), G = this.g;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = F.x + i * 4, Z = F.z + j * 4; let o = 0; for (let a = -2; a <= 2 && !o; a++) for (let b = -2; b <= 2; b++) { const u = Math.floor((X + a - G.x) / G.c), v = Math.floor((Z + b - G.z) / G.c); if (u >= 0 && v >= 0 && u < G.w && v < G.h && G.d[u + v * G.w]) { o = 1; break; } } if (o || this.parcelles.some(p => X > p.B[0] && X < p.B[1] && Z > p.B[2] && Z < p.B[3] && dedans(p.P, X, Z))) d[j * w + i] = 0; }
    const R2 = 5.657; for (let j = 1; j < h; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; d[k] = Math.min(d[k], d[k - 1] + 4, d[k - w] + 4, d[k - w - 1] + R2, d[k - w + 1] + R2); } for (let j = h - 2; j >= 0; j--) for (let i = w - 2; i > 0; i--) { const k = j * w + i; d[k] = Math.min(d[k], d[k + 1] + 4, d[k + w] + 4, d[k + w + 1] + R2, d[k + w - 1] + R2); }
  }
  loin(x, z) { const F = this.F, u = clamp((x - F.x) / 4, 0, F.w - 1.01), v = clamp((z - F.z) / 4, 0, F.h - 1.01), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * F.w + i, d = F.d; return (d[k] * (1 - a) + d[k + 1] * a) * (1 - b) + (d[k + F.w] * (1 - a) + d[k + F.w + 1] * a) * b; }
  terre(x, z, h) { if (!this.F.d) return h; h *= ss(9, 46, this.loin(x, z)) * ss(30, 105, Math.abs(this.rv.d(x, z))); const c = this.rv.creux(x, z); return c ? h * (1 - ss(0, 0.12, c)) + this.rv.fond * c : h; }

  stationnement(kit, lampes) { this.lampes = lampes; }
  bandeau(q, a, b, f) { const n = Math.max(1, Math.ceil((b - a) / 3)); for (let i = 0; i < n; i++) f(a + (b - a) * i / n, a + (b - a) * (i + 1) / n, i, n); }
  garde(kit, q, o, a, b, base) {
    this.bandeau(q, a, b, (s, t) => { const u = q.at(s, o), v = q.at(t, o), l = H2(v.x - u.x, v.z - u.z), r = -Math.atan2(v.z - u.z, v.x - u.x); kit((u.x + v.x) / 2, (u.z + v.z) / 2).at((u.x + v.x) / 2, base, (u.z + v.z) / 2, r, k => { for (const [y, h, e] of [[0.22, 0.07, 0.07], [0.5, 0.05, 0.04]]) k.box('metal', 0, y, 0, l + 0.02, h, e, POTEAU); }); for (const e of [0.25, 0.75]) { const p = q.at(s + (t - s) * e, o); this.pot.push([p.x, base, p.z, r]); } });
  }
  ouvrages(kit) {
    this.pot = []; this.glis = []; this.pieux = []; const Z = this.murs, rv = this.rv, quad = (K, m, P, c, o) => K.quad(m, P, c, o);
    for (const p of this.PT) {
      const { q, w, s0, s1 } = p, f = (s, o, y) => { const e = q.at(s, o); return [e.x, y, e.z]; }, SB = -1.12, MU = YT + 0.52;
      this.bandeau(q, s0 - 1, s1 + 1, (s, t) => {
        const e = q.at((s + t) / 2), K = kit(e.x, e.z), r = -Math.atan2(e.dz, e.dx), l = (t - s) / 2 + 0.12, sous = (s + t) / 2 > p.ca && (s + t) / 2 < p.cb;
        for (const o of D2) { const F = (P, c) => quad(K, 'concrete', o > 0 ? P : [P[1], P[0], P[3], P[2]], c), a = o * w, b = o * (w - 0.34); F([f(s, a, SB), f(t, a, SB), f(t, a, MU), f(s, a, MU)], BETON); F([f(t, b, 0), f(s, b, 0), f(s, b, MU), f(t, b, MU)], CLAIR); quad(K, 'concrete', o > 0 ? [f(s, a, MU), f(t, a, MU), f(t, b, MU), f(s, b, MU)] : [f(s, b, MU), f(t, b, MU), f(t, a, MU), f(s, a, MU)], CLAIR); F([f(s, a + o * 0.012, -0.1), f(t, a + o * 0.012, -0.1), f(t, a + o * 0.012, YT + 0.06), f(s, a + o * 0.012, YT + 0.06)], SOMBRE); const u = q.at((s + t) / 2, o * (w - 0.17)); Z.push({ x: u.x, z: u.z, rot: r, col: [{ x0: -l, x1: l, z0: -0.19, z1: 0.19, y0: sous ? SB : -6, y1: 1.32, hard: true }] }); }
        quad(K, 'concrete', [f(s, -w, SB), f(t, -w, SB), f(t, w, SB), f(s, w, SB)], SOMBRE); if (sous) { Z.push({ x: e.x, z: e.z, rot: r, col: [{ x0: -l, x1: l, z0: -w, z1: w, y0: SB - 0.36, y1: -0.12 }] }); K.at(e.x, SB - 0.4, e.z, r, k => { for (let i = 0; i < p.colonnes + 1; i++) k.box('concrete', 0, 0, -w + 0.9 + i * (2 * w - 1.8) / p.colonnes, t - s + 0.02, 0.42, 0.5, '#9d9280'); }); }
      });
      for (const o of D2) this.garde(kit, q, o * (w - 0.17), s0 - 1, s1 + 1, MU);
      for (const [s, e] of [[p.ca, 1], [p.cb, -1]]) { const K = kit(q.at(s).x, q.at(s).z), P = [f(s, w, -6), f(s, -w, -6), f(s, -w, SB), f(s, w, SB)]; quad(K, 'concrete', e > 0 ? P : [P[1], P[0], P[3], P[2]], '#b8ac98'); const n = 6; for (let i = 0; i < n; i++) { const v = q.at(s - e * 0.4, -w + (i + 0.5) * 2 * w / n); Z.push({ x: v.x, z: v.z, rot: -Math.atan2(v.dz, v.dx), col: [{ x0: -0.5, x1: 0.5, z0: -w / n - 0.05, z1: w / n + 0.05, y0: -6, y1: SB, hard: true }] }); } for (const o of D2) { const a = q.at(s, o * w), b = q.at(s - e * 12, o * w); K.quad('concrete', (o * e > 0 ? v => [v[1], v[0], v[3], v[2]] : v => v)([[a.x, -6, a.z], [b.x, -6, b.z], [b.x, SB + 0.02, b.z], [a.x, SB + 0.02, a.z]]), '#b8ac98'); } }
      const pas = (p.cb - p.ca) / Math.max(2, Math.round((p.cb - p.ca) / 15)); for (let s = p.ca + pas; s < p.cb - 2; s += pas) { const c = q.at(s), r = -Math.atan2(c.dz, c.dx), K = kit(c.x, c.z); K.at(c.x, SB - 1.0, c.z, r, k => { k.box('concrete', 0, 0, 0, 1.3, 0.64, 2 * w - 1.1, '#bfb39e', { b: 0.05 }); }); for (let i = 0; i < p.colonnes; i++) { const v = q.at(s, -w + 1.5 + i * (2 * w - 3) / (p.colonnes - 1 || 1)), b = Math.min(rv.fond, rv.fond * rv.creux(v.x, v.z)) - 1.6, h = SB - 0.95 - b; K.cyl('concrete', v.x, b, v.z, 0.58, 0.5, h, 18, '#c4b8a3'); K.cyl('concrete', v.x, b, v.z, 1.05, 0.95, rv.eau + 0.28 - b, 20, '#a79c88'); Z.push({ x: v.x, z: v.z, rot: r, col: [{ x0: -0.8, x1: 0.8, z0: -0.8, z1: 0.8, y0: -7, y1: SB, hard: true }] }); } }
      for (const s of [s0, s1]) { const K = kit(q.at(s).x, q.at(s).z); quad(K, 'steel', [f(s - 0.11, q.h, Y + 0.004), f(s + 0.11, q.h, Y + 0.004), f(s + 0.11, -q.h, Y + 0.004), f(s - 0.11, -q.h, Y + 0.004)], '#4a4742'); }
      if (p.marche) { const n = Math.max(2, Math.round((s1 - s0) / 20)); for (let i = 0; i <= n; i++) for (const o of D2) { const v = q.at(s0 + 2 + (s1 - s0 - 4) * i / n, o * (q.h + p.marche - 0.3)); this.lampes.push({ x: v.x, z: v.z, ry: Math.atan2(v.dz * o, -v.dx * o), s: 1.1, y: YT }); } }
    }
    for (const [id, a, b, o] of this.plan.glissieres) { const q = this.id[id], P = [a, b].map(x => q.proj(...this.m([x, 745])).t); this.glissiere(kit, q, P[0], P[1], o * (q.h + 1.15)); }
  }
  glissiere(kit, q, a, b, o) {
    const pr = [[0, 0.42], [0.055, 0.47], [0.055, 0.53], [0, 0.575], [0.055, 0.62], [0.055, 0.68], [0, 0.73]], e = -Math.sign(o); this.bandeau(q, a, b, (s, t, i, n) => { const y = u => u < a + 3 && i === 0 && u === a ? -0.4 : u === b ? -0.4 : 0, f = (u, d, h) => { const p = q.at(u, o + e * d); return [p.x, h + y(u), p.z]; }, K = kit(q.at(s).x, q.at(s).z); for (let j = 0; j + 1 < pr.length; j++) { const [d0, h0] = pr[j], [d1, h1] = pr[j + 1], P = [f(s, d0, h0), f(t, d0, h0), f(t, d1, h1), f(s, d1, h1)], R = [P[1], P[0], P[3], P[2]]; K.quad('metal', e < 0 ? P : R, '#c3c8c9'); K.quad('metal', e < 0 ? R : P, '#9aa1a3'); } if (i % 1 === 0) { const p = q.at((s + t) / 2, o + 0.09 * Math.sign(o)); this.glis.push([p.x, 0, p.z, -Math.atan2(p.dz, p.dx)]); } });
    const n = Math.ceil((b - a) / 9); for (let i = 0; i < n; i++) { const p = q.at(a + (b - a) * (i + 0.5) / n, o), l = (b - a) / n / 2 + 0.1; this.murs.push({ x: p.x, z: p.z, rot: -Math.atan2(p.dz, p.dx), col: [{ x0: -l, x1: l, z0: -0.13, z1: 0.13, y0: 0, y1: 0.76, hard: true }] }); }
  }
  placette(kit, arbres, lampes) {
    const cercle = (K, q, R, l, h, y, c, m = 'concrete') => { const n = Math.round(R * 4); for (let i = 0; i < n; i++) { const a = i / n * PI * 2, w = 2 * R * Math.tan(PI / n) + 0.01; K.at(q.x + Math.cos(a) * R, y, q.z + Math.sin(a) * R, -a, k => h ? k.box(m, 0, 0, 0, l, h, w, c) : k.quad(m, [[-l / 2, 0, w / 2], [l / 2, 0, w / 2], [l / 2, 0, -w / 2], [-l / 2, 0, -w / 2]], c, m === 'paint' ? { a: [1.7, 1.7, 1.7, 1.7] } : {})); } };
    for (const q of this.RP) {
      const K = kit(q.x, q.z), P = [], U = [], N = [], J = []; cercle(K, q, q.i + 0.42, 0.13, 0, Y + 0.005, BLANC, 'paint'); cercle(K, q, q.i - 2.1, 0.22, 0.3, YT - 0.02, '#cfc2ab');
      const R = q.i - 2.2, H = q.i > 10 ? 1.1 : 0.55, n = 40, c = 5; for (let j = 0; j <= c; j++) for (let i = 0; i < n; i++) { const a = i / n * PI * 2, r = R * j / c, x = q.x + Math.cos(a) * r, z = q.z + Math.sin(a) * r, h = 0.22 + H * (1 - (j / c) ** 2); P.push(x, h, z); U.push(x / 4, z / 4); N.push(Math.cos(a) * H * 2 * r / R / R, 1, Math.sin(a) * H * 2 * r / R / R); } for (let j = 0; j < c; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; J.push(a, b, a + n, b, b + n, a + n); } K.push('sand', P, N, U, J, '#e9cfa4');
      this.murs.push(...[0, 1, 2, 3].map(i => ({ x: q.x, z: q.z, rot: i * PI / 4, col: [{ x0: -(q.i - 2), x1: q.i - 2, z0: -(q.i - 2) * 0.4, z1: (q.i - 2) * 0.4, y0: 0, y1: 0.6, hard: true }] })));
      if (q.i > 10) { K.at(q.x, 1.15, q.z, -PI / 2, k => { k.box('concrete', 0, 0, 0, 9.4, 0.42, 1.0, '#cfc2ab', { b: 0.04 }); k.box('stucco', 0, 0.3, 0, 8.8, 1.5, 0.42, '#ead9b8', { b: 0.03 }); k.box('concrete', 0, 1.8, 0, 9.0, 0.1, 0.56, '#b9875d', { b: 0.02 }); for (const s of [0, PI]) k.at(0, 0, 0, s, e => letters(e, 'metal', 'SABLERIVE', 0, 0.62, 0.22, 0.82, 0.05, '#5d3b24', 0.16)); }); this.murs.push({ x: q.x, z: q.z, rot: -PI / 2, col: [{ x0: -4.7, x1: 4.7, z0: -0.5, z1: 0.5, y0: 0, y1: 3, hard: true }] }); }
      const B = this.N.find(e => e.rp === q).b.map(b => Math.atan2(b.dz, b.dx)).sort((a, b) => a - b); B.forEach((a, i) => { const b = i + 1 < B.length ? B[i + 1] : B[0] + PI * 2, m = (a + b) / 2; for (const t of b - a > 2 ? [a + 0.95, m, b - 0.95] : [m]) { const R = q.r + 1.3, x = q.x + Math.cos(t) * R, z = q.z + Math.sin(t) * R; if (this.cl(x, z) !== 1) lampes.push({ x, z, ry: Math.atan2(q.x - x, q.z - z), s: q.i > 10 ? 1.2 : 1, y: this.cl(x, z) === 2 ? YT : 0 }); } });
    }
    this.signes(kit); this.reperes(kit);
  }
  signes(kit) {
    const A = this.At = planche(1024, 1024); addMat('extA', lit({ map: A.tex, vertexColors: true, roughness: 0.62 })); const fl = (g, x, y, f, c) => { g.save(); g.translate(x, y); g.rotate(f === 'g' ? PI : f === 'h' ? -PI / 2 : 0); g.fillStyle = c; g.beginPath(); [[20, 0], [2, -17], [2, -7], [-18, -7], [-18, 7], [2, 7], [2, 17]].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fill(); g.restore(); };
    this.pancarte = (x, z, dx, dz, w, L, y0 = 2.15) => { const n = L.length, h = 0.42, e = 0.05, H = y0 + n * (h + e); kit(x, z).at(x, 0, z, Math.atan2(-dx, -dz), k => { for (const s of D2) { k.cyl('metal', s * w * 0.36, 0, 0, 0.04, 0.04, H, 10, '#aeb3b5'); k.cyl('concrete', s * w * 0.36, 0, 0, 0.13, 0.11, 0.06, 10, '#b9ad99'); }
      L.forEach(([t, f, bg = '#f7f5ec', fg = '#15181a'], i) => { const y = H - (i + 1) * (h + e); k.box('metal', 0, y, 0.05, w, h, 0.014, '#8b9194', { b: 0.004 }); k.panel('extA', 0, y, 0.062, w, h, 0, A.slot('d-' + t + f + bg, 330, 58, (g, W, Q) => { g.fillStyle = fg; g.fillRect(0, 0, W, Q); g.fillStyle = bg; g.beginPath(); g.roundRect(3, 3, W - 6, Q - 6, 6); g.fill(); g.textAlign = f === 'g' ? 'right' : f ? 'left' : 'center'; text(g, t, f === 'g' ? W - 16 : f ? 16 : W / 2, Q / 2 + 2, 35, fg, 700, f ? W - 74 : W - 26); if (f) fl(g, f === 'g' ? 31 : W - 31, Q / 2, f, fg); })); }); }); this.murs.push({ x, z, rot: Math.atan2(-dx, -dz), col: D2.map(s => ({ x0: s * w * 0.36 - 0.07, x1: s * w * 0.36 + 0.07, z0: -0.07, z1: 0.07, y0: 0, y1: H, hard: true })) }); };
    for (const [id, p, e, L, w] of this.plan.pancartes) { const q = this.id[id], pj = q.proj(...this.m(p)), c = this.PT.find(b => b.q === q && pj.t > b.s0 - 1 && pj.t < b.s1 + 1), v = q.at(c ? pj.t < (c.s0 + c.s1) / 2 ? c.s0 - 3 : c.s1 + 3 : pj.t, (q.h + q.t + w / 2 + 0.9) * e); this.pancarte(v.x, v.z, v.dx * e, v.dz * e, w, L); }
  }
  reperes(kit) {
    const c = (a, b) => [a[0] + (b[0] - a[0]), a[1]]; for (const [n, p] of this.parcelles.entries()) {
      const P = p.P, T = ['#efe4d2', '#e8dcc9', '#f2e9d9'][n % 3], poly = I(P); this.nappe2(kit, [polygones.sens(poly)], 'parcelle', 0.012, T);
      for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], l = H2(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, nx = -dz * 0.07, nz = dx * 0.07; for (let s = 0.6; s < l - 0.6; s += 5) { const e = Math.min(l - 0.4, s + 2.8), u = [a[0] + dx * s, a[1] + dz * s], v = [a[0] + dx * e, a[1] + dz * e]; if (H2((u[0] + v[0]) / 2 - p.entree.x, (u[1] + v[1]) / 2 - p.entree.z) < 6.5) continue; const Q = [[u[0] + nx, 0.026, u[1] + nz], [v[0] + nx, 0.026, v[1] + nz], [v[0] - nx, 0.026, v[1] - nz], [u[0] - nx, 0.026, u[1] - nz]]; kit(...u).quad('paint', Q, BLANC, { a: [1.2, 1.2, 1.2, 1.2] }); } const m = Math.max(1, Math.round(l / 24)); for (let j = 0; j < m; j++) { const x = a[0] + (b[0] - a[0]) * j / m, z = a[1] + (b[1] - a[1]) * j / m; if (H2(x - p.entree.x, z - p.entree.z) > 5) this.pieux.push([x, 0, z, j ? 0 : 1, Math.atan2(dx, dz)]); } }
      const e = p.entree, o = 7.4, x = e.x + e.dx * 2 - e.dz * o, z = e.z + e.dz * 2 + e.dx * o, w = 4.2, h = 1.5; kit(x, z).at(x, 0, z, Math.atan2(-e.dx, -e.dz), k => { for (const s of D2) { k.box('wood', s * w * 0.42, 0, -0.06, 0.13, 2.75, 0.13, '#8a6440', { b: 0.01 }); } k.box('wood', 0, 1.15, 0, w, h, 0.05, '#efe6d2', { b: 0.01 }); k.panel('extA', 0, 1.18, 0.03, w - 0.1, h - 0.06, 0, this.At.slot('p-' + p.id, 328, 118, (g, W, H) => { g.fillStyle = '#f4eedd'; g.fillRect(0, 0, W, H); g.fillStyle = '#c8492e'; g.fillRect(0, 0, W, 34); text(g, p.id === 'libre' ? 'TERRAIN À BÂTIR' : 'FUTUR CHANTIER', W / 2, 19, 23, '#fff6e6', 800); text(g, p.nom, W / 2, 63, 32, '#2a2018', 800, W - 18); text(g, `${p.surface.toLocaleString('fr-FR')} m², sol nivelé`, W / 2, 97, 20, '#6b563d', 700); })); }); this.murs.push({ x, z, rot: Math.atan2(-e.dx, -e.dz), col: [{ x0: -w / 2, x1: w / 2, z0: -0.13, z1: 0.06, y0: 0, y1: 2.75, hard: true }] });
    }
  }
  nappe2(kit, A, mat, y, col) { const t = TILE[mat] || 4, T = 200; for (const p0 of A) { const B0 = D(p0), x0 = Math.min(...B0.map(p => p[0])), x1 = Math.max(...B0.map(p => p[0])), z0 = Math.min(...B0.map(p => p[1])), z1 = Math.max(...B0.map(p => p[1])); for (let a = Math.floor((x0 + 168) / T); a <= (x1 + 168) / T; a++) for (let b = Math.floor((z0 + 448) / T); b <= (z1 + 448) / T; b++) { const X = -168 + a * T, Z = -448 + b * T, q = inter([p0], [I([[X, Z], [X + T, Z], [X + T, Z + T], [X, Z + T]])]); for (const e of expoly(q)) { const V = D(e.outer).map(p => new THREE.Vector2(...p)), F = THREE.ShapeUtils.triangulateShape(V, []), P = [], N = [], U = [], J = []; for (const v of V) { P.push(v.x, y, v.y); N.push(0, 1, 0); U.push(v.x / t, v.y / t); } for (const [i, j, l] of F) (V[j].y - V[i].y) * (V[l].x - V[i].x) - (V[j].x - V[i].x) * (V[l].y - V[i].y) > 0 ? J.push(i, j, l) : J.push(i, l, j); kit(X + 1, Z + 1).push(mat, P, N, U, J, col); } } } }
}

class Extension {
  constructor(game, plan, ville) {
    this.game = game; this.plan = plan; this.ville = ville; { const m = M('sand').clone(); m.name = 'parcelle'; m.onBeforeCompile = M('sand').onBeforeCompile; m.customProgramCacheKey = M('sand').customProgramCacheKey; m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -2; m.defines = { ...M('sand').defines }; addMat('parcelle', m); }
    const R = this.reseau = new ReseauExtension(game, plan, ville); R.champ(); Object.assign(this, { R: R.R, id: R.id, F: R.F, riviere: R.rv, parcelles: R.parcelles, ronds: R.RP, ponts: R.PT, eau: R.rv.eau });
  }
  cl(x, z) { return this.reseau.cl(x, z); }
  terre(x, z, h) { return this.reseau.terre(x, z, h); }
  pris(x, z) { return this.riviere.creux(x, z) > 0.52 || x > this.plan.limites.x1; }
  parcelle(x, z) { return this.parcelles.find(p => x > p.B[0] && x < p.B[1] && z > p.B[2] && z < p.B[3] && dedans(p.P, x, z)); }
  quartier(x, z) { if (x < 620) return ''; const p = this.parcelle(x, z); if (p) return p.nom; const d = this.riviere.d(x, z); return Math.abs(d) < 40 ? this.riviere.nom : d < 0 ? 'Zone tampon' : 'Extension est'; }

  monter(voirie, monde, terre, X0, VI) {
    const R = this.reseau, V = this.ville, g = R.construire(rnd(5)), S = new THREE.Group(); S.name = 'extension'; g.G.name = 'reseau-extension'; monde.add(g.G, S); this.G = S; voirie.lampes.push(...g.lampes); voirie.feux.push(...g.feux); voirie.col.push(...g.col); V.murs.push(...R.murs); for (const e of R.lod) V.lod.push(e); R.lod = null; this.voirie = g;
    this.sol(S, terre, X0); this.fleuve(S, terre); this.instances(S);
  }
  sol(S, terre, X0) {
    const L = this.plan.limites, nx = 10, nz = 8, dx = (L.x1 - X0) / nx, dz = (L.z1 - L.z0) / nz, rv = this.riviere, sec = new THREE.Color('#ffffff'), hum = new THREE.Color('#7c7266'), vert = new THREE.Color('#b4bb8a'), K = new THREE.Color();
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      const x0 = X0 + a * dx, z0 = L.z0 + b * dz; let eau = 0; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 24; j++) if (rv.creux(x0 + dx * i / 8, z0 + dz * j / 24) > 0) eau = 1; const p = eau ? 2.9 : x0 > 1450 || Math.abs(z0 + dz / 2) > 560 ? 11 : 7.5, w = Math.round(dx / p) + 1, h = Math.round(dz / p) + 1, P = [], U = [], C = [], J = [], T0 = [];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + dx * i / (w - 1), z = z0 + dz * j / (h - 1), y = terre(x, z); P.push(x, y, z); U.push(x / 4, z / 4); const c = rv.creux(x, z); K.copy(sec); if (c > 0) K.lerp(vert, ss(0.02, 0.3, c) * (1 - ss(0.4, 0.62, c)) * (0.55 + 0.45 * Math.sin(x * 0.19 + Math.sin(z * 0.13) * 2))).lerp(hum, ss(0.56, 0.74, c)); C.push(K.r, K.g, K.b); }
      for (let j = 0; j + 1 < h; j++) for (let i = 0; i + 1 < w; i++) { const e = j * w + i; J.push(e, e + w, e + 1, e + 1, e + w, e + w + 1); } const G0 = new THREE.BufferGeometry(); G0.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G0.setIndex(J); G0.computeVertexNormals(); const N = [...G0.attributes.normal.array];
      const jupe = L => { const o = P.length / 3; for (const i of L) { P.push(P[i * 3], P[i * 3 + 1] - 1.6, P[i * 3 + 2]); N.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); U.push(U[i * 2], U[i * 2 + 1]); C.push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); } for (let i = 0; i + 1 < L.length; i++) J.push(L[i], o + i, L[i + 1], L[i + 1], o + i, o + i + 1); }, r = (n, f) => Array.from({ length: n }, (_, i) => f(i)); jupe(r(w, i => w - 1 - i)); jupe(r(w, i => (h - 1) * w + i)); jupe(r(h, j => j * w)); jupe(r(h, j => (h - 1 - j) * w + w - 1));
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G.setIndex(J); const q = new THREE.Mesh(G, M('sand')); q.receiveShadow = true; q.name = 'terrain'; S.add(q); this.ville.voir(q, 420);
    }
  }
  fleuve(S, terre) {
    const rv = this.riviere, L = this.plan.limites, off = [-29, -23, -19, -14, -7, 0, 7, 14, 19, 23, 29], w = off.length, T = 176, m = this.mat();
    for (let z0 = L.z0; z0 < L.z1; z0 += T) { const P = [], N = [], U = [], E = [], J = [], n = 32; for (let j = 0; j <= n; j++) { const z = z0 + T * j / n; for (const o of off) { const [cx, c] = rv.en(z), x = cx + o * 1.12 / c; P.push(x, rv.eau, z); N.push(0, 1, 0); U.push(o / 8, z / 8); E.push(rv.eau - terre(x, z)); } } for (let j = 0; j < n; j++) for (let i = 0; i + 1 < w; i++) { const e = j * w + i; J.push(e, e + w, e + 1, e + 1, e + w, e + w + 1); }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setAttribute('aE', new THREE.Float32BufferAttribute(E, 1)); G.setIndex(J); const q = new THREE.Mesh(G, m); q.name = 'riviere'; q.receiveShadow = true; S.add(q); this.ville.voir(q, 360); }
  }
  mat() {
    const m = lit({ color: '#ffffff', roughness: 0.14, metalness: 0 }, 0.8); m.name = 'riviere'; m.envMap = M('glass').envMap; m.onBeforeCompile = s => {
      Object.assign(s.uniforms, { uT: TEMPS, uMac: { value: macroTex() } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aE; varying float vE; varying vec2 vF; varying vec3 vPx; varying vec3 vPz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE = aE; vF = uv; vPx = ( viewMatrix * vec4( 1.0, 0.0, 0.0, 0.0 ) ).xyz; vPz = ( viewMatrix * vec4( 0.0, 0.0, 1.0, 0.0 ) ).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT; uniform sampler2D uMac; varying float vE; varying vec2 vF; varying vec3 vPx; varying vec3 vPz; vec2 rO = vec2( 0.0 );')
        .replace('#include <map_fragment>', `float lx = abs( vF.x ) * 0.28, vit = mix( 0.115, 0.05, clamp( lx, 0.0, 1.0 ) );
          vec4 a1 = texture2D( uMac, vec2( vF.x * 0.52, vF.y * 0.21 - uT * vit * 0.5 ) ), a2 = texture2D( uMac, vec2( vF.x * 0.93 + 0.37, vF.y * 0.61 - uT * vit ) + a1.rg * 0.06 );
          float lo = length( vViewPosition ), pt = smoothstep( 46.0, 8.0, lo ); vec4 a3 = texture2D( uMac, vec2( vF.x * 2.9 + a2.g * 0.05, vF.y * 2.3 - uT * vit * 2.1 ) ), a4 = texture2D( uMac, vec2( vF.x * 5.3 - uT * 0.03, vF.y * 5.9 - uT * vit * 3.4 ) );
          rO = ( a1.rg - 0.5 ) * 0.17 + ( a2.gr - 0.5 ) * 0.17 + ( ( a3.rg - 0.5 ) * 0.17 + ( a4.gr - 0.5 ) * 0.11 ) * pt; float pr = clamp( vE + ( a1.b - 0.5 ) * 0.16, 0.0, 2.0 );
          vec3 eau = mix( vec3( 0.27, 0.235, 0.135 ), vec3( 0.060, 0.125, 0.098 ), smoothstep( 0.02, 0.75, pr ) ); eau = mix( eau, vec3( 0.016, 0.052, 0.052 ), smoothstep( 0.6, 1.25, pr ) ); eau *= 0.86 + a2.b * 0.3;
          float ec = smoothstep( 0.05, 0.0, vE + ( a3.b - 0.5 ) * 0.07 ) * smoothstep( 0.5, 0.7, a2.r + a1.g * 0.25 ) * 0.4; ec += smoothstep( 0.74, 0.86, a2.g * 0.6 + a1.r * 0.5 ) * 0.10; diffuseColor.rgb = mix( eau, vec3( 0.80, 0.80, 0.74 ), clamp( ec, 0.0, 1.0 ) * 0.62 );`)
        .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize( normal + vPx * rO.x + vPz * rO.y );');
    }; m.customProgramCacheKey = () => 'riviere'; return m;
  }
  instances(S) {
    const V = this.ville, R = this.reseau, d = new THREE.Object3D(), inst = (G, m, L, f, dist, n, o = 0) => { if (!L.length) return; const T = new Map(); for (const e of L) { const k = Math.floor(e[0] / 260) + ',' + Math.floor(e[2] / 260); if (!T.has(k)) T.set(k, []); T.get(k).push(e); } for (const Q of T.values()) { const q = new THREE.InstancedMesh(G, m, Q.length); Q.forEach((e, i) => { d.position.set(e[0], e[1], e[2]); d.rotation.set(0, 0, 0); d.scale.setScalar(1); f(d, e); d.updateMatrix(); q.setMatrixAt(i, d.matrix); }); q.computeBoundingSphere(); q.name = n; q.castShadow = !!o; q.receiveShadow = true; S.add(q); V.voir(q, dist); } };
    const tour = (d, e) => { d.rotation.y = e[3]; }, geo = f => { const k = new Kit(); f(k); return k.meshes(); }; for (const m of geo(k => { k.box('metal', 0, 0, 0, 0.05, 0.6, 0.06, POTEAU, { b: 0.006 }); k.box('metal', 0, 0, 0, 0.13, 0.02, 0.13, '#6b7478'); })) inst(m.geometry, m.material, R.pot, tour, 130, 'potelets', 1);
    for (const m of geo(k => { k.box('metal', 0, -0.2, 0, 0.055, 0.92, 0.11, '#a7adaf', { b: 0.006 }); })) inst(m.geometry, m.material, R.glis, tour, 120, 'glissieres', 1); for (const m of geo(k => { k.box('wood', 0, -0.2, 0, 0.1, 1.15, 0.1, '#a97c52', { b: 0.01 }); k.box('laque', 0, 0.74, 0, 0.106, 0.2, 0.106, '#e0642c', { b: 0.008 }); })) inst(m.geometry, m.material, R.pieux, (d, e) => { d.rotation.y = e[4]; d.scale.setScalar(e[3] ? 1.35 : 1); }, 120, 'piquets', 1);
  }

  nature(P) {
    const g = this.game, r = rnd(97), rv = this.riviere, R = this.reseau, T = [], bu = [], ro = [[], []], L = this.plan.limites, B = g.bounds, col = c => this.ville.murs.push({ x: (c.x0 + c.x1) / 2, z: (c.z0 + c.z1) / 2, rot: 0, col: [{ ...c, x0: (c.x0 - c.x1) / 2, x1: (c.x1 - c.x0) / 2, z0: (c.z0 - c.z1) / 2, z1: (c.z1 - c.z0) / 2 }] }), h = (x, z) => g.height(x, z), libre = (x, z, m) => R.loin(x, z) > m + 3 && !R.vide(x, z);
    const rive = (a, b) => { const z = B.z0 - 60 + r() * (B.z1 - B.z0 + 120), s = r() < 0.5 ? -1 : 1, [cx, c] = rv.en(z), o = s * (a + r() * (b - a)); return [cx + o / c, z]; }, pres = (x, z, m) => R.loin(x, z) > m;
    for (let i = 0; i < 1400 && T.length < 86; i++) { const eau = i % 3 < 2, [x, z] = eau ? rive(27, 46) : [700 + r() * 860, B.z0 + r() * (B.z1 - B.z0)]; if (!pres(x, z, eau ? 8 : 12) || x < 690 || T.some(t => H2(t.x - x, t.z - z) < (eau ? 8 : 26))) continue; T.push({ t: r() < (eau ? 0.62 : 0.4) ? 'chene' : r() < 0.7 ? 'olivier' : 'palmier', x, z, s: 0.8 + r() * 0.5, a: r() * 7, v: 0.92 + r() * 0.16, y0: h(x, z) - 0.05, k: i % 2 }); }
    const [a, b, c] = this.ronds; for (const [q, n] of [[a, 4], [b, 1], [c, 1]]) for (let i = 0; i < n; i++) { const e = i / n * PI * 2 + PI / 4, d = n > 1 ? 10 : 0, x = q.x + Math.cos(e) * d, z = q.z + Math.sin(e) * d; T.push({ t: n > 1 ? 'palmier' : 'olivier', x, z, s: 0.95, a: i * 1.7, v: 1, y0: n > 1 ? 0.62 : 0.7, k: i }); }
    P.peupler(T, col); this.arbres = T;
    for (let i = 0; i < 2600 && bu.length < 620; i++) { const eau = i % 5 < 3, [x, z] = eau ? rive(21, 40) : [690 + r() * 900, B.z0 - 40 + r() * (B.z1 - B.z0 + 80)]; if (!pres(x, z, 5)) continue; const n = 1 + (r() * 3 | 0); for (let j = 0; j < n; j++) { const e = r() * 7, d = j ? 0.9 + r() * 2.4 : 0, X = x + Math.cos(e) * d, Z = z + Math.sin(e) * d, y = h(X, Z); if (y < rv.eau + 0.12 || !pres(X, Z, 4)) continue; bu.push({ x: X, z: Z, y0: y - 0.03, a: r() * 7, s: (j ? 0.45 : 0.75) + r() * 0.6, v: 0.75 + r() * 0.5 }); } }
    for (let i = 0; i < 2600 && ro[0].length + ro[1].length < 460; i++) { const eau = i % 4 < 3, [x, z] = eau ? rive(15, 31) : [690 + r() * 900, B.z0 - 40 + r() * (B.z1 - B.z0 + 80)]; if (!pres(x, z, 4)) continue; const s = r() < 0.16 ? 0.7 + r() * 1.1 : 0.14 + r() * 0.44, y = h(x, z); ro[i % 2].push({ x, z, y0: y + s * 0.1, a: r() * 7, s, rx: r() * 0.3, rz: r() * 0.3 }); if (s > 0.6) col({ x0: x - s * 0.72, x1: x + s * 0.72, z0: z - s * 0.66, z1: z + s * 0.66, y0: y - 1, y1: y + s * 0.6, on: true, ray: false }); }
    for (const q of this.ponts) for (const e of [q.ca - 3, q.cb + 3]) for (let i = 0; i < 26; i++) { const p = q.q.at(e + (r() - 0.5) * 8, (r() < 0.5 ? -1 : 1) * (q.w + 0.6 + r() * 5)), s = 0.3 + r() * 0.6; ro[i % 2].push({ x: p.x, z: p.z, y0: h(p.x, p.z) + s * 0.08, a: r() * 7, s, rx: r() * 0.4, rz: r() * 0.4 }); }
    const E = P.E.buisson[0], roc = M('rock'); P.inst(E.f, P.feu, bu, 'arbustes', 135, true, E.f2, 40, P.feu, 1.2); ro.forEach((Q, v) => P.inst(P.caillou(160 + v, 1, ['#d9bf9d', '#b8a288'][v]), roc, Q, 'rochers', 170, true, P.caillou(160 + v, 0, ['#d9bf9d', '#b8a288'][v]), 60, roc, 2)); P.gravier(this.reseau);
  }

  maj(dt) { TEMPS.value += dt; const p = this.game.veh || this.game.player.pos, x = p.x, e = x > 760 && (this.game.veh ? p.y : p.y) < this.eau - 0.15; if (e && !this.mouille) this.game.audio.water?.(0.9); this.mouille = e; }

  fond() {
    if (this.C) return this.C; const L = this.plan.limites, x0 = 470, z0 = -520, w = 1010, h = 1040, k = 1.5, c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const g = c.getContext('2d'), R = this.reseau, aire = (A, f) => { g.beginPath(); for (const P of A) { P.forEach((p, i) => i ? g.lineTo(p.X / 1000, p.Y / 1000) : g.moveTo(p.X / 1000, p.Y / 1000)); g.closePath(); } g.fillStyle = f; g.fill('evenodd'); }; g.scale(k, k); g.translate(-x0, -z0); g.lineJoin = g.lineCap = 'round'; g.clearRect(x0, z0, w, h);
    const rv = this.riviere, bande = (o, f) => { g.beginPath(); for (const s of D2) for (let i = 0; i <= 140; i++) { const z = s < 0 ? z0 - 10 + i * (h + 20) / 140 : z0 + h + 10 - i * (h + 20) / 140, [a, b] = rv.en(z), x = a + s * o / b; s < 0 && !i ? g.moveTo(x, z) : g.lineTo(x, z); } g.closePath(); g.fillStyle = f; g.fill(); }; bande(32, '#26333a'); bande(21, '#2f7ea6'); bande(13, '#2a6f96');
    for (const p of this.parcelles) { g.beginPath(); p.P.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fillStyle = '#23313b'; g.fill(); g.setLineDash([5, 4]); g.lineWidth = 1.2; g.strokeStyle = '#d98a54'; g.stroke(); g.setLineDash([]); }
    aire(R.W, '#3b4a55'); for (const p of this.ponts) { const P = p.q.sous(p.s0, p.s1), tr = (l, f) => { g.lineWidth = l; g.lineCap = 'butt'; g.strokeStyle = f; g.beginPath(); P.forEach((e, i) => i ? g.lineTo(...e) : g.moveTo(...e)); g.stroke(); }; tr(p.w * 2 + 3, '#07131b'); tr(p.w * 2, '#eef3f5'); } aire(R.A, '#c9d3d8'); g.setLineDash([3, 4]); g.lineWidth = 0.6; g.strokeStyle = '#7f8d96'; g.beginPath(); for (const r of R.R) if (r.cl !== 'bret' && r.cl !== 'acc') r.P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); for (const q of this.ronds) { g.beginPath(); g.arc(q.x, q.z, q.i, 0, 7); g.fillStyle = '#2f5a3c'; g.fill(); }
    return this.C = { c, x0, z0, w, h, k };
  }
  noms() { const [cx, cz] = this.riviere.en(-250); return [['Rivière de la Sablerive', cx, -250], ['Désert', 580, 170]]; }
}

export { Extension };
