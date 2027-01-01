const CLE = 'sablerive:erreurs', MARQUE = 'sablerive:session', $ = i => document.getElementById(i), lire = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, ecrire = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return; } }, hh = () => new Date().toTimeString().slice(0, 5);

class Garde {
  constructor() {
    this.L = []; this.vus = new Map(); this.ou = 'jeu'; this.joue = false; this.nb = 0; const a = lire(MARQUE); ecrire(MARQUE, null); this.avant = a && typeof a.ou === 'string' ? a : null;
    addEventListener('error', e => { if (e.message) this.noter('jeu', e.error || e.message, e); }); addEventListener('unhandledrejection', e => this.noter('jeu', e.reason)); document.addEventListener('visibilitychange', () => this.marquer()); addEventListener('pagehide', () => { ecrire(MARQUE, null); }); addEventListener('pageshow', () => this.marquer());
    const f = (i, g) => $(i)?.addEventListener('click', e => { e.stopPropagation(); g(); }); f('rt-x', () => this.fermer()); f('rt-r', () => { ecrire(MARQUE, null); location.reload(); });
  }
  commencer() { this.joue = true; if (this.avant) { const a = this.avant; this.avant = null; this.afficher(`La partie s’est coupée toute seule à ${a.h}. Moment : ${a.ou}. Votre sauvegarde est intacte.`); } this.marquer(); }
  lieu(t) { if (t === this.ou) return; this.ou = t; this.marquer(); }
  marquer() { if (!this.joue) return; ecrire(MARQUE, document.hidden ? null : { ou: this.ou, h: hh() }); }
  noter(ou, e, ev) {
    const m = String(e?.message || e || 'inconnue').slice(0, 140), l = (String(e?.stack || '').match(/([\w]+\.js)[^:\n]*:(\d+)/) || [0, (ev?.filename || '').split('/').pop().split('?')[0], ev?.lineno]).slice(1).filter(Boolean).join(':'), k = ou + m + l, n = (this.vus.get(k) || 0) + 1; this.vus.set(k, n); if (n > 1) return; if (this.vus.size > 60) this.vus.clear(); console.error(e); const r = { h: hh(), ou, m, l }; this.L.unshift(r); this.L.length = Math.min(this.L.length, 5); ecrire(CLE, this.L); this.nb++; this.afficher(`Erreur à ${r.h}, ${ou} : ${m}${l ? ` (${l})` : ''}`);
  }
  perte() { this.noter('affichage', 'Safari a libéré la mémoire graphique (webglcontextlost)'); $('rt')?.classList.add('grave'); }
  retour() { $('rt')?.classList.remove('grave'); this.fermer(); }
  afficher(t) { const e = $('rt'); if (!e) return; $('rt-t').textContent = t; e.classList.add('on'); clearTimeout(this.to); this.to = setTimeout(() => { if (!e.classList.contains('grave')) this.fermer(); }, 20000); }
  fermer() { $('rt')?.classList.remove('on', 'grave'); }
}

export { Garde as GardeErreurs };
