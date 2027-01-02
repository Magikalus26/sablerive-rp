import * as THREE from 'three';

const ATELIER = `const fil = async (b, T) => new Response(new Blob([b]).stream().pipeThrough(T)).arrayBuffer();
onmessage = async e => {
  const { i, op, b } = e.data;
  try {
    if (op) { const n = b.byteLength, q = n >> 2, A = new Uint8Array(b), S = new Uint8Array(n); for (let k = 0; k < 4; k++) for (let j = 0, o = k * q, p = k; j < q; j++, p += 4) S[o + j] = A[p]; for (let j = q * 4; j < n; j++) S[j] = A[j]; const r = await fil(S, new CompressionStream('deflate-raw')); postMessage({ i, r }, [r]); }
    else { const S = new Uint8Array(await fil(b, new DecompressionStream('deflate-raw'))), n = S.length, q = n >> 2, A = new Uint8Array(n); for (let k = 0; k < 4; k++) for (let j = 0, o = k * q, p = k; j < q; j++, p += 4) A[p] = S[o + j]; for (let j = q * 4; j < n; j++) A[j] = S[j]; postMessage({ i, r: A.buffer }, [A.buffer]); }
  } catch (x) { postMessage({ i, ko: String(x), r: b }, [b]); }
};`;

class Coffre {
  constructor() { this.A = new Map(); this.n = 0; this.brut = true; this.w = null; this.w2 = null; }
  async ouvrir() {
    if (typeof CompressionStream === 'undefined' || typeof DecompressionStream === 'undefined' || typeof Worker === 'undefined') return;
    try {
      const u = URL.createObjectURL(new Blob([ATELIER], { type: 'text/javascript' })), W = () => { const w = new Worker(u); w.onmessage = e => { const f = this.A.get(e.data.i); this.A.delete(e.data.i); f?.(e.data); }; return w; }; this.w = W(); if ((navigator.hardwareConcurrency || 2) > 3) this.w2 = W();
      const T = Uint8Array.from({ length: 4099 }, (_, i) => i * 7 & 255), t = new Promise(r => setTimeout(() => r(null), 2500)), z = await Promise.race([this.envoi(1, T.slice().buffer), t]), d = z && !z.ko && await Promise.race([this.envoi(0, z.r), t]); if (d && !d.ko && d.r.byteLength === T.length && new Uint8Array(d.r).every((v, i) => v === T[i])) this.brut = false; else { this.w.terminate(); this.w = null; this.w2?.terminate(); this.w2 = null; } URL.revokeObjectURL(u);
    } catch { this.w = null; }
  }
  envoi(op, b) { return new Promise(r => { const i = ++this.n; this.A.set(i, r); (this.w2 && op && i % 2 ? this.w2 : this.w).postMessage({ i, op, b }, [b]); }); }
  alleger() { this.w2?.terminate(); this.w2 = null; }
  async ranger(b) { const n = b.byteLength; if (this.brut) return { b: new Blob([b]), n, z: n, brut: 1 }; const d = await this.envoi(1, b); return { b: new Blob([d.r]), n, z: d.r.byteLength, brut: d.ko ? 1 : 0 }; }
  async sortir(p) { const b = await p.b.arrayBuffer(); if (p.brut) return b; const d = await this.envoi(0, b); if (d.ko) throw new Error('paquet illisible : ' + d.ko); return d.r; }
}

const CANVAS = new Set(), PAR = new WeakMap();
class Toile {
  constructor(w, h, { fond = '#fff', alpha = true, fixe = 0 } = {}) { Object.assign(this, { w, h, fond, alpha, fixe, cv: null, g: null, im: null, F: [], n: 0, op: null, k: 1, pt: null, nv: 1, oc: 0 }); const c = document.createElement('canvas'); c.width = c.height = 1; this.tex = new THREE.CanvasTexture(c); this.tex.version = 0; this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4; PAR.set(this.tex.source, this); CANVAS.add(this); }
  neuf() { const c = this.cv = document.createElement('canvas'); c.width = this.w; c.height = this.h; this.g = c.getContext('2d', { alpha: this.alpha }); return this.g; }
  dessiner(f) {
    this.n++; this.t = performance.now(); if (!this.cv && !this.im) { const g = this.neuf(); if (this.fond) { g.fillStyle = this.fond; g.fillRect(0, 0, this.w, this.h); } this.tex.image = this.cv; } if (this.cv) { f(this.g); this.tex.needsUpdate = true; return; }
    this.F.push(f); this.op ||= this.rouvrir();
  }
  async rouvrir() { await null; const i = this.im; try { if (!i.complete) await i.decode(); } catch { await new Promise(r => setTimeout(r, 50)); } const g = this.neuf(); g.drawImage(i, 0, 0, this.w, this.h); for (const f of this.F.splice(0)) f(g); this.tex.dispose(); this.tex.image = this.cv; this.tex.needsUpdate = true; this.im = null; this.nv = 1; URL.revokeObjectURL(i.src); if (this.pt) { URL.revokeObjectURL(this.pt.src); this.pt = null; } this.op = null; }
  async sceller() {
    if (this.op) await this.op; const c = this.cv, n = this.n; if (!c) return; let s = c; if (this.k !== 1) { s = document.createElement('canvas'); s.width = Math.round(this.w * this.k); s.height = Math.round(this.h * this.k); const g = s.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, s.width, s.height); }
    let pt = null; if (!this.fixe && this.w * this.h > 4e5) { const q = document.createElement('canvas'); q.width = this.w >> 2; q.height = this.h >> 2; const g = q.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, q.width, q.height); const e = await new Promise(r => { try { q.toBlob(r, 'image/png'); } catch { r(null); } }); q.width = q.height = 0; if (e) { pt = new Image(); await new Promise(r => { pt.onload = r; pt.onerror = () => { pt = null; r(); }; pt.src = URL.createObjectURL(e); }); } } const b = await new Promise(r => { try { s.toBlob(r, 'image/png'); } catch { r(null); } }); if (!b || n !== this.n || c !== this.cv) { if (s !== c) s.width = s.height = 0; return; } const i = new Image(), ok = await new Promise(r => { i.onload = () => r(1); i.onerror = () => r(0); i.src = URL.createObjectURL(b); }); if (!ok || n !== this.n || c !== this.cv) { if (s !== c) s.width = s.height = 0; return; }
    if (this.k !== 1) this.tex.dispose(); this.tex.source.data = i; if (this.k !== 1) this.tex.needsUpdate = true; this.im = i; this.pt = pt; this.nv = 1; this.po = b.size; c.width = c.height = 0; if (s !== c) s.width = s.height = 0; this.cv = this.g = null;
  }
}
const niveau = (q, K, n) => { if (!q.im || !q.pt || q.nv === n || q.oc) return; q.oc = 1; const i = n ? q.im : q.pt; i.decode().catch(() => 0).then(() => { q.oc = 0; if (!q.im || q.im !== i && q.pt !== i) return; q.nv = n; for (const t of K) t.dispose(); q.tex.source.data = i; for (const t of K) t.needsUpdate = true; }); };
const toilesDe = (o, S = new Map()) => { o.traverse(m => { for (const e of [].concat(m.material || [])) for (const k in e) { const t = e[k], q = t?.isTexture && t.source && PAR.get(t.source); if (q && !q.fixe) (S.get(q) || S.set(q, new Set()).get(q)).add(t); } }); return S; };
const scellerToiles = async (k = 1, age = 0) => { for (const t of CANVAS) { if (!t.cv || age && performance.now() - t.t < age) continue; t.k = k; await t.sceller(); } };

const ECRANS = new Set(), PV = new THREE.Vector3();
const ecranVu = (m, e, P, foc) => { if (foc) return true; let o = m; while (o) { if (!o.visible) return false; o = o.parent; } PV.setFromMatrixPosition(m.matrixWorld); return PV.distanceTo(P) < (e.dort ? e.r : e.r + 9); };
function veiller(game, P) { const F = game.foc?.mesh; for (const m of ECRANS) { const e = m.userData.veille; if (!e) { ECRANS.delete(m); continue; } const v = ecranVu(m, e, P, F === m); if (v === !e.dort) continue; if (v) e.reveil(); else if (!e.t || performance.now() - e.t > 2500) { if (e.t) { e.t = 0; e.sommeil(); } else e.t = performance.now(); } else continue; if (v) e.t = 0; } }

const STAT = THREE.StaticDrawUsage, poids = g => { let n = 0; for (const a of attrs(g)) n += a.array.byteLength; return n; }, attrs = g => [...Object.values(g.attributes), g.index].filter(Boolean), version = g => attrs(g).reduce((s, a) => s + a.version, 0);
const attendu = (g, f) => { if (!g.dort) return false; (g.suite ||= []).push(f); g.zoneM.veut = performance.now(); return true; };

class Zone {
  constructor(S, id, nom, genre, o = {}) { Object.assign(this, { S, id, nom, genre, G: new Set(), M: [], etat: 'monte', pk: null, vs: -1, t: 0, veut: 0, J: [], file: [], oct: 0, op: null, box: null, T: new Set(), ...o }); }
  cadre() { const B = this.box = new THREE.Box3(), q = new THREE.Box3(); for (const { o } of this.M) { o.updateWorldMatrix(true, false); o.updateMatrixWorld(true); } for (const { o } of this.M) o.traverse(m => { if (!m.geometry?.attributes?.position || !m.geometry.attributes.position.count) return; const g = m.isInstancedMesh ? m : m.geometry; if (!g.boundingBox) g.computeBoundingBox(); if (g.boundingBox.isEmpty()) return; q.copy(g.boundingBox).applyMatrix4(m.matrixWorld); if (Number.isFinite(q.min.x) && Number.isFinite(q.max.x)) B.union(q); }); return B; }
  dist(p) { const b = this.box; return Math.hypot(Math.max(b.min.x - p.x, 0, p.x - b.max.x), Math.max(b.min.z - p.z, 0, p.z - b.max.z)) + Math.max(b.min.y - 0.6 - p.y, 0, p.y - b.max.y - 0.4) * 2.5; }
  retirer() { for (const e of this.M) { const P = e.o.parent, i = P ? P.children.indexOf(e.o) : -1; e.p = i >= 0 ? P : null; if (i >= 0) P.children.splice(i, 1); } this.file = []; }
  remettre() { this.file = this.M.filter(e => e.p); }
  poser(e) { const { o, p } = e; e.p = null; if (o.parent !== p || p.children.includes(o)) return; p.children.push(o); p.updateWorldMatrix(true, false); o.updateMatrixWorld(true); }
  async ranger() {
    if (this.etat !== 'monte') return; this.etat = 'range'; const S = this.S, L = []; let n = 0; if (this.genre === 'I') this.retirer(); const vs = [...this.G].reduce((s, g) => s + version(g), 0), neuf = !this.pk || vs !== this.vs; if (neuf) { this.pk = null; for (const g of this.G) for (const a of attrs(g)) { L.push([a, n, a.array]); n += a.array.byteLength + 7 & ~7; } this.L = L; }
    for (const { o } of this.M) o.traverse(m => { if (m.isInstancedMesh) { m.dispose(); if (!this.G.has(m.geometry)) m.geometry.dispose(); } else if (m.geometry && !this.G.has(m.geometry)) m.geometry.dispose(); }); for (const t of this.T) t.dispose(); let B = null; if (neuf) { B = new Uint8Array(n); for (const [, o, A] of L) B.set(new Uint8Array(A.buffer, A.byteOffset, A.byteLength), o); this.L = L.map(([a, o, A]) => [a, o, A.length, A.constructor]); }
    for (const g of this.G) { g.dort = true; g.zoneM = this; g.dr = [g.drawRange.start, g.drawRange.count]; g.v0 = version(g); g.setDrawRange(0, 0); g.dispose(); for (const a of attrs(g)) a.array = new a.array.constructor(0); } this.vs = vs; this.J = []; S.sale = 1; if (neuf) this.pk = await S.coffre.ranger(B.buffer); this.oct = this.pk.z; this.etat = 'dort'; S.nr++;
  }
  async monter() {
    if (this.etat !== 'dort') return; this.etat = 'charge'; let b; try { b = await this.S.coffre.sortir(this.pk); } catch (e) { console.error(e); this.etat = 'dort'; return; } for (const [a, o, n, T] of this.L) a.array = new T(b, o, n); const SU = []; for (const g of this.G) { if (version(g) !== g.v0) { g.vif = 1; this.S.ecrits.push(this.id); } g.dispose(); g.dort = false; g.setDrawRange(...g.dr); if (g.suite) { SU.push(...g.suite); g.suite = null; } } for (const g of this.G) if (g.vif) { this.G.delete(g); this.pk = null; } const J = this.J; this.J = []; for (const f of J) f(); for (const f of SU) f(); this.remettre(); this.etat = 'monte'; this.t = performance.now(); this.S.sale = 1; this.S.nm++; this.S.game.shadowDirty = true;
  }
}

class Paliers {
  constructor(game, { batir, noms = {}, libres = [], ms = 5, change }) { Object.assign(this, { game, batir, noms, libres: new Set(libres), ms, change, N: new Map(), actif: null, nm: 0, nd: 0, pic: 0, lent: 0 }); }
  pret(n) { return this.libres.has(n) || this.N.get(n)?.etat === 'pret'; }
  viser(n) { if (n === this.actif) return; this.actif = n; if (n !== null && !this.libres.has(n) && !this.N.has(n)) this.N.set(n, { n, etat: 'construit', it: this.batir(n), o: null, t0: performance.now(), ms: 0 }); }
  maj() {
    const a = this.actif, e = a === null ? null : this.N.get(a), t = performance.now(); if (e && e.etat === 'construit') { do { const q = performance.now(); let r; try { r = e.it.next(); } catch (x) { console.error(x); this.game.garde2?.noter('palier ' + a, x); e.etat = 'erreur'; break; } const d = performance.now() - q; if (d > this.lent) this.lent = d; if (r.value) e.o ||= r.value; if (r.done) { e.etat = 'pret'; e.it = null; e.duree = performance.now() - e.t0; this.nm++; this.poser(e, 1); break; } } while (performance.now() - t < this.ms); e.ms += performance.now() - t; }
    this.pic = Math.max(this.pic, [...this.N.values()].filter(q => q.etat === 'pret').length); if (a !== null && !this.pret(a)) { if (this.N.size > 2) for (const q of [...this.N.values()]) if (q !== e && (q.etat !== 'pret' || this.N.size > 2)) this.jeter(q); return; } for (const q of [...this.N.values()]) if (q !== e) { this.jeter(q); break; }
  }
  poser(e, on) { const g = this.game, Z = g.zones, i = Z.indexOf(e.o.zone); if (on) { e.o.ctx.dyn.add(e.o.G); e.o.G.updateMatrixWorld(true); if (i < 0) Z.push(e.o.zone); } else { e.o.G.removeFromParent(); if (i >= 0) Z.splice(i, 1); } this.change?.(e.n, on, e.o); g.shadowDirty = true; if (g.vision) g.vision.sale = 1; }
  jeter(e) {
    const g = this.game; this.N.delete(e.n); e.it = null; if (!e.o) return; if (e.etat === 'pret') this.poser(e, 0); if (g.foc && g.foc.zone === e.o.zone) g.focus(null); const V = new Set(); e.o.G.traverse(m => { if (!m.isMesh) return; if (m.userData.redraw) { ECRANS.delete(m); const t = m.material.map; t?.dispose(); if (t?.image?.getContext) t.image.width = t.image.height = 0; m.material.dispose(); m.geometry.dispose(); return; } if (m.isInstancedMesh) m.dispose(); if (m.userData.ownedByInterior || m.geometry.userData.ownedByInterior) V.add(m.geometry); }); for (const q of V) q.dispose(); e.o.G.clear(); e.o.zone.acts.length = e.o.zone.col.length = 0; e.o = null; this.nd++;
  }
  get montes() { return [...this.N.values()].filter(e => e.etat === 'pret').map(e => this.noms[e.n] || String(e.n)); }
}

const AU = { entree: 20, sortie: 40, grace: 2500, debit: 1.3e6 };
class Streamer {
  constructor(game, { max = 2, k = 1 } = {}) { Object.assign(this, { game, max, k, Z: [], I: [], coffre: new Coffre(), t: 0, t2: 0, nr: 0, nm: 0, on: false, nb: 0, file: [], sale: 0, temps: 0, ecrits: [] }); const C = THREE.Mesh.prototype.copy; THREE.Mesh.prototype.copy = function (s, r) { const g = s.geometry; C.call(this, s, r); if (g?.dort) { g.vif = 1; g.zoneM.veut = Infinity; } return this; }; }
  zone(id, nom, genre, o) { const z = new Zone(this, id, nom, genre, o); this.Z.push(z); if (genre === 'I') this.I.push(z); return z; }

  recenser() {
    const g = this.game, LI = new Map(), own = (o, z) => { if (!o) return; z.M.push({ o, p: null }); LI.set(o, z); };
    for (const c of g.ctxs) {
      const n = c.lot.name || c.lot.id, D = { ...c.blocs, ...c.halls }, K = Object.keys(D).filter(k => !/^[A-D]d$/.test(k)); if (!c.inner) continue;
      if (K.length) { for (const k of K) { const z = this.zone(c.lot.id + ':' + k, `${n}, ${NOMS[k] || k}`, 'I', { c }); own(D[k], z); if (D[k + 'd'] && D[k + 'd'] !== D[k]) own(D[k + 'd'], z); for (const m of c.inner.children) if (m.name.endsWith('#' + k)) own(m, z); } }
      else if (c.inner.children.some(m => m.children.length || m.geometry)) { const z = this.zone(c.lot.id, n, 'I', { c }); own(c.inner, z); if (c.bloc && c.bloc !== c.inner && !/_exterieur/.test(c.bloc.name)) own(c.bloc, z); if (c.hall) LI.set(c.hall, z); }
      if (c.outer) { const P = new Set(c.L1 ? c.L0 : []), F = this.zone(c.lot.id + ':facade', n, 'F', { c }), E = this.zone(c.lot.id + ':coque', n, 'E', { c }); c.zf = F; for (const m of P) LI.set(m, F); LI.set(c.outer, E); for (const o of [c.inner, c.dyn]) if (o && !LI.has(o)) LI.set(o, E); }
    }
    const pere = new Map(), chef = v => { let r = v; while (pere.get(r) !== r) r = pere.get(r); return r; }, GV = new Map(); for (const v of g.fleet) if (v.m?.root) pere.set(v, v); for (const v of pere.keys()) v.m.root.traverse(m => { const q = m.geometry; if (!q) return; if (GV.has(q)) pere.set(chef(v), chef(GV.get(q))); else GV.set(q, v); });
    const ZV = new Map(); for (const v of pere.keys()) { const r = chef(v); if (!ZV.has(r)) ZV.set(r, this.zone('veh:' + (r.id || r.name || ZV.size), r.name || r.id || 'véhicule', 'V', { V: [] })); const z = ZV.get(r); z.V.push(v); LI.set(v.m.root, z); v.m.zone = z; }
    const ZS = new Map(); for (const [o, s, m] of g.reseau.lod || []) { if (!o.geometry || o.isInstancedMesh) continue; const k = [Math.floor(s.center.x / 150), Math.floor(s.center.z / 150), m > 260 ? 1 : 0].join(); if (!ZS.has(k)) ZS.set(k, this.zone('sol:' + k, 'sol', 'S', { O: [] })); const z = ZS.get(k); z.O.push([s, m]); let q = o, d = 0; while (q) { if (LI.has(q)) { d = 1; break; } q = q.parent; } if (!d) LI.set(o, z); }
    const TU = this.TU = new Map(); g.scene.updateMatrixWorld(true); for (const c of g.ctxs) c.root.updateMatrixWorld(true); const U = new Map(), UT = new Map(), AB = new Map(), EX = new Set(g.ctxs.flatMap(c => c.goods ? [c.goods] : [])), voir = (o, z, ex) => {
      z = LI.get(o) || z; ex ||= EX.has(o) || /^(contact|lot_)/.test(o.name) || o.name === 'silhouette' && z?.genre === 'V' || z?.genre === 'V' && o.material?.name === 'lamps' || !!o.userData.redraw; const q = o.geometry; if (q && o.material) for (const e of [].concat(o.material)) for (const k in e) { const t = e[k], u = t?.isTexture && t.source && PAR.get(t.source); if (!u || u.fixe) continue; const R = TU.get(u) || TU.set(u, { K: new Set(), S: [], D: new Set() }).get(u); R.K.add(t); if (z?.genre === 'V') { for (const v of z.V) R.D.add(v.m.root); continue; } const b = o.isInstancedMesh ? o : q; b.boundingSphere || b.computeBoundingSphere(); const c = b.boundingSphere.clone().applyMatrix4(o.matrixWorld); if (Number.isFinite(c.radius)) R.S.push(c.center.x, c.center.z, c.radius); } if (q) { if (!U.has(q)) U.set(q, new Set()); U.get(q).add(ex ? null : z); for (const m of [].concat(o.material || [])) for (const k in m) { const t = m[k]; if (t?.isTexture && !t.isRenderTargetTexture) { if (!UT.has(t)) UT.set(t, new Set()); UT.get(t).add(z); } } if (o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) U.get(q).add(null); } for (const e of o.children) voir(e, z, ex);
    }; voir(g.scene, null, false);
    for (const q of U.keys()) for (const a of attrs(q)) { if (!a.array) continue; const b = a.array.buffer; if (!AB.has(b)) AB.set(b, new Set()); for (const z of U.get(q)) AB.get(b).add(z); }
    for (const [q, s] of U) { if (s.size !== 1) continue; const [z] = s; if (!z || q.vif || q.morphAttributes.position || q.userData.vif) continue; const A = attrs(q); if (!q.attributes.position || A.some(a => a.isInterleavedBufferAttribute || a.usage !== STAT || AB.get(a.array.buffer).size !== 1) || poids(q) < 3000) continue; q.boundingSphere || q.computeBoundingSphere(); z.G.add(q); }
    for (const [t, s] of UT) { if (s.size !== 1) continue; const [z] = s; if (z?.genre === 'I' && t.source?.data) z.T.add(t); } for (const z of this.I) z.cadre(); this.I = this.I.filter(z => !z.box.isEmpty()); this.Z = this.Z.filter(z => z.genre === 'I' ? !z.box.isEmpty() : z.G.size);
  }

  veut(z, p, t) {
    const g = this.game; if (z.veut && (z.veut === Infinity || t - z.veut < 4000)) return true; const a = z.etat === 'monte' || z.etat === 'charge';
    if (z.genre === 'F' || z.genre === 'E') { const d = Math.hypot(z.c.zone.x - p.x, z.c.zone.z - p.z) - z.c.zone.r; return z.genre === 'F' ? d < (a ? 112 : 92) : d < (a ? 385 : 355) + (z.c.hop ? 170 : 0); }
    if (z.genre === 'V') { for (const v of z.V) { const r = v.m, d = v === g.veh ? 0 : Math.hypot(v.x - p.x, v.z - p.z); if (v === g.veh || v.seat || d < (a ? 64 : 50) || g.cus?.on && d < 120) return true; if (d > 215 || !r.root.visible || v.enLot && !v.on) continue; if (v.lg !== true && r.body?.visible !== false && d < 200) return true; } return false; }
    if (z.genre === 'S') { for (const [s, m] of z.O) if (Math.hypot(s.center.x - p.x, s.center.z - p.z) - s.radius < m + (a ? 80 : 45)) return true; return false; } return true;
  }
  choisir(p, t) {
    const L = []; for (const z of this.I) { const a = z.etat === 'monte' || z.etat === 'charge', d = z.d = z.dist(p), f = z.veut === Infinity || z.veut && t - z.veut < 4000; if (f || d <= (a ? AU.sortie : AU.entree)) L.push([f ? 1e3 + d : d <= 0 ? -100 : d - (a ? 4 : 0) + (z.M[0]?.o.visible === false && z.c.blocs ? 8 : 0), z]); else z.hors = z.hors || t; } L.sort((a, b) => a[0] - b[0]); const G = new Set(L.filter(([s], i) => i < this.max || s >= 1e3).map(e => e[1])); let n = 0; for (const z of this.I) if (z.etat !== 'dort' || z.op === 'monter') n++;
    let manque = 0; for (const [, z] of L) if (G.has(z)) { z.hors = 0; if (z.etat === 'dort' && !z.op) { if (n < this.max || z.veut) { n++; this.pousser(z, 'monter', z.d); } else manque++; } } for (const z of this.I.filter(z => !G.has(z) && z.etat === 'monte' && !z.op).sort((a, b) => b.d - a.d)) { z.hors ||= t; if (manque > 0 || t - z.hors > AU.grace) { this.pousser(z, 'ranger', manque > 0 ? 0 : 1); manque--; } }
  }
  pousser(z, op, k = 1) { if (z.op === op) return; z.op = op; z.k = k; this.file.push(z); this.suivant(); }
  async suivant() {
    if (this.nb >= 3 || !this.file.length) return; const c = z => z.genre === 'I' ? z.op === 'ranger' ? z.k ? 400 : -50 : z.k - 40 : z.op === 'ranger' ? 500 : z.k; this.file.sort((a, b) => c(a) - c(b)); const z = this.file.shift(), op = z.op, t = performance.now(); if (!op) return this.suivant(); this.nb++; try { await z[op](); } catch (e) { console.error(e); } z.op = null; this.nb--; this.temps = Math.max(this.temps, performance.now() - t); this.suivant();
  }

  async coucher(p, q) { const t = performance.now(); this.choisir(q, t); const L = this.Z.filter(z => z.genre !== 'I' && !this.veut(z, p, t) && !this.veut(z, q, t)); for (const z of this.I) if (z.d > AU.entree && z.etat === 'monte') L.push(z); let i = 0; const W = []; for (const z of L) { if (z.op) continue; W.push(z.ranger()); i++; await new Promise(r => setTimeout(r, 0)); if (W.length > 4) await W.shift(); } await Promise.all(W); this.coffre.alleger(); }
  maj(dt) {
    if (!this.on) return; const g = this.game, menu = !g.on && g.player ? g.player.pos : null, p = g.player && !g.cus?.on && !g.veh ? V3.set(g.player.pos.x, g.player.pos.y + 0.9, g.player.pos.z) : g.cam.getWorldPosition(V3); let reste = AU.debit; for (const z of this.I) while (z.file.length && reste > 0) { const e = z.file.shift(); reste -= 3e4; e.o.traverse(m => { if (m.geometry?.attributes && !m.geometry.dort) reste -= poids(m.geometry); }); z.poser(e); g.shadowDirty = true; if (g.vision) g.vision.sale = 1; }
    if ((this.t -= dt) < 0) { this.t = 0.2; this.choisir(p, performance.now()); } if ((this.t2 -= dt) < 0) { this.t2 = 0.45; const t = performance.now(); const c = menu ? g.cam.getWorldPosition(V5) : p; veiller(g, g.cam.getWorldPosition(V4)); if (this.ts % 3 === 1) this.toiles(V4); if ((this.ts = (this.ts || 0) + 1) % 12 === 0 && !this.sc) { this.sc = 1; scellerToiles(this.k, 4000).finally(() => this.sc = 0); } for (const z of this.Z) { if (z.genre === 'I') continue; const v = this.veut(z, c, t) || menu && this.veut(z, menu, t); if (v) { z.hors = 0; if (z.etat === 'dort') this.pousser(z, 'monter', z.genre === 'V' ? 5 : 30); } else if (z.etat === 'monte') { z.hors ||= t; if (t - z.hors > AU.grace) this.pousser(z, 'ranger', 1); } } }
  }
  toiles(p) {
    const g = this.game, N = new Set(), voir = (e, o, x, z) => { if (Math.hypot(x - p.x, z - p.z) > 34) return; e.toi ||= toilesDe(o); for (const [q, K] of e.toi) { N.add(q); const R = this.TU.get(q) || this.TU.set(q, { K: new Set(), S: [], D: new Set() }).get(q); for (const t of K) R.K.add(t); } }; for (const o of g.cargo?.items || []) if (o.st === 'hand') voir(o, o.g, p.x, p.z); else if (o.p && !o.car) voir(o, o.g, o.p.x, o.p.z); for (const P of g.reg.props) if (P.root && (P.moved || P.mi !== undefined) && !P.item) voir(P, P.root, P.x, P.z); for (const q of toilesDe(g.cam).keys()) N.add(q); if (g.joueur?.root) for (const q of toilesDe(g.joueur.root).keys()) N.add(q);
    for (const [q, R] of this.TU) { if (!q.im) continue; const m = q.nv ? 72 : 58; let n = N.has(q) ? 1 : 0; for (let i = 0; !n && i < R.S.length; i += 3) if (Math.hypot(R.S[i] - p.x, R.S[i + 1] - p.z) - R.S[i + 2] < m) n = 1; if (!n) for (const o of R.D) if (o.visible && Math.hypot(o.position.x - p.x, o.position.z - p.z) < m) { n = 1; break; } niveau(q, R.K, n); }
  }
  dort(v) { const z = v.m?.zone; if (!z || z.etat === 'monte') return false; z.veut = performance.now(); return true; }
  get montes() { const R = this.game.res, L = this.I.filter(z => z.etat === 'monte').map(z => z.nom); if (R?.b) L.push(`${R.b.ctx.lot.name || R.b.id}, ${R.b.k === 'maison' ? 'maison' : R.k ? 'étage ' + R.k : 'hall'}`); const P = this.game.hop?.paliers; if (P) for (const n of P.montes) L.push('Hôpital, ' + n); return L; }
  bilan() { const o = {}; for (const z of this.Z) { const e = o[z.genre] ||= { zones: 0, montees: 0, rangees: 0, compresse: 0, brut: 0 }; e.zones++; if (z.etat === 'monte') e.montees++; else { e.rangees++; e.compresse += z.pk?.z || 0; e.brut += z.pk?.n || 0; } } return o; }
}
const V3 = new THREE.Vector3(), V4 = new THREE.Vector3(), V5 = new THREE.Vector3(), NOMS = { remise: 'remise', vie_rdc: 'vie rez-de-chaussée', vie_etage: 'vie étage', A: 'hall A', B: 'hall B', C: 'hall C', D: 'hall D' };

export { AU, CANVAS, ECRANS, Paliers, Streamer, Toile, attendu, scellerToiles };
