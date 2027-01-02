import { readFileSync } from 'node:fs';
import { DonneesCarte, auditer } from '../mapData.js';

const J = JSON.parse(readFileSync(new URL('./carte-releve.json', import.meta.url), 'utf8')), D = DonneesCarte.importer(J), A = auditer(D);
for (const t of A.tests) console.log(`${t.ok ? 'OK ' : 'KO '} ${t.k} : ${t.v}`);
console.log('\nEmprises'); for (const [k, v] of Object.entries(A.compte)) console.log(`  ${k} : ${typeof v === 'object' ? Object.entries(v).map(e => e.join(' ')).join(', ') : v}`);
console.log('\nPlans de l’hôpital'); for (const e of A.etages) console.log(`  ${e.n} : ${e.pieces} zones, ${e.murs} murs, ${e.portes} portes, ${e.esc} escaliers, ${e.asc} ascenseurs`);
console.log(`\nFond de carte : ${D.P.W} × ${D.P.H} px, ${A.fondMo} Mo, ${A.echelle} px par mètre`); if (Object.keys(A.chevauchements).length) console.log('Chevauchements', A.chevauchements);
process.exit(A.ok ? 0 : 1);
