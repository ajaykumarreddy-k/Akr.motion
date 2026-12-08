import * as THREE_SOURCE from 'three';

export async function createAsset(renderer,options={}){
const resources=new Set(),classes=new Map();const THREE=new Proxy(THREE_SOURCE,{get(target,key){const value=target[key];if(typeof value!=='function'||!/(?:Geometry|Material|Texture|RenderTarget)$|^PMREMGenerator$/.test(String(key)))return value;if(!classes.has(key))classes.set(key,new Proxy(value,{construct(Constructor,args){const instance=Reflect.construct(Constructor,args);resources.add(instance);if(key==='PMREMGenerator')for(const method of ['fromScene','fromEquirectangular','fromCubemap']){const original=instance[method].bind(instance);instance[method]=(...args)=>{const target=original(...args);resources.add(target);return target;};}return instance;}}));return classes.get(key);}});const disposeResources=root=>{root?.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]).filter(Boolean)){resources.add(m);for(const t of Object.values(m))if(t?.isTexture)resources.add(t);for(const u of Object.values(m.uniforms||{}))if(u.value?.isTexture)resources.add(u.value);}});for(const resource of resources)resource.dispose?.();resources.clear();};
try{const built=await(async()=>{



const scene=new THREE.Scene();



const NOISE = /* glsl */`
  vec2 hash2(vec2 p){
    p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)));
    return fract(sin(p)*43758.5453123)*2.0-1.0;
  }
  vec3 hash3(vec3 p){
    p = vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));
    return fract(sin(p)*43758.5453123)*2.0-1.0;
  }
  float hash1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123); }
  float gnoise(vec2 x){
    vec2 p = floor(x), w = fract(x);
    vec2 u = w*w*w*(w*(w*6.0-15.0)+10.0);
    float a = dot(hash2(p+vec2(0,0)), w-vec2(0,0));
    float b = dot(hash2(p+vec2(1,0)), w-vec2(1,0));
    float c = dot(hash2(p+vec2(0,1)), w-vec2(0,1));
    float d = dot(hash2(p+vec2(1,1)), w-vec2(1,1));
    return mix(mix(a,b,u.x), mix(c,d,u.x), u.y)*0.7+0.5;
  }
  float gnoise3(vec3 x){
    vec3 p = floor(x), w = fract(x);
    vec3 u = w*w*w*(w*(w*6.0-15.0)+10.0);
    float n = 0.0;
    for(int k=0;k<2;k++)for(int j=0;j<2;j++)for(int i=0;i<2;i++){
      vec3 o = vec3(float(i),float(j),float(k));
      float wgt = mix(1.0-u.x,u.x,o.x)*mix(1.0-u.y,u.y,o.y)*mix(1.0-u.z,u.z,o.z);
      n += wgt * dot(hash3(p+o), w-o);
    }
    return n*0.8+0.5;
  }
  float fbm(vec2 p, int oct){
    float s=0.0,a=0.5,n=0.0;
    for(int i=0;i<8;i++){ if(i>=oct) break; s+=a*gnoise(p); n+=a; p=p*2.03+11.7; a*=0.5; }
    return s/max(n,1e-4);
  }
  float fbm3(vec3 p, int oct){
    float s=0.0,a=0.5,n=0.0;
    for(int i=0;i<6;i++){ if(i>=oct) break; s+=a*gnoise3(p); n+=a; p=p*2.07+7.3; a*=0.5; }
    return s/max(n,1e-4);
  }
  float ridged3(vec3 p, int oct){
    float s=0.0,a=0.5,n=0.0;
    for(int i=0;i<6;i++){ if(i>=oct) break;
      s+=a*(1.0-abs(gnoise3(p)*2.0-1.0)); n+=a; p=p*2.11+5.7; a*=0.5; }
    return s/max(n,1e-4);
  }
  float ridged(vec2 p, int oct){
    float s=0.0,a=0.5,n=0.0;
    for(int i=0;i<8;i++){ if(i>=oct) break; s+=a*(1.0-abs(gnoise(p)*2.0-1.0)); n+=a; p=p*2.11+5.3; a*=0.5; }
    return s/max(n,1e-4);
  }
`;

function buildEnvironment() {
  /* Actual linear HDR cards produce broad white reflections on blade edges
     and lacquer. A canvas panorama capped the window at display white. */
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.045, 0.050, 0.060);
  const cards = [];
  function card(w, h, position, radiance) {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(...radiance),
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
    cards.push(mesh);
  }
  const windowFrame = new THREE.Group();
  windowFrame.position.set(-5.0, 4.2, 4.8);
  windowFrame.lookAt(0, 0, 0);
  for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
    const geo = new THREE.PlaneGeometry(1.24, 1.38);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(3.8, 3.55, 3.05),
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const pane = new THREE.Mesh(geo, mat);
    pane.position.set((col - 1.5) * 1.30, (row - 1) * 1.47, 0);
    windowFrame.add(pane);
    cards.push(pane);
  }
  studio.add(windowFrame);
  card(3.0, 5.4, [6.0, 1.6, 2.0], [0.52, 0.68, 0.90]);
  card(2.0, 4.6, [2.5, 2.2, -5.5], [1.50, 1.22, 0.88]);
  card(7.5, 2.2, [0, 6.0, 0], [0.52, 0.55, 0.60]);
  card(9.0, 9.0, [0, -4.0, 0], [0.18, 0.12, 0.07]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.025, 0.1, 40);
  pmrem.dispose();
  for (const mesh of cards) {
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
  return target.texture;
}

function mergeMeshes(meshes) {
  let vCount = 0,
    iCount = 0;
  for (const m of meshes) {
    vCount += m.geometry.attributes.position.count;
    iCount += m.geometry.index.count;
  }
  const pos = new Float32Array(vCount * 3),
    nor = new Float32Array(vCount * 3),
    uvs = new Float32Array(vCount * 2),
    idx = new Uint32Array(iCount);
  const nm = new THREE.Matrix3(),
    v = new THREE.Vector3();
  let vo = 0,
    io = 0;
  for (const m of meshes) {
    m.updateMatrix();
    const g = m.geometry,
      pa = g.attributes.position,
      na = g.attributes.normal,
      ua = g.attributes.uv;
    nm.getNormalMatrix(m.matrix);
    for (let i = 0; i < pa.count; i++) {
      v.fromBufferAttribute(pa, i).applyMatrix4(m.matrix);
      pos[(vo + i) * 3] = v.x;
      pos[(vo + i) * 3 + 1] = v.y;
      pos[(vo + i) * 3 + 2] = v.z;
      v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize();
      nor[(vo + i) * 3] = v.x;
      nor[(vo + i) * 3 + 1] = v.y;
      nor[(vo + i) * 3 + 2] = v.z;
      uvs[(vo + i) * 2] = ua.getX(i);
      uvs[(vo + i) * 2 + 1] = ua.getY(i);
    }
    const gi = g.index;
    for (let i = 0; i < gi.count; i++) idx[io + i] = gi.getX(i) + vo;
    vo += pa.count;
    io += gi.count;
    g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

const lacCoat = {
  value: 1
};
const lacWipe = {
  front: {
    value: 0
  },
  yc: {
    value: 0
  },
  band: {
    value: 0.05
  },
  slope: {
    value: 0
  },
  psi: {
    value: 0
  },
  sig: {
    value: 1
  },
  ring: {
    value: Array.from({
      length: 5
    }, () => new THREE.Vector2())
  },
  hollow: {
    value: 1
  },
  on: {
    value: 0
  },
  fill: {
    value: 0
  },
  polish: {
    value: 1
  },
  gold: {
    value: 1
  },
  k: {
    value: 0
  }
};
let urushiBowl = null,
  urushiFoot = null,
  urushiBrush = null,
  urushiPaint = () => {},
  urushiClear = null;
let urushiHair = null,
  urushiMeasure = () => {},
  urushiSpin = () => 0;
const st6 = new THREE.Group();
st6.position.set(35.0, 0, -3.9);
st6.rotation.set(-0.016, 0.130, -0.008);
{
  function lacquerMat(base, gold, coat = lacCoat, wipe = lacWipe) {
    const m = new THREE.MeshPhysicalMaterial({
      color: base,
      roughness: 0.13,
      metalness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.065,
      ior: 1.52
    });
    m.envMapIntensity = 1.35;
    m.onBeforeCompile = sh => {
      sh.uniforms.uCoat = coat;
      const zero = {
        value: 0
      };
      const zv = {
        value: new THREE.Vector2()
      };
      sh.uniforms.uFrontN = wipe.front || zero;
      sh.uniforms.uSlope = wipe.slope || zero;
      sh.uniforms.uPsi = wipe.psi || zero;
      sh.uniforms.uSig = wipe.sig || zero;
      sh.uniforms.uEven = wipe.even || zero;
      sh.uniforms.uRing = wipe.ring || {
        value: Array.from({
          length: 5
        }, () => zv.value)
      };
      sh.uniforms.uHollow = wipe.hollow || zero;
      sh.uniforms.uYc = wipe.yc || zero;
      sh.uniforms.uBand = wipe.band || zero;
      sh.uniforms.uWipeOn = wipe.on;
      sh.uniforms.uFill = wipe.fill || zero;
      sh.uniforms.uPolish = wipe.polish;
      sh.uniforms.uPassK = wipe.k || zero;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;\nvarying vec3 vWP;\nvarying float vOut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;\nvWP = (modelMatrix*vec4(transformed,1.0)).xyz;\nvOut = dot(normal, normalize(vec3(position.x,0.0,position.z)+1e-5));');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;\nvarying vec3 vWP;\nvarying float vOut;\nuniform float uCoat, uFrontN, uYc, uBand, uWipeOn, uFill, uPolish, uPassK, uSlope, uPsi, uSig, uEven, uHollow;\nuniform vec2 uRing[5];\n' + NOISE + `
          /* the band of wall (bowl y, low to high) under the hair psi into a
             pass: on ring k for a turn, then stepping to the next over uSig */
          vec2 lacRing(float psi){
            float q = max(psi, 0.0), per = 6.2831853 + uSig;
            float k = min(floor(q/per), 4.0), w = q - k*per;
            float t = k > 3.5 ? 0.0 : clamp((w - 6.2831853)/max(uSig, 1e-3), 0.0, 1.0);
            t = t*t*(3.0 - 2.0*t);
            int i = int(k);
            return mix(uRing[i], uRing[min(i + 1, 4)], t);
          }`).replace('#include <color_fragment>', `
          #include <color_fragment>
          /* round the bowl, but flat across its middle: an angle sampled at the
             axis pinches into a star */
          float rAx = length(vOP.xz);
          vec2 lp = mix(vec2(vOP.x, vOP.z)*9.0, vec2(atan(vOP.z, vOP.x)*1.4, vOP.y*5.0), smoothstep(0.05, 0.16, rAx));
          /* the red ground showing through where the black is polished thin.
             Early coats are mostly ground; forty of them bury it. */
          float thin = smoothstep(0.42, 0.86, fbm(lp*2.2, 3));
          /* Three coats, each laid by a pass of the brush. The inside (which
             the brush never touches in view) and the foot darken evenly over
             the pass, so they carry no seam; the outside is coated exactly
             where the hair has been. */
          float outside = smoothstep(-0.05, 0.10, vOut)*(1.0 - uEven);
          /* and on the bowl, only its outer wall: the inside, floor and all,
             is never under the hair (its floor faces up, as the rim does) */
          { float oc = 1.0 - (vOP.y + 0.205)/0.445;
            float oR = 0.125 + 0.365*sqrt(max(0.0, 1.0 - oc*oc));
            outside *= mix(1.0, smoothstep(-0.012, -0.004, length(vOP.xz) - oR), uHollow); }
          /* The bowl turns under the hake ring by ring. A point is coated
             once the hair's leading edge has passed it — dF behind it, round
             the bowl in its own turning frame — while the hair's band was at
             its height. The rings run on from each other, so what a pass has
             laid is one band, from the ring it began on to the one the hair
             is on now. The edge is a brush's, not a ruled line: tipped as the
             hake is, parted into clumps, combed out into single hairs. */
          float yl = vOP.y, dF = 0.0, psiA = 0.0, inA = 0.0, cov = 0.0, lacCt = 1.0;
          /* only while a pass is under way: the rest of the time none of
             this is on the bowl */
          if (uWipeOn > 0.5){
            float phiL = atan(vOP.x, vOP.z);
            float clump = (fbm(vec2(yl*34.0, 1.7), 2) - 0.5)*0.10 + (fbm(vec2(yl*240.0, 4.2), 2) - 0.5)*0.07;
            float fe = uFrontN + uSlope*clamp(yl - uYc, -uBand, uBand) + clump;
            dF = mod(fe - phiL, 6.2831853);
            psiA = uPsi - dF;
            /* the hair was last here psiA into the pass, on band bA; a turn
               or more before that (if the pass is that old) it ran the rings
               from bB, the first, to b1, the last before this */
            vec2 bA = lacRing(psiA), b1 = lacRing(psiA - 6.2831853), bB = lacRing(mod(max(psiA, 0.0), 6.2831853));
            vec2 bO = vec2(min(b1.x, bB.x), max(b1.y, bB.y));
            float older = step(6.2831853, psiA);
            /* the band's top and bottom are where the end hairs ran: combed
               along the stroke. Noise round the bowl in x/z, so it closes
               with no seam at the back */
            vec2 rr = vOP.xz/max(rAx, 1e-3);
            float eF = (fbm(rr*38.0 + 7.7, 2) - 0.5)*0.010;
            float eLo = (fbm(rr*5.0 + 3.1, 2) - 0.5)*0.016 + eF, eHi = (fbm(rr*5.0 + 9.4, 2) - 0.5)*0.016 - eF;
            float aaY = 0.0015 + fwidth(yl);
            inA = smoothstep(bA.x + eLo - aaY, bA.x + eLo + aaY, yl)*(1.0 - smoothstep(bA.y + eHi - aaY, bA.y + eHi + aaY, yl));
            float inO = older*smoothstep(bO.x + eLo - aaY, bO.x + eLo + aaY, yl)*(1.0 - smoothstep(bO.y + eHi - aaY, bO.y + eHi + aaY, yl));
            float aa = 0.004 + min(fwidth(phiL), 0.02);   /* not across the seam at the back */
            /* thin just inside each edge, where the hairs parted, and
               levelling to a full coat a little way in */
            float hl = fbm(vec2(yl*150.0, 6.1), 2), hlR = fbm(rr*90.0 + 2.2, 2);
            cov = smoothstep(0.0, aa, dF)*smoothstep(0.0, aa, psiA)*inA
              *mix(0.45 + 0.55*smoothstep(0.35, 0.60, hl), 1.0, smoothstep(0.0, 0.10, dF)*smoothstep(0.0, 0.22, psiA));
            cov = max(cov, inO);
            float lo = min(bA.x, mix(bA.x, bO.x, older)) + eLo, hi = max(bA.y, mix(bA.y, bO.y, older)) + eHi;
            cov *= mix(0.45 + 0.55*smoothstep(0.35, 0.60, hlR), 1.0, smoothstep(0.0, 0.012, yl - lo)*smoothstep(0.0, 0.012, hi - yl));
            /* where the hake is on the wall now its hair lies over the band
               it is laying, and the lacquer just round it — a few mm ahead of
               where it presses and past its top and bottom edges — sits in
               its shade; the rest is covered by the hair itself */
            vec2 bN = lacRing(uPsi);
            float ang = dF < 3.1415927 ? dF : dF - 6.2831853;
            float onA = smoothstep(-0.022, -0.003, ang)*(1.0 - smoothstep(0.06, 0.10, ang));
            float onY = smoothstep(bN.x - 0.008, bN.x + 0.002, yl)*(1.0 - smoothstep(bN.y - 0.002, bN.y + 0.008, yl));
            lacCt = 1.0 - 0.38*onA*onY*step(uPassK, 0.999)*(1.0 - uFill)*(1.0 - uEven);
          }
          float laidOut = uWipeOn*max(cov, uFill);
          float coats = (1.0 - uEven)*mix(1.0, outside, uHollow)*clamp((uCoat*3.0 + laidOut)/3.0, 0.0, 1.0);
          /* how long since the hair was last here: this turn on the band it
             is laying, a turn or more on the rings above it */
          float age = dF + 6.2831853*(1.0 - inA);
          /* wet: glossier and deeper than the cured coat under it for a
             hand's width behind the hair, combed there into fine lines
             along the stroke by the hairs that laid it, and levelling out
             behind that */
          float fresh = uWipeOn*cov*outside*(1.0 - uFill);
          float wetN = 1.0 - smoothstep(0.16, 0.42, age);
          float wet = fresh*(0.35 + 0.65*wetN);
          float drag = fresh*(1.0 - smoothstep(0.10, 1.40, age));
          float lines = (fbm(vec2(yl*46.0, age*0.8), 2) - 0.5)*0.6 + (fbm(vec2(yl*165.0, age*0.5 + 3.0), 2) - 0.5)*(0.4 + 0.8*wetN);
          /* a low bead where the coat stops: a touch deeper and glossier,
             never a bright line */
          float bead = fresh*inA*(1.0 - smoothstep(0.004, 0.022, min(dF, psiA)));
          /* each coat a clear step darker */
          thin = mix(0.92, thin*0.16, pow(coats, 0.50));   /* red → ox-blood → near black */
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.045,0.030), thin);
          /* wet lacquer is deeper than cured, most of all just behind the
             hair; it lightens to its step as the pass ends and it cures */
          float deep = fresh*(0.12 + 0.18*wetN);
          diffuseColor.rgb *= (1.0 + lines*1.1*drag)*(1.0 - deep)*(1.0 - 0.18*bead)*lacCt;
          /* The gold ornament is drawn on the vessel below. Here the lacquer
             retains only the faint, directional traces of its polishing. */
          float polish=sin(lp.x*91.0+sin(lp.y*9.0)*0.5);
          float polishAA=(1.0-smoothstep(0.20,0.85,fwidth(lp.x*91.0)))*smoothstep(0.10, 0.20, rAx);
          diffuseColor.rgb *= 1.0+polish*0.008*polishAA;
          float lacDust = 0.0;
        `).replace('#include <roughnessmap_fragment>', `
                 #include <roughnessmap_fragment>
                 /* each coat is polished back: the shine is the last thing to arrive */
                 roughnessFactor = mix(0.34, roughnessFactor, max(uPolish, 1.0 - outside));
                 roughnessFactor = mix(roughnessFactor, 0.05, wet);
                 roughnessFactor = mix(roughnessFactor, 0.04, bead*0.6);
                 roughnessFactor = clamp(roughnessFactor + lines*0.40*drag, 0.04, 1.0);
                 roughnessFactor = mix(roughnessFactor, 0.30, lacDust);`).replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
                 #ifdef USE_CLEARCOAT
                 material.clearcoatRoughness = min(material.clearcoatRoughness + 0.16*(1.0 - max(uPolish, 1.0 - outside))*(1.0 - max(wet, bead)), 1.0);
                 #endif`).replace('#include <aomap_fragment>', `#include <aomap_fragment>
                 {
                   float lacC = 1.0 - (vOP.y + 0.205)/0.445;
                   float lacRo = 0.125 + 0.365*sqrt(max(0.0, 1.0 - lacC*lacC));
                   float lacIn = uHollow*step(length(vOP.xz), lacRo - 0.012)*step(vOP.y, 0.235)*step(-0.195, vOP.y);
                   float lacOcc = mix(1.0, mix(0.22, 1.0, smoothstep(-0.18, 0.23, vOP.y)), lacIn);
                   reflectedLight.indirectDiffuse *= lacOcc*lacCt; reflectedLight.indirectSpecular *= lacOcc*lacCt;
                 }`).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = mix(metalnessFactor, 0.85, lacDust);');
    };
    return m;
  }
  const bowlMat = lacquerMat(0x1a0906, 'vec3(0.78,0.60,0.26)');
  const prof = [new THREE.Vector2(0, -0.205), new THREE.Vector2(0.080, -0.205)];
  for (let i = 0; i <= 48; i++) {
    const a = i / 48 * Math.PI * 0.5;
    prof.push(new THREE.Vector2(0.125 + 0.365 * Math.sin(a), -0.205 + 0.445 * (1 - Math.cos(a))));
  }
  for (let i = 1; i <= 16; i++) {
    const a = i / 16 * Math.PI;
    prof.push(new THREE.Vector2(0.476 + 0.014 * Math.cos(a), 0.240 + 0.014 * Math.sin(a)));
  }
  for (let i = 47; i >= 1; i--) {
    const a = i / 48 * Math.PI * 0.5;
    prof.push(new THREE.Vector2(0.462 * Math.pow(Math.sin(a), 0.8), -0.180 + 0.420 * (1 - Math.cos(a))));
  }
  prof.push(new THREE.Vector2(0, -0.180));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 160), bowlMat);
  bowl.position.set(-0.10, -0.70, 0.22);
  bowl.castShadow = true;
  bowl.receiveShadow = true;
  st6.add(bowl);
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe9c071,
    roughness: 0.24,
    metalness: 1.0,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10,
    transparent: true,
    depthWrite: false
  });
  goldMat.onBeforeCompile = sh => {
    sh.uniforms.uGold = lacWipe.gold;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGUv;varying vec3 vGP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGUv=uv;vGP=position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGold;varying vec2 vGUv;varying vec3 vGP;').replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
        /* uv.y carries when each stroke starts: stems (0–10), leaves (10–20),
           seed heads (20–30), the lip ring (30–); uv.x runs along the stroke
           from its base. Four even stages of the gold's clock: the stems,
           then leaves budding off them, then the rest, then the lip. */
        float kind=floor(vGUv.y/10.0), st=vGUv.y - kind*10.0;
        float dur=kind < 0.5 ? 0.19 : (kind < 1.5 ? 0.22 : (kind < 2.5 ? 0.10 : 0.25));
        float r=clamp((uGold - st)/dur, 0.0, 1.0)*1.05;
        diffuseColor.a*=1.0 - smoothstep(r - 0.04, r, vGUv.x);
        if (diffuseColor.a < 0.004) discard;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = (kind > 0.5 && kind < 1.5) ? 0.46 : roughnessFactor;');
  };
  const motif = [];
  const onBowl = (x, t, lift = 0.0012) => {
    const a = Math.max(0.035, Math.min(0.97, t)) * Math.PI / 2;
    const r = 0.125 + 0.365 * Math.sin(a) + lift,
      theta = Math.PI / 2 + x * 1.42;
    return new THREE.Vector3(Math.cos(theta) * r, -0.205 + 0.445 * (1 - Math.cos(a)), Math.sin(theta) * r);
  };
  const stems = [];
  const stem = (coords, radius) => {
    const path2 = new THREE.CatmullRomCurve3(coords.map(([x, t]) => new THREE.Vector3(x, t, 0)));
    const t0 = stems.length * 0.03,
      pts = [];
    const path = new THREE.CatmullRomCurve3(Array.from({
      length: 49
    }, (_, i) => {
      const p = path2.getPoint(i / 48);
      pts.push([p.x, p.y, i / 48]);
      return onBowl(p.x, p.y);
    }));
    stems.push({
      t0,
      pts
    });
    const g = new THREE.TubeGeometry(path, 64, radius, 5, false),
      uvs = g.attributes.uv;
    for (let i = 0; i < uvs.count; i++) uvs.setY(i, t0);
    motif.push(new THREE.Mesh(g, goldMat));
  };
  const leafStart = (x, t) => {
    let best = 1e9,
      st = 0;
    for (const S of stems) for (const [sx, sy, u] of S.pts) {
      const d = (sx - x) * (sx - x) + (sy - t) * (sy - t);
      if (d < best) {
        best = d;
        st = S.t0 + 0.19 + Math.max(0, u - 0.2) * 0.20;
      }
    }
    return st;
  };
  const leaf = (x0, t0, x1, t1, width, seed = -1) => {
    if (seed < 0) {
      let best = 1e9,
        bx = x0,
        by = t0;
      for (const S of stems) for (const [sx, sy] of S.pts) {
        const d = (sx - x0) * (sx - x0) + (sy - t0) * (sy - t0);
        if (d < best) {
          best = d;
          bx = sx;
          by = sy;
        }
      }
      x1 += bx - x0;
      t1 += by - t0;
      x0 = bx;
      t0 = by;
    }
    const code = seed >= 0 ? 20.0 + seed : 10.0 + leafStart(x0, t0);
    const pos = [],
      uv = [],
      idx = [],
      dx = x1 - x0,
      dy = t1 - t0,
      len = Math.hypot(dx, dy),
      nx = -dy / len,
      ny = dx / len;
    for (let k = 0; k <= 16; k++) {
      const u = k / 16,
        belly = Math.pow(Math.sin(Math.PI * (0.09 + 0.91 * u)), 0.85) * width;
      const bend = Math.sin(Math.PI * u) * width * 0.40;
      for (const s of [-1, 1]) {
        const p = onBowl(x0 + dx * u + nx * (belly * s + bend), t0 + dy * u + ny * (belly * s + bend), 0.0016);
        pos.push(p.x, p.y, p.z);
        uv.push(u, code);
      }
    }
    for (let k = 0; k < 16; k++) {
      const a = k * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, goldMat);
    motif.push(m);
  };
  stem([[-0.72, 0.18], [-0.48, 0.33], [-0.21, 0.51], [0.08, 0.68], [0.39, 0.80]], 0.0026);
  const R0 = stems[0].pts[4];
  stem([[R0[0], R0[1]], [-0.22, 0.33], [0.16, 0.46], [0.48, 0.68], [0.58, 0.87]], 0.0021);
  stem([[R0[0], R0[1]], [-0.57, 0.45], [-0.38, 0.68], [-0.20, 0.85]], 0.0019);
  for (const l of [[-.49, .33, -.78, .51, .034], [-.43, .38, -.25, .27, .026], [-.32, .44, -.53, .62, .037], [-.17, .53, .05, .44, .027], [-.08, .59, -.22, .76, .029], [.11, .69, .38, .64, .025], [.29, .77, .43, .89, .022], [-.14, .35, .05, .25, .023], [.08, .43, .31, .39, .030], [.26, .51, .17, .68, .024], [.43, .64, .69, .61, .029], [.53, .76, .73, .83, .023], [-.55, .49, -.78, .64, .027], [-.43, .63, -.27, .57, .022], [-.33, .74, -.49, .88, .022]]) leaf(...l);
  for (const [si, dir] of [[0, 1], [1, -1], [2, 1]]) for (let j = 0; j < 4; j++) {
    const P = stems[si].pts,
      want = 0.010 + j * 0.026;
    let k = P.length - 1,
      run = 0;
    while (k > 0 && run < want) {
      run += Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]);
      k--;
    }
    const side = j % 2 ? 1 : -1,
      bx = P[k][0],
      by = P[k][1];
    leaf(bx, by, bx + side * 0.024 + dir * 0.010, by - 0.032, 0.0065, 0.50 + stems[si].t0 + j * 0.025);
  }
  goldMat.side = THREE.DoubleSide;
  const goldOrnament = new THREE.Mesh(mergeMeshes(motif), goldMat);
  goldOrnament.renderOrder = 2;
  goldOrnament.rotation.y = -Math.PI * 1.35;
  bowl.add(goldOrnament);
  const lipGeo = new THREE.TorusGeometry(0.482, 0.0032, 8, 160);
  for (let i = 0; i < lipGeo.attributes.uv.count; i++) lipGeo.attributes.uv.setY(i, 30.75);
  const lip = new THREE.Mesh(lipGeo, goldMat);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 0.250;
  bowl.add(lip);
  const footProf = [[0.115, -0.0225], [0.168, -0.0225], [0.175, -0.018], [0.174, -0.012], [0.155, 0.020], [0.150, 0.024], [0.125, 0.024], [0.120, 0.018], [0.111, -0.016], [0.115, -0.0225]];
  const foot = new THREE.Mesh(new THREE.LatheGeometry(footProf.map(([r, y]) => new THREE.Vector2(r, y)), 96), lacquerMat(0x1a0906, 'vec3(0.78,0.60,0.26)', lacCoat, {
    on: lacWipe.on,
    k: lacWipe.k,
    fill: lacWipe.fill,
    polish: lacWipe.polish,
    gold: lacWipe.gold,
    sig: lacWipe.sig,
    even: {
      value: 1
    }
  }));
  foot.position.set(-0.10, -0.928, 0.22);
  foot.castShadow = true;
  foot.receiveShadow = true;
  st6.add(foot);
  urushiBowl = bowl;
  urushiFoot = foot;
}
{}
st6.name = 'st6';

const selected=[urushiBowl,urushiFoot],root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment(),viewDirection:new THREE.Vector3(.9,.45,-.45)};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
