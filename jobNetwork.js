import * as THREE from 'three';
import { Kit, addMat, euro, lit, planche, text } from './world.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), H2 = Math.hypot, r2 = v => Math.round(v * 100) / 100, UP = new THREE.Vector3(0, 1, 0), Q = Math.PI / 2, D2 = [-1, 1], pl = n => n > 1 ? 's' : '', euros = v => euro(v).replace(',00', ''), nb = v => Math.round(v).toLocaleString('fr-FR'), al = L => L[Math.random() * L.length | 0], $ = i => document.getElementById(i);

const A = planche(512, 256), mats = () => addMat('ntA', lit({ map: A.tex, vertexColors: true, roughness: 0.6 }), 0.75);
const etq = (t, s, f, col = '#fff') => A.slot(t, 160, 62, (c, w, h) => { c.fillStyle = f; c.fillRect(0, 0, w, h); c.fillStyle = col; c.fillRect(0, h - 7, w, 7); text(c, t, w / 2, 20, 23, col, 800, w - 12); text(c, s, w / 2, 42, 14, col, 700, w - 12); });
const face = (k, w, h, y, d, s) => { for (const e of D2) k.panel('ntA', 0, y, e * (d / 2 + 0.002), w, h, e > 0 ? 0 : Math.PI, s); };
const malle = (c, coin, s) => k => { const W = 0.58, H = 0.36, D = 0.4; k.box('gloss', 0, 0.01, 0, W, H - 0.1, D, c, { b: 0.02 }); k.box('gloss', 0, H - 0.085, 0, W + 0.008, 0.085, D + 0.008, coin, { b: 0.02 }); for (const a of D2) { for (const b of D2) { k.box('gloss', a * (W / 2 - 0.03), 0, b * (D / 2 - 0.03), 0.072, 0.05, 0.072, coin, { b: 0.014 }); k.box('steel', a * 0.17, H - 0.13, b * (D / 2 + 0.008), 0.05, 0.075, 0.012, '#d5dadb', { b: 0.004 }); } k.box('gloss', a * (W / 2 + 0.008), 0.17, 0, 0.018, 0.035, 0.16, '#23282a', { b: 0.006 }); } face(k, 0.3, 0.116, 0.07, D, s); };
const carton = (W, H, D, c, s, sw) => k => { k.box('flat', 0, 0, 0, W, H, D, c, { b: 0.006 }); k.box('gloss', 0, H - 0.0006, 0, W, 0.0016, 0.062, '#d9b47c', { b: 0 }); for (const e of D2) { k.box('gloss', e * (W / 2), H - 0.1, 0, 0.0016, 0.1, 0.062, '#d9b47c', { b: 0 }); k.box('flat', e * (W / 2 + 0.0002), H * 0.52, 0, 0.0014, 0.03, 0.09, '#6a4722', { b: 0 }); } face(k, sw, sw * 0.387, H * 0.3, D, s); };
const sac = (k, y, c, s, r = 0) => k.at(0, y, 0, r, () => { k.box('plaster', 0, 0, 0, 0.6, 0.115, 0.4, c, { b: 0.05 }); for (const e of D2) k.box('plaster', e * 0.3, 0.04, 0, 0.03, 0.03, 0.36, '#d8cbb0', { b: 0.01 }); k.at(0, 0.1162, 0, 0, () => k.quad('ntA', [[-0.17, 0, 0.066], [0.17, 0, 0.066], [0.17, 0, -0.066], [-0.17, 0, -0.066]], '#fff', { slot: s })); });
const FRET = {
  netMed: ['caisse de pharmacie', malle('#eef3f2', '#1f8f86', etq('PHARMACIE', 'Hôpital, garder au frais', '#1f8f86'))],
  netVet: ['sac de croquettes', k => { const s = etq('CROQUETTES', 'Clinique vétérinaire', '#4f7f63'); k.box('plaster', 0, 0, 0, 0.56, 0.18, 0.36, '#e9dfc4', { b: 0.07 }); for (const e of D2) { k.box('plaster', e * 0.285, 0.07, 0, 0.05, 0.03, 0.32, '#4f7f63', { b: 0.01 }); } k.at(0, 0.1812, 0, 0, () => k.quad('ntA', [[-0.19, 0, 0.0735], [0.19, 0, 0.0735], [0.19, 0, -0.0735], [-0.19, 0, -0.0735]], '#fff', { slot: s })); }],
  netFeu: ['malle de secours', malle('#b8281c', '#22262a', etq('SECOURS', 'Caserne de pompiers', '#22262a', '#ffcf3a'))],
  netEnd: ['lot de sacs d’enduit', k => { const s = etq('ENDUIT', 'Façade, 25 kg', '#a3591c'); for (let i = 0; i < 3; i++) sac(k, i * 0.112, i % 2 ? '#d3c6ab' : '#dfd3ba', s, (i - 1) * 0.03); }],
  netBoi: ['fagot de bois', k => { for (let i = 0; i < 9; i++) k.box('wood', 0, 0.01 + (i / 3 | 0) * 0.082, (i % 3 - 1) * 0.1, 1.38, 0.076, 0.094, ['#c49a63', '#b98d55', '#cfa873'][i * 2 % 3], { b: 0.006 }); for (const e of D2) { k.box('flat', e * 0.46, 0, 0, 0.03, 0.262, 0.312, '#2f68ad', { b: 0 }); } }],
  netBri: ['pack de briques', k => { k.box('flat', 0, 0, 0, 0.56, 0.03, 0.42, '#8b7a63', { b: 0.004 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = (i % 3 - 1) * 0.186 + 0, z = (i / 3 | 0) * 0.208 - 0.104; k.box('flat', x, 0.032 + j * 0.082, z, 0.178, 0.076, 0.198, ['#a9543a', '#b8634a', '#9c4a33', '#b05a3e'][(i * 3 + j) % 4], { b: 0.006 }); } for (const e of D2) k.box('gloss', e * 0.14, 0, 0, 0.018, 0.366, 0.43, '#23282a', { b: 0 }); }],
  netCar: ['carton de dépôt', carton(0.5, 0.36, 0.4, '#c08d55', etq('DÉPÔT', 'Objets d’occasion', '#7a5a2c'), 0.24)],
  netTec: ['carton high-tech', carton(0.44, 0.34, 0.38, '#d9dee3', etq('HIGH-TECH', 'Fragile, Sablerive Tech', '#2f7bf0'), 0.26)],
  netKit: ['meuble en kit', carton(1.12, 0.17, 0.52, '#c9975c', etq('MEUBLE EN KIT', 'Livraison à domicile', '#2f5a55'), 0.34)]
};
const SITES = {
  entrepot: ['Grand Entrepôt', 'entrepot'], hopital: ['Hôpital, réception arrière', 'hopital'], veterinaire: ['Clinique vétérinaire', 'veterinaire', 20], caserne: ['Caserne de pompiers', 'caserne', 22], materiaux: ['Matériaux & Construction', 'materiaux', 20], seconde: ['Seconde Main', 'seconde', 15], tech: ['Sablerive Tech', 'tech', 20], pawn: ['Pawn Shop', 'pawn', 15], hyper: ['Hypermarché', 'hyper', 30],
  semi: ['Fab 01, quais', 'semi'], recyclage: ['Usine de recyclage', 'recyclage'], epuration: ['Station d’épuration', 'epuration'], decharge: ['Décharge', 'decharge'], incineration: ['Incinération', 'incineration']
};
const FAMILLES = ['Livraisons', 'Déchets et énergie', 'Urgences'];
const TYPES = {
  med: { f: 0, n: 'Médicaments et pharmacie', a: ['hopital'], k: ['netMed'], q: 6, b: 48, u: 8, r: 'hop', v: 'Fourgon pharmacie ou utilitaire' },
  vet: { f: 0, n: 'Croquettes et consommables', a: ['veterinaire'], k: ['netVet'], q: 6, b: 40, u: 7, r: 'vet', v: 'Utilitaire ou 4x4' },
  feu: { f: 0, n: 'Équipement de secours', a: ['caserne'], k: ['netFeu'], q: 4, b: 46, u: 11, r: 'cas', v: 'Utilitaire ou pickup' },
  mat: { f: 0, n: 'Enduits, bois et briques', a: ['materiaux'], k: ['netEnd', 'netBoi', 'netBri'], q: 6, b: 30, u: 8, r: 'mat', v: 'Pickup ou utilitaire' },
  div: { f: 0, n: 'Cartons et colis divers', a: ['seconde', 'pawn'], k: ['netCar'], q: 5, b: 28, u: 6, r: 'occ', v: 'Utilitaire ou pickup' },
  tec: { f: 0, n: 'Cartons high-tech', a: ['tech'], k: ['netTec'], q: 5, b: 36, u: 9, r: 'tec', v: 'Utilitaire ou 4x4' },
  dom: { f: 0, n: 'Meubles en kit à domicile', a: null, k: ['netKit'], q: 3, b: 34, u: 10, v: 'Utilitaire ou pickup' },
  puc: { f: 0, n: 'Palettes de puces', de: 'semi', a: ['entrepot', 'hyper'], q: 2, b: 40, u: 15, v: 'Utilitaire ou pickup' },
  bal: { f: 1, n: 'Balles recyclées', de: 'recyclage', q: 3, b: 24, u: 8, v: 'Utilitaire ou pickup' },
  bou: { f: 1, n: 'Boues déshydratées', de: 'epuration', a: ['incineration', 'decharge'], b: 55, v: 'Camion CP1 à CP8' },
  tou: { f: 1, n: 'Tournée de collecte', b: 25, v: 'Camion CP1 à CP8' },
  urg: { f: 2, n: 'Accident, pompiers et SAMU', b: 90, v: 'Camion de pompiers, puis ambulance ou hélicoptère' },
  ani: { f: 2, n: 'Animal blessé', b: 30, v: 'Véhicule vétérinaire V1 à V4' }
};
const VIDAGE = [['dech', 'Décharge'], ['rec', 'Recyclage'], ['inc', 'Incinération']], RES = { hop: 55, vet: 40, cas: 65, mat: 35, occ: 50, tec: 70 }, NOMR = { hop: 'hôpital', vet: 'clinique', cas: 'caserne', mat: 'magasin', occ: 'boutique', tec: 'boutique Tech' }, BALLE = { c: ['balC', 'carton'], p: ['balP', 'plastique'], m: ['balM', 'métal'] };

class Reseau {
  constructor(game) {
    const g = this.game = game, S = this.S = g.eco.s.net ||= {}; mats(); for (const k of ['l', 'tr', 'ti', 'td', 'u', 'g']) S[k] = Number.isFinite(S[k]) ? Math.max(0, S[k]) : 0; S.v = VIDAGE.some(e => e[0] === S.v) ? S.v : 'dech'; S.r = { ...RES, ...S.r }; S.o ||= {}; S.e ||= {}; S.c ||= null; this.J = []; this.mod = {}; this.lx = {}; this.t = this.ts = 0; this.fam = 0; this.ouvert = false; this.oc = 0; this.mn = null; this.brancher();
  }
  reprendre() { const c = this.S.c; if (c && (!TYPES[c.t] || c.a && !this.site1(c.a) || c.de && !this.site1(c.de))) this.S.c = null; if (!this.S.c || !TYPES[this.S.c.t].k) for (const o of this.caisses()) this.game.cargo.remove(o); }

  objet(k) { const F = Object.hasOwn(FRET, k) && FRET[k]; if (!F) return null; const m = this.mod[k] ||= (() => { const K = new Kit(); F[1](K); return K.group(); })(); return this.game.cargo.make(F[0], m.clone(), { k, pad: 0.03, tient: 0.46, lourd: /End|Boi|Bri|Kit/.test(k) ? 1 : 0 }); }
  caisses() { return (this.game.cargo?.items || []).filter(o => /^net[A-Z]/.test(o.k || '')); }

  ligne(f) { return this.game.gps?.L.find(L => L.but && f(L.l)) || this.game.gps?.L.find(f) || null; }
  site1(id) { return Object.hasOwn(SITES, id || '') || /^h:/.test(id || '') && !!this.game.immo.id[id.slice(2)]; }
  lieu(id) {
    if (this.lx[id]) return this.lx[id]; const g = this.game, pose = (n, p, r) => p ? this.lx[id] = { id, n, x: p[0], z: p[1], r } : null; if (!g.gps) return null;
    if (id.startsWith('h:')) { const b = g.immo.id[id.slice(2)], bat = b?.bat || b?.b?.id, L = b && this.ligne(l => bat ? l.id === bat && /^(residence|maisonR)$/.test(l.type) : l.id === b.id); return pose(b ? bat && b.b?.k !== 'maison' ? `${b.nom}, ${b.lieu}` : b.nom : '', L?.but || (b?.b ? [b.b.Z.x, b.b.Z.z] : null), 20); }
    const [n, t, r] = SITES[id]; if (id === 'entrepot') { const P = g.rec?.lieu('entrepot'); if (P) return pose(n, [P.x, P.z], P.r); } if (id === 'hopital' && g.hop) return pose(n, g.hop.W(-26, -52), 22); if (id === 'semi' && g.fab) { const e = g.ctxs.find(c => c.fab).zone; return pose(n, [e.x - 26, e.z - 15], 24); } if (id === 'recyclage' && g.rec) return pose(n, g.rec.W(0, 22), 30); if (id === 'epuration' && g.epu) return pose(n, g.epu.W(-43.3, 38), 13); if (id === 'incineration' && g.inc) return pose(n, g.inc.quai, 9); return pose(n, this.ligne(l => l.type === t)?.but, r || 18);
  }
  la(v, id) { const P = this.lieu(id); return !!P && (H2(v.x - P.x, v.z - P.z) < P.r || id === 'entrepot' && this.game.rec?.arrivee(v) === 'entrepot'); }
  get site() { return this.game[this.S.v] || this.game.dech; }
  get nomSite() { return VIDAGE.find(e => e[0] === this.S.v)[1]; }
  get motSite() { const T = this.game.om?.tournee, t = T?.tri ?? 0.82, p = Math.round(this.part(this.S.v, t) * 100); return this.S.v === 'dech' ? 'Tarif standard' : this.S.v === 'rec' ? p ? `Prime de tri +${p} %, remplit les trémies` : 'Peu triable : sans prime' : `Destruction +${p} %, produit des MWh`; }
  part(d, tri) { return d === 'inc' ? 0.4 : d === 'rec' && tri >= 0.5 ? r2(tri * 0.65) : 0; }
  taux(D, v) { const g = this.game; return this.part(D === g.inc ? 'inc' : D === g.rec ? 'rec' : 'dech', v.tr ?? 0.82); }
  changer(d) { const i = VIDAGE.findIndex(e => e[0] === this.S.v); this.S.v = d || VIDAGE[(i + 1) % 3][0]; if (this.game.gps) this.game.gps.ct = 0; this.game.eco.emit(); this.peindre(); }

  besoin(t) { const r = TYPES[t].r; return r ? 1 + (100 - this.S.r[r]) * 0.004 : 1; }
  chemin(a, b) { const P = this.lieu(a), q = this.lieu(b); return P && q ? H2(P.x - q.x, P.z - q.z) : 0; }
  foyers() { const I = this.game.immo, M = I.miens().filter(b => b.genre !== 'terrain'); return M.length ? M : I.logs.filter(b => b.b?.k === 'maison'); }
  offre(t) {
    const g = this.game, T = TYPES[t], S = this.S; let o = S.o[t]; if (t === 'dom' && o && g.immo.miens().some(b => b.genre !== 'terrain') && !g.immo.acces(o.a.slice(2))) o = null; if (o && (t === 'urg' || t === 'ani' ? Number.isFinite(o.x) : t === 'tou' || this.site1(o.a))) return o;
    if (t === 'dom') o = { a: 'h:' + al(this.foyers()).id, n: 2 + (Math.random() * 2 | 0) }; else if (t === 'tou') o = { i: al(g.cfg.proprete.tournees).id }; else if (t === 'bal') { const q = al(['c', 'p', 'm']); o = { q, n: T.q, a: q === 'c' ? al(['entrepot', 'materiaux']) : al(['semi', 'entrepot', 'materiaux']) }; } else if (T.f === 2) o = t === 'urg' ? this.accident() : this.animal(); else o = { a: al(T.a), n: T.q ? Math.max(1, T.q - (Math.random() * 3 | 0)) : 0 }; return S.o[t] = o;
  }
  dispo(t) {
    const g = this.game, o = this.offre(t); if (t === 'puc') return g.fab?.stock('semP').length ? '' : 'Aucune palette prête à la Fab 01 : lancez la production.'; if (t === 'bal') { let q = o.q; if (!g.rec?.stock(q).length) q = ['m', 'p', 'c'].find(k => g.rec?.stock(k).length); if (!q) return 'Aucune balle prête : lancez le tri à l’usine.'; o.q = q; if (q === 'c' && o.a === 'semi') o.a = 'materiaux'; return ''; } if (t === 'bou') return g.epu && g.epu.S.bo[0] + g.epu.S.bo[1] >= 60 ? '' : 'Bennes à boues vides pour le moment.'; if (t === 'tou') return g.om?.tournee ? `Tournée « ${g.om.tournee.nom} » déjà en cours.` : ''; if (T2(t)) { if (this.S.e[t] > g.immo.t) return 'Aucun appel en attente.'; if (t === 'urg' && (g.cas?.S.mi && !g.cas.S.mi.ok || g.hop?.S.mi)) return 'Terminez d’abord l’intervention en cours.'; if (t === 'ani' && g.veto?.S.mi) return 'Terminez d’abord l’intervention vétérinaire en cours.'; if (!o) return 'Aucun appel en attente.'; } return '';
  }
  nombre(t, o) { const g = this.game; return t === 'puc' ? clamp(g.fab.stock('semP').length, 1, o.n) : t === 'bal' ? clamp(g.rec.stock(o.q).length, 1, o.n) : o.n || 0; }
  valeur(t, a, q, n) { const g = this.game; return t === 'puc' ? Math.round(360 * n * (a === 'hyper' ? 1.55 : 1.4)) : t === 'bal' ? g.rec.gain(Array.from({ length: n }, () => ({ k: BALLE[q][0] })), a) : 0; }
  prime(t, o = this.offre(t)) {
    const T = TYPES[t], g = this.game; if (t === 'tou') return g.om.gain(g.cfg.proprete.tournees.find(e => e.id === o.i)) + T.b; if (t === 'urg') return 250 + T.b; if (t === 'ani') return 120 + T.b; const de = T.de || 'entrepot', n = this.nombre(t, o); return Math.round((T.b + (T.u || 0) * n + this.chemin(de, o.a) * 0.06) * this.besoin(t)) + this.valeur(t, o.a, o.q, n);
  }
  accident() {
    const g = this.game, E = g.reseau.ext, R = E?.id.n10; if (!R || !g.cas) return null; const po = E.ponts.find(p => p.r === 'n10'), pont = po && Math.random() < 0.5; for (let i = 0; i < 24; i++) { const s = pont ? (po.s0 + po.s1) / 2 + (Math.random() - 0.5) * 24 : R.L * (0.1 + Math.random() * 0.8), e = D2[i % 2], p = R.at(s), x = p.x - p.dz * e * 6.4, z = p.z + p.dx * e * 6.4; if (g.cas.occupe(x, z, 2.4)) continue; for (const d of [9, -9, 12, -12]) { const X = x + p.dx * d, Z = z + p.dz * d; if (!g.cas.occupe(X, Z, 1.6)) return { x: r2(x), z: r2(z), px: r2(X), pz: r2(Z), n: pont ? 'Pont de la Rivière' : 'Nationale 10' }; } } return null;
  }
  animal() {
    const g = this.game, G = g.gps, V = g.veto; if (!V || !G) return null; const o = al(['parc', 'eau', 'eau', 'desert']), b = g.reseau.ext?.id; if (o === 'parc') { const L = this.ligne(l => l.type === 'parc'); if (L) { const p = V.autour(L.but[0], L.but[1], 1.2, 5); return { x: r2(p[0]), z: r2(p[1]), n: 'Parc municipal' }; } }
    for (let i = 0; i < 90; i++) { let x, z; if (o === 'eau' && b?.['rive-s']) { const R = b[al(['rive-s', 'rive-n'])] || b['rive-s'], p = R.at(R.L * (0.08 + Math.random() * 0.84)), e = al(D2) * (12 + Math.random() * 20); x = p.x - p.dz * e; z = p.z + p.dx * e; } else { x = 180 + Math.random() * 1000; z = -230 + Math.random() * 460; } const p = G.proj(x, z); if (!p || p.d < 11 || p.d > 34 || V.occupe(x, z, 2)) continue; const h = g.height(x, z); if (g.reseau.k !== 'sable' || h > 0.9 || h < -0.1) continue; if (o === 'eau' && i < 70 && ![0, 1, 2, 3, 4, 5, 6, 7].some(k => g.height(x + Math.cos(k * 0.785) * 20, z + Math.sin(k * 0.785) * 20) < -1.5)) continue; return { x: r2(x), z: r2(z), n: o === 'eau' && i < 70 ? 'Bord de la rivière' : 'Zone tampon désertique' }; } return null;
  }

  accepter(t) {
    const g = this.game, S = this.S, T = TYPES[t], non = S.c ? 'Terminez ou annulez d’abord le contrat en cours.' : this.dispo(t); if (non) { g.audio.beep(false); return this.dire(non, 1); } const o = this.offre(t), c = { t, et: 1, l: 0, p: 0, n: 0 };
    if (t === 'tou') { c.i = o.i; c.p = T.b; S.c = c; g.om.lancer(o.i); } else if (t === 'urg') { Object.assign(c, { x: o.x, z: o.z, px: o.px, pz: o.pz, nom: o.n, p: T.b, c0: g.cas.S.n }); S.c = c; g.cas.accepter('accident', { x: o.x, z: o.z, n: o.n }); } else if (t === 'ani') { Object.assign(c, { x: o.x, z: o.z, nom: o.n, p: T.b, c0: g.veto.S.n }); S.c = c; g.veto.accepter('blesse', { x: o.x, z: o.z, n: o.n }); }
    else { const n = this.nombre(t, o); Object.assign(c, { de: T.de || 'entrepot', a: o.a, n, p: this.prime(t, o) - this.valeur(t, o.a, o.q, n) }); if (o.q) c.q = o.q; if (t === 'bou') { c.kg = 0; c.n = 1; } S.c = c; } delete S.o[t]; g.audio.beep(); const d = this.texte(); g.toast(`Contrat accepté : ${d.titre}. ${d.etape}`); g.ph?.sms('Réseau Inter-Métiers', `Contrat ${d.titre}, prime ${euros(d.p)}. ${d.etape}`, 1); this.dire('Contrat accepté. Le GPS est réglé.'); this.fait(); return true;
  }
  annuler() { const g = this.game, S = this.S, c = S.c; if (!c || this.oc) return; S.c = null; for (const o of this.caisses()) g.cargo.remove(o); g.cargo.count(); g.cargo.sync(); if (c.t === 'tou' && g.om?.tournee?.id === c.i) g.om.abandonner(); if (c.t === 'urg') { if (g.cas?.S.mi && !g.cas.S.mi.ok) g.cas.annuler(); if (c.et === 2) g.hop?.annuler(); S.e.urg = g.immo.t + 90; } if (c.t === 'ani') { g.veto?.annuler(); S.e.ani = g.immo.t + 90; } g.audio.beep(false); g.toast('Contrat annulé.'); this.dire('Contrat annulé.'); this.fait(); }
  fait() { const g = this.game; if (g.gps) g.gps.ct = 0; g.shadowDirty = true; g.eco.emit(); this.peindre(); }

  fret(c = this.S.c) { return !!c && (!!TYPES[c.t].k || c.t === 'puc' || c.t === 'bal'); }
  mien(c, o) { return TYPES[c.t].k ? /^net[A-Z]/.test(o.k || '') : c.t === 'puc' ? o.k === 'semP' : o.k === BALLE[c.q][0]; }
  bord(c, v) { return this.game.cargo.items.filter(o => o.st === 'on' && (v ? o.car === v : o.car) && !o.busy && this.mien(c, o)); }
  apte(v) { return !!v && !v.engin && !v.chariot && !v.expo && !v.benne && !v.helico && !v.cuve && !v.ech && !v.godet && (v.tank?.v ?? 1) > 0 && !!this.plateau(v); }
  plateau(v) { return v.S?.find(s => s.top && /^(benne|soute|coffre)$/.test(s.n) && (!s.on || s.on())); }
  sol(c) { return TYPES[c.t].k ? this.caisses().filter(o => !o.car || o.st === 'hand') : []; }
  reste(c, v) { return Math.max(0, c.n - c.l - (TYPES[c.t].k ? this.caisses().length : this.bord(c).length)); }
  proche(id) { let b = null, m = 1e9; const P = this.lieu(id); if (!P) return null; for (const v of this.game.fleet) { if (!this.apte(v) || v.seat && this.game.veh !== v || Math.abs(v.u || 0) > 0.8 || !this.la(v, id)) continue; const q = this.game.veh || this.game.player.pos, d = H2(v.x - (q.x ?? 0), v.z - (q.z ?? 0)) - this.bord(this.S.c, v).length * 30; if (d < m) { m = d; b = v; } } return b; }
  bennes(c) { const v = this.game.epu?.camion(); return v && Math.abs(v.u || 0) < 0.8 ? v : null; }
  peut() {
    const g = this.game, c = this.S.c; if (!c || this.oc) return {}; if (c.t === 'bou') { const v = c.et === 1 && this.bennes(c), b = g.veh?.benne ? g.veh : g.om?.L.find(t => t.id === c.v), s = c.et === 2 && b && b.b > 0.5 && !b.occ && Math.abs(b.u || 0) < 0.8 && g.om.site(b); return { ch: v || null, li: s && s[0] === g[c.a === 'decharge' ? 'dech' : 'inc'] ? b : null }; }
    if (!this.fret(c)) return {}; const a = this.proche(c.de), b = this.proche(c.a), R = this.reste(c); return { ch: a && R > 0 ? a : null, li: b && this.bord(c, b).length ? b : null, n: R };
  }
  geste(v, pied) { if (!v && !pied || v && (Math.abs(v.u || 0) > 0.8 || v.vole || v.tank && v.tank.v <= 0)) return null; const c = this.S.c, P = this.peut(), u = pied ? 14 : 0, ok = t => t && (pied ? H2(t.x - this.game.player.pos.x, t.z - this.game.player.pos.z) < u : t === v); if (ok(P.li)) return ['Livrer / Décharger', () => this.livrer(P.li)]; if (ok(P.ch)) return [c.t === 'bou' ? 'Charger cargaison' : `Charger cargaison (${P.n})`, () => this.charger(P.ch)]; return null; }
  plein(v) { const c = this.S.c; return !!v && this.fret(c) && (v.tank?.v ?? 1) > 0 && this.bord(c, v).length > 0; }
  volant(v) { return v && this.S.c ? this.geste(v) : null; }
  pied() { const g = this.game; if (!this.S.c || g.veh || g.hand.busy() || g.cargo.held || !(this.ap = this.geste(null, 1))) return null; return this.acte ||= { label: () => this.ap?.[0] || '', use: () => this.ap?.[1]() }; }

  place(v, o) {
    const C = this.game.cargo, s = this.plateau(v), W = {}, L = v.S, IT = C.others(o, v), q = new THREE.Quaternion(), p = new THREE.Vector3(), h = o.h, haut = s.n === 'soute' ? s.y1 + 1.62 : s.n === 'benne' ? s.y1 + 1.15 : s.y1 + 0.62, B = IT.map(a => { const e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(n => C.ext(a, a.q, n)); return { x0: a.p.x - e[0], x1: a.p.x + e[0], y0: a.p.y - e[1], y1: a.p.y + e[1], z0: a.p.z - e[2], z1: a.p.z + e[2] }; }), N = [s.y1, ...new Set(B.map(b => r2(b.y1 * 1)))].sort((a, b) => a - b);
    for (const y0 of N) for (const r of [0, 1]) { const X = r ? h.z : h.x, Z = r ? h.x : h.z, y = y0 + h.y + 0.006; if (y + h.y > haut) continue; q.setFromAxisAngle(UP, r * Q); const co = s.n === 'coffre', x1 = s.x1 - X - 0.03, x0 = s.x0 + X + (co ? 0.3 : 0.02), zm = Math.min(0.93, (s.z1 - s.z0) / 2) - Z - (co ? 0.06 : 0.02); if (x1 < x0 || zm < 0) continue; for (let x = x1; x >= x0 - 1e-6; x -= 0.06) for (let i = 0; i <= Math.ceil(zm / 0.06) * 2; i++) { const z = -zm + Math.min(i * 0.06, zm * 2); if (B.some(b => x + X > b.x0 - 0.004 && x - X < b.x1 + 0.004 && z + Z > b.z0 - 0.004 && z - Z < b.z1 + 0.004 && y + h.y > b.y0 && y - h.y < b.y1 - 0.02)) continue; if (y0 > s.y1 + 0.01 && ![[1, 1], [1, -1], [-1, 1], [-1, -1]].every(([a, b]) => { const u = x + a * (X - 0.05), w = z + b * (Z - 0.05); return B.some(e => Math.abs(e.y1 - y0) < 0.03 && u > e.x0 && u < e.x1 && w > e.z0 && w < e.z1); })) continue; p.set(x, y, z); if (C.pen(o, p, q, L, [], W) <= 0.014) return { p: p.clone(), q: q.clone() }; } } return null;
  }
  poser(v, o) { const e = this.place(v, o); if (!e) return false; const C = this.game.cargo; if (o.st === 'on') C.unrest(o); C.set(o, v, e.p, e.q); return true; }
  charger(v) {
    const g = this.game, c = this.S.c, T = TYPES[c?.t]; if (!c || this.oc || !v) return; if (c.t === 'bou') return this.boues(v); this.oc = 1; v.vx = v.vz = 0; const po = v.util && v.arriere; if (po) v.arriere(1); g.audio.car(1); g.toast('Chargement de la cargaison…'); let n = this.reste(c), i = c.l + this.caisses().length, t = po ? -0.9 : -0.3, mis = 0; const fin = plein => { this.oc = 0; if (this.S.c !== c) return; if (po) v.arriere(0); g.cargo.count(v); g.cargo.sync(); const b = this.bord(c, v).length; if (b) c.et = 2; c.v = v.id; g.audio.beep(!!mis); g.toast(!b ? 'Ce véhicule est trop petit ou déjà plein : prenez un utilitaire ou un pickup.' : `${b} ${b > 1 ? 'colis chargés' : 'colis chargé'}${plein && n ? `, ${n} en attente pour un second voyage` : ''}. Direction : ${this.lieu(c.a).n}.`); this.fait(); };
    this.J.push(dt => { if (this.S.c !== c) { this.oc = 0; return false; } if (H2(v.vx, v.vz) > 0.6) { fin(1); return false; } t += dt; if (t < 0.34) return true; t = 0; if (n <= 0) { fin(0); return false; } const o = T.k ? this.objet(T.k[i % T.k.length]) : (c.t === 'puc' ? g.fab.stock('semP') : g.rec.stock(c.q))[0]; if (!o) { n = 0; return true; } if (!this.poser(v, o)) { if (T.k) g.cargo.remove(o); fin(1); return false; } i++; n--; mis++; g.audio.thud(0.6); g.shadowDirty = true; return true; });
  }
  boues(v) { const g = this.game, c = this.S.c, B = g.epu.S.bo; let m = 0; for (let i = 0; i < 2; i++) { const q = Math.min(B[i], Math.max(0, (99.5 - v.b) * 80)); B[i] = r2(B[i] - q); g.om.plus(v, q / 80, 0); m += q; } if (m < 1) { g.audio.beep(false); return g.toast(`Benne de ${v.id} pleine : videz-la d’abord.`); } v.trm = 0; v.save(); c.kg = r2(m); c.et = 2; c.v = v.id; g.audio.shutter(1.8); g.audio.thud(0.8); g.epu.poseTas(); g.epu.fait(); g.toast(`${nb(m)} kg de boues dans le ${v.id}. Direction : ${this.lieu(c.a).n}.`); this.fait(); }
  livrer(v) {
    const g = this.game, c = this.S.c; if (!c || this.oc || !v) return; if (c.t === 'bou') return g.om.vider(v); const L = this.bord(c, v); if (!L.length) return; this.oc = 1; v.vx = v.vz = 0; const po = v.util && v.arriere; if (po) v.arriere(1); g.audio.car(1); g.toast('Déchargement en cours…'); let t = po ? -0.9 : -0.3; const n = Math.min(L.length, c.n - c.l);
    this.J.push(dt => { t += dt; if (t < 0.5) return true; this.oc = 0; if (this.S.c !== c) return false; const R = L.filter(o => g.cargo.items.includes(o) && o.car === v).slice(0, n), k = R.length; if (!k) return false; let val = 0; if (c.t === 'bal') { val = this.valeur('bal', c.a, c.q, k); if (c.a === 'semi') g.fab?.recevoir(R.map(() => c.q)); g.rec.S.v += k; g.rec.S.g = r2(g.rec.S.g + val); g.rec.sale = 1; this.S.tr = r2(this.S.tr + k * 0.8); } else if (c.t === 'puc') { val = this.valeur('puc', c.a, 0, k); g.fab.S.v += k; g.fab.S.g = r2(g.fab.S.g + val); g.fab.sale = 1; } for (const o of R) g.cargo.remove(o); g.cargo.count(v); g.cargo.sync(); if (po) v.arriere(0); g.audio.thud(0.8); const r = TYPES[c.t].r; if (r) this.S.r[r] = Math.min(100, this.S.r[r] + k * 8); const a0 = c.l; c.l += k; const p = Math.round(c.p * c.l / c.n) - Math.round(c.p * a0 / c.n) + val; if (c.l >= c.n) this.fin(p, `Livraison complète, ${this.lieu(c.a).n}`); else { c.et = 1; this.payer(p, 'Livraison inter-métiers'); g.toast(`${c.l} sur ${c.n} livrés : +${euros(p)}. Retournez chercher la suite.`); this.fait(); } return false; });
  }
  payer(p, l) { this.S.g = r2(this.S.g + p); if (p) this.game.eco.move(p, l); }
  fin(p, t) { const g = this.game, c = this.S.c, f = TYPES[c.t].f; this.S.c = null; if (f === 2) this.S.u++; else if (c.t !== 'tou') { this.S.l++; g.eco.s.done++; } this.payer(p, 'Prime du réseau'); g.audio.beep(); g.toast(`${t} : +${euros(p)}. Contrat terminé.`); g.ph?.sms('Réseau Inter-Métiers', `${t}. ${euros(p)} versés sur votre compte.`, 1); g.tech?.stocker(); this.fait(); }
  vide(v, q, D, fini) {
    const g = this.game, S = this.S, c = S.c, k = D === g.rec ? 'tr' : D === g.inc ? 'ti' : 'td'; S[k] = r2(S[k] + q * 0.08); if (c?.t === 'tou' && fini) return this.fin(c.p, 'Tournée terminée et benne vidée');
    if (c?.t === 'bou' && c.et === 2 && c.v === v.id) { if (D === g[c.a === 'decharge' ? 'dech' : 'inc']) this.fin(c.p, `${nb(c.kg)} kg de boues ${c.a === 'decharge' ? 'enfouis à la décharge' : 'brûlés avec les déchets'}`); else { S.c = null; g.toast('Boues vidées sur un autre site : le contrat est clos sans prime du réseau.'); this.fait(); } } else this.fait();
  }

  suivre() {
    const g = this.game, S = this.S, c = S.c; if (!c) return; if (c.t === 'tou') { if (!g.om?.tournee || g.om.tournee.id !== c.i) { S.c = null; this.fait(); } return; } if (c.t === 'ani') { if (g.veto.S.n > c.c0) { S.e.ani = g.immo.t + 240 + Math.random() * 240; this.fin(c.p, 'Animal confié à la clinique, prime du réseau'); } else if (!g.veto.S.mi) { S.c = null; S.e.ani = g.immo.t + 90; this.fait(); } return; }
    if (c.t === 'urg') { if (c.et === 1) { if (g.cas.S.n > c.c0) { if (g.hop.S.mi) return; c.et = 2; c.h0 = g.hop.S.n; g.hop.accepter({ x: c.px, z: c.pz, n: c.nom, k: 'Accident de la route' }); g.toast('Zone sécurisée. Au SAMU : évacuez le blessé en ambulance ou en hélicoptère.'); this.fait(); } else if (!g.cas.S.mi) { S.c = null; S.e.urg = g.immo.t + 90; this.fait(); } } else if (g.hop.S.n > c.h0) { S.e.urg = g.immo.t + 300 + Math.random() * 300; this.fin(c.p, 'Intervention conjointe réussie, prime du réseau'); } else if (!g.hop.S.mi) { S.c = null; S.e.urg = g.immo.t + 90; this.fait(); } return; }
    if (this.fret(c) && !this.oc) { const b = this.bord(c).length, e = b && (b >= c.n - c.l || c.et === 2) ? 2 : 1; if (e !== c.et) { c.et = e; this.fait(); } }
  }
  texte(c = this.S.c) {
    const g = this.game; if (!c) return null; const T = TYPES[c.t], L = id => this.lieu(id)?.n || ''; if (c.t === 'tou') { const t = g.cfg.proprete.tournees.find(e => e.id === c.i); return { titre: t?.nom || T.n, v: T.v, p: this.prime('tou', c), etape: g.om?.restants ? `${g.om.restants} point${pl(g.om.restants)} à collecter, puis vidage : ${this.nomSite}.` : `Vider la benne : ${this.nomSite}.` }; }
    if (c.t === 'urg') return { titre: `${c.nom} → Hôpital`, v: c.et === 1 ? 'Camion de pompiers' : 'Ambulance, SAMU ou hélicoptère', p: 250 + c.p, etape: c.et === 1 ? 'Étape 1 : éteindre le feu et sécuriser la route.' : 'Étape 2 : évacuer le blessé aux urgences.' }; if (c.t === 'ani') return { titre: `${c.nom} → Clinique`, v: T.v, p: 120 + c.p, etape: g.veto?.S.mi?.et === 2 ? 'Ramener l’animal à la clinique.' : 'Rejoindre l’animal blessé.' };
    const v = this.valeur(c.t, c.a, c.q, c.n), b = c.t === 'bou' ? 0 : this.bord(c).length; return { titre: `${L(c.de)} → ${L(c.a)}`, v: T.v, p: c.p + v, etape: c.t === 'bou' ? c.et === 1 ? 'Retrait : reculez un camion CP devant les bennes à boues.' : `${nb(c.kg)} kg à bord du ${c.v}, à vider : ${L(c.a)}.` : c.et === 1 ? `Retrait : ${L(c.de)}, ${c.n - c.l} à charger.` : `Destination : ${L(c.a)}, ${b} à bord.` };
  }

  vers(G, q, t, s, n, x, z) { const d = H2(q.x - x, q.z - z); if (d < 34) return { t, s, n, p: [[q.x, q.z], [x, z]], d }; const k = x + ',' + z; if (this.jk !== k) { this.jk = k; this.jv = G.proj(x, z); } return { t, s, n, ...G.vers(q, this.jv, [x, z]) }; }
  cible(G, q) {
    const g = this.game, c = this.S.c, v = g.veh; this.pt = null; if (!c) return null; if (v && (v.medic && g.hop?.S.mi && c.t !== 'urg' || v.feu && g.cas?.S.mi && !g.cas.S.mi.ok && c.t !== 'urg' || v.vet && g.veto?.S.mi && c.t !== 'ani' || v.benne && g.om?.actif && c.t !== 'tou' && c.t !== 'bou')) return null;
    if (c.t === 'tou') return g.om?.cible(G, q) || null; if (c.t === 'urg' || c.t === 'ani') { const K = c.t === 'ani' ? [g.veto, 'vet', 'Véhicule vétérinaire', g.veto?.L] : c.et === 1 ? [g.cas, 'feu', 'Camion de pompiers', g.cas?.L] : [g.hop, 'medic', 'Ambulance', g.hop && [...g.hop.amb.slice(0, 7), ...g.hop.smur, g.hop.heli]], m = K[0]?.S.mi; if (!m) return null; if (v?.[K[1]] || !v && H2(m.x - q.x, m.z - q.z) < 90) return K[0].cible(G, q); let b = null, e = 1e9; for (const t of K[3]) { if (c.et === 1 && c.t === 'urg' && !(t.cuve >= 900 && t.eau > 0 && !t.ech)) continue; const d = H2(t.x - q.x, t.z - q.z) + (t.tank?.v < 1 ? 5000 : 0); if (d < e) { e = d; b = t; } } return b ? this.marque(this.vers(G, q, b.name || K[2], `À prendre pour : ${c.nom}`, 1, b.x, b.z), b) : null; }
    const s = this.texte(c), L = this.sol(c)[0]; if (c.t !== 'bou' && L && L.st === 'on' && !this.bord(c).length && c.et === 1 && !this.reste(c)) return this.marque(this.vers(G, q, 'Colis tombé', 'À ramasser et remettre à bord', 1, L.p.x, L.p.z), L.p); const P = this.lieu(c.et === 1 ? c.de : c.a); return P ? this.marque(this.vers(G, q, P.n, `${c.et === 1 ? 'Retrait' : 'Livraison'}, +${euros(s.p)}`, Math.max(1, c.n - c.l), P.x, P.z), P) : null;
  }
  marque(e, P) { this.pt = [P.x, P.z]; return e; }
  reperes(f) { const P = this.S.c && this.pt, c = this.S.c; if (P) f(P[0], P[1], TYPES[c.t].f === 2 ? '#e8452f' : c.et === 1 ? '#ffb02e' : '#3fd48a', c.et === 1 ? '↑' : '↓', '#10202a', 1); }

  etats() { const g = this.game, c = g.cen, f = g.fab?.stock('semP').length || 0, b = g.rec?.stock().length || 0, p = g.logi?.stock?.filter(s => !s.pris).length || 0, d = (g.rec?.tremie || 0) + (g.inc?.S.f || 0) + (g.epu ? g.epu.S.bo[0] + g.epu.S.bo[1] : 0) + (g.om?.restants || 0) * 900; return { mw: r2(c?.P || 0), inc: r2(c?.bi || 0), q: r2(g.epu?.S.q || 0), pal: p + f + b, puces: f, balles: b, kg: Math.round(d) }; }
  maj(dt) {
    const g = this.game, S = this.S, t = g.immo.t; if (this.J.length) { const L = this.J; this.J = []; this.J = [...L.filter(f => f(dt)), ...this.J]; } if ((this.t -= dt) > 0) return; this.t = 0.4; this.mn ??= t; const d = clamp(t - this.mn, 0, 120); this.mn = t; for (const k in S.r) S.r[k] = Math.max(8, S.r[k] - d * 0.025); this.suivre();
    for (const k of ['urg', 'ani']) { if (S.e[k] === undefined) S.e[k] = t + (k === 'ani' ? 150 : 260); if (!S.o[k] && S.c?.t !== k && t >= S.e[k] && g.gps && g.on) { const o = this.offre(k); if (!o) { S.e[k] = t + 60; continue; } g.immo.note(k === 'urg' ? `Accident, ${o.n}. Pompiers et SAMU demandés : contrat à prendre sur un PC de métier.` : `Animal blessé, ${o.n}. Contrat vétérinaire à prendre sur un PC de métier.`); } } if (this.ouvert && ++this.ts % 3 === 0) this.entete(); const e = this.etats(); S.s = { mw: e.mw, q: e.q, pal: e.pal, kg: e.kg };
  }

  brancher() {
    const e = this.el = $('net'); if (!e) return; const clic = (i, f) => $(i)?.addEventListener('click', v => { v.stopPropagation(); f(v); }); clic('netb', () => this.ouvrir()); clic('net-x', () => this.fermer()); clic('net-ch', () => { const v = this.peut().ch; if (v) { this.charger(v); this.fermer(1); } }); clic('net-li', () => { const v = this.peut().li; if (v) { this.livrer(v); this.fermer(1); } }); clic('net-an', () => this.annuler());
    clic('net-f', v => { const b = v.target.closest('button'); if (b) { this.fam = +b.dataset.f; $('net-l').scrollTop = 0; this.dire(''); this.peindre(); } }); clic('net-v', v => { const b = v.target.closest('button'); if (b) { this.changer(b.dataset.v); this.dire(this.motSite); } }); clic('net-l', v => { const b = v.target.closest('button'); if (b && !b.disabled && performance.now() - this.tp > 350) { if (this.accepter(b.dataset.t)) $('net-c').parentNode.scrollTop = 0; } });
  }
  metierIci() { const p = this.game.player.pos, D = { hopital: 2, caserne: 2, veterinaire: 2, proprete: 1, decharge: 1, recyclage: 1, incineration: 1, epuration: 1, centrale: 1 }; let b = null, m = 1e9; for (const c of this.game.ctxs) { const d = H2(c.zone.x - p.x, c.zone.z - p.z); if (d < m) { m = d; b = c; } } return D[b?.lot.type] || 0; }
  ouvrir() { if (!this.el || !this.game.on) return; this.fam = this.S.c ? TYPES[this.S.c.t].f : this.metierIci(); this.ouvert = true; this.tp = performance.now(); this.game.ctl.reset(); this.game.lache?.(); this.el.classList.add('on'); this.dire(''); this.peindre(); $('net-x').focus({ preventScroll: true }); }
  fermer(tout) { this.ouvert = false; this.el?.classList.remove('on'); if (tout) this.game.focus(null); this.game.lab = null; }
  dire(t, mal) { const m = $('net-m'); if (!m) return; m.textContent = t; m.classList.toggle('mal', !!mal); }
  entete() {
    const g = this.game, e = this.etats(), c = g.cen, f = (i, a, b) => { $(i).firstElementChild.textContent = a; $(i).lastElementChild.textContent = b; }; f('net-mw', `${e.mw.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} MW`, e.inc > 0.05 ? `dont ${e.inc.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} du four` : c?.etat || 'Électricité'); f('net-q', `${nb(e.q)} %`, 'Eau traitée'); f('net-pa', nb(e.pal), `${e.puces} puces, ${e.balles} balle${pl(e.balles)}`); f('net-kg', `${(e.kg / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} t`, 'Déchets en attente');
    const C = this.S.c, P = this.peut(); $('net-c').classList.toggle('vide', !C); if (C) { const d = this.texte(); $('net-ct').textContent = d.titre; $('net-cp').textContent = '+' + euros(d.p); $('net-ce').textContent = d.etape; $('net-cv').textContent = 'Véhicule : ' + d.v; $('net-cb').classList.toggle('deux', !(this.fret(C) || C.t === 'bou')); $('net-ch').disabled = !P.ch; $('net-li').disabled = !P.li; $('net-an').disabled = !!this.oc; }
  }
  peindre() {
    if (!this.ouvert || !this.el) return; const S = this.S, g = this.game; this.entete(); [...$('net-f').children].forEach((b, i) => b.classList.toggle('on', i === this.fam)); $('net-v').classList.toggle('cache', this.fam !== 1); for (const b of $('net-v').children) { const d = b.dataset.v, p = this.part(d, g.om?.tournee?.tri ?? 0.82); b.classList.toggle('on', d === S.v); b.lastElementChild.textContent = d === 'dech' ? 'standard' : p ? `+${Math.round(p * 100)} %` : 'sans prime'; }
    const L = $('net-l'); L.textContent = ''; const el = (t, c, x, p) => { const n = document.createElement(t); if (c) n.className = c; n.textContent = x; p.append(n); return n; }; for (const t in TYPES) { const T = TYPES[t]; if (T.f !== this.fam || S.c?.t === t) continue; const non = this.dispo(t), o = this.offre(t), vide = T.f === 2 && (non && !o || S.e[t] > g.immo.t), a = el('article', non ? 'non' : '', '', L), d = el('div', '', '', a); let ti = T.n, s = '', p = 0; if (!vide) { const n = T.f === 2 || t === 'tou' || t === 'bou' || non ? 0 : this.nombre(t, o); p = non && (t === 'puc' || t === 'bal') ? 0 : this.prime(t, o); ti = t === 'tou' ? g.cfg.proprete.tournees.find(e => e.id === o.i).nom : t === 'urg' ? `${o.n} → Hôpital` : t === 'ani' ? `${o.n} → Clinique` : `${this.lieu(T.de || 'entrepot')?.n.split(',')[0]} → ${this.lieu(o.a)?.n.split(',')[0]}`; s = `${n ? n + ' × ' : ''}${T.n}${t === 'bal' && !non ? ` (${BALLE[o.q][1]})` : ''}${T.r ? `. Réserve ${NOMR[T.r]} : ${nb(S.r[T.r])} %` : ''}`; } el('b', '', ti, d); if (s) el('span', '', s, d); el('i', '', non && !S.c ? non : T.v, d); const q = el('div', 'px', '', a); el('strong', '', p ? '+' + euros(p) : '', q); const b = el('button', '', 'Accepter', q); b.dataset.t = t; b.disabled = !!non || !!S.c; b.setAttribute('aria-label', `Accepter contrat : ${ti}`); }
    $('net-k').textContent = `Livraisons ${S.l}. Recyclé ${S.tr.toLocaleString('fr-FR')} t, incinéré ${S.ti.toLocaleString('fr-FR')} t, décharge ${S.td.toLocaleString('fr-FR')} t. Interventions ${S.u}. Gagné ${euros(S.g)}.`;
  }
}
const T2 = t => TYPES[t].f === 2;

export { Reseau };
