import * as THREE from 'three';

const CLE = 'sablerive:qualite', lire = () => { try { return localStorage.getItem(CLE); } catch { return null; } }, ecrire = v => { try { localStorage.setItem(CLE, v); } catch { return; } };
const MODES = { standard: { nom: 'Standard', dpr: 1.5, min: 1, fps: 60, ombres: true, herbes: 1 }, eco: { nom: 'Éco', dpr: 1, min: 1, fps: 30, ombres: false, herbes: 0.5 } };

class Qualite {
  constructor(game, { rendu, soleil, boucle }) {
    Object.assign(this, { game, R: rendu, soleil, boucle, k: lire() === 'eco' ? 'eco' : 'standard', dpr: 1, cap: 60, a: 0, n: 0, der: 0, id: 0, marche: false, perdu: false, essai: 0, attente: 45 }); this.dpr = Math.min(devicePixelRatio || 1, this.m.dpr); this.cap = this.m.fps;
    document.addEventListener('visibilitychange', () => document.hidden ? this.pause() : this.reprendre()); addEventListener('pagehide', () => this.pause()); addEventListener('pageshow', () => this.reprendre());
    const b = document.getElementById('q-menu'); if (b) b.addEventListener('click', () => this.choisir(this.k === 'eco' ? 'standard' : 'eco')); this.afficher();
  }
  get m() { return MODES[this.k]; }
  get eco() { return this.k === 'eco'; }
  afficher() { const b = document.getElementById('q-menu'); if (b) { b.textContent = `Qualité ${this.m.nom}`; b.setAttribute('aria-pressed', this.eco); } }
  choisir(k) { if (!MODES[k] || k === this.k) return; this.k = k; ecrire(k); this.dpr = Math.min(devicePixelRatio || 1, this.m.dpr); this.cap = this.m.fps; this.a = this.n = this.essai = 0; this.attente = 45; this.game.slow = false; this.appliquer(); this.afficher(); this.game.taille(); }
  appliquer() { const o = this.m.ombres; this.soleil.castShadow = o; this.R.shadowMap.enabled = o; this.game.shadowDirty = true; if (this.game.fusion) this.game.fusion.c.set(1e9, 0, 0); }
  lancer() { this.pret = true; this.reprendre(); }
  pause() { if (this.id) cancelAnimationFrame(this.id); this.id = 0; this.marche = false; }
  reprendre() { if (!this.pret || this.marche || this.perdu || document.hidden || window.__still) return; this.marche = true; this.der = 0; this.t0 = performance.now(); const f = t => { if (!this.marche) return; this.id = requestAnimationFrame(f); this.image(t); }; this.id = requestAnimationFrame(f); }
  image(t) {
    const cap = this.game.on ? this.cap : 30, pas = 1000 / cap; if (cap < 60) { if (this.der && t - this.der < pas - 3) return; } const e = this.der ? t - this.der : 16; this.der = t; if (!(e > 0)) return; this.boucle(Math.min(0.05, e / 1000), e / 1000); if (this.game.on) this.mesurer(e);
  }
  mesurer(e) {
    if (e > 250 || this.eco) return; if (this.cap < 60) { if ((this.essai += e / 1000) < this.attente) return; this.essai = 0; this.cap = 60; this.a = this.n = 0; this.test = 1; return; }
    this.a += e; if (++this.n < 90) return; const m = this.a / this.n; this.a = this.n = 0; if (m <= 20.5) { if (this.test) { this.test = 0; this.attente = 45; } return; }
    if (this.dpr > this.m.min && !this.test) { this.dpr = Math.max(this.m.min, this.dpr - 0.25); this.game.slow = true; return this.game.taille(); } this.cap = 30; this.essai = 0; this.attente = this.test ? Math.min(600, this.attente * 2) : this.attente; this.test = 0;
  }
  perte() { this.perdu = true; this.pause(); this.game.toast('Affichage en pause : le téléphone a libéré la mémoire graphique.'); }
  retour(refaire) { this.perdu = false; refaire(); this.game.shadowDirty = true; if (this.game.fusion) this.game.fusion.c.set(1e9, 0, 0); this.reprendre(); this.game.toast('Affichage 3D rétabli.'); }
}

const BRUME = [170, 300], TORCHE = new Float32Array(4);
function preparerShaders() {
  const C = THREE.ShaderChunk;
  for (const k of ['standard', 'physical']) THREE.ShaderLib[k].uniforms.uTorche = { value: TORCHE };
  C.lights_physical_pars_fragment = 'uniform vec4 uTorche;\n' + C.lights_physical_pars_fragment;
  C.lights_fragment_end += `
#ifdef STANDARD
if ( uTorche.x > 0.0 ) {
	vec3 tl = - vViewPosition - vec3( 0.05, -0.05, -0.55 ); float td = length( tl ), ti = smoothstep( 0.87, 0.965, dot( tl, vec3( 0.0, -0.0582, -0.9983 ) ) / max( td, 0.001 ) ) * smoothstep( 24.0, 9.0, td ) * smoothstep( 0.3, 0.9, td );
	if ( ti > 0.0 ) reflectedLight.directDiffuse += vec3( 1.0, 0.94, 0.83 ) * ( uTorche.x * ti * max( dot( normal, - tl / td ), 0.0 ) * pow( td + 0.35, -1.25 ) ) * BRDF_Lambert( material.diffuseColor );
}
#endif`;
  C.metalnessmap_fragment = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	#if defined( USE_ROUGHNESSMAP ) && defined( ORM )
		metalnessFactor *= texelRoughness.b;
	#else
		metalnessFactor *= texture2D( metalnessMap, vMetalnessMapUv ).b;
	#endif
#endif`;
  C.aomap_fragment = `#if defined( USE_ROUGHNESSMAP ) && defined( ORM )
	float ambientOcclusion = mix( 1.0, texelRoughness.r, 0.9 );
	reflectedLight.indirectDiffuse *= ambientOcclusion; reflectedLight.indirectSpecular *= ambientOcclusion; reflectedLight.directDiffuse *= mix( 1.0, ambientOcclusion, 0.35 );
#else
${C.aomap_fragment}
#endif`;
  C.fog_fragment = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth ); fogFactor = max( fogFactor, smoothstep( ${BRUME[0].toFixed(1)}, ${BRUME[1].toFixed(1)}, vFogDepth ) );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
}

export { BRUME, MODES, Qualite, TORCHE, preparerShaders };
