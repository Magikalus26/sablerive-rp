const Y0 = 0.1, YC = 0.05, FLOOR_H = 3.8, slabT = 0.4, HP = 3.35, wallT = 0.3, cloisT = 0.16, YS = -4.8, HS = 4.45, NB = 8, YR = Y0 + NB * FLOOR_H, YP = YR + 0.15, CX = 1287.4, CZ = -161, XC = -6.7, HE = 3, HI = 2.7, LA = 26, ML = 6, MOD = (LA - wallT) / ML, DEMI = 6.5, CO = 1.2, PROF = DEMI - wallT - CO - cloisT, SAILLIE = 9;
const RANGS = [[7, 20], [-19, -6], [-45, -32]], COURS = [[-6, 7], [-32, -19]], GA = { x: XC, z: 75.4 }, PAD = { x: XC, z: -16.5, r: 9.7 };
const S1 = { x0: 5.6, x1: 36, z0: -18.9, z1: 5.9, px0: -3.7, pz0: -6, pz1: 7, ceil: -0.3 }, RAMPE = { x0: 36, x1: 77.3, z0: -10, z1: -3, t: 4, p: 0.13 }, AUV = { x0: 22.3, x1: 36.3, z0: 6.5, z1: 20.5 };
const HOSPITAL_LEVELS = [
  { n: -1, id: 'hospital_s1', c: 'S1', y: YS, nom: 'Garage des ambulances' },
  { n: 0, id: 'hospital_f0', c: 'RDC', y: Y0, nom: 'Accueil, urgences et imagerie' },
  { n: 1, id: 'hospital_f1', c: 'É1', y: Y0 + FLOOR_H, nom: 'Bloc opératoire' },
  { n: 2, id: 'hospital_f2', c: 'É2', y: Y0 + 2 * FLOOR_H, nom: 'Réanimation et soins intensifs' },
  { n: 3, id: 'hospital_f3', c: 'É3', y: Y0 + 3 * FLOOR_H, nom: 'Maternité, pédiatrie et néonatalogie' },
  { n: 4, id: 'hospital_f4', c: 'É4', y: Y0 + 4 * FLOOR_H, nom: 'Médecine interne et cardiologie' },
  { n: 5, id: 'hospital_f5', c: 'É5', y: Y0 + 5 * FLOOR_H, nom: 'Orthopédie et rééducation' },
  { n: 6, id: 'hospital_f6', c: 'É6', y: Y0 + 6 * FLOOR_H, nom: 'Laboratoires et archives' },
  { n: 7, id: 'hospital_f7', c: 'É7', y: Y0 + 7 * FLOOR_H, nom: 'Direction et administration' },
  { n: 8, id: 'hospital_toit', c: 'TOIT', y: YR, nom: 'Toiture et héliport' }
];
const niv = n => HOSPITAL_LEVELS[n + 1], yN = n => niv(n).y, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const AILES = 'ABCDEF'.split('').map((id, i) => { const s = i % 2 ? 1 : -1, r = i >> 1, [z0, z1] = RANGS[r], a = XC + s * HE, b = XC + s * (HE + LA); return { id, i, s, r, z0, z1, zc: (z0 + z1) / 2, x0: Math.min(a, b), x1: Math.max(a, b), xr: a }; }), AILE = Object.fromEntries(AILES.map(a => [a.id, a]));
const SAILLIES = [[1, 0, 'noyau'], [-1, 0, 'salon'], [-1, 1, 'noyau'], [1, 1, 'salon']].map(([s, c, k], i) => { const [z0, z1] = COURS[c], a = XC + s * HE, b = XC + s * (HE + SAILLIE); return { i, s, c, k, z0, z1, zc: (z0 + z1) / 2, x0: Math.min(a, b), x1: Math.max(a, b) }; });
const ESC = { u: 6.35, L: 5.35, p0: 1.25, za0: -6.45, za1: -5.1, zb0: -5, zb1: -3.65, mur: -3.49 }, ASC = { u: 8.9, p: 2.8, w: 2.66, z: [-2, 0.9] };
const NOYAUX = SAILLIES.filter(e => e.k === 'noyau').map((e, i) => ({ ...e, i, min: i ? 0 : -1, max: i ? 7 : 8, x: u => XC + e.s * u, ix: x => (x - XC) * e.s }));
const montee = n => n < 0 ? Y0 - YS : FLOOR_H, marches = n => n < 0 ? { c: 14, run: 13 * 0.23 } : { c: 11, run: 10 * 0.28 };

const boite = (b, x, z, m = 0) => x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m;
const dansBati = (x, z, m = 0) => Math.abs(x - XC) < HE + m && z > -45 - m && z < 20 + m || AILES.some(a => boite(a, x, z, m)) || SAILLIES.some(a => boite(a, x, z, m));
const dansS1 = (x, z, m = 0) => x > S1.x0 - m && x < S1.x1 + m && z > S1.z0 - m && z < S1.z1 + m || x > S1.px0 - m && x < S1.x0 + m && z > S1.pz0 - m && z < S1.pz1 + m;
const dansPad = (x, z, r = PAD.r) => { const a = Math.abs(x - PAD.x), b = Math.abs(z - PAD.z), k = 0.92388; return a < r * k && b < r * k && a + b < r * k * 1.41421; };
const profil = (() => { const { x0, x1, t, p } = RAMPE, L = x1 - x0, D = YC - YS, m = (D - t * p) / (L - 2 * t); return { m, h: x => { const d = clamp(x1 - x, 0, L); return d < t ? YC - m * d * d / (2 * t) : d > L - t ? YS + m * (L - d) ** 2 / (2 * t) : YC - m * (d - t / 2); } }; })(), rampe = profil.h, PENTE = (() => { let m = 0; for (let x = RAMPE.x0; x < RAMPE.x1; x += 0.1) m = Math.max(m, (rampe(x + 0.1) - rampe(x)) / 0.1); return m; })();
const surRampe = (x, z, m = 0) => x >= RAMPE.x0 && x < RAMPE.x1 && z > RAMPE.z0 - m && z < RAMPE.z1 + m;

const pas = (t, c) => t <= 0 ? 0 : Math.min(c, Math.floor(t * (c - 1) + 1e-6) + 1) / c;
function marche(N, x, z, y) {
  const u = N.ix(x) - ESC.u, a = z - N.zc < (ESC.za1 + ESC.zb0) / 2, lim = y + 0.5; let h = -1e9, bas = 1e9; for (let n = N.min; n <= N.max; n++) {
    const y0 = yN(n); let v; if (a) { if (n < N.max) { const m = marches(n), t = clamp((u - ESC.p0) / m.run, 0, 1); v = y0 + pas(t, m.c) * montee(n) / 2; } else if (u <= ESC.p0) v = y0; else continue; } else if (n > N.min) { const m = marches(n - 1), t = clamp((u - ESC.p0) / m.run, 0, 1); v = y0 - pas(t, m.c) * montee(n - 1) / 2; } else v = y0;
    bas = Math.min(bas, v); if (v <= lim && v > h) h = v;
  } return h > -1e8 ? h : bas;
}
const noyauEn = (x, z) => NOYAUX.find(N => { const u = N.ix(x); return u > HE && u < HE + SAILLIE && z > N.z0 && z < N.z1; });
const escalierEn = (x, z) => { const N = noyauEn(x, z); if (!N) return null; const u = N.ix(x), w = z - N.zc; return u >= ESC.u && u <= ESC.u + ESC.L && w >= ESC.za0 - 0.05 && w <= ESC.zb1 + 0.05 ? N : null; };
const gaineEn = (x, z) => { const N = noyauEn(x, z); if (!N) return null; const u = N.ix(x), w = z - N.zc, j = ASC.z.findIndex(c => Math.abs(w - c) < ASC.w / 2); return u >= ASC.u + 0.04 && u <= ASC.u + ASC.p && j >= 0 ? [N, j] : null; };
function hauteur(x, z, y = 0) {
  if (Math.abs(x) > 92 || z < -76.5 || z > 77) return null; if (surRampe(x, z)) return rampe(x);
  const e = escalierEn(x, z); if (e && (y < -0.5 ? e.min < 0 : y < YR + 2)) return marche(e, x, z, y); const g = gaineEn(x, z); if (g) return y > YR - 1 && g[0].max < 8 ? YR : yN(g[0].min) - 0.02;
  if (y < -1.6 && dansS1(x, z, 1.5)) return YS; if (dansBati(x, z)) { const n = clamp(Math.floor((y + 0.55 - Y0) / FLOOR_H), 0, NB); return n === NB ? dansPad(x, z) ? YP : YR : Y0 + n * FLOOR_H; }
  if (Math.abs(x - GA.x) < 6.5 && z > 69.4) return Y0; return Math.abs(x) < 91.6 && z > -76 && z < 75.6 || Math.abs(x - GA.x) < 6 && z > 74 ? YC : null;
}
const etageDe = y => y < -1.9 ? -1 : clamp(Math.floor((y + 1.0 - Y0) / FLOOR_H), 0, NB);

const FEN = { w: 2.2, a: 0.95, h: 1.8 }, GRAND = { w: 3.4, a: 0.45, h: 2.4 }, modX = (A, i) => A.xr + A.s * (i + 0.5) * MOD;
const aveugle = (A, q, i) => i < 2 && (A.r === 0 ? q < 0 : A.r === 2 ? q > 0 : true);
const ARETES = (() => {
  const L = [], add = (id, x0, z0, x1, z1, nx, nz, o = {}) => L.push({ id, x0, z0, x1, z1, nx, nz, L: Math.hypot(x1 - x0, z1 - z0), X: Math.abs(nz) > 0.5, ...o }); for (const [id, z, n, r] of [['sud', 20, 1, 0], ['nord', -45, -1, 2]]) { for (const s of [-1, 1]) { const A = AILES.find(a => a.r === r && a.s === s); add(id + A.id, A.x0, z, A.x1, z, 0, n, { aile: A.id, q: n }); } add(id, XC - HE, z, XC + HE, z, 0, n, { bout: 1 }); }
  for (const A of AILES) { const x = XC + A.s * (HE + LA); add('bout' + A.id, x, A.z0, x, A.z1, A.s, 0, { aile: A.id, fin: 1 }); for (const q of [-1, 1]) if (!(A.r === 0 && q > 0) && !(A.r === 2 && q < 0)) { const a = XC + A.s * (HE + SAILLIE), z = q > 0 ? A.z1 : A.z0; add('cour' + A.id + (q > 0 ? 's' : 'n'), Math.min(a, x), z, Math.max(a, x), z, 0, q, { aile: A.id, q }); } }
  for (const S of SAILLIES) { const x = XC + S.s * (HE + SAILLIE); add('saillie' + S.i, x, S.z0, x, S.z1, S.s, 0, { saillie: S.i }); } return L;
})();
function baies(E, n) {
  const L = [], c = E.X ? E.x0 : E.z0, f = (m, o) => L.push({ c: m - c, ...o }); if (E.fin) { const A = AILE[E.aile]; if (n === 0 && E.aile === 'B') f(A.zc, { w: 3.2, a: 0, h: 2.7, porte: 'urg' }); else f(A.zc, { w: 1.6, a: 0.6, h: 2.2, fin: 1 }); for (const q of [-1, 1]) f(A.zc + q * (CO + cloisT + PROF / 2), { w: 2.0, a: FEN.a, h: FEN.h, q, m: 5, lat: 1 }); return L; }
  if (E.bout) { if (n === 0) f(XC, { w: 4.2, a: 0, h: 2.8, porte: E.nz > 0 ? 'ent' : 'arr' }); else f(XC, { ...GRAND, w: 4 }); return L; } if (E.saillie !== undefined) { if (SAILLIES[E.saillie].k === 'salon') for (const d of [-3.3, 3.3]) f(SAILLIES[E.saillie].zc + d, { ...GRAND }); return L; }
  const A = AILE[E.aile]; for (let i = 0; i < ML; i++) if (!aveugle(A, E.q, i)) f(modX(A, i), { ...(n === 0 && A.id === 'A' && i > 2 ? GRAND : FEN), m: i, q: E.q }); return L;
}

const sv = { S: ['sani', 'stock'], N: ['poste', 'linge'] }, ch = ['chambre', 'chambre', 'chambre', 'chambre'];
const PLANS = {
  0: { A: { hall: 1, nom: 'ACCUEIL ET ADMISSIONS', c: 0 }, B: { nom: 'URGENCES', c: 1, S: ['accueilU:2', 'box', 'box', 'dechoc:2'], N: ['sani', 'stock', 'box', 'box', 'box', 'box'] }, C: { nom: 'PHARMACIE, CONSULTATIONS', c: 2, S: ['pharma:3', 'consult', 'consult', 'consult'], N: ['sani', 'stock', 'consult', 'consult', 'consult', 'consult'] }, D: { nom: 'IMAGERIE', c: 3, S: ['poste', 'sani', 'irm:2', 'scanner:2'], N: ['vest', 'stock', 'radio:2', 'echo', 'echo'] }, E: { nom: 'CAFÉTÉRIA, LOGISTIQUE', c: 4, S: ['cuisine:2', 'cafet:4'], N: ['vest:2', 'logis:4'] }, F: { nom: 'DIALYSE, KINÉ DE JOUR', c: 5, S: ['sani', 'stock', 'dialyse:4'], N: ['attente:2', 'consult', 'consult', 'consult', 'consult'] } },
  1: { A: { nom: 'BLOCS 1 À 3', c: 0, S: ['bloc:2', 'bloc:2', 'bloc:2'], N: ['steril:2', 'reveil:4'] }, B: { nom: 'BLOCS 4 À 6', c: 1, S: ['bloc:2', 'bloc:2', 'bloc:2'], N: ['steril:2', 'reveil:4'] }, C: { nom: 'BLOCS 7 ET 8', c: 2, S: ['steril:2', 'bloc:2', 'bloc:2'], N: ['stock', 'sani', 'reveil:4'] }, D: { nom: 'BLOCS 9 ET 10', c: 3, S: ['stock', 'sani', 'bloc:2', 'bloc:2'], N: ['steril:2', 'reveil:4'] }, E: { nom: 'VESTIAIRES, RÉVEIL', c: 4, S: ['vest:2', 'reveil:4'], N: ['vest', 'vest', 'garde', 'garde', 'bureau', 'bureau'] }, F: { nom: 'ANESTHÉSIE', c: 5, S: ['stock', 'sani', 'consult', 'consult', 'consult', 'consult'], N: ['bureau', 'bureau', 'reunion:2', 'garde', 'garde'] } },
  2: Object.fromEntries('ABCDEF'.split('').map((a, i) => [a, { nom: ['RÉANIMATION 1', 'RÉANIMATION 2', 'SOINS INTENSIFS 1', 'SOINS INTENSIFS 2', 'SURVEILLANCE CONTINUE', 'RÉANIMATION 3'][i], c: i, S: ['poste', 'stock', 'rea', 'rea', 'rea', 'rea'], N: ['sani', i % 2 ? 'linge' : 'bureau', 'rea', 'rea', 'rea', 'rea'] }])),
  3: { A: { nom: 'MATERNITÉ', c: 0, S: ['poste', 'chambreM', 'chambreM', 'chambreM', 'chambreM', 'chambreM'], N: ['sani', 'linge', 'nurserie:2', 'chambreM', 'chambreM'] }, B: { nom: 'SALLES DE NAISSANCE', c: 1, S: ['naissance:2', 'naissance:2', 'naissance:2'], N: ['sani', 'stock', 'bureau', 'consult', 'consult', 'garde'] }, C: { nom: 'NÉONATALOGIE', c: 2, S: ['poste', 'sani', 'neonat:2', 'neonat:2'], N: ['linge', 'stock', 'neonat:2', 'attente:2'] }, D: { nom: 'PÉDIATRIE', c: 3, S: ['poste', 'sani', 'chambreE', 'chambreE', 'chambreE', 'chambreE'], N: ['linge', 'stock', 'jeux:2', 'chambreE', 'chambreE'] }, E: { nom: 'PÉDIATRIE, JOUR', c: 4, S: ['poste', 'sani', 'consult', 'consult', 'chambreE', 'chambreE'], N: ['bureau', 'bureau', 'chambreE', 'chambreE', 'chambreE', 'chambreE'] }, F: { nom: 'ÉCHOGRAPHIE', c: 5, S: ['sani', 'stock', 'echo', 'echo', 'echo', 'consult'], N: ['attente:2', 'consult', 'consult', 'bureau', 'bureau'] } },
  4: { A: { nom: 'MÉDECINE INTERNE 1', c: 0, S: ['poste', 'chambre', ...ch], N: [...sv.S, ...ch] }, B: { nom: 'CARDIOLOGIE', c: 1, S: ['poste', 'echo', ...ch], N: [...sv.S, ...ch] }, C: { nom: 'MÉDECINE INTERNE 2', c: 2, S: [...sv.N, ...ch], N: [...sv.S, ...ch] }, D: { nom: 'EXAMENS CARDIAQUES', c: 3, S: [...sv.N, 'echo', 'echo', 'consult', 'consult'], N: [...sv.S, 'consult', 'consult', 'attente:2'] }, E: { nom: 'GÉRIATRIE', c: 4, S: [...sv.N, ...ch], N: ['bureau', 'bureau', ...ch] }, F: { nom: 'HÔPITAL DE JOUR', c: 5, S: [...sv.N, 'dialyse:4'], N: ['bureau', 'bureau', 'consult', 'consult', 'attente:2'] } },
  5: { A: { nom: 'KINÉSITHÉRAPIE', c: 0, S: ['kine:3', 'kine:3'], N: ['vest', 'sani', 'kine:4'] }, B: { nom: 'ORTHOPÉDIE', c: 1, S: ['platre:2', ...ch], N: [...sv.S, ...ch] }, C: { nom: 'RÉÉDUCATION 1', c: 2, S: [...sv.N, ...ch], N: [...sv.S, ...ch] }, D: { nom: 'RÉÉDUCATION 2', c: 3, S: [...sv.N, 'kine:4'], N: [...sv.S, ...ch] }, E: { nom: 'TRAUMATOLOGIE', c: 4, S: [...sv.N, ...ch], N: ['bureau', 'bureau', ...ch] }, F: { nom: 'CONSULTATIONS', c: 5, S: [...sv.N, 'consult', 'consult', 'attente:2'], N: ['platre:2', 'consult', 'consult', 'radio:2'] } },
  6: { A: { nom: 'HÉMATOLOGIE', c: 0, S: ['labo:3', 'labo:3'], N: ['sani', 'stock', 'labo:4'] }, B: { nom: 'BIOCHIMIE', c: 1, S: ['labo:3', 'labo:3'], N: ['sani', 'stock', 'labo:4'] }, C: { nom: 'MICROBIOLOGIE', c: 2, S: ['stock', 'sani', 'labo:4'], N: ['steril:2', 'labo:4'] }, D: { nom: 'ANATOMOPATHOLOGIE', c: 3, S: ['stock', 'sani', 'labo:4'], N: ['bureau', 'bureau', 'labo:4'] }, E: { nom: 'ARCHIVES MÉDICALES', c: 4, S: ['archives:2', 'archives:4'], N: ['archives:3', 'archives:3'] }, F: { nom: 'LOGISTIQUE MÉDICALE', c: 5, S: ['logis:2', 'logis:4'], N: ['bureau', 'bureau', 'logis:4'] } },
  7: { A: { nom: 'DIRECTION', c: 0, S: ['direction:2', 'direction:2', 'bureau', 'bureau'], N: ['sani', 'stock', 'reunion:2', 'bureau', 'bureau'] }, B: { nom: 'ADMINISTRATION', c: 1, S: ['bureau', 'bureau', 'bureau', 'bureau', 'bureau', 'bureau'], N: ['sani', 'stock', 'bureau', 'bureau', 'reunion:2'] }, C: { nom: 'SALLES DE RÉUNION', c: 2, S: ['stock', 'sani', 'reunion:4'], N: ['stock', 'stock', 'reunion:2', 'reunion:2'] }, D: { nom: 'INFORMATIQUE, PAIE', c: 3, S: ['archives:2', 'bureau', 'bureau', 'bureau', 'bureau'], N: ['sani', 'stock', 'bureau', 'bureau', 'bureau', 'bureau'] }, E: { nom: 'GARDE DU PERSONNEL', c: 4, S: ['vest', 'sani', 'garde', 'garde', 'garde', 'garde'], N: ['vest', 'sani', 'garde', 'garde', 'attente:2'] }, F: { nom: 'FORMATION', c: 5, S: ['stock', 'sani', 'reunion:4'], N: ['bureau', 'bureau', 'reunion:4'] } }
};
const DOUBLE = /^(bloc|reveil|dechoc|box|irm|scanner|radio|rea|naissance|logis|steril|dialyse|kine|cafet|accueilU|archives)$/;
function pieces(n, id) {
  const P = PLANS[n]?.[id], A = AILE[id], R = []; if (!P) return R; if (P.hall) return [{ t: 'hall', hall: 1, x: (A.x0 + A.x1) / 2 - A.s * wallT / 2, z: A.zc, W: LA - wallT, D: 2 * (DEMI - wallT), ry: 0, A, P, n, num: '', portes: [], fen: [] }];
  let k = 0; for (const [c, q] of [['S', 1], ['N', -1]]) { let m = 0; for (const e of P[c]) { const [t, a] = e.split(':'), w = +(a || 1), u0 = m * MOD + (m ? cloisT / 2 : 0), u1 = (m + w) * MOD - (m + w < ML ? cloisT / 2 : 0), um = (u0 + u1) / 2, W = u1 - u0, ry = q > 0 ? 0 : Math.PI, d = DOUBLE.test(t), pw = d ? 1.8 : 1.1, sens = A.s * q, px = W < 5 ? W / 2 - pw / 2 - 0.32 : w > 2 ? 0 : W / 2 - pw / 2 - 0.5, fen = []; for (let i = m; i < m + w; i++) if (!aveugle(A, q, i)) fen.push(((i + 0.5) * MOD - um) * sens); R.push({ t, A, P, n, q, m, w, W, D: PROF, x: A.xr + A.s * um, z: A.zc + q * (CO + cloisT + PROF / 2), ry, num: n * 100 + A.i * 15 + ++k, portes: [[px, pw, d]], fen, fw: FEN.w, lat: m + w === ML ? sens : 0 }); m += w; } if (m !== ML) throw new Error('aile ' + n + id + c); } return R;
}
const versMonde = (R, x, z) => { const c = Math.cos(R.ry), s = Math.sin(R.ry); return [R.x + x * c + z * s, R.z - x * s + z * c]; };

const PLACES = [...Array.from({ length: 7 }, (_, i) => ({ id: 'A' + (i + 1), x: 8.3 + i * 4.2, z: -14.6, s: -1, k: 'amb' })), { id: 'A8', x: 12.5, z: 1.7, s: 1, k: 'amb' }, ...[0, 1, 2].map(i => ({ id: 'SAMU ' + (i + 1), x: 16.7 + i * 4.2, z: 1.7, s: 1, k: 'smur' })), ...[0, 1].map(i => ({ id: 'P' + (i + 1), x: 29.3 + i * 4.2, z: 1.7, s: 1, k: 'pers' }))], PILIERS = [[10.4, -16.2], [18.8, -16.2], [27.2, -16.2], [14.6, 3.3], [23, 3.3], [31.4, 3.3]];

export { AILE, AILES, ARETES, ASC, AUV, CO, COURS, CX, CZ, DEMI, ESC, FEN, FLOOR_H, GA, GRAND, HE, HI, HOSPITAL_LEVELS, HP, HS, LA, ML, MOD, NB, NOYAUX, PAD, PENTE, PILIERS, PLACES, PLANS, PROF, RAMPE, RANGS, S1, SAILLIE, SAILLIES, XC, Y0, YC, YP, YR, YS, aveugle, baies, cloisT, dansBati, dansPad, dansS1, escalierEn, etageDe, gaineEn, hauteur, marche, marches, modX, montee, niv, noyauEn, pieces, rampe, slabT, surRampe, versMonde, wallT, yN };
