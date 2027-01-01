export const SAVE_VERSION = 19, SAVE_KEY = 'sablerive_rp_save_v1';
const JEU = 'sablerive-rp', SECOURS = SAVE_KEY + '_secours', ANCIENNE = 'sablerive-1', J = 1440, MAX = 4e6;

const SECTIONS = {
  economie: { money: 'number', log: 'array', fuelDue: 'object', job: 'string', done: 'number', bonus: 'any' },
  personnage: { pos: 'object', tenue: 'object', tat: 'object' },
  vehicules: { truck: 'object', perso: 'object', camion: 'object', autos: 'array', salon: 'array', hy: 'object' },
  objets: { inv: 'object', objs: 'array', props: 'object' },
  lieux: { ent: 'object', bar: 'object', mo: 'object', liv: 'object', plan: 'number' },
  mobilier: { mb: 'object' },
  construction: { cons: 'object' },
  proprete: { om: 'object' },
  decharge: { dech: 'object' },
  recyclage: { rec: 'object' },
  incineration: { inc: 'object' },
  centrale: { cen: 'object' },
  epuration: { epu: 'object' },
  hopital: { hop: 'object' },
  caserne: { cas: 'object' },
  veterinaire: { vet: 'object' },
  pawn: { paw: 'object' },
  occasion: { occ: 'object' },
  residences: { res: 'object' },
  semiconducteurs: { fab: 'object' },
  reseau: { net: 'object' },
  tech: { tech: 'object' }
};
const DEFAUTS = {
  temps: () => ({ t: 480 }), economie: () => ({ money: 150, job: 'aucune', fuelDue: {}, log: [], done: 0 }), personnage: () => ({}),
  immobilier: () => ({ b: {}, fin: {}, notes: [], nl: 0 }), vehicules: () => ({}), objets: () => ({ inv: {} }), lieux: () => ({}), mobilier: () => ({ mb: { n: 0, l: [], p: [] } }), construction: () => ({ cons: { p: {}, m: [], t: {} } }), proprete: () => ({ om: { v: {}, n: 0, g: 0 } }), decharge: () => ({ dech: { t: 0, n: 0, g: 0, p: [] } }), recyclage: () => ({ rec: {} }), incineration: () => ({ inc: {} }), centrale: () => ({ cen: {} }), epuration: () => ({ epu: {} }), hopital: () => ({ hop: {} }), caserne: () => ({ cas: {} }), veterinaire: () => ({ vet: {} }), pawn: () => ({ paw: {} }), occasion: () => ({ occ: {} }), residences: () => ({ res: { l: {} } }), semiconducteurs: () => ({ fab: {} }), reseau: () => ({ net: {} }), tech: () => ({ tech: {} }), autres: () => ({})
};
const objet = v => !!v && typeof v === 'object' && !Array.isArray(v), deux = v => String(v).padStart(2, '0');
const type = (v, t) => t === 'any' ? v !== undefined : t === 'array' ? Array.isArray(v) : t === 'object' ? objet(v) : t === 'number' ? Number.isFinite(v) : typeof v === t;
const instant = t => ({ jour: Math.floor(t / J) + 1, heure: `${deux(Math.floor(t % J / 60))}:${deux(Math.floor(t % 60))}` });

export function versSauvegarde(etat) {
  const s = { ...etat }, d = { jeu: JEU, saveVersion: SAVE_VERSION, savedAt: new Date().toISOString() }, { t = 480, ...immo } = s.immo || {}; delete s.immo;
  d.temps = { ...instant(t), t: Math.round(t * 100) / 100 }; d.immobilier = immo; if (objet(immo.b) && objet(s.res?.l)) d.immobilier = { ...immo, b: Object.fromEntries(Object.entries(immo.b).filter(([id]) => !(id in s.res.l))) };
  for (const n in SECTIONS) { d[n] = {}; for (const k in SECTIONS[n]) if (k in s) { d[n][k] = s[k]; delete s[k]; } }
  d.autres = s; return d;
}
export function versEtat(d) {
  const s = { ...d.autres }; for (const n in SECTIONS) for (const k in SECTIONS[n]) if (type(d[n][k], SECTIONS[n][k])) s[k] = d[n][k];
  s.immo = { ...d.immobilier, t: d.temps.t }; const L = d.residences?.res?.l || {}; s.immo.b = { ...s.immo.b }; for (const id in L) { const q = L[id]; if (q.statut === 'achete') s.immo.b[id] = { s: 'p', d: q.debut }; else if (q.statut === 'loue') s.immo.b[id] = { s: 'l', d: q.debut, f: q.fin, av: q.av }; } return s;
}

const STYLES = ['rimId', 'tireId', 'paintId', 'skinId', 'interiorId', 'steeringWheelId'], MODELES = /^(oria|pistou|liseron|calanque|amirale|ambrelle|etincelle|solenne|cigale|varan|erg|fourmi|silice|pepite|estivale)$/;
const styles = (e, pick) => { const o = objet(e) ? e : {}, r = Object.fromEntries(STYLES.map(k => [k, Number.isInteger(o[k]) && o[k] >= 0 && o[k] < 60 ? o[k] : 0])); if (pick) { r.peint = !!o.peint; for (const k of ['i0', 's0']) r[k] = Number.isInteger(o[k]) && o[k] >= 0 && o[k] < 16 ? o[k] : -1; } return r; };
function ancienPickup(v) { const o = objet(v) ? { ...v } : {}, p = o.perso; if (!objet(p) || 'rimId' in p) return o; const id = (k, d) => Number.isInteger(p[k]) && p[k] >= 0 && p[k] < 16 && p[k] !== d ? p[k] + 1 : 0; o.perso = { rimId: id('j', 4), tireId: id('p', 5), paintId: id('c', 13), skinId: 0, interiorId: 0, steeringWheelId: id('v', 0), peint: !!p.peint, i0: Number.isInteger(p.i) ? p.i : -1, s0: Number.isInteger(p.s) ? p.s : -1 }; return o; }
function voitures(v) { const o = objet(v) ? { ...v } : {}; if (objet(o.perso)) o.perso = styles(o.perso, 1); for (const k of ['salon', 'autos']) if (Array.isArray(o[k])) o[k] = o[k].filter(q => objet(q) && typeof q.id === 'string' && ['x', 'z', 'yaw', 'fuel'].every(n => Number.isFinite(q[n])) && (k === 'autos' || MODELES.test(q.m || ''))).map(q => ({ ...q, perso: styles(q.perso) })); return o; }
const MIGRATIONS = { 0: d => versSauvegarde(d), 1: d => ({ ...d, saveVersion: 2, mobilier: { mb: { n: 0, l: [], p: [] } } }), 2: d => ({ ...d, saveVersion: 3, construction: { cons: { p: {}, m: [], t: {} } } }), 3: d => ({ ...d, saveVersion: 4, proprete: { om: { v: {}, n: 0, g: 0 } } }), 4: d => ({ ...d, saveVersion: 5, decharge: { dech: { t: 0, n: 0, g: 0, p: [] } } }), 5: d => ({ ...d, saveVersion: 6, recyclage: { rec: {} } }), 6: d => ({ ...d, saveVersion: 7, incineration: { inc: {} } }), 7: d => ({ ...d, saveVersion: 8, centrale: { cen: {} } }), 8: d => ({ ...d, saveVersion: 9, epuration: { epu: {} } }), 9: d => ({ ...d, saveVersion: 10, hopital: { hop: {} } }), 10: d => ({ ...d, saveVersion: 11, caserne: { cas: {} } }), 11: d => ({ ...d, saveVersion: 12, veterinaire: { vet: {} } }), 12: d => ({ ...d, saveVersion: 13, pawn: { paw: {} } }), 13: d => ({ ...d, saveVersion: 14, occasion: { occ: {} } }), 14: d => ({ ...d, saveVersion: 15, residences: { res: { l: {} } } }), 15: d => ({ ...d, saveVersion: 16, semiconducteurs: { fab: {} } }), 16: d => ({ ...d, saveVersion: 17, reseau: { net: {} } }), 17: d => ({ ...d, saveVersion: 18, tech: { tech: {} } }), 18: d => ({ ...d, saveVersion: 19, vehicules: ancienPickup(d.vehicules) }) };
function puces(e) {
  const o = objet(e) ? e : {}, n = (v, m, d = 0) => Number.isFinite(v) ? Math.max(0, Math.min(m, v)) : d, ent = (v, m, d) => Math.floor(n(v, m, d)), r = {}; if (!Object.keys(o).length) return r; r.m = Object.fromEntries(['si', 've', 'cu', 're'].map(k => [k, ent(objet(o.m) ? o.m[k] : undefined, 60, 40)])); r.e = [['si'], ['w', 're'], ['g', 'cu'], ['t']].map((L, i) => Object.fromEntries(L.map(k => [k, ent(Array.isArray(o.e) && objet(o.e[i]) ? o.e[i][k] : 0, 5)]))); r.o = [0, 1, 2, 3].map(i => ent(o.o?.[i], 3)); r.p = [0, 1, 2, 3].map(i => Number.isFinite(o.p?.[i]) && o.p[i] >= 0 ? Math.min(1, Math.round(o.p[i] * 1000) / 1000) : -1); r.c = [0, 1, 2, 3, 4].map(i => o.c?.[i] ? 1 : 0); r.T = (Array.isArray(o.T) ? o.T : []).filter(t => Array.isArray(t) && /^(si|ve|cu|re|w|g|t|c)$/.test(t[0]) && Number.isFinite(t[1])).slice(0, 18).map(t => [t[0], Math.round(Math.max(0, t[1]) * 100) / 100]);
  r.a = ent(o.a, 2); r.q = ent(o.q, 8); r.n = ent(o.n, 8); r.f = o.f ? 1 : 0; r.s = /^(si|ve|cu|re)$/.test(o.s || '') ? o.s : 'si'; r.pal = ent(o.pal, 99); for (const k of ['g', 'v', 'nb', 'np']) r[k] = n(o[k], 1e9); r.h = (Array.isArray(o.h) ? o.h : []).filter(Number.isFinite).slice(-24); return r;
}
const TELS = /^(aeMini|aeStd|aeMax|koStd|koUltra|koFold|koFlip|noStd|noPro|noFold|veStd|veGame|veFlip|nkRetro)$/, AUDIOS = /^(auFil|auBuds|auCasque|baFil|baBuds|baCasque|noFil|noBuds|noCasque|stFil|stBuds|stCasque|stAir)$/;
function poches(e) {
  const o = objet(e) ? e : {}, n = (v, a, b, d) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d, ent = (v, a, b, d) => Math.round(n(v, a, b, d)), liste = (L, m) => (Array.isArray(L) ? L : []).filter(q => objet(q)).slice(0, m), sms = L => liste(L, 40).filter(q => typeof q.d === 'string' && typeof q.x === 'string').map(q => ({ d: q.d.slice(0, 60), x: q.x.slice(0, 400), t: n(q.t, 0, 1e12, 0), l: q.l ? 1 : 0 })), r = { o: {} }, id = v => typeof v === 'string' && /^o\d+$/.test(v) && Object.hasOwn(r.o, v) ? v : null; if (!Object.keys(o).length) return {}; let h = ent(o.n, 0, 1e9, 0);
  for (const k in objet(o.o) ? o.o : {}) { const q = o.o[k]; if (!/^o\d+$/.test(k) || !objet(q)) continue; h = Math.max(h, +k.slice(1)); if (q.k === 'tel' && TELS.test(q.m || '')) r.o[k] = { k: 'tel', m: q.m, b: n(q.b, 0, 100, 100), on: q.on ? 1 : 0, cc: ent(q.cc, -1, 79, -1), cs: ent(q.cs, -1, 79, -1), ft: ent(q.ft, -1, 4, -1), fe: ent(q.fe, 0, 2, 0), lu: n(q.lu, 0.05, 1, 0.7), vo: n(q.vo, 0, 1, 0.625), wp: ent(q.wp, 0, 5, 0), av: q.av ? 1 : 0, bt: q.bt ? 1 : 0, co: typeof q.co === 'string' ? q.co : null, ap2: (Array.isArray(q.ap2) ? q.ap2 : []).filter(v => typeof v === 'string').slice(0, 20), anc: ent(q.anc, 0, 2, 0), sms: sms(q.sms), ap: liste(q.ap, 12).filter(a => typeof a.n === 'string' && Number.isFinite(a.t)).map(a => ({ n: a.n.slice(0, 12), t: a.t })), al: { h: ent(q.al?.h, 0, 23, 7), m: ent(q.al?.m, 0, 59, 30), on: q.al?.on ? 1 : 0 }, br: 0, sb: q.sb ? 1 : 0, rec: ent(q.rec, 0, 9999, 0) }; else if (q.k === 'son' && AUDIOS.test(q.m || '')) r.o[k] = { k: 'son', m: q.m, c: ent(q.c, 0, 2, 0), be: n(q.be, 0, 100, 100), bg: n(q.bg, 0, 100, 100), bd: n(q.bd, 0, 100, 100) }; else if (q.k === 'coque' && TELS.test(q.m || '')) r.o[k] = { k: 'coque', m: q.m, cc: ent(q.cc, 0, 79, 0), cs: ent(q.cs, -1, 79, -1) }; else if (q.k === 'film') r.o[k] = { k: 'film', t: ent(q.t, 0, 4, 0) }; else if (q.k === 'cable' || q.k === 'chargeur') r.o[k] = { k: q.k }; }
  for (const q of Object.values(r.o)) if (q.k === 'tel') { q.co = id(q.co); q.ap2 = q.ap2.filter(id); if (q.co && r.o[q.co].k !== 'son') q.co = null; } const p = objet(o.p) ? o.p : {}; r.n = h; r.at = sms(o.at).slice(0, 30); r.vu = o.vu ? 1 : 0; r.sac = ent(o.sac, 0, 4, 0); r.p = { main: id(p.main), tel: id(p.tel), tete: id(p.tete), s: [0, 1, 2].map(i => id(p.s?.[i])), sac: [0, 1, 2, 3, 4, 5].map(i => id(p.sac?.[i])) }; const b = objet(o.b) ? o.b : {}; r.b = { v: ent(b.v, 0, 1e9, 0), g: n(b.g, 0, 1e12, 0), j: liste(b.j, 8).filter(q => typeof q.n === 'string' && Number.isFinite(q.p)).map(q => ({ n: q.n.slice(0, 60), p: q.p, t: n(q.t, 0, 1e12, 0) })) }; return r;
}
function contrats(e) {
  const o = objet(e) ? e : {}, n = (v, m) => Number.isFinite(v) ? Math.round(Math.max(0, Math.min(m, v)) * 100) / 100 : 0, lieu = v => typeof v === 'string' && /^(h:[a-z0-9_]+|[a-z]+)$/.test(v), T = /^(med|vet|feu|mat|div|tec|dom|puc|bal|bou|tou|urg|ani)$/, fini = (q, L) => L.every(k => Number.isFinite(q[k])), r = { v: /^(dech|rec|inc)$/.test(o.v || '') ? o.v : 'dech', c: null, o: {}, e: {} }; for (const k of ['l', 'tr', 'ti', 'td', 'u', 'g']) r[k] = n(o[k], 1e9);
  if (objet(o.r)) r.r = Object.fromEntries(['hop', 'vet', 'cas', 'mat', 'occ', 'tec'].filter(k => Number.isFinite(o.r[k])).map(k => [k, n(o.r[k], 100)])); if (objet(o.s)) r.s = Object.fromEntries(['mw', 'q', 'pal', 'kg'].map(k => [k, n(o.s[k], 1e9)])); for (const k of ['urg', 'ani']) if (objet(o.e) && Number.isFinite(o.e[k])) r.e[k] = o.e[k];
  const bon = (t, q) => t === 'tou' ? typeof q.i === 'string' : /^(urg|ani)$/.test(t) ? fini(q, ['x', 'z', ...(t === 'urg' ? ['px', 'pz'] : [])]) : lieu(q.a) && (t !== 'bal' || /^[cpm]$/.test(q.q || '')); for (const t in objet(o.o) ? o.o : {}) { const q = o.o[t]; if (T.test(t) && objet(q) && bon(t, q) && (/^(tou|urg|ani|bou)$/.test(t) || Number.isFinite(q.n))) r.o[t] = { ...q }; }
  const c = o.c; if (objet(c) && T.test(c.t || '') && fini(c, ['et', 'l', 'p', 'n']) && bon(c.t, c) && (/^(tou|urg|ani)$/.test(c.t) || lieu(c.de)) && (!/^(urg|ani)$/.test(c.t) || Number.isFinite(c.c0))) { r.c = { ...c, et: c.et === 2 ? 2 : 1, n: n(c.n, 12), l: n(c.l, 12), p: n(c.p, 5000) }; if (c.t === 'bou') r.c.kg = n(c.kg, 2400); if (c.t === 'urg' && c.et === 2 && !Number.isFinite(c.h0)) r.c = null; } return r;
}
const LOGEMENT = /^(maison|immeuble)_[a-z0-9_]+$/;
function logements(e) {
  const n = Number.isFinite, l = {}, o = objet(e) && objet(e.l) ? e.l : {}; for (const id in o) { const q = o[id]; if (!LOGEMENT.test(id) || !objet(q)) continue; let s = /^(achete|loue)$/.test(q.statut) ? q.statut : 'libre'; if (s === 'loue' && !n(q.fin)) s = 'libre'; const r = l[id] = { statut: s }; if (s !== 'libre') r.debut = n(q.debut) ? q.debut : 0; if (s === 'loue') { r.fin = q.fin; r.av = n(q.av) ? q.av : 99; } const M = (Array.isArray(q.meubles) ? q.meubles : []).filter(m => Array.isArray(m) && m.length === 6 && m.every(n)); if (M.length) r.meubles = M; } return { l };
}
function occasion(e) {
  const o = gages(e), n = Number.isFinite; delete o.g; delete o.m; for (const [k, m] of [['q', 8], ['rep', 1e6], ['dn', 1e6], ['tr', 1e6], ['tq', 1e12]]) if (n(o[k])) o[k] = Math.max(0, Math.min(m, o[k])); else delete o[k]; for (const k of ['vj', 'dj']) o[k] = (Array.isArray(o[k]) ? o[k] : []).filter(q => objet(q) && typeof q.n === 'string' && n(q.p)).slice(0, 12); return o;
}
function gages(e) {
  const o = objet(e) ? { ...e } : {}, n = Number.isFinite, liste = (L, K, m) => (Array.isArray(L) ? L : []).filter(q => objet(q) && typeof q.k === 'string' && typeof q.n === 'string' && K.every(k => n(q[k]))).slice(-m), table = (q, a, b) => Object.fromEntries(Object.entries(objet(q) ? q : {}).filter(([, v]) => n(v) && v >= a && v <= b)); o.r = liste(o.r, ['p', 't'], 40); o.g = liste(o.g, ['pr', 'ra', 'd'], 8); o.a = table(o.a, 0, 1e12); o.m = table(o.m, 0.5, 1); for (const [k, m] of [['c', 1e7], ['n', 1e6], ['v', 1e6], ['h', 1e9], ['j', 1e7]]) if (n(o[k])) o[k] = Math.max(0, Math.min(m, o[k])); else delete o[k]; return o;
}
function clinique(e) {
  const o = objet(e) ? { ...e } : {}, v = {}, fini = (q, L) => L.every(n => Number.isFinite(q[n])); for (const k in objet(o.v) ? o.v : {}) { const q = o.v[k]; if (/^V[1-4]$/.test(k) && objet(q) && fini(q, ['x', 'z', 'yaw', 'fuel'])) v[k] = { ...q, y: Number.isFinite(q.y) ? q.y : 0.2, fuel: Math.max(0, q.fuel) }; } o.v = v; for (const [k, m] of [['n', 1e6], ['g', 1e9]]) if (Number.isFinite(o[k])) o[k] = Math.max(0, Math.min(m, o[k])); else delete o[k]; if (!objet(o.mi) || !fini(o.mi, ['x', 'z', 'd', 'et']) || typeof o.mi.t !== 'string' || typeof o.mi.n !== 'string') o.mi = null; return o;
}
function secours(e) {
  const o = objet(e) ? { ...e } : {}, v = {}, fini = (q, L) => L.every(n => Number.isFinite(q[n])); for (const k in objet(o.v) ? o.v : {}) { const q = o.v[k]; if (/^(vpi1|fpt[12]|epa1|ccf1|vli[12]|vlb[12]|vlp[12])$/.test(k) && objet(q) && fini(q, ['x', 'z', 'yaw', 'fuel'])) { v[k] = { ...q, y: Number.isFinite(q.y) ? q.y : 0.2, fuel: Math.max(0, q.fuel) }; if (!Number.isFinite(q.e)) delete v[k].e; } } o.v = v; for (const [k, m] of [['n', 1e6], ['g', 1e9]]) if (Number.isFinite(o[k])) o[k] = Math.max(0, Math.min(m, o[k])); else delete o[k]; if (!objet(o.mi) || !fini(o.mi, ['x', 'z', 'd']) || !Array.isArray(o.mi.F) || !o.mi.F.every(f => objet(f) && fini(f, ['x', 'z', 's', 'h', 'v']))) o.mi = null; if (!objet(o.civ)) o.civ = null; return o;
}
function soins(e) {
  const o = objet(e) ? { ...e } : {}, v = {}; for (const k in objet(o.v) ? o.v : {}) { const q = o.v[k]; if (/^(amb[1-7]|pharma|smur[123]|campus[12]|heli)$/.test(k) && objet(q) && ['x', 'z', 'yaw', 'fuel'].every(n => Number.isFinite(q[n]))) v[k] = { ...q, y: Number.isFinite(q.y) ? q.y : 0.2, fuel: Math.max(0, q.fuel) }; } o.v = v; for (const [k, m] of [['n', 1e6], ['g', 1e9]]) if (Number.isFinite(o[k])) o[k] = Math.max(0, Math.min(m, o[k])); else delete o[k]; if (!objet(o.mi) || !['x', 'z', 'd', 'et'].every(n => Number.isFinite(o.mi[n]))) o.mi = null; return o;
}
function eaux(e) {
  const o = objet(e) ? { ...e } : {}; for (const [k, m] of [['v', 1e9], ['q', 100], ['g', 1e9], ['cy', 1e6], ['m', 1e6], ['c', 1], ['ra', 1e4], ['an', 1e6]]) if (Number.isFinite(o[k])) o[k] = Math.round(Math.max(0, Math.min(m, o[k])) * 100) / 100; else delete o[k]; if (o.c >= 1) o.c = 0; for (const k of ['po', 'va', 'vt', 'vr', 'ec', 'ok']) if (o[k] !== undefined) o[k] = o[k] ? 1 : 0; for (const [k, n, m] of [['n', 3, 100], ['bo', 2, 1200]]) if (Array.isArray(o[k]) && o[k].length === n && o[k].every(Number.isFinite)) o[k] = o[k].map(v => Math.round(Math.max(0, Math.min(m, v)) * 100) / 100); else delete o[k]; if (!/^(F[12]|P4|VA|VT)$/.test(o.al || '')) o.al = null; return o;
}
function reseau(e) {
  const o = objet(e) ? { ...e } : {}; for (const [k, m] of [['b', 10], ['ep', 1e9], ['ev', 1e9], ['g', 1e9], ['m', 1e6]]) if (Number.isFinite(o[k])) o[k] = Math.round(Math.max(0, Math.min(m, o[k])) * 100) / 100; else delete o[k]; for (const k of ['t1', 't2']) o[k] = o[k] ? 1 : 0; if (o.li !== undefined) o.li = o.li ? 1 : 0; if (!/^(T[123]|D[12])$/.test(o.al || '')) o.al = null; return o;
}
function four(e) {
  const o = objet(e) ? { ...e } : {}; for (const [k, m] of [['f', 60000], ['h', 8400], ['T', 1000], ['c', 8000], ['t', 1e9], ['e', 1e6], ['ep', 1e9], ['ev', 1e9], ['g', 1e9]]) if (Number.isFinite(o[k])) o[k] = Math.round(Math.max(0, Math.min(m, o[k])) * 100) / 100; else delete o[k]; o.on = o.on ? 1 : 0; o.a = o.a ? 1 : 0; return o;
}
function usine(e) {
  const o = objet(e) ? { ...e } : {}, n = (v, m) => Number.isFinite(v) ? Math.round(Math.max(0, Math.min(m, v)) * 100) / 100 : 0; for (const [k, L, m] of [['q', 'cpmr', 16000], ['j', 'cpm', 100], ['t', 'cpm', 1e9], ['b', 'cpm', 1e6]]) if (objet(o[k])) o[k] = Object.fromEntries([...L].map(c => [c, n(o[k][c], m)])); else delete o[k];
  for (const k of ['g', 'v']) if (o[k] !== undefined) o[k] = n(o[k], 1e9); if (!/^[cpm]$/.test(o.c || '')) o.c = null; if (!/^(entrepot|semi|materiaux)$/.test(o.d || '')) delete o.d; o.a = o.a ? 1 : 0; return o;
}
function bennes(e) {
  const o = objet(e) ? { ...e } : {}, n = (v, m = 1e9) => Number.isFinite(v) ? Math.max(0, Math.min(m, v)) : 0; o.t = n(o.t); o.n = n(o.n); o.g = n(o.g); if (Array.isArray(o.b) && o.b.length === 8) o.b = o.b.map(v => Math.round(n(v, 100) * 100) / 100); else delete o.b; if (o.f !== undefined) o.f = n(o.f, 100); if (!objet(o.eng) || !['x', 'y', 'z', 'yaw', 'fuel'].every(k => Number.isFinite(o.eng[k]))) delete o.eng;
  o.p = Array.isArray(o.p) ? o.p.filter(p => objet(p) && typeof p.n === 'string' && Number.isFinite(p.k)).slice(0, 4) : []; return o;
}
const CAMIONS = Array.from({ length: 8 }, (_, i) => 'CP' + (i + 1));
function camions(om) {
  const o = objet(om) ? { ...om } : {}, v = {}, n = x => Number.isFinite(x), pc = x => n(x) ? Math.max(0, Math.min(100, x)) : 0; for (const id of CAMIONS) { const e = objet(o.v) && o.v[id]; if (objet(e) && ['x', 'y', 'z', 'yaw', 'fuel'].every(k => n(e[k]))) v[id] = { x: e.x, y: e.y, z: e.z, yaw: e.yaw, fuel: Math.max(0, e.fuel), b: pc(e.b), t: pc(e.t), ...(n(e.r) ? { r: Math.max(0, Math.min(1, e.r)) } : {}) }; }
  o.v = v; o.n = n(o.n) ? o.n : 0; o.g = n(o.g) ? o.g : 0; if (o.t && !(objet(o.t) && typeof o.t.id === 'string' && Array.isArray(o.t.p))) delete o.t; return o;
}
export function migrateSave(data) {
  let d = data, v = Number.isInteger(d.saveVersion) ? d.saveVersion : 0; while (v < SAVE_VERSION) { d = MIGRATIONS[v](d); v++; }
  d = { ...d, saveVersion: SAVE_VERSION }; for (const n in DEFAUTS) d[n] = { ...DEFAUTS[n](), ...(objet(d[n]) ? d[n] : {}) };
  if (!type(d.temps.t, 'number') || d.temps.t < 0) d.temps.t = 480; Object.assign(d.temps, instant(d.temps.t));
  d.vehicules = voitures(d.vehicules); d.proprete.om = camions(d.proprete.om); d.decharge.dech = bennes(d.decharge.dech); d.recyclage.rec = usine(d.recyclage.rec); d.incineration.inc = four(d.incineration.inc); d.centrale.cen = reseau(d.centrale.cen); d.epuration.epu = eaux(d.epuration.epu); d.hopital.hop = soins(d.hopital.hop); d.caserne.cas = secours(d.caserne.cas); d.veterinaire.vet = clinique(d.veterinaire.vet); d.pawn.paw = gages(d.pawn.paw); d.occasion.occ = occasion(d.occasion.occ); d.residences.res = logements(d.residences.res); d.semiconducteurs.fab = puces(d.semiconducteurs.fab); d.reseau.net = contrats(d.reseau.net); d.tech.tech = poches(d.tech.tech); const D = DEFAUTS.immobilier(); for (const k in D) if (typeof d.immobilier[k] !== typeof D[k] || Array.isArray(d.immobilier[k]) !== Array.isArray(D[k]) || d.immobilier[k] === null) d.immobilier[k] = D[k];
  return d;
}
export function verifier(txt) {
  if (typeof txt !== 'string' || !txt.trim()) throw new Error('Ce fichier est vide.'); if (txt.length > MAX) throw new Error('Ce fichier est trop gros pour être une sauvegarde.');
  let d; try { d = JSON.parse(txt, (k, v) => k === '__proto__' ? undefined : v); } catch { throw new Error('Ce fichier est abîmé ou n’est pas un fichier JSON.'); }
  const vieux = objet(d) && d.saveVersion === undefined && d.jeu === undefined && Number.isFinite(d.money) && objet(d.fuelDue);
  if (!objet(d) || !vieux && d.jeu !== JEU) throw new Error('Ce fichier ne vient pas de Sablerive RP.');
  if (!vieux && (!Number.isInteger(d.saveVersion) || d.saveVersion < 1)) throw new Error('Cette sauvegarde n’a pas de version valide.');
  if (d.saveVersion > SAVE_VERSION) throw new Error('Cette sauvegarde vient d’une version plus récente du jeu. Rechargez la page, puis réessayez.');
  if (!vieux && (!objet(d.economie) || !Number.isFinite(d.economie.money))) throw new Error('Cette sauvegarde est incomplète : le solde est illisible.');
  return migrateSave(d);
}

const boite = {
  lire(k) { try { return localStorage.getItem(k); } catch { return null; } },
  ecrire(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
  oter(k) { try { localStorage.removeItem(k); return true; } catch { return false; } }
};
const pose = v => { try { return structuredClone(v); } catch { return JSON.parse(JSON.stringify(v)); } };

export class SaveSystem {
  constructor() {
    this.game = null; this.pret = false; this.bloque = false; this.minuteur = 0; this.etat = null; this.date = null; this.erreur = ''; this.ouvert = false; this.pas = 0; this.taille = 0;
    const lu = this.lire(); if (lu) { this.data = lu; this.date = lu.savedAt; this.etat = pose(versEtat(lu)); }
    this.brancher();
  }
  lire() {
    const a = boite.lire(SAVE_KEY); if (a) { try { const d = verifier(a); boite.ecrire(SECOURS, a); return d; } catch {} try { this.secours = true; return verifier(boite.lire(SECOURS)); } catch { this.secours = false; } return null; }
    const v = boite.lire(ANCIENNE); if (v) try { return verifier(v); } catch {} return null;
  }
  attacher(game) { this.game = game; game.eco.ecrire = () => this.demander(); }
  demarrer() {
    this.placer(); this.pret = true; this.resume(); setInterval(() => { if (this.game.on && !document.hidden) this.sauver(); }, 60000);
    const fin = () => { if (this.game.on) this.sauver(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) fin(); }); addEventListener('pagehide', fin); addEventListener('freeze', fin);
    addEventListener('storage', e => { if (e.key !== SAVE_KEY || this.bloque) return; this.bloque = true; this.game.toast('Partie ouverte dans un autre onglet : la sauvegarde est en pause ici.'); });
    try { navigator.storage?.persist?.().catch(() => {}); } catch {}
  }

  capturer() {
    const g = this.game, s = g.eco.s, r = v => Math.round(v * 100) / 100, sur = f => { try { f(); } catch (e) { console.warn('sauvegarde', e); } };
    sur(() => g.cargo.etat()); sur(() => g.mb?.etat()); sur(() => g.res?.etat()); for (const t of g.fleet) sur(() => t.save?.()); sur(() => { if (g.logi) g.logi.S.e = g.logi.manut.sauve(); });
    sur(() => { const p = g.player, v = g.veh; let { x, y, z } = p.pos, a = p.yaw; if (v) { const e = v.D?.ex?.[0]; [x, z] = e && v.world ? v.world(...e) : [v.x + Math.sin(v.yaw) * 1.6, v.z + Math.cos(v.yaw) * 1.6]; y = v.y + 0.1; a = v.yaw - Math.PI / 2; } if ([x, y, z, a].every(Number.isFinite)) s.pos = { x: r(x), y: r(y), z: r(z), r: r(a), i: r(p.pitch) }; if (!v) g.res?.position(s.pos); });
    return versSauvegarde(s);
  }
  demander() { if (!this.pret || this.bloque || !this.game.on || this.minuteur) return; this.minuteur = setTimeout(() => { this.minuteur = 0; this.sauver(); }, 700); }
  sauver(manuel) {
    if (!this.pret || this.bloque && !manuel) return false; clearTimeout(this.minuteur); this.minuteur = 0; let d, t; try { d = this.capturer(); t = JSON.stringify(d); } catch (e) { console.error(e); this.erreur = 'La partie n’a pas pu être préparée.'; return false; }
    const ok = this.ecrire(t); if (ok) { this.bloque = false; this.data = d; this.date = d.savedAt; this.taille = t.length; if (this.erreur) this.erreur = ''; } else { const n = !this.erreur; this.erreur = 'Le stockage de Safari est plein ou bloqué. Exportez votre partie pour ne rien perdre.'; if (n) this.game.toast(this.erreur); }
    if (this.ouvert) this.resume(); return ok;
  }
  ecrire(t) { if (boite.ecrire(SAVE_KEY, t)) { boite.oter(ANCIENNE); if (this.nu) this.nu = !boite.ecrire(SECOURS, t); return true; } this.nu = true; boite.oter(SECOURS); boite.oter(ANCIENNE); return boite.ecrire(SAVE_KEY, t); }
  placer() {
    const p = this.game.player, s = this.game.eco.s.pos, d = this.game.cfg.spawn, k = this.game.bounds; if (!objet(s) || ![s.x, s.y, s.z, s.r].every(Number.isFinite) || k && (s.x < k.x0 || s.x > k.x1 || s.z < k.z0 || s.z > k.z1)) return;
    p.pos.set(s.x, s.y + 0.05, s.z); p.pos.y = p.floor(); for (let i = 0; i < 6; i++) { p.collide(); p.pos.y = p.floor(); } const e = Math.hypot(p.pos.x - s.x, p.pos.z - s.z);
    if (!(e < 2.2) || !Number.isFinite(p.pos.y) || Math.abs(p.pos.y - s.y) > 2.5) { p.pos.set(d.x, 0, d.z); p.pos.y = p.floor(); return; }
    p.eye = p.pos.y; p.vel.set(0, 0); p.yaw = p.ty = s.r; p.pitch = p.tp = Math.max(-1.2, Math.min(1.2, s.i || 0));
  }
  bienvenue() { if (!this.etat) return false; const { jour, heure } = this.data.temps; this.game.toast(`${this.secours ? 'Copie de secours restaurée' : 'Partie restaurée'} — Jour ${jour}, ${heure}`); return true; }

  exporter() {
    let t = ''; if (this.pret && this.game.on) { try { const d = this.capturer(); this.data = d; t = JSON.stringify(d, null, 1); } catch {} } if (!t && this.data) t = JSON.stringify(this.data, null, 1); if (!t) return this.dire('Aucune partie à exporter pour le moment.', 1);
    const nom = `sablerive-save-jour${this.data.temps.jour}.json`, b = new Blob([t], { type: 'application/json' });
    try { if (navigator.standalone) { const f = new File([b], nom, { type: 'application/json' }); if (navigator.canShare?.({ files: [f] })) { navigator.share({ files: [f] }).then(() => this.dire(`${nom} exporté.`), e => { if (e.name !== 'AbortError') this.lien(b, nom); }); return; } } this.lien(b, nom); } catch { this.dire('L’export a échoué. Réessayez dans Safari.', 1); }
  }
  lien(b, nom) { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = nom; a.style.display = 'none'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); this.dire(`${nom} créé. Retrouvez-le dans l’app Fichiers, dossier Téléchargements.`); }
  importer(f) {
    if (!f) return; if (f.size > MAX) return this.dire('Ce fichier est trop gros pour être une sauvegarde.', 1); this.dire('Lecture du fichier…'); const r = new FileReader(); r.onerror = () => this.dire('Ce fichier n’a pas pu être lu.', 1);
    r.onload = () => { let d; try { d = verifier(String(r.result).replace(/^\uFEFF/, '')); } catch (e) { return this.dire(e.message + ' Votre partie actuelle n’a pas changé.', 1); } const av = boite.lire(SAVE_KEY); if (!this.ecrire(JSON.stringify(d))) { if (av) boite.ecrire(SAVE_KEY, av); return this.dire('Le stockage de Safari est plein ou bloqué : import impossible. Votre partie actuelle n’a pas changé.', 1); } this.recharger(`Partie importée : Jour ${d.temps.jour}, ${d.temps.heure}. Chargement…`); }; r.readAsText(f);
  }
  effacer() { const av = boite.lire(SAVE_KEY); if (!boite.oter(SAVE_KEY)) return this.dire('Safari refuse d’effacer la partie.', 1); boite.oter(ANCIENNE); if (av) boite.ecrire(SECOURS, av); this.recharger('Nouvelle partie. Chargement…'); }
  recharger(t) { this.bloque = true; this.pret = false; clearTimeout(this.minuteur); this.dire(t); for (const b of this.el.querySelectorAll('button')) b.disabled = true; setTimeout(() => location.reload(), 900); }

  brancher() {
    const $ = i => document.getElementById(i), e = this.el = $('sauve'); if (!e) return; const clic = (i, f) => $(i)?.addEventListener('click', v => { v.stopPropagation(); f(); });
    clic('sv-menu', () => this.ouvrir()); clic('sv-x', () => this.fermer()); clic('sv-ok', () => { if (!this.game?.on) return this.dire(this.data ? 'Entrez dans le village pour enregistrer de nouveaux progrès.' : 'Aucune partie en cours pour le moment.'); this.bloque = false; this.sauver(1) ? this.dire('Partie sauvegardée.') : this.dire(this.erreur, 1); });
    clic('sv-ex', () => this.exporter()); clic('sv-im', () => { const f = $('sv-f'); f.value = ''; f.click(); }); $('sv-f').addEventListener('change', v => this.importer(v.target.files?.[0]));
    clic('sv-n', () => this.etape(1)); clic('sv-non', () => this.etape(0)); clic('sv-oui', () => { if (performance.now() - this.tp < 600) return; this.pas === 1 ? this.etape(2) : this.pas === 2 && this.effacer(); }); this.resume();
  }
  etape(n) { const $ = i => document.getElementById(i); this.pas = n; this.tp = performance.now(); this.el.classList.toggle('conf', n > 0); $('sv-q').textContent = n === 2 ? 'Dernière confirmation : votre argent, vos biens et vos véhicules seront perdus.' : 'Effacer la partie en cours et repartir de zéro ?'; $('sv-oui').textContent = n === 2 ? 'Tout effacer' : 'Oui, continuer'; $('sv-oui').classList.toggle('fin', n === 2); this.dire(n ? 'Conseil : exportez d’abord votre partie.' : ''); }
  ouvrir() { if (!this.el) return; this.ouvert = true; this.etape(0); this.el.classList.add('on'); this.game?.ctl?.reset(); this.game?.lache?.(); this.resume(); document.getElementById('sv-x').focus({ preventScroll: true }); }
  fermer() { this.ouvert = false; this.pas = 0; this.el.classList.remove('on', 'conf'); }
  dire(t, mal) { const m = document.getElementById('sv-m'); if (!m) return; m.textContent = t; m.classList.toggle('mal', !!mal); }
  resume() {
    const a = document.getElementById('sv-d'), b = document.getElementById('part'), d = this.data; if (!a) return; let t = 'Aucune sauvegarde pour le moment.';
    if (d) { const q = new Date(d.savedAt || NaN), v = !Number.isNaN(q.getTime()), j = v && q.toDateString() === new Date().toDateString(); t = `Jour ${d.temps.jour}, ${d.temps.heure}, ${d.economie.money.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €` + (v ? `. Dernière sauvegarde ${j ? '' : 'le ' + q.toLocaleDateString('fr-FR') + ' '}à ${q.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''); }
    a.textContent = this.erreur || t; a.classList.toggle('mal', !!this.erreur); if (b && d && !this.game?.on) b.textContent = `Partie en cours : Jour ${d.temps.jour}, ${d.temps.heure}`;
  }
}
