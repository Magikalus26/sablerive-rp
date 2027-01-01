import * as THREE from 'three';
import { reduire } from './vehicleMeshFactory.js';
import { rnd, lit, M, Kit, weathered, macroTex, polygones, lotTransform } from './world.js';

const PI = Math.PI, TAU = PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const VENT = { value: 0 }, SOL = { uC: { value: new THREE.Vector3() }, uR: { value: new THREE.Vector3(1, 0, 0) }, uU: { value: new THREE.Vector3(0, 0, 1) }, uS: { value: 20 } };
const hash = (a, b, c) => { let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const onde = (u, f, g) => { const x = u * f, i = Math.floor(x), t = x - i, e = t * t * (3 - 2 * t), a = hash(((i % f) + f) % f, f, g), b = hash((((i + 1) % f) + f) % f, f, g); return a + (b - a) * e; }, crete = (u, f, g) => 1 - Math.abs(onde(u, f, g) * 2 - 1);

THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('color = ACESOutputMat * color;', 'color = ACESOutputMat * color;\n\tcolor = mix( vec3( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) ), color, 1.14 );');
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps.replace('#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )', '#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular ) && ! defined( MATTE )');
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_HEMI_LIGHTS > 0 )', '#if ( NUM_HEMI_LIGHTS > 0 ) && ! defined( INTERIEUR )').replace('RE_Direct( directLight,', 'if ( directLight.visible ) RE_Direct( directLight,');

const HAZE = c => new THREE.Vector3(...c);
function ciel(cfg, sun) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: sun }, haze: { value: HAZE(cfg.fog.color) }, mac: { value: macroTex() }, disk: { value: 1 }, time: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vD; uniform vec3 sun, haze; uniform sampler2D mac; uniform float disk, time;
      void main(){
        vec3 d = normalize( vD ); float y = d.y, t = max( y, 0.0 ), mu = max( dot( d, sun ), 0.0 );
        vec3 c = mix( haze, vec3( 0.60, 0.77, 0.92 ), 1.0 - exp( -t * 15.0 ) );
        c = mix( c, vec3( 0.20, 0.45, 0.84 ), 1.0 - exp( -t * 4.2 ) );
        c = mix( c, vec3( 0.035, 0.145, 0.46 ), 1.0 - exp( -max( t - 0.10, 0.0 ) * 1.9 ) );
        vec2 p = d.xz / ( t + 0.2 );
        float a = texture2D( mac, p * vec2( 0.05, 0.13 ) + time * 0.0006 ).r, b = texture2D( mac, p * vec2( 0.13, 0.31 ) + a * 0.10 + time * 0.0010 ).g, n = a * 0.62 + b * 0.38, w = smoothstep( 0.02, 0.24, y );
        float nu = smoothstep( 0.50, 0.78, n ) * w;
        c = mix( c, mix( vec3( 0.86, 0.88, 0.94 ), vec3( 1.16, 1.03, 0.88 ), clamp( mu * 0.55 + b * 0.6, 0.0, 1.0 ) ), nu * 0.62 );
        float hl = smoothstep( 0.0, 0.05, y );
        c += vec3( 1.0, 0.74, 0.44 ) * ( pow( mu, 6.0 ) * 0.17 + pow( mu, 42.0 ) * 0.30 + pow( mu, 420.0 ) * 0.9 ) * hl;
        c = mix( c, haze, smoothstep( 0.012, 0.0, y ) );
        c += disk * vec3( 1.0, 0.88, 0.66 ) * smoothstep( 0.99962, 0.99986, mu ) * 16.0;
        if ( disk < 0.5 ) c = mix( c, vec3( 0.50, 0.36, 0.23 ), smoothstep( 0.02, -0.12, y ) );
        c += ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.006;
        gl_FragColor = vec4( c, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), mat); m.frustumCulled = false; m.renderOrder = 5; m.name = 'ciel'; return m;
}

const CHAINES = [
  { R: 1500, L: 420, H: 262, n: 260, k: 6, g: 11, par: 0.12, b: 0.56, o: 4.3, z: 0.99997, roc: [0.50, 0.40, 0.36], f: [7, 17, 41, 97], env: [4, 0.42] },
  { R: 1020, L: 300, H: 176, n: 300, k: 7, g: 29, par: 0.2, b: 0.33, o: 4.2, z: 0.99995, roc: [0.55, 0.385, 0.275], f: [9, 23, 53, 131], env: [5, 0.62], mesa: 1 },
  { R: 720, L: 210, H: 92, n: 340, k: 7, g: 47, par: 0.3, b: 0.13, o: 4.1, z: 0.99993, roc: [0.58, 0.39, 0.25], f: [13, 31, 71, 173], env: [6, 0.86] }
];
function montagnes(cfg, sun) {
  const G = new THREE.Group(), c0 = [cfg.ville ? (cfg.ville.x0 + cfg.ville.x1) / 2 : 0, cfg.ville ? (cfg.ville.z0 + cfg.ville.z1) / 2 : 0]; G.name = 'montagnes';
  for (const c of CHAINES) {
    const P = [], U = [], I = [], w = c.n + 1, [f0, f1, f2, f3] = c.f;
    for (let j = 0; j < c.k; j++) for (let i = 0; i <= c.n; i++) {
      const u = i / c.n, t = 1 - j / (c.k - 1), e = ss(c.env[1] * 0.35, c.env[1] * 0.9, onde(u, c.env[0], c.g) * 0.7 + onde(u, c.env[0] * 3, c.g + 1) * 0.3);
      const k0 = crete(u, f0, c.g + 2), k1 = crete(u, f1, c.g + 3); let h = (0.12 + 0.88 * e) * (0.16 + 0.52 * Math.pow(k0, 1.35) + 0.3 * k1 * (0.35 + 0.65 * k0) + 0.15 * crete(u, f2, c.g + 4) + 0.07 * crete(u, f3, c.g + 5));
      if (c.mesa) { const q = 0.36 + 0.2 * onde(u, 11, c.g + 7); h = h > q ? q + (h - q) * (0.18 + 0.82 * ss(0.45, 0.6, onde(u, 6, c.g + 8))) : h; }
      const ra = crete(u, f2, c.g + 9) * 0.6 + crete(u, f3, c.g + 10) * 0.4, pr = Math.pow(t, 1.55) * (0.86 + 0.14 * t) + (1 - t) * t * (ra - 0.5) * 0.55, a = u * TAU + (1 - t) * 0.006 * (onde(u, f3, c.g + 12) - 0.5), R = c.R + c.L * (t - 0.62) - (1 - t) * (ra - 0.4) * c.L * 0.42;
      P.push(Math.cos(a) * R, h * c.H * pr - 7, Math.sin(a) * R); U.push(u, h * t);
    }
    for (let j = c.k - 2; j >= 0; j--) for (let i = 0; i < c.n; i++) { const a = j * w + i, b = a + w; I.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j < c.k; j++) { const a = j * w, b = a + c.n, v = [0, 1, 2].map(q => (N.array[a * 3 + q] + N.array[b * 3 + q]) / 2); N.setXYZ(a, ...v); N.setXYZ(b, ...v); }
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, fog: false, uniforms: { sun: { value: sun }, haze: { value: HAZE(cfg.fog.color) }, mac: { value: macroTex() }, zc: { value: c.z }, roc: { value: new THREE.Vector3(...c.roc) }, b: { value: c.b }, H: { value: c.H * 0.55 }, par: { value: c.par }, c0: { value: new THREE.Vector2(...c0) } },
      vertexShader: 'uniform float par, zc; uniform vec2 c0; varying vec3 vN; varying vec2 vU; varying float vH; void main(){ vN = normal; vU = uv; vH = position.y; vec3 p = position - vec3( ( cameraPosition.xz - c0 ) * par, cameraPosition.y ).xzy; gl_Position = ( projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( p, 1.0 ) ); gl_Position.z = gl_Position.w * ( zc + length( position.xz ) * 5.0e-9 ); }',
      fragmentShader: `uniform vec3 sun, haze, roc; uniform sampler2D mac; uniform float b, H; varying vec3 vN; varying vec2 vU; varying float vH;
        void main(){
          vec3 N = normalize( vN ); if ( N.y < 0.0 ) N = -N;
          vec3 q = texture2D( mac, vec2( vU.x * 38.0, vH * 0.026 ) ).rgb; float g = q.r, d = q.b, s = texture2D( mac, vec2( vU.x * 27.0 + g * 0.05, vH * 0.029 + g * 0.09 ) ).g;
          N = normalize( N + vec3( g - 0.5, 0.0, d - 0.5 ) * 0.5 );
          float l = max( dot( N, sun ), 0.0 );
          vec3 a = roc * mix( 0.80, 1.14, smoothstep( 0.3, 0.7, s ) ) * mix( 0.86, 1.1, d ); a = mix( a, vec3( 0.66, 0.50, 0.34 ), smoothstep( 0.35, 0.0, vH / H ) * 0.6 );
          vec3 c = a * ( vec3( 1.0, 0.80, 0.56 ) * l * 1.45 + vec3( 0.40, 0.52, 0.74 ) * ( 0.26 + 0.2 * N.y ) );
          float y = clamp( vH / H, 0.0, 1.6 ), k = clamp( b + ( 1.0 - b ) * exp( -max( y, 0.0 ) * 3.4 ) * 0.85, 0.0, 1.0 );
          c = mix( c, mix( haze, vec3( 0.58, 0.70, 0.86 ), smoothstep( 0.1, 1.2, y ) * 0.72 ), k );
          c = mix( c, haze, smoothstep( 6.0, -4.0, vH ) );
          gl_FragColor = vec4( c, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })); m.frustumCulled = false; m.renderOrder = c.o; m.name = 'chaine'; G.add(m);
  }
  return G;
}

const TETE = 'uniform float uVent; varying float vTe;', souffle = (m, cle, corps, teinte) => { const av = m.onBeforeCompile; m.onBeforeCompile = s => { av?.call(m, s); s.uniforms.uVent = VENT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + TETE).replace('#include <begin_vertex>', `#include <begin_vertex>
      vTe = 0.5;
      #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[ 3 ].xyz; float ph = ip.x * 0.37 + ip.z * 0.29; vTe = fract( sin( dot( floor( ip.xz * 4.0 ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
        ${corps}
      #endif`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTe;').replace('#include <color_fragment>', `#include <color_fragment>\n${teinte}`); }; const k = m.customProgramCacheKey; m.customProgramCacheKey = () => 'vent' + cle; return m; };
const HAUT = m => { m.onBeforeCompile = e => { e.fragmentShader = e.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; return m; };

function feuillage() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = rnd(9), sect = (x, y, bg, f) => { g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); g.fillStyle = bg; g.fillRect(0, 0, 256, 256); f(); g.restore(); }, feu = (x, y, a, l, w, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -w * 0.75, l, 0); g.quadraticCurveTo(l * 0.45, w * 0.75, 0, 0); g.fill(); g.restore(); }, ton = (R, G, B, v) => { const k = 0.6 + r() * v; return `rgb(${R * k | 0},${G * k | 0},${B * k | 0})`; };
  const rameau = (n, l, w, A, B, bois) => { g.lineCap = 'round'; for (let i = 0; i < n; i++) { let x = 128 + (r() - 0.5) * 46, y = 128 + (r() - 0.5) * 46, a = i / n * 7 + r(); const L = 52 + r() * 50, m = 9; g.strokeStyle = bois; for (let j = 0; j < m; j++) { const X = x + Math.cos(a) * L / m, Y = y + Math.sin(a) * L / m; g.lineWidth = 2.6 * (1 - j / m) + 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); x = X; y = Y; a += (r() - 0.5) * 0.5; for (const s of [-1, 1]) { const q = r(), f = q < 0.22 ? ton(...B, 0.62) : ton(...A, 0.66), e = l * (0.65 + r() * 0.6); feu(x, y, a + s * (0.7 + r() * 0.7), e, w * (0.8 + r() * 0.5), f); if (r() < 0.5) feu(x, y, a + s * r() * 1.4, e * 0.8, w * 0.8, f); } } feu(x, y, a, l, w, ton(...B, 0.6)); } };
  sect(0, 0, 'rgba(116,126,86,.012)', () => rameau(38, 19, 7, [128, 138, 104], [172, 176, 142], '#6b5a42')); sect(256, 0, 'rgba(96,106,52,.012)', () => rameau(38, 17, 9.5, [112, 122, 74], [156, 152, 98], '#5d4a34'));
  sect(0, 256, 'rgba(112,124,58,.012)', () => { g.strokeStyle = '#8d8a4c'; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 256); g.lineTo(128, 6); g.stroke(); for (let y = 248; y > 8; y -= 4.4) for (const s of [-1, 1]) { const t = 1 - y / 256, l = 118 * Math.sin(PI * Math.min(0.96, 0.16 + t * 0.82)) ** 0.6; feu(128, y, s > 0 ? -0.62 - t * 0.35 : PI + 0.62 + t * 0.35, l, 8, ton(112, 128, 56, 0.66)); } });
  sect(256, 256, 'rgba(140,142,72,.012)', () => { g.lineCap = 'round'; for (let i = 0; i < 74; i++) { const x = 40 + r() * 176, b = (r() - 0.5) * 90, h = 90 + r() * 150; g.strokeStyle = r() < 0.3 ? ton(196, 172, 104, 0.5) : ton(134, 146, 66, 0.6); g.lineWidth = 2.6 + r() * 2.4; g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x + b * 0.2, 256 - h * 0.6, x + b, 256 - h); g.stroke(); } });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = HAUT(lit({ map: t, alphaTest: 0.36, side: THREE.DoubleSide, roughness: 0.9, vertexColors: true }, 0.8)); m.name = 'feuillage'; m.defines = { ...m.defines, MATTE: '' };
  return souffle(m, 'feuilles', 'float hf = max( position.y - 0.3, 0.0 ); transformed.x += ( sin( uVent * 1.15 + ph ) * 0.020 + sin( uVent * 3.1 + ph + position.x * 2.3 + position.y * 1.7 ) * 0.011 ) * min( hf, 3.0 ); transformed.z += sin( uVent * 2.3 + ph * 1.3 + position.z * 2.1 ) * 0.010 * min( hf, 3.0 );', 'diffuseColor.rgb *= mix( vec3( 0.84, 0.90, 0.80 ), vec3( 1.16, 1.08, 0.92 ), vTe ); if ( vMapUv.x < -0.5 ) diffuseColor = vec4( vColor.rgb * vec3( 0.40, 0.33, 0.26 ), 1.0 );');
}
function ecorce() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rnd(31); g.fillStyle = '#b8a892'; g.fillRect(0, 0, S, S); g.lineCap = 'round';
  for (let i = 0; i < 240; i++) { const x = r() * S, y = r() * S, l = 26 + r() * 74, k = r(); for (const o of [-S, 0, S]) { g.strokeStyle = k < 0.55 ? `rgba(62,48,36,${0.25 + r() * 0.4})` : `rgba(226,212,188,${0.16 + r() * 0.28})`; g.lineWidth = 1.2 + r() * 4.2; g.beginPath(); g.moveTo(x, y + o); g.bezierCurveTo(x + (r() - 0.5) * 18, y + o + l * 0.3, x + (r() - 0.5) * 18, y + o + l * 0.7, x + (r() - 0.5) * 12, y + o + l); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return weathered(lit({ map: t, normalMap: M('rock').normalMap, normalScale: new THREE.Vector2(1.3, 1.3), roughness: 0.95, vertexColors: true }), 0.5);
}

const geo = (P, N, U, C, I) => { const g = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['color', C, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); g.setIndex(I); return g; };
function couronne(r, n, [cx, cy, cz], [a, b, c], s, u, v, col, vide = 0.45, dbl = 2, bas = 1) {
  const P = [], N = [], U = [], C = [], I = [], E = new THREE.Euler(), V = new THREE.Vector3(), n3 = new THREE.Vector3(), K = new THREE.Color();
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - y * y), w = i * 2.399963 + r() * 0.6, R = vide + (1 - vide) * Math.cbrt(r()), px = Math.cos(w) * q * R * a, py = (y * 0.9 + 0.06) * R * b, pz = Math.sin(w) * q * R * c, S = s * (0.8 + r() * 0.45); K.set(col).multiplyScalar((0.72 + 0.46 * (py / b * 0.5 + 0.5) + r() * 0.1) * bas);
    for (let j = 0; j < dbl; j++) { E.set((r() - 0.5) * 1.3, r() * PI + j * 1.57, (r() - 0.5) * 1.3); const o = P.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { V.set(x * S / 2, z * S / 2, 0).applyEuler(E); P.push(cx + px + V.x, cy + py + V.y, cz + pz + V.z); n3.set((px + V.x * 0.5) / a, (py + V.y * 0.5) / b + 0.45, (pz + V.z * 0.5) / c).normalize(); N.push(n3.x, n3.y, n3.z); U.push(u + (x + 1) / 4 * 0.98 + 0.005, v + (z + 1) / 4 * 0.98 + 0.005); C.push(K.r, K.g, K.b); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  return [P, N, U, C, I];
}
const joint = (...L) => { const A = [[], [], [], [], []]; for (const l of L) { const o = A[0].length / 3; for (let i = 0; i < 4; i++) for (const e of l[i]) A[i].push(e); for (const i of l[4]) A[4].push(i + o); } return geo(...A); };
function tronc(L, c, rad = 8) { const k = new Kit(); for (const [P, r0, r1, n = 6] of L) { const C = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), G = new THREE.TubeGeometry(C, n, 1, rad, false), p = G.attributes.position; for (let i = 0; i <= n; i++) { const t = i / n, R = (r0 + (r1 - r0) * Math.pow(t, 0.8)) * (P.anneau ? 1 + (i % 2 ? 0.06 : -0.03) : 1) * (!P.anneau && r0 > 0.15 && i === 0 ? 1.35 : 1), q = C.getPointAt(t); for (let j = 0; j <= rad; j++) { const o = i * (rad + 1) + j, b = R * (P.anneau || rad < 6 ? 1 : 1 + 0.12 * Math.sin(j / rad * TAU * 3 + t * 3)); p.setXYZ(o, q.x + (p.getX(o) - q.x) * b, q.y + (p.getY(o) - q.y) * b, q.z + (p.getZ(o) - q.z) * b); } } G.computeVertexNormals(); k.geo('wood', G, c); } return k.meshes()[0].geometry; }
function palme(r, F = 24, n = 6) {
  const A = [[], [], [], [], []], K = new THREE.Color(), cy = 5.35, se = F * 0.72; for (let i = 0; i < F; i++) { const sec = i > se, w = i * 2.4 + r() * 0.3, up = sec ? -0.9 - r() * 0.35 : 1.15 - (i / se) * 1.35 + r() * 0.12, L = sec ? 1.3 : 2.3 + r() * 0.5, B = F < 20 ? 0.85 : 0.62, cw = Math.cos(w), sw = Math.sin(w), o = A[0].length / 3; let x = 0.1, y = cy, a = up; K.set(sec ? '#b08c56' : '#ffffff').multiplyScalar(0.8 + r() * 0.3);
    for (let j = 0; j <= n; j++) { const t = j / n; for (const s of [-1, 0, 1]) { const e = s * B * 0.5, dy = -Math.abs(s) * 0.13 * (1 - t * 0.4); A[0].push(cw * x - sw * e, y + dy, sw * x + cw * e); const nx = -Math.sin(a) * 0.5 + 0.25; A[1].push(cw * nx - sw * s * 0.35, 0.85, sw * nx + cw * s * 0.35); A[2].push((s + 1) / 4 * 0.98 + 0.005, t * 0.49 + 0.004); A[3].push(K.r, K.g, K.b); } x += Math.cos(a) * L / n; y += Math.sin(a) * L / n; a -= ((sec ? 0.12 : 0.3) + t * 0.06) * 6 / n; }
    for (let j = 0; j < n; j++) for (const s of [0, 1]) { const q = o + j * 3 + s; A[4].push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } } return geo(...A);
}

function port(seed, { H, r0, lean, nb, L, up, a, b, s, n, u, col, ecl = '#ffffff', bois }) {
  const r = rnd(seed), T = [], F = [], Z = [], w0 = r() * TAU, lx = Math.cos(w0) * lean, lz = Math.sin(w0) * lean, top = [lx, H, lz], tr = [[0, -0.12, 0], [lx * 0.1 + 0.05, H * 0.34, lz * 0.1 - 0.04], [lx * 0.62 - 0.06, H * 0.7, lz * 0.62 + 0.05], top]; T.push([tr, r0, r0 * 0.6]);
  const boule = (p, k, c) => { const q = [a * k * (0.85 + r() * 0.35), b * k * (0.8 + r() * 0.4), a * k * (0.85 + r() * 0.35)]; F.push(couronne(r, Math.round(n * k), p, q, s * (0.86 + k * 0.14), u, 0.5, c, 0.4, 2, 0.9 + (p[1] - H) * 0.08)); Z.push(couronne(r, Math.max(2, Math.round(n * k * 0.26)), p, q, s * 1.75, u, 0.5, c, 0.5, 2, 0.9 + (p[1] - H) * 0.08)); };
  for (let i = 0; i < nb; i++) { const w = i / nb * TAU + r() * 0.8, l = L * (0.72 + r() * 0.55), t = 0.72 + 0.28 * r(), o = [lx * t * t, H * t, lz * t * t], h = up * (0.7 + r() * 0.6), e = [o[0] + Math.cos(w) * l, o[1] + h, o[2] + Math.sin(w) * l], m = [o[0] + Math.cos(w + 0.25) * l * 0.42, o[1] + h * 0.62, o[2] + Math.sin(w + 0.25) * l * 0.42]; T.push([[o, m, e], r0 * 0.46, r0 * 0.12, 4]); boule([e[0], e[1] + b * 0.25, e[2]], 0.8 + r() * 0.35, r() < 0.35 ? ecl : col); if (r() < 0.6) { const w2 = w + (r() < 0.5 ? 0.8 : -0.8), f = [m[0] + Math.cos(w2) * l * 0.45, m[1] + h * (0.25 + r() * 0.5), m[2] + Math.sin(w2) * l * 0.45]; T.push([[m, [(m[0] + f[0]) / 2, (m[1] + f[1]) / 2 + 0.06, (m[2] + f[2]) / 2], f], r0 * 0.24, r0 * 0.08, 3]); boule(f, 0.5 + r() * 0.25, ecl); } }
  boule([lx * 1.1, H + up * 0.95, lz * 1.1], 0.95, col); return { t: tronc(T, bois), f: joint(...F), t2: tronc([[tr, r0 * 1.1, r0 * 0.6, 3]], bois, 4), f2: joint(...Z) };
}

const ESPECES = () => { const r = rnd(21), T = [[0, -0.1, 0], [0.09, 1.6, 0.03], [0.03, 3.4, 0.06], [0, 5.35, 0]]; T.anneau = 1; const o = { H: 1.45, r0: 0.23, lean: 0.35, nb: 5, L: 1.15, up: 1.15, a: 0.78, b: 0.56, s: 0.72, n: 11, u: 0, col: '#ffffff', ecl: '#e6ebd2', bois: '#d8cbb6' }, q = { H: 2.35, r0: 0.27, lean: 0.4, nb: 6, L: 1.55, up: 1.35, a: 0.98, b: 0.66, s: 0.86, n: 11, u: 0.5, col: '#ffffff', ecl: '#f0ecc8', bois: '#b9a68c' }; return {
  palmier: [{ t: tronc([[T, 0.2, 0.13, 26], [[[0, 5.1, 0], [0, 5.3, 0], [0, 5.55, 0]], 0.2, 0.1, 3]], '#c9bda6'), f: palme(r), t2: tronc([[T, 0.2, 0.13, 3]], '#c9bda6', 4), f2: palme(r, 13, 3), c: 0.36, h: 5 }],
  olivier: [{ ...port(5, o), c: 0.42, h: 2 }, { ...port(12, { ...o, lean: 0.7, nb: 4, L: 1.35, up: 0.95, b: 0.5 }), c: 0.42, h: 2 }],
  chene: [{ ...port(8, q), c: 0.46, h: 2.6 }, { ...port(17, { ...q, H: 2.7, lean: 0.75, nb: 7, L: 2.0, up: 0.85, a: 1.0, b: 0.4 }), c: 0.46, h: 2.6 }],
  buisson: [{ f: joint(couronne(r, 13, [0, 0.38, 0], [0.55, 0.42, 0.55], 0.58, 0.5, 0.5, '#e2e6c4', 0.3), couronne(r, 6, [0.42, 0.26, 0.2], [0.35, 0.26, 0.35], 0.46, 0, 0.5, '#f1efd8', 0.3)), f2: joint(couronne(r, 4, [0.08, 0.34, 0.04], [0.5, 0.34, 0.5], 0.92, 0.5, 0.5, '#e2e6c4', 0.4)) }]
}; };

const souder = (a, b) => { const A = a.attributes, B = b.attributes, o = A.position.count, L = k => [...A[k].array, ...(k === 'uv' ? new Array(B.uv.count * 2).fill(-1) : B[k].array)]; return geo(L('position'), L('normal'), L('uv'), L('color'), [...a.index.array, ...Array.from(b.index.array, i => i + o)]); };

class Paysage {
  constructor(game) {
    Object.assign(this, { game, t: 0 }); const g = game, sc = g.scene; this.feu = feuillage(); this.eco = ecorce(); this.E = ESPECES(); const LN = g.cfg.lots.filter(l => l.avant), RN = this.rn = LN.map(l => { const t = lotTransform(l), [a, b, c, d] = l.emprise; return [t.x + a, t.x + b, t.z + c, t.z + d]; }); this.av = LN.flatMap(l => l.avant); this.masque(g.ctxs.filter(c => !LN.includes(c.lot))); const n0 = g.world0.col.length; this.arbres(); this.semis(); if (LN.length) { g.world0.col = g.world0.col.filter((c, i) => i < n0 || !this.bati((c.x0 + c.x1) / 2, (c.z0 + c.z1) / 2)); this.masque(g.ctxs.filter(c => LN.includes(c.lot)), 1); } this.herbes(); this.gravier(); this.ombres(); for (const c of g.ctxs) this.alleger(c);
  }
  bati(x, z) { return this.rn.some(r => x > r[0] && x < r[1] && z > r[2] && z < r[3]); }
  masque(L, plus) {
    const g = this.game, B = g.cfg.bornesVille || g.bounds, X = this.mx = Math.floor(B.x0) - 20, Z = this.mz = Math.floor(B.z0) - 20, W = this.mw = Math.ceil(B.x1) + 20 - X, H = this.mh = Math.ceil(B.z1) + 20 - Z, m = this.mk = plus ? this.mk : new Uint8Array(W * H), bx = (z, c, e) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [a, b] of [[c.x0, c.z0], [c.x1, c.z0], [c.x0, c.z1], [c.x1, c.z1]]) { const x = z.x + a * z.cos + b * z.sin, y = z.z - a * z.sin + b * z.cos; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, y); z1 = Math.max(z1, y); } if (x1 - x0 > 160 || z1 - z0 > 160) return; for (let j = Math.max(0, Math.floor(z0 - e - Z)); j <= Math.min(H - 1, Math.floor(z1 + e - Z)); j++) for (let i = Math.max(0, Math.floor(x0 - e - X)); i <= Math.min(W - 1, Math.floor(x1 + e - X)); i++) m[j * W + i] = 1; };
    for (const c of L) { const z = c.zone; for (const q of z.col || []) if (q.y0 < 1) bx(z, q, 0.4); for (const r of c.rooms || []) bx(z, r, 0.6); for (const P of c.props || []) for (const q of P.zone.col || []) if (q.y0 < 1) bx(P.zone, q, 0.3); } for (const q of g.world0.col) if (q.y0 < 1) bx(g.world0, q, 0.1);
  }
  pris(x, z) { const i = Math.floor(x - this.mx), j = Math.floor(z - this.mz); if (i >= this.mw && this.game.reseau.ext) return this.game.reseau.ext.pris(x, z); return i < 0 || j < 0 || i >= this.mw || j >= this.mh || this.mk[j * this.mw + i] === 1; }
  vide(x, z, r) { const g = this.game; if (!g.reseau.libre(x, z, r, this.av)) return false; for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (this.pris(x + a, z + b)) return false; return !g.immo?.ou?.(x, z) && !g.cfg.lots.some(l => { if (l.size) return false; const t = lotTransform(l); return Math.abs(x - t.x) < g.cfg.grid.w / 2 + 1 && Math.abs(z - t.z) < g.cfg.grid.d / 2 + 1 + (l.extend || 0); }); }

  inst(G, mt, L, n, d, cast, G2, s0 = 62, mt2 = mt, ray = 3) {
    const B = new THREE.Object3D(), sc = this.game.scene, I = new THREE.InstancedMesh(G, mt, L.length); L.forEach((e, i) => { B.position.set(e.x, e.y0 ?? 0, e.z); B.rotation.set(e.rx || 0, e.a, e.rz || 0); B.scale.set(e.s * (e.w || 1), e.s * (e.v || 1), e.s); if (this.bati(e.x, e.z)) B.scale.setScalar(0); B.updateMatrix(); I.setMatrixAt(i, B.matrix); }); I.castShadow = cast; I.receiveShadow = true; I.name = n; I.computeBoundingSphere(); sc.add(I); let J = null; if (G2) { J = new THREE.InstancedMesh(G2, mt2, L.length); J.name = n + '_loin'; J.receiveShadow = false; sc.add(J); } this.game.reseau.pres(I, d, J, s0, ray); return I;
  }
  unir() {
    const R = this.game.reseau, M = new Map(), sc = this.game.scene; for (const e of R.inst) { const k = [e.o.geometry.uuid, e.o.material.uuid, e.far?.geometry.uuid, e.d, e.s2, e.o.castShadow].join(); (M.get(k) || M.set(k, []).get(k)).push(e); }
    for (const L of M.values()) { if (L.length < 2 || L.some(e => e === this.eh || e === this.ep)) continue; const n = L.reduce((s, e) => s + e.n, 0), a = L[0], A = new Float32Array(n * 16); let w = 0; for (const e of L) { A.set(e.A.subarray(0, e.n * 16), w); w += e.n * 16; } const neuf = (q, u) => { const I = new THREE.InstancedMesh(q.geometry, q.material, n); I.instanceMatrix.array.set(A); I.name = q.name; I.castShadow = u; I.receiveShadow = q.receiveShadow; sc.add(I); return I; }, o = neuf(a.o, a.o.castShadow), far = a.far ? neuf(a.far, false) : null; for (const e of L) { sc.remove(e.o); e.o.dispose(); if (e.far) { sc.remove(e.far); e.far.dispose(); } } R.inst = R.inst.filter(e => !L.includes(e)); R.pres(o, a.d, far, Math.sqrt(a.s2), a.R); }
  }
  peupler(T, col) { for (const [n, V] of Object.entries(this.E)) { const L = T.filter(a => a.t === n); V.forEach((e, k) => { const Q = L.filter((a, i) => (a.k ?? i) % V.length === k); if (!Q.length) return; if (e.t) { this.inst(e.t, this.eco, Q, n + '_tronc', 62, true, null); e.f3 ||= souder(e.f2, e.t2); } this.inst(e.f, this.feu, Q, n + '_feuilles', n === 'buisson' ? 130 : 270, true, e.f3 || e.f2, n === 'buisson' ? 45 : 62); if (e.c) for (const a of Q) col({ x0: a.x - e.c * a.s / 2, x1: a.x + e.c * a.s / 2, z0: a.z - e.c * a.s / 2, z1: a.z + e.c * a.s / 2, y0: 0, y1: a.y0 + e.h * a.s, on: true, ray: false }); }); } }
  arbres() {
    const g = this.game, { arbres, touffes, petites } = g.voirie, r = rnd(21), rn = rnd(63), plus = []; for (const a of arbres) { a.y0 = a.y ?? g.height(a.x, a.z); a.a ??= r() * 7; a.v ??= 0.93 + r() * 0.16; }
    const B = g.cfg.bornesVille || g.bounds; for (let i = 0; i < 2400 && plus.length < 54; i++) { const x = B.x0 + rn() * (B.x1 - B.x0), z = B.z0 + rn() * (B.z1 - B.z0); if (!this.vide(x, z, 5) || plus.some(p => Math.hypot(p.x - x, p.z - z) < 26) || arbres.some(p => Math.hypot(p.x - x, p.z - z) < 12)) continue; plus.push({ t: rn() < 0.72 ? 'chene' : 'olivier', x, z, s: 0.8 + rn() * 0.45, a: rn() * 7, v: 0.92 + rn() * 0.16, y0: g.height(x, z) - 0.04, k: rn() < 0.7 ? 1 : 0 }); } this.plus = plus;
    const T = [...arbres, ...plus]; this.peupler(T, c => g.world0.col.push(c)); this.T = T.filter(a => this.E[a.t][0].c);
    if (touffes.length) { const A = [[], [], [], [], []]; for (let i = 0; i < 3; i++) { const a = i * PI / 3, c = Math.cos(a) * 0.19, s = Math.sin(a) * 0.19, o = A[0].length / 3; A[0].push(-c, 0, -s, c, 0, s, c, 0.24, s, -c, 0.24, -s); A[2].push(0.505, 0.005, 0.995, 0.005, 0.995, 0.495, 0.505, 0.495); for (let j = 0; j < 4; j++) { A[1].push(0, 1, 0); A[3].push(1, 1, 1); } A[4].push(o, o + 1, o + 2, o, o + 2, o + 3); } for (const e of touffes) { e.y0 = 0.04; e.a ??= 0; } this.inst(geo(...A), this.feu, touffes, 'touffes', 55, false, null, 0, null, 0.4); }
    if (petites.length) { const k = new Kit(); k.cyl('metal', 0, 0, 0, 0.055, 0.04, 3.1, 10, '#2e3a36'); k.cyl('metal', 0, 0, 0, 0.12, 0.1, 0.34, 12, '#2a3431'); for (const y of [0.34, 2.5]) k.cyl('metal', 0, y, 0, 0.07, 0.07, 0.05, 12, '#2a3431'); k.cyl('metal', 0, 3.1, 0, 0.1, 0.13, 0.06, 12, '#2a3431'); k.cyl('metal', 0, 3.5, 0, 0.24, 0.05, 0.14, 14, '#2a3431'); k.cyl('gloss', 0, 3.15, 0, 0.115, 0.165, 0.36, 14, '#f6f0dc'); for (const e of petites) { e.a = 0; e.s ??= 1; } const f = new Kit(); f.box('metal', 0, 0, 0, 0.09, 3.12, 0.09, '#2e3a36'); f.box('metal', 0, 3.12, 0, 0.27, 0.36, 0.27, '#d9d2b8'); f.box('metal', 0, 3.48, 0, 0.42, 0.12, 0.42, '#2a3431'); const F = f.meshes()[0]; for (const L of k.meshes()) this.inst(L.geometry, L.material, petites, 'lanternes', 170, L.name === 'metal', L.name === 'metal' ? F.geometry : null, 50, F.material, 1); for (const e of petites) g.world0.col.push({ x0: e.x - 0.09, x1: e.x + 0.09, z0: e.z - 0.09, z1: e.z + 0.09, y0: 0, y1: 3.4, on: true, ray: false }); }
  }

  semis() {
    const g = this.game, B = g.cfg.bornesVille || g.bounds, r = rnd(77), pt = () => [B.x0 + 4 + r() * (B.x1 - B.x0 - 8), B.z0 + 4 + r() * (B.z1 - B.z0 - 8)], bu = [], ro = [[], []], gr = []; const V = g.cfg.ville, dehors = (x, z) => Math.hypot(Math.max(V.x0 - x, 0, x - V.x1), Math.max(V.z0 - z, 0, z - V.z1));
    for (let i = 0; i < 5200 && bu.length < 1300; i++) { const [x, z] = pt(); if (!this.vide(x, z, 1.4)) continue; const n = 1 + (r() * 4.6 | 0); for (let j = 0; j < n; j++) { const a = r() * 7, d = j ? 1 + r() * 3.6 : 0, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (j && !this.vide(X, Z, 0.8)) continue; bu.push({ x: X, z: Z, y0: g.height(X, Z) - 0.03, a: r() * 7, s: (j ? 0.45 : 0.75) + r() * 0.65, v: 0.75 + r() * 0.45 }); } }
    for (let i = 0; i < 4200 && ro[0].length + ro[1].length < 620; i++) { const [x, z] = pt(), big = r() < 0.16; if (!this.vide(x, z, big ? 4 : 1.6)) continue; const n = 2 + (r() * 4 | 0); for (let j = 0; j < n; j++) { const a = r() * 7, s = (big && !j ? 0.9 + r() * 1.3 : 0.14 + r() * 0.42), d = j ? 0.5 + r() * (big ? 2.6 : 1.5) : 0, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, y = g.height(X, Z); if (j && !this.vide(X, Z, 0.6)) continue; ro[j % 2].push({ x: X, z: Z, y0: y + s * 0.12, a: r() * 7, s, rx: r() * 0.3, rz: r() * 0.3 }); if (s > 0.55) g.world0.col.push({ x0: X - s * 0.72, x1: X + s * 0.72, z0: Z - s * 0.66, z1: Z + s * 0.66, y0: 0, y1: y + s * 0.62, on: true, ray: false }); } }
    for (let i = 0; i < 2600 && gr.length < 64; i++) { const [x, z] = pt(); if (dehors(x, z) < 12 || !this.vide(x, z, 9)) continue; const s = 2.4 + r() * 3.6; if (g.reseau.dehors.some(q => { const p = q.proj(x, z, 40); return p && p.d < q.h + s * 1.4 + 9; })) continue; for (let j = 0; j < 3; j++) { const k = j ? s * (0.3 + r() * 0.35) : s, a = r() * 7, d = j ? s * 1.1 : 0, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, y = g.height(X, Z); gr.push({ x: X, z: Z, y0: y + k * 0.08, a: r() * 7, s: k, v: 0.8 + r() * 0.8, w: 0.9 + r() * 0.6 }); g.world0.col.push({ x0: X - k * 0.72, x1: X + k * 0.72, z0: Z - k * 0.7, z1: Z + k * 0.7, y0: 0, y1: y + k * 0.7, on: true, ray: false }); } }
    const E = this.E.buisson[0]; this.inst(E.f, this.feu, bu, 'arbustes', 135, true, E.f2, 40, this.feu, 1.2); const roc = M('rock'); ro.forEach((L, v) => this.inst(this.caillou(60 + v, 1, ['#f7dfc4', '#dcc3a6'][v]), roc, L, 'rochers', 170, true, this.caillou(60 + v, 0, ['#f7dfc4', '#dcc3a6'][v]), 60, roc, 2)); this.inst(this.caillou(71, 2, '#efcfa9'), roc, gr, 'affleurements', 330, true, this.caillou(71, 1, '#efcfa9'), 85, roc, 8); this.n = { bu: bu.length, ro: ro[0].length + ro[1].length, gr: gr.length, arbres: this.plus.length };
  }
  caillou(seed, det, col) {
    const q = new THREE.IcosahedronGeometry(1, det), P = q.attributes.position, nz = rnd(seed), pl = Array.from({ length: 11 }, () => [new THREE.Vector3(nz() - 0.5, nz() - 0.5, nz() - 0.5).normalize(), 0.62 + nz() * 0.28]), V = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { V.fromBufferAttribute(P, i); for (const [a, c] of pl) { const e = V.dot(a); if (e > c) V.addScaledVector(a, (c - e) * 0.93); } const l = 1 + 0.05 * Math.sin(V.x * 9) * Math.sin(V.y * 8); P.setXYZ(i, V.x * l, V.y * l * 0.66, V.z * l * 0.85); } q.computeVertexNormals(); const K = new Kit(); K.geo('rock', q, col); const g = K.meshes()[0].geometry, u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 1.6, u.getY(i) * 1.6); return g;
  }

  herbes() {
    const S = 128, c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'), r = rnd(41); [[192, 173, 136], [142, 141, 108]].forEach((k, v) => { g.save(); g.beginPath(); g.rect(v * S, 0, S, S); g.clip(); g.fillStyle = `rgba(${k},.012)`; g.fillRect(v * S, 0, S, S); g.lineCap = 'round'; for (let i = 0; i < 62; i++) { const x = v * S + 64 + (r() - 0.5) * 58, b = (r() - 0.5) * 84, h = 40 + r() * 78, f = 0.55 + r() * 0.62; g.strokeStyle = `rgb(${k.map(q => Math.min(255, q * f) | 0)})`; g.lineWidth = 1.3 + r() * 1.8; g.beginPath(); g.moveTo(x, 128); g.quadraticCurveTo(x + b * 0.18, 128 - h * 0.65, x + b, 128 - h); g.stroke(); if (r() < 0.24) { g.lineWidth = 3.4; g.beginPath(); g.moveTo(x + b * 0.86, 128 - h * 0.93); g.lineTo(x + b, 128 - h); g.stroke(); } } g.restore(); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = souffle(HAUT(new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.34, side: THREE.DoubleSide, vertexColors: true, emissive: '#fff2dc', emissiveMap: t, emissiveIntensity: 0.16 })), 'herbe', `float q = 1.0 - smoothstep( 29.0, 39.0, distance( ip.xz, cameraPosition.xz ) ); transformed *= q; float hq = position.y * position.y * 3.2;
        transformed.x += ( sin( uVent * 1.5 + ph ) + 0.5 * sin( uVent * 3.7 + ph * 2.1 ) ) * 0.085 * hq; transformed.z += sin( uVent * 1.9 + ph * 1.4 ) * 0.05 * hq;
        #ifdef USE_MAP
          vMapUv.x += step( 0.62, vTe ) * 0.5;
        #endif`, 'diffuseColor.rgb *= mix( 0.70, 1.0, fract( vTe * 7.3 ) );'); m.name = 'herbeSeche';
    const A = [[], [], [], [], []]; for (let i = 0; i < 3; i++) { const a = i * PI / 3 + 0.2, X = Math.cos(a) * 0.36, Z = Math.sin(a) * 0.36, o = A[0].length / 3; A[0].push(-X, -0.02, -Z, X, -0.02, Z, X * 1.1, 0.62, Z * 1.1, -X * 1.1, 0.62, -Z * 1.1); A[2].push(0.004, 0.004, 0.496, 0.004, 0.496, 0.996, 0.004, 0.996); for (let j = 0; j < 4; j++) { A[1].push(0, 1, 0); const v = j < 2 ? 0.62 : 1.12; A[3].push(v, v, v); } A[4].push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const gz = geo(...A), N = this.N = 1500, Np = this.Np = 520, I = this.H = new THREE.InstancedMesh(gz, m, N), J = this.P = new THREE.InstancedMesh(this.caillou(83, 0, '#e8d3b6'), M('rock'), Np); I.name = 'herbes'; J.name = 'cailloux'; I.receiveShadow = J.receiveShadow = true; this.game.scene.add(I, J); this.eh = this.game.reseau.pres(I, 41, null, 0, 0.6); this.ep = this.game.reseau.pres(J, 27, null, 0, 0.3); this.eh.n = this.ep.n = 0;
  }
  case(a, b, D) {
    const g = this.game, R = g.reseau, x = (a + hash(a, b, 2) - 0.5) * D, z = (b + hash(a, b, 3) - 0.5) * D; if (R.cl(x, z) || this.pris(x, z)) return 0; const bord = R.cl(x + 2.4, z) === 1 || R.cl(x - 2.4, z) === 1 || R.cl(x, z + 2.4) === 1 || R.cl(x, z - 2.4) === 1, ta = 0.5 + 0.5 * Math.sin(x * 0.071 + Math.sin(z * 0.053) * 2.1) * Math.sin(z * 0.083 + Math.sin(x * 0.047) * 1.7), pr = 0.05 + ss(0.5, 0.85, ta) * 0.5 + (bord ? 0.34 : 0), h = hash(a, b, 1); return h < pr || hash(a, b, 9) < (bord ? 0.62 : 0.16) ? [x, g.height(x, z), z, pr, bord, h] : 0;
  }
  semer(p) {
    const g = this.game, R = g.reseau, D = 1.9, r = 41, A = this.eh.A, B = this.ep.A, cx = Math.round(p.x / D), cz = Math.round(p.z / D), k = Math.ceil(r / D), NN = g.slow ? 850 : this.N, K = this.cases ||= new Map(); if (K.size > 20000) K.clear(); let n = 0, q = 0; const met = (T, i, x, y, z, a, s, v) => { const c = Math.cos(a) * s, e = Math.sin(a) * s, o = i * 16; T[o] = c; T[o + 1] = 0; T[o + 2] = -e; T[o + 3] = 0; T[o + 4] = 0; T[o + 5] = v; T[o + 6] = 0; T[o + 7] = 0; T[o + 8] = e; T[o + 9] = 0; T[o + 10] = c; T[o + 11] = 0; T[o + 12] = x; T[o + 13] = y; T[o + 14] = z; T[o + 15] = 1; };
    for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) {
      const a = cx + i, b = cz + j, cle = (a + 4096) * 8192 + b + 4096; let e = K.get(cle); if (e === undefined) K.set(cle, e = this.case(a, b, D)); if (!e) continue; const [x, y, z, pr, bord, h] = e, dx = x - p.x, dz = z - p.z, d = dx * dx + dz * dz; if (d > r * r) continue;
      if (h < pr && n < NN) { const s = 0.5 + hash(a, b, 4) * 0.75; met(A, n++, x, y, z, hash(a, b, 5) * 6.28, s, s * (0.6 + hash(a, b, 6) * 0.6)); if (h < pr * 0.45 && n < NN) { const X = x + hash(a, b, 7) - 0.5, Z = z + hash(a, b, 8) - 0.5; if (!R.cl(X, Z)) met(A, n++, X, y, Z, h * 40, s * 0.72, s * 0.55); } }
      if (d < 729 && q < this.Np && hash(a, b, 9) < (bord ? 0.62 : 0.16)) { const s = 0.028 + hash(a, b, 10) ** 3 * 0.15; met(B, q++, x + 0.4, y + s * 0.2, z - 0.3, hash(a, b, 11) * 6.28, s, s); if (bord && q < this.Np) { const X = x + hash(a, b, 12) * 1.4 - 0.7, Z = z + hash(a, b, 13) * 1.4 - 0.7; if (!R.cl(X, Z)) met(B, q++, X, y + 0.006, Z, h * 30, 0.035 + h * 0.03, 0.04); } }
    } this.eh.n = n; this.ep.n = q;
  }

  gravier(RG = this.game.reseau) {
    if (!this.mg) { const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rnd(57); g.fillStyle = '#c3a67e'; g.fillRect(0, 0, S, S); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '96,76,54' : '236,214,176'},${0.1 + r() * 0.22})`; g.fillRect(r() * S, r() * S, 1 + r() * 2.4, 1 + r() * 2.4); }
    for (let i = 0; i < 620; i++) { const x = r() * S, y = r() * S, w = 1.6 + r() ** 2.4 * 8.5, k = 0.6 + r() * 0.55, t = [[168, 146, 120], [140, 122, 104], [190, 164, 128], [122, 112, 102]][r() * 4 | 0], a = r() * 7; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (x + ox < -14 || x + ox > S + 14 || y + oy < -14 || y + oy > S + 14) continue; g.save(); g.translate(x + ox, y + oy); g.fillStyle = 'rgba(52,38,24,.5)'; g.beginPath(); g.ellipse(w * 0.22, w * 0.26, w, w * 0.78, a, 0, 7); g.fill(); g.fillStyle = `rgb(${t.map(q => q * k | 0)})`; g.beginPath(); g.ellipse(0, 0, w, w * 0.74, a, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,210,.22)'; g.beginPath(); g.ellipse(-w * 0.25, -w * 0.22, w * 0.5, w * 0.34, a, 0, 7); g.fill(); g.restore(); } }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = weathered(lit({ map: t, normalMap: M('rock').normalMap, normalScale: new THREE.Vector2(0.7, 0.7), roughness: 1, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 0, 'drift'); m.name = 'gravier'; this.mg = m; m.defines = { ...m.defines, MATTE: '' }; }
    const m = this.mg, R = RG, RV = this.game.reseau, K = new Map(), D = polygones.D, w = (s, k) => 0.55 + 0.45 * Math.sin(s * 0.33 + k) * Math.sin(s * 0.117 + k * 2.1); let nb = 0; const PK = R.pk.map(p => p.Z), parking = (x, z) => PK.some(Z => { let o = false; for (let i = 0, j = Z.length - 1; i < Z.length; j = i++) { const [a, b] = Z[i], [c, d] = Z[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) o = !o; } return o; });
    R.A.forEach((poly, k) => {
      const P = D(poly), n = P.length, Q = []; let s = 0; const nm = i => { const a = P[(i + n) % n], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.02) continue; const N0 = nm(i), N1 = nm(i - 1), c = Math.max(1, Math.ceil(l / 2.2)); for (let j = 0; j < c; j++) { const u = j / c, m0 = j ? N0 : [N0[0] + N1[0], N0[1] + N1[1]], e = Math.hypot(...m0) || 1; Q.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, m0[0] / e, m0[1] / e, s + l * u]); } s += l; } if (Q.length < 3) return; Q.push([...Q[0].slice(0, 4), s]);
      let sg = 0; for (const q of Q) { const a = R.cl(q[0] + q[2] * 0.7, q[1] + q[3] * 0.7), b = R.cl(q[0] - q[2] * 0.7, q[1] - q[3] * 0.7); if (a === 1 && b !== 1) sg--; if (b === 1 && a !== 1) sg++; } const g0 = sg < 0 ? -1 : 1; for (const q of Q) { q[2] *= g0; q[3] *= g0; q[6] = parking(q[0] - q[2] * 0.8, q[1] - q[3] * 0.8) ? 1 : 0; q[5] = R.cl(q[0] + q[2] * 0.75, q[1] + q[3] * 0.75) === 0 && RV.cl(q[0] + q[2] * 1.7, q[1] + q[3] * 1.7) === 0 && !R.vide?.(q[0] + q[2] * 2, q[1] + q[3] * 2) ? 1 : 0; }
      for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1]; if (!a[5] && !b[5] || Math.hypot(a[0] - b[0], a[1] - b[1]) > 6) continue; const id = Math.floor(a[0] / 110) + ',' + Math.floor(a[1] / 110); if (!K.has(id)) K.set(id, [[], [], [], [], []]); const T = K.get(id), o = T[0].length / 3; for (const q of [a, b]) { const v = w(q[4], k), L = [[q[6] ? -0.5 - v * 1.1 : -0.13, 0], [q[6] ? -0.12 : 0.1, 0.62 + v * 0.3], [0.5 + v * 0.5, 0.66 + v * 0.3], [1.3 + v * 1.5, 0]]; for (const [d, al] of L) { const x = q[0] + q[2] * d, z = q[1] + q[3] * d; T[0].push(x, 0.031, z); T[1].push(0, 1, 0); T[2].push(x / 1.15, z / 1.15); T[3].push(1, 1, 1, al * q[5]); } } const vx = b[0] - a[0], vz = b[1] - a[1], f = vx * a[3] - vz * a[2] > 0; for (let j = 0; j < 3; j++) { const p = o + j, e = o + 4 + j; f ? T[4].push(p, p + 1, e, p + 1, e + 1, e) : T[4].push(p, e, p + 1, p + 1, e, e + 1); } nb++; }
    });
    for (const [P, N, U, C, I] of K.values()) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); q.setIndex(I); const e = new THREE.Mesh(q, m); e.receiveShadow = true; e.renderOrder = 2; e.name = 'gravier'; this.game.scene.add(e); RV.voir(e, 150); } this.nb = nb;
  }

  ombres() {
    const g = this.game, sd = g.soleil, h = Math.hypot(sd.x, sd.z), ct = h / sd.y, dx = -sd.x / h, dz = -sd.z / h, { I, D, union, moins, expoly } = polygones, H = [], F = [], hull = P => { P = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), f = Q => { const L = []; for (const p of Q) { while (L.length > 1 && cr(L[L.length - 2], L[L.length - 1], p) <= 0) L.pop(); L.push(p); } L.pop(); return L; }; return [...f(P), ...f([...P].reverse())]; };
    for (const c of g.ctxs) for (const r of c.rooms || []) { const z = c.zone, Q = [[r.x0, r.z0], [r.x1, r.z0], [r.x1, r.z1], [r.x0, r.z1]].map(([a, b]) => [z.x + a * z.cos + b * z.sin, z.z - a * z.sin + b * z.cos]), l = (r.y1 + 0.5) * ct; H.push(I(hull([...Q, ...Q.map(([x, y]) => [x + dx * l, y + dz * l])]))); F.push(I(hull(Q))); }
    const P = [], U = [], J = []; for (const e of expoly(moins(union(H), union(F)))) { const O = D(e.outer).map(p => new THREE.Vector2(...p)), T = e.holes.map(q => D(q).map(p => new THREE.Vector2(...p))), V = [...O, ...T.flat()], o = P.length / 3; for (const v of V) { P.push(v.x, 0.165, v.y); U.push(0, 0); } for (const f of THREE.ShapeUtils.triangulateShape(O, T)) J.push(...f.map(i => i + o)); }
    for (const a of this.T) { const e = a.t === 'palmier' ? [5.2, 1.7] : a.t === 'olivier' ? [2.7, 1.75] : [3.8, 2.2], l = e[0] * a.s * ct, rr = e[1] * a.s, cx = a.x + dx * l, cz = a.z + dz * l, L = rr * Math.sqrt(1 + ct * ct * 0.35), o = P.length / 3; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(cx + dx * u * L - dz * v * rr, a.y0 + 0.165, cz + dz * u * L + dx * v * rr); U.push(u, v); } J.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(J);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { ...SOL, mac: { value: macroTex() }, dn: { value: g.cfg.fog.density } }, vertexShader: 'varying vec3 vP; varying vec2 vU; varying float vF; void main(){ vP = position; vU = uv; vec4 v = modelViewMatrix * vec4( position, 1.0 ); vF = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: 'uniform vec3 uC, uR, uU; uniform float uS, dn; uniform sampler2D mac; varying vec3 vP; varying vec2 vU; varying float vF; void main(){ vec3 d = vP - uC; vec2 e = 1.0 - abs( vec2( dot( d, uR ), dot( d, uU ) ) ) / uS; vec2 k = smoothstep( vec2( 0.0 ), vec2( 0.18 ), e ); float n = texture2D( mac, vP.xz * 0.22 ).g, a = smoothstep( 1.0, 0.62, length( vU ) + ( n - 0.5 ) * 0.7 * step( 0.001, dot( vU, vU ) ) ); a *= ( 1.0 - k.x * k.y ) * exp( -dn * dn * vF * vF ) * 0.52; if ( a < 0.004 ) discard; gl_FragColor = vec4( 0.030, 0.026, 0.034, a ); }' });
    const o = new THREE.Mesh(q, m); o.frustumCulled = false; o.renderOrder = 3; o.name = 'ombres_loin'; g.scene.add(o); this.om = o;
  }

  teinte(m) {
    const K = this.tm ||= new Map(); if (K.has(m)) return K.get(m); const n = m.name || '', c = m.color ? m.color.clone() : new THREE.Color(1, 1, 1), i = m.map?.image; let r = 1, g = 1, b = 1; if (/glass|verre|vitrine|carMir|miroir/i.test(n)) { r = 0.27; g = 0.26; b = 0.235; } else if (i?.moy) [r, g, b] = i.moy; else if (i?.data?.length) { const D = i.data; let q = 0; r = g = b = 0; for (let j = 0; j < D.length; j += 4 * 977) { r += (D[j] / 255) ** 2.2; g += (D[j + 1] / 255) ** 2.2; b += (D[j + 2] / 255) ** 2.2; q++; } r /= q; g /= q; b /= q; } else if (i && i.width && (typeof i.getContext === 'function' || i instanceof HTMLImageElement && i.complete)) { const v = document.createElement('canvas'); v.width = v.height = 8; const x = v.getContext('2d'); x.drawImage(i, 0, 0, 8, 8); const D = x.getImageData(0, 0, 8, 8).data; r = g = b = 0; for (let j = 0; j < 256; j += 4) { r += (D[j] / 255) ** 2.2 / 64; g += (D[j + 1] / 255) ** 2.2 / 64; b += (D[j + 2] / 255) ** 2.2 / 64; } } c.r *= r; c.g *= g; c.b *= b; K.set(m, c); return c;
  }
  silhouette(L, racine, aire, fin) {
    const P = [], N = [], K = [], J = [], A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), inv = racine.matrixWorld.clone().invert(), M = new THREE.Matrix4(), n3 = new THREE.Matrix3(); let avant = 0;
    for (const m of L) {
      const G = m.geometry, I = G.index?.array, p = G.attributes.position?.array, n = G.attributes.normal?.array, col = G.attributes.color, V = /glass|verre|vitrine/i.test(m.material.name); if (!I || !p || !n) continue; M.multiplyMatrices(inv, m.matrixWorld); n3.getNormalMatrix(M); const t = this.teinte(m.material), R = new Map(), Q = [], S = []; let s = 0, mx = -1, ar = 0; avant += I.length / 3;
      const pt = i => { if (R.has(i)) return R.get(i); const o = P.length / 3; A.fromArray(p, i * 3).applyMatrix4(M); P.push(A.x, A.y, A.z); A.fromArray(n, i * 3).applyMatrix3(n3).normalize(); N.push(A.x, A.y, A.z); if (col && !V) K.push(col.getX(i) * t.r, col.getY(i) * t.g, col.getZ(i) * t.b); else K.push(t.r, t.g, t.b); R.set(i, o); return o; }, clore = e => { if (e > s && ar > aire) for (let i = s; i < e; i += 3) if (S[i / 3] > fin) Q.push(I[i], I[i + 1], I[i + 2]); s = e; ar = 0; };
      for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], d = I[i + 2], lo = Math.min(a, b, d); if (lo > mx) clore(i); mx = Math.max(mx, a, b, d); A.fromArray(p, a * 3); B.fromArray(p, b * 3).sub(A); C.fromArray(p, d * 3).sub(A); const l = Math.max(B.length(), C.length(), B.distanceTo(C)), k = B.cross(C).length() / 2; ar += k; S[i / 3] = l ? 2 * k / l : 0; } clore(I.length); for (const i of Q) J.push(pt(i));
    }
    if (!J.length) return null; const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); G.setIndex(J); G.computeBoundingSphere(); const e = new THREE.Mesh(G, this.ml ||= weathered(lit({ vertexColors: true, roughness: 0.78, metalness: 0 }, 0.84), 0.4)); e.name = 'silhouette'; e.receiveShadow = true; e.visible = false; this.gain = (this.gain || 0) + avant - J.length / 3; return e;
  }
  carrosse(L, racine) {
    const G = {}, v = new THREE.Vector3(), inv = racine.matrixWorld.clone().invert(), M0 = new THREE.Matrix4(), n3 = new THREE.Matrix3(); let peint = null;
    for (const m of L) {
      const g = m.geometry, A = g.attributes, n = m.material.name; if (!g.index || !A.normal) continue; const k = n === 'carPaint' && A.color ? 'p' : /glass/i.test(n) ? 'v' : 'x'; if (k === 'p') peint ||= m.material; const a = G[k] ||= { p: [], n: [], u: [], c: [], i: [] }, t = k === 'p' ? { r: 1, g: 1, b: 1 } : this.teinte(m.material), o = a.p.length / 3, c = k === 'v' ? null : A.color; M0.multiplyMatrices(inv, m.matrixWorld); n3.getNormalMatrix(M0); const inverse = M0.determinant() < 0;
      for (let i = 0; i < A.position.count; i++) { v.fromBufferAttribute(A.position, i).applyMatrix4(M0); a.p.push(v.x, v.y, v.z); v.fromBufferAttribute(A.normal, i).applyMatrix3(n3).normalize(); a.n.push(v.x, v.y, v.z); c ? a.c.push(c.getX(i) * t.r, c.getY(i) * t.g, c.getZ(i) * t.b) : a.c.push(t.r, t.g, t.b); } const I = g.index.array; for (let i = 0; i < I.length; i += 3) inverse ? a.i.push(I[i] + o, I[i + 2] + o, I[i + 1] + o) : a.i.push(I[i] + o, I[i + 1] + o, I[i + 2] + o);
    }
    const R = reduire(G, 0.05), e = new THREE.Group(); e.name = 'silhouette'; e.visible = false; this.mx1 ||= lit({ vertexColors: true, roughness: 0.62, metalness: 0.1 }, 0.9); this.mv1 ||= lit({ color: '#20282c', roughness: 0.08, metalness: 0.55, side: THREE.DoubleSide }, 1.3);
    for (const [k, r] of Object.entries(R)) { const g = new THREE.BufferGeometry(); for (const [n, q] of [['position', r.p], ['normal', r.n], ['color', r.c]]) g.setAttribute(n, new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('lp', g.attributes.position); g.setIndex(r.i); g.computeBoundingSphere(); const m = new THREE.Mesh(g, k === 'p' ? peint : k === 'v' ? this.mv1 : this.mx1); m.name = 'loin_' + k; m.receiveShadow = true; e.add(m); } return e.children.length ? e : null;
  }
  alleger(c) { const O = c.outer; if (!O) return; c.L0 = []; const L = []; for (const m of O.children) { if (!m.isMesh || m.isInstancedMesh || !m.geometry.index) continue; const n = m.material.name; if (/^(ent|rayon|vet|aut|encre|immo|bar[AG]|mb|atlas|herbe|glow|asphalt|bitume|sand|pave|paint)/.test(n)) continue; c.L0.push(m); if (!/^(ao|drift)$/.test(n)) L.push(m); } c.L1 = this.silhouette(L, c.root, 0.045, 0.024); if (c.L1) O.add(c.L1); }
  loin(c, on) { if (c.lg === on || !c.L1) return; if (!on && c.zf && c.zf.etat !== 'monte' && c.zf.G.size) { c.zf.veut = performance.now(); if (c.lg) return; on = true; } c.lg = on; for (const m of c.L0) m.visible = !on; c.L1.visible = on; }
  auto(t, on, pres = true) {
    const b = t.m.body, W = t.m.ws || [], etat = on && pres ? 2 : pres ? 1 : 0; if (on) { const s = [t.m.paintMat?.color?.getHex(), t.m.perso && JSON.stringify(t.m.perso.cur), Object.values(t.an || {}).map(a => Array.isArray(a) ? Math.round(a[0] * 20) : '').join()].join('|'); if (pres && (!t.si || t.sk !== s) && t.lg !== true) { if (g0(this.game, t)) return; t.sk = s; if (t.si) { for (const m of t.si.children) m.geometry.dispose(); t.si.removeFromParent(); t.si = null; } b.visible = true; for (const w of W) if (w.st) w.st.visible = true; t.m.root.updateMatrixWorld(true); const L = []; t.m.root.traverseVisible(o => { if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && o.material.colorWrite !== false && !/^(carInt|carSeat|atlas|lamps|ao)$/.test(o.material?.name) && o.name !== 'contact') L.push(o); }); const e = this.carrosse(L, t.m.root); if (e) { t.si = e; t.m.root.add(e); } } }
    t.lg = on ? pres || t.lg === true : false; if (t.et === etat && !(etat === 2 && !t.si)) return; t.et = etat; if (etat === 2 && !t.si) return; b.visible = etat === 1; for (const w of W) if (w.st) w.st.visible = etat === 1; if (t.si) t.si.visible = etat === 2; for (const c of t.m.root.children) if (c.name === 'contact') c.visible = etat > 0;
  }

  maj(dt, T) { VENT.value = T; const p = this.game.cam.position; if (!this.hp || Math.hypot(p.x - this.hp[0], p.z - this.hp[1]) > 5) { this.hp = [p.x, p.z]; this.semer(p); this.game.vision.sale = 1; } }
}

const V1 = new THREE.Vector3();
const g0 = (g, t) => g.streamer?.dort(t);
class Vision {
  constructor(game) {
    const g = game; Object.assign(this, { game, n: 0, sale: 1, f: new THREE.Vector3(0, 0, -1), p: new THREE.Vector3(1e9, 0, 0), F: new THREE.Frustum(), M: new THREE.Matrix4(), c: new THREE.PerspectiveCamera(80, 1, 0.1, 900) });
    this.B = g.ctxs.map(x => { const [a, b, c, d] = g.mem.boite(x.lot), z = x.zone, q = new THREE.Box3(); for (const [u, v] of [[a, c], [b, c], [a, d], [b, d]]) q.expandByPoint(V1.set(z.x + u * z.cos + v * z.sin, 0, z.z - u * z.sin + v * z.cos)); q.min.y = -1; q.max.y = 9; q.expandByScalar(1.5); return { x, q }; });
  }
  maj() {
    const g = this.game, c = g.cam; c.getWorldDirection(V1); const tourne = V1.dot(this.f) < 0.978; if (++this.n < 10 && !tourne && !this.sale) return; this.n = 0; const P = c.getWorldPosition(this.c.position), bouge = P.distanceToSquared(this.p) > 6; if (!bouge && !tourne && !this.sale && V1.dot(this.f) > 0.9995) return; this.sale = 0; this.neuf = 1; this.f.copy(V1); this.p.copy(P);
    const e = this.c; e.fov = Math.min(140, c.fov + 24); e.aspect = Math.max(0.75, c.aspect); e.updateProjectionMatrix(); e.quaternion.setFromRotationMatrix(c.matrixWorld); e.updateMatrixWorld(true); this.F.setFromProjectionMatrix(this.M.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse));
    for (const { x, q } of this.B) { const d = q.distanceToPoint(P); x.vu = d < 7 || d < 55 && this.F.intersectsBox(q); } g.reseau.trier(P, this.f, Math.atan(Math.tan(c.fov * PI / 360) * c.aspect) + 0.3);
  }
}

export { ciel, montagnes, Paysage, Vision, SOL };
