import * as THREE from 'three';

const CALQUE = 7, NU = THREE.Object3D.prototype, OK = new Set(['position', 'normal', 'uv', 'color']), MAXI = 60000;
const M4 = new THREE.Matrix4(), MI = new THREE.Matrix4(), N3 = new THREE.Matrix3(), V = new THREE.Vector3(), SP = new THREE.Sphere(), CI = new THREE.Color();
const borne = (v, m) => v > 1 ? m : v < -1 ? -m : Math.round(v * m);

function matricesUtiles(scene) {
  let eco = false; NU.updateMatrixWorld = function (force) {
    if (this.matrixAutoUpdate) this.updateMatrix(); if (this.matrixWorldNeedsUpdate || force || this.enRetard) { if (this.matrixWorldAutoUpdate === true) { if (this.parent === null) this.matrixWorld.copy(this.matrix); else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix); } this.matrixWorldNeedsUpdate = false; this.enRetard = false; force = true; }
    const C = this.children; for (let i = 0, n = C.length; i < n; i++) { const c = C[i]; if (eco && !c.visible) { if (force) c.enRetard = true; } else c.updateMatrixWorld(force); }
  };
  scene.updateMatrixWorld = function (force) { eco = true; try { NU.updateMatrixWorld.call(this, force); } finally { eco = false; } };
}

class Lot {
  constructor(F, cle, p) { Object.assign(this, { F, cle, mat: p.mat, nc: p.nc, uv: p.uv, hdr: p.mat.isMeshBasicMaterial || /glow/i.test(p.mat.name) || /^(mbS|entG|entS|barG|encreG)/.test(p.mat.name), P: [], R: [], cv: 0, ci: 0, nv: 0, sale: 0, mesh: null, a: 0, b: 0, c: 0 }); this.recoit = p.recoit; this.ordre = p.ordre; }
  reserve(nv, ni) {
    if (this.mesh) { this.mesh.geometry.dispose(); this.F.G.remove(this.mesh); } const G = new THREE.BufferGeometry(), U = THREE.DynamicDrawUsage, at = (n, T, k, q) => { const b = new THREE.BufferAttribute(new T(nv * k), k, q); b.setUsage(U); G.setAttribute(n, b); return b.array; };
    this.cv = nv; this.ci = ni; this.p = at('position', Float32Array, 3); this.n = at('normal', Int16Array, 4, true); if (this.uv) this.u = at('uv', Float32Array, 2); if (this.nc) this.k = this.hdr ? at('color', Float32Array, this.nc) : at('color', Uint16Array, this.nc, true); const I = new THREE.BufferAttribute(new Uint32Array(ni), 1); I.setUsage(U); G.setIndex(I); G.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); this.i = I.array;
    const m = this.mesh = new THREE.Mesh(G, this.mat); m.name = 'lot_' + (this.mat.name || this.mat.type); m.frustumCulled = false; m.matrixAutoUpdate = false; m.receiveShadow = this.recoit; m.renderOrder = this.ordre; m.userData.lot = 1;
    m.onBeforeShadow = () => G.setDrawRange(0, this.a + this.b); m.onBeforeRender = () => G.setDrawRange(this.a, this.b + this.c); this.F.G.add(m); for (const p of this.R) p.v0 = -1; this.R = []; this.nv = 0;
  }
  cuire(p) {
    const g = p.g, A = g.attributes, P = A.position, N = A.normal, T = A.uv, K = A.color, n = P.count, q = p.inst, k = q ? q.count : 1, X = this, plat = b => b.normalized ? Float32Array.from({ length: b.count * b.itemSize }, (_, i) => b.getComponent(i / b.itemSize | 0, i % b.itemSize)) : b.array, PA = plat(P), NA = plat(N), ps = P.itemSize, ns = N.itemSize, TA = T && plat(T), ts = T?.itemSize, KA = X.nc ? plat(K) : null, ks = K?.itemSize; let o = p.v0 = this.nv; p.L = [];
    for (let j = 0; j < k; j++) {
      M4.copy(p.m.matrixWorld); if (q) { q.getMatrixAt(j, MI); M4.multiply(MI); } const e = M4.elements, d = M4.determinant(); if (Math.abs(d) < 1e-9) { p.L.push(0); continue; } p.L.push(d < 0 ? -1 : 1); N3.getNormalMatrix(M4); const f = N3.elements, ic = q?.instanceColor; if (ic) CI.fromBufferAttribute(ic, j); else CI.setRGB(1, 1, 1);
      for (let i = 0; i < n; i++, o++) {
        const i3 = i * ps, x = PA[i3], y = PA[i3 + 1], z = PA[i3 + 2], a = o * 3, b = o * 4; X.p[a] = e[0] * x + e[4] * y + e[8] * z + e[12]; X.p[a + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; X.p[a + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
        const j3 = i * ns, u = NA[j3], v = NA[j3 + 1], w = NA[j3 + 2], r = f[0] * u + f[3] * v + f[6] * w, s = f[1] * u + f[4] * v + f[7] * w, t = f[2] * u + f[5] * v + f[8] * w, l = 1 / (Math.sqrt(r * r + s * s + t * t) || 1); X.n[b] = borne(r * l, 32767); X.n[b + 1] = borne(s * l, 32767); X.n[b + 2] = borne(t * l, 32767);
        if (X.uv) { X.u[o * 2] = T ? TA[i * ts] : 0; X.u[o * 2 + 1] = T ? TA[i * ts + 1] : 0; }
        if (X.nc) { const h = o * X.nc, c = X.hdr ? 1 : 65535, kk = i * ks, R = KA[kk] * CI.r, Ve = KA[kk + 1] * CI.g, B = KA[kk + 2] * CI.b; if (!X.hdr && (R > 1.0001 || Ve > 1.0001 || B > 1.0001)) return false; X.k[h] = R * c; X.k[h + 1] = Ve * c; X.k[h + 2] = B * c; if (X.nc === 4) { const w = KA[kk + 3]; if (!X.hdr && w > 1.0001) return false; X.k[h + 3] = w * c; } }
      }
    }
    p.pos.copy(p.m.matrixWorld); for (const [n0, b] of Object.entries(this.mesh.geometry.attributes)) { const s = b.itemSize; b.addUpdateRange(p.v0 * s, (o - p.v0) * s); b.needsUpdate = true; } this.nv = o; this.R.push(p); p.v1 = P.version + (K?.version || 0) + (q ? q.instanceMatrix.version + (q.instanceColor?.version || 0) : 0); return true;
  }
  ecrire() {
    this.sale = 0; const A = this.P.filter(p => p.bits), nv = A.reduce((n, p) => n + p.nv, 0), ni = A.reduce((n, p) => n + p.ni, 0); if (!A.length) { if (this.mesh) this.mesh.visible = false; this.a = this.b = this.c = 0; return; }
    const t0 = performance.now(), O = this.F.c, tot = this.F.complet; for (const p of A) p.att = 0; for (let t = 0; t < 3; t++) {
      const neuf = A.filter(p => p.v0 < 0).reduce((n, p) => n + p.nv, 0); if (!this.mesh || ni > this.ci || nv > this.cv) this.reserve(Math.max(this.cv, Math.ceil(nv * 1.4) + 64), Math.max(this.ci, Math.ceil(ni * 1.4) + 96)); else if (this.nv + neuf > this.cv) { for (const p of this.R) p.v0 = -1; this.R = []; this.nv = 0; for (const b of Object.values(this.mesh.geometry.attributes)) b.clearUpdateRanges(); if (nv > this.cv * 0.85) this.reserve(Math.ceil(nv * 1.4) + 64, this.ci); }
      let ok = true; for (const p of A) if (p.v0 < 0) { if (!tot && performance.now() - t0 > 3 && p.s.center.distanceTo(O) - p.s.radius > 42) { p.att = 1; this.sale = 1; continue; } if (!this.cuire(p)) { this.hdr = true; this.reserve(this.cv, this.ci); ok = false; break; } p.g.dispose(); p.inst?.dispose(); } if (ok) break;
    }
    const I = this.i; let w = 0; const mets = b => { const d = w; for (const p of A) { if (p.bits !== b || p.att) continue; const J = p.g.index.array, n = J.length, e = p.g.attributes.position.count; let o = p.v0; for (const s of p.L) { if (!s) continue; if (s > 0) for (let i = 0; i < n; i++) I[w++] = J[i] + o; else for (let i = 0; i < n; i += 3) { I[w++] = J[i] + o; I[w++] = J[i + 2] + o; I[w++] = J[i + 1] + o; } o += e; } } return w - d; };
    this.a = mets(2); this.b = mets(3); this.c = mets(1); const ix = this.mesh.geometry.index; ix.clearUpdateRanges(); ix.addUpdateRange(0, w); ix.needsUpdate = true; this.mesh.castShadow = this.a + this.b > 0; this.mesh.visible = w > 0;
    if (this.mat.transparent) { const c = this.mesh.geometry.boundingSphere.center.set(0, 0, 0); let k = 0; for (const p of A) if (p.bits & 1) { c.add(p.s.center); k++; } if (k) c.multiplyScalar(1 / k); }
  }
}

class Fusion {
  constructor(game) {
    const g = game; Object.assign(this, { game, P: [], N: new Map(), M: new Map(), t: 0, n: 0, on: true, c: new THREE.Vector3(1e9, 0, 0), F: new THREE.Frustum() }); const G = this.G = new THREE.Group(); G.name = 'lots_statiques'; G.matrixAutoUpdate = false; g.scene.add(G); g.scene.updateMatrixWorld(true);
    const hors = new Set([g.cam, g.sky, g.monts, g.joueur?.root, g.sun, G].filter(Boolean)); for (const t of g.fleet) if (t.m?.root) hors.add(t.m.root); for (const P of g.reg.props) if (P.root) hors.add(P.root); for (const c of g.ctxs) { hors.add(c.inner); if (c.L1) this.L1 = c.L1.material; } for (const e of g.reseau.inst || []) { hors.add(e.o); if (e.far) hors.add(e.far); }
    const V = [], voir = (o, c) => { if (hors.has(o) || o.userData.dynamicPivot || o.isLight || o.isCamera || o.isSkinnedMesh) return; if (o.isMesh) V.push([o, c]); for (const e of o.children) voir(e, c); }; for (const o of g.scene.children) { const c = g.ctxs.find(c => c.root === o); voir(o, c); }
    const B = new Map(); for (const [m, c] of V) { const p = this.part(m, c); if (!p) continue; (B.get(p.cle) || B.set(p.cle, []).get(p.cle)).push(p); }
    for (const [cle, L] of B) { if (L.length < 2) continue; const l = new Lot(this, cle, L[0]); this.M.set(cle, l); for (const p of L) { p.lot = l; l.P.push(p); this.P.push(p); p.m.layers.set(CALQUE); p.par = this.noeud(p.m.parent); } }
    this.mob = this.P.filter(p => p.par && p.par.d > 1); this.Q = [...this.N.values()]; const mis = new Set(this.P.map(p => p.m)); this.D = V.filter(([m, c]) => c && !mis.has(m) && !m.isInstancedMesh && m.geometry?.attributes.position && m.layers.mask === 1).map(([m]) => { m.geometry.boundingSphere || m.geometry.computeBoundingSphere(); const s = m.geometry.boundingSphere.clone().applyMatrix4(m.matrixWorld); return { m, s, on: true }; }).filter(d => d.s.radius < 1.5); this.I = []; g.scene.traverse(o => { if (o.isInstancedMesh && /^(fumees|flammes|jet_eau|brume)/.test(o.name)) this.I.push(o); });
  }
  part(m, c) {
    const g = m.geometry, A = g?.attributes, t = m.material, q = m.isInstancedMesh ? m : null; if (!t || Array.isArray(t) || t.isShaderMaterial || !g.index || !A?.position || !A.normal || g.morphAttributes.position || m.onBeforeRender !== NU.onBeforeRender || m.customDepthMaterial || t.alphaHash) return null; if (Object.keys(A).some(k => !OK.has(k)) || A.position.isInterleavedBufferAttribute) return null;
    if (q && (q.instanceMatrix.usage !== THREE.StaticDrawUsage || q.count !== q.instanceMatrix.count || q.morphTexture || Object.keys(q).some(k => /^on/.test(k)))) return null; const n = q ? q.count : 1, nv = A.position.count * n, ni = g.index.count * n; if (!ni || nv > MAXI * 4 || q && ni / 3 > MAXI) return null; if (g.dort || g.drawRange.start || g.drawRange.count !== Infinity) return null;
    const nc = t.vertexColors ? A.color?.itemSize || 0 : 0; if (t.vertexColors && !nc || q?.instanceColor && !nc) return null; const uv = !!A.uv; if (!uv && (t.map || t.normalMap || t.roughnessMap)) return null; if (q && !q.boundingSphere) q.computeBoundingSphere(); if (!g.boundingSphere) g.computeBoundingSphere(); const s = (q ? q.boundingSphere : g.boundingSphere).clone().applyMatrix4(m.matrixWorld); if (!(s.radius < 1e4)) return null;
    const p = { m, c, g, mat: t, inst: q, nv, ni, nc, uv, cast: m.castShadow, recoit: m.receiveShadow, ordre: m.renderOrder, s, pos: m.matrixWorld.clone(), v0: -1, bits: 0, libre: 0 }; p.cle = [t.uuid, nc, +uv, +m.receiveShadow, m.renderOrder].join(); return p;
  }
  noeud(o) { if (!o || o === this.game.scene) return null; let n = this.N.get(o); if (!n) { n = { o, v: true, p: null }; n.p = this.noeud(o.parent); n.d = (n.p?.d || 0) + 1; this.N.set(o, n); } return n; }
  liberer(p) { if (p.libre) return; p.libre = 1; p.rt = 0; p.m.layers.set(0); p.ref = p.m.matrixWorld.clone(); if (p.bits) { p.bits = 0; p.lot.sale = 1; } }
  bouge(a, b) { const x = a.elements, y = b.elements; for (let i = 0; i < 15; i++) if (Math.abs(x[i] - y[i]) > 1e-5) return true; return false; }
  maj(dt, force) {
    if (!this.on) return; const g = this.game, S = g.sun, T = S.target.position; let ch = force; if (T.distanceToSquared(this.c) > 0.01 || this.r !== S.shadow.camera.right) { this.c.copy(T); this.r = S.shadow.camera.right; ch = true; }
    for (const n of this.Q) { const v = n.o.visible && (n.p ? n.p.v : n.o.parent !== null); if (v !== n.v) { n.v = v; ch = true; } }
    const tout = force || ch || this.n++ % 4 === 0; for (const p of tout ? this.P : this.mob) {
      const m = p.m, v = m.visible && !p.g.dort && (!p.par || p.par.v) && m.parent !== null; if (v !== p.vis) { p.vis = v; ch = true; }
      if (!v) continue;
      if (p.libre) { if (p.libre > 1) continue; if (this.bouge(m.matrixWorld, p.ref)) { p.ref.copy(m.matrixWorld); p.rt = 0; } else if ((p.rt += p.par?.d > 1 ? dt : dt * 4) > 1.5) { p.libre = 0; m.layers.set(CALQUE); p.v0 = -1; p.lot.R = p.lot.R.filter(q => q !== p); p.s = (p.inst ? p.inst.boundingSphere : p.g.boundingSphere).clone().applyMatrix4(m.matrixWorld); ch = true; } }
      else if (p.v0 >= 0 && this.bouge(m.matrixWorld, p.pos)) this.liberer(p);
      else if (m.material !== p.mat || m.geometry !== p.g || p.v0 >= 0 && p.v1 !== p.g.attributes.position.version + (p.g.attributes.color?.version || 0) + (p.inst ? p.inst.instanceMatrix.version + (p.inst.instanceColor?.version || 0) : 0) || p.inst && p.inst.count !== p.inst.instanceMatrix.count) { this.liberer(p); p.libre = 2; }
    }
    for (const o of this.I) o.visible = o.count > 0;
    if (ch) this.cadrer(); const saut = this.vu ? this.vu.distanceToSquared(g.cam.position) > 900 : true; (this.vu ||= new THREE.Vector3()).copy(g.cam.position); this.complet = saut; for (const l of this.M.values()) if (l.sale) { l.ecrire(); } this.complet = false; if ((this.t += dt) > 15) { this.t = 0; for (const l of this.M.values()) { const u = l.P.reduce((n, p) => n + (p.bits ? p.nv : 0), 0); if (l.cv > 12000 && u < l.cv * 0.36) { if (l.creux) { l.creux = 0; l.mesh.geometry.dispose(); this.G.remove(l.mesh); l.mesh = null; l.cv = l.ci = 0; l.sale = 1; for (const p of l.R) p.v0 = -1; l.R = []; } else l.creux = 1; } else l.creux = 0; } }
  }
  cadrer() {
    const g = this.game, S = g.sun, O = g.cam.getWorldPosition(V), e = S.shadow.camera, X = this.X ||= new THREE.Vector3(), Y = this.Y ||= new THREE.Vector3(), F = g.vision.F, T = this.c, ombre = S.castShadow; X.set(0, 1, 0).cross(g.soleil).normalize(); Y.copy(g.soleil).cross(X); const r = e.right + 1.5;
    for (const p of this.P) { let b = 0; if (p.vis && !p.libre) { const c = p.s.center, R = p.s.radius; if (F.intersectsSphere(p.s) && (R > 1.5 || R > 0.0042 * c.distanceTo(O))) b = 1; if (ombre && p.cast) { const x = c.x - T.x, y = c.y - T.y, z = c.z - T.z; if (Math.abs(x * X.x + y * X.y + z * X.z) < r + R && Math.abs(x * Y.x + y * Y.y + z * Y.z) < r + R) b |= 2; } } if (b !== p.bits) { p.bits = b; p.lot.sale = 1; } }
    for (const d of this.D) { const on = d.s.center.distanceTo(O) < 34 + d.s.radius * 26; if (on !== d.on) { d.on = on; d.m.layers.set(on ? 0 : CALQUE); } }
  }
  stats() { let r = 0, v = 0; for (const l of this.M.values()) { r += l.cv; v += l.mesh?.visible ? 1 : 0; } return { parts: this.P.length, lots: this.M.size, visibles: v, sommets: r, libres: this.P.filter(p => p.libre).length }; }
}

const TOLES = /^(car(Paint|Plast|Alloy|Rub|Int|Seat|Glass|Mir|Gomme)|metalI|woodI|steelI|flatI)/, ATT = [['position', 3], ['normal', 3], ['uv', 2], ['color', 3], ['lp', 3]];
class Figes {
  constructor(game) { Object.assign(this, { game, t: 0, M: new Map() }); }
  etat(v) { let s = v.seat || v.on || v.gyro || v.lights ? 1 : 0; for (const k in v.an) { const a = v.an[k]; if (Array.isArray(a)) s = s * 1.37 + (a[0] || 0) + 1; } return s + (v.steer || 0) * 7; }
  defaire(v, e, jeter) { if (e.on) { e.on = 0; for (const m of e.L) m.layers.set(0); for (const m of e.R) m.visible = false; } if (jeter) { for (const m of e.R) { m.removeFromParent(); m.geometry.dispose(); } this.M.delete(v); } }
  membres(v) { const L = []; v.m.root.traverseVisible(m => { if (m.isMesh && !m.isInstancedMesh && !m.isSkinnedMesh && !Array.isArray(m.material) && TOLES.test(m.material.name) && m.geometry.index && m.geometry.attributes.normal && m.geometry.drawRange.count === Infinity && !m.userData.fige && m.onBeforeRender === NU.onBeforeRender && (m.layers.mask === 1 || this.M.get(v)?.on)) L.push(m); }); return L; }
  signe(v, L) { let h = L.length; for (const m of L) h = (h * 31 + m.id + m.geometry.id * 7 + m.material.id * 13) | 0; return h; }
  souder(v, L) {
    const r = v.m.root, G = new Map(); r.updateMatrixWorld(true); MI.copy(r.matrixWorld).invert(); for (const m of L) { const k = m.material.id + (m.castShadow ? 'c' : ''); (G.get(k) || G.set(k, []).get(k)).push(m); } const R = [];
    for (const Q of G.values()) {
      const nv = Q.reduce((n, m) => n + m.geometry.attributes.position.count, 0), ni = Q.reduce((n, m) => n + m.geometry.index.count, 0), A = Object.fromEntries(ATT.filter(([k]) => Q.some(m => m.geometry.attributes[k])).map(([k, s]) => [k, new Float32Array(nv * s)])), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, w = 0;
      for (const m of Q) {
        const g = m.geometry, B = g.attributes, n = B.position.count; M4.multiplyMatrices(MI, m.matrixWorld); N3.getNormalMatrix(M4); const inv = M4.determinant() < 0; for (const [k, s] of ATT) { const d = A[k], b = B[k]; if (!d) continue; if (!b) { if (k === 'color') d.fill(1, o * 3, (o + n) * 3); continue; } for (let i = 0; i < n; i++) { if (k === 'position' || k === 'normal') { V.fromBufferAttribute(b, i); k === 'position' ? V.applyMatrix4(M4) : V.applyMatrix3(N3).normalize(); V.toArray(d, (o + i) * 3); } else for (let j = 0; j < s; j++) d[(o + i) * s + j] = b.getComponent(i, j); } }
        const J = g.index.array; for (let i = 0; i < J.length; i += 3) { I[w++] = J[i] + o; I[w++] = J[i + (inv ? 2 : 1)] + o; I[w++] = J[i + (inv ? 1 : 2)] + o; } o += n;
      }
      const g = new THREE.BufferGeometry(); for (const [k, s] of ATT) if (A[k]) g.setAttribute(k, new THREE.BufferAttribute(A[k], s)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, Q[0].material); m.name = 'fige_' + Q[0].material.name; m.castShadow = Q[0].castShadow; m.receiveShadow = Q[0].receiveShadow; m.renderOrder = Q[0].renderOrder; m.userData.fige = 1; m.visible = false; r.add(m); R.push(m);
    } return R;
  }
  maj(dt) {
    const g = this.game, c = g.cam.position; for (const [v, e] of this.M) if (e.on && (v.seat || v.on || v.lg || this.etat(v) !== e.s || Math.abs(v.vx) + Math.abs(v.vz) > 0.01)) this.defaire(v, e);
    if ((this.t -= dt) > 0) return; this.t = 0.2; let fait = 0; for (const v of g.fleet) {
      if (v.chariot || v.moto || v.engin || v.vole || !v.m?.root || !v.m.body) continue; const d = (v.x - c.x) ** 2 + (v.z - c.z) ** 2; let e = this.M.get(v); if (d > 3600) { if (e) this.defaire(v, e, 1); continue; } if (d > 1400 || !v.m.root.visible || v.lg || v.seat || v.on || g.cus?.on || Math.abs(v.vx) + Math.abs(v.vz) > 0.01) { if (e?.on) this.defaire(v, e); continue; }
      const s = this.etat(v); if (!e) this.M.set(v, e = { s, n: 0, L: [], R: [], on: 0, h: 0 }); if (e.s !== s) { e.s = s; e.n = 0; if (e.on) this.defaire(v, e); continue; } if (++e.n < 4) continue; const L = this.membres(v), h = this.signe(v, L) + Math.round(s * 1e4); if (e.on && h === e.h) continue; if (e.on) this.defaire(v, e);
      if (h !== e.h) { if (fait) continue; fait = 1; for (const m of e.R) { m.removeFromParent(); m.geometry.dispose(); } e.R = this.souder(v, L); e.h = h; } e.L = L; e.on = 1; for (const m of L) m.layers.set(CALQUE); for (const m of e.R) m.visible = true;
    }
  }
}

export { CALQUE, Figes, Fusion, matricesUtiles };
