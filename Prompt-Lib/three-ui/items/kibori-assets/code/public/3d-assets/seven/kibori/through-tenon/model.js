import * as THREE_SOURCE from 'three';

export async function createAsset(renderer,options={}){
const resources=new Set(),classes=new Map();const THREE=new Proxy(THREE_SOURCE,{get(target,key){const value=target[key];if(typeof value!=='function'||!/(?:Geometry|Material|Texture|RenderTarget)$|^PMREMGenerator$/.test(String(key)))return value;if(!classes.has(key))classes.set(key,new Proxy(value,{construct(Constructor,args){const instance=Reflect.construct(Constructor,args);resources.add(instance);if(key==='PMREMGenerator')for(const method of ['fromScene','fromEquirectangular','fromCubemap']){const original=instance[method].bind(instance);instance[method]=(...args)=>{const target=original(...args);resources.add(target);return target;};}return instance;}}));return classes.get(key);}});const disposeResources=root=>{root?.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]).filter(Boolean)){resources.add(m);for(const t of Object.values(m))if(t?.isTexture)resources.add(t);for(const u of Object.values(m.uniforms||{}))if(u.value?.isTexture)resources.add(u.value);}});for(const resource of resources)resource.dispose?.();resources.clear();};
try{const built=await(async()=>{





function pass(mat,target){const scene=new THREE.Scene(),geo=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geo,mat);scene.add(mesh);const previous=renderer.getRenderTarget();renderer.setRenderTarget(target||null);renderer.render(scene,new THREE.OrthographicCamera(-1,1,1,-1,0,1));renderer.setRenderTarget(previous);geo.dispose();}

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

const QUAD_VS = /* glsl */`
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const quadGeo = new THREE.PlaneGeometry(2, 2);

const quadMesh = new THREE.Mesh(quadGeo, new THREE.MeshBasicMaterial());

let woodFieldTarget = null;

let woodMaterialSerial = 0;

function getWoodField() {
  if (woodFieldTarget) return woodFieldTarget.texture;
  woodFieldTarget = new THREE.WebGLRenderTarget(1024, 1024, {
    type: THREE.UnsignedByteType,
    depthBuffer: false,
    stencilBuffer: false,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: true,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping
  });
  woodFieldTarget.texture.name = 'Shared timber anatomy field';
  woodFieldTarget.texture.colorSpace = THREE.NoColorSpace;
  const bake = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: NOISE + `
      varying vec2 vUv;
      float periodicNoise(vec2 x){
        vec2 p=floor(x),w=fract(x),u=w*w*w*(w*(w*6.0-15.0)+10.0);
        float a=dot(hash2(mod(p,64.0)),w);
        float b=dot(hash2(mod(p+vec2(1,0),64.0)),w-vec2(1,0));
        float c=dot(hash2(mod(p+vec2(0,1),64.0)),w-vec2(0,1));
        float d=dot(hash2(mod(p+vec2(1,1),64.0)),w-vec2(1,1));
        return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)*0.70+0.5;
      }
      void main(){
        vec2 p=vUv*64.0;
        float n=periodicNoise(p);
        float f=n*0.60+periodicNoise(p*2.0+9.0)*0.27
                    +periodicNoise(p*4.0+27.0)*0.13;
        gl_FragColor=vec4(n,f,periodicNoise(p+vec2(31.7,11.9)),1.0);
      }`,
    depthTest: false,
    depthWrite: false
  });
  const target = renderer.getRenderTarget(),
    oldMaterial = quadMesh.material;
  try {
    pass(bake, woodFieldTarget);
  } finally {
    renderer.setRenderTarget(target);
    quadMesh.material = oldMaterial;
    bake.dispose();
  }
  return woodFieldTarget.texture;
}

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

let jointBeam = null,
  jointWedge = null,
  jointPegs = null,
  jointMallet = null,
  jointSling = null;
const st3 = new THREE.Group();
st3.position.set(14.0, 0, 0);
{
  const JX = 0.05,
    JR = 0.26;
  const PW = 0.265,
    PF = -0.93,
    SH = -0.09;
  const TW = 0.128,
    TD = 0.140,
    TT = 0.36;
  const B0 = -0.09,
    B1 = 0.19,
    BD = 0.255;
  const XL = -0.215,
    XR = 0.62;
  const GAP = 0.0015,
    MC = 0.007;
  const WL = 0.35,
    WH0 = 0.081,
    WH1 = 0.045,
    WW = 0.070;
  const W_HOME = -TW / 2 - 0.045,
    W_DRIVE = 0.12;
  const slotTop = x => B1 + WH0 + (WH1 - WH0) * (x - W_HOME) / WL;
  function kgPrism(ol, holes, z0, z1, c0, c1, sharp = [], hc = 0) {
    const P = [],
      N = [],
      I = [];
    const unit = (x, y) => {
      const l = Math.hypot(x, y) || 1;
      return [x / l, y / l];
    };
    const unit3 = (x, y, z) => {
      const l = Math.hypot(x, y, z) || 1;
      return [x / l, y / l, z / l];
    };
    const smooth = r => r.map((b, i) => {
      const n = r.length,
        a = r[(i + n - 1) % n],
        c = r[(i + 1) % n];
      const d0 = unit(b[0] - a[0], b[1] - a[1]),
        d1 = unit(c[0] - b[0], c[1] - b[1]);
      return d0[0] * d1[0] + d0[1] * d1[1] > 0.92;
    });
    const inset = (r, off) => r.map((b, i) => {
      const n = r.length,
        a = r[(i + n - 1) % n],
        c = r[(i + 1) % n];
      const d0 = unit(b[0] - a[0], b[1] - a[1]),
        d1 = unit(c[0] - b[0], c[1] - b[1]);
      const o0 = off[(i + n - 1) % n],
        o1 = off[i];
      const p0 = [b[0] - d0[1] * o0, b[1] + d0[0] * o0],
        p1 = [b[0] - d1[1] * o1, b[1] + d1[0] * o1];
      const cr = d0[0] * d1[1] - d0[1] * d1[0];
      if (Math.abs(cr) < 1e-4) return [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      const t = ((p1[0] - p0[0]) * d1[1] - (p1[1] - p0[1]) * d1[0]) / cr;
      return [p0[0] + d0[0] * t, p0[1] + d0[1] * t];
    });
    const band = (rA, zA, rB, zB, sm, hole) => {
      const n = rA.length,
        fn = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const ax = rA[i][0],
          ay = rA[i][1],
          bx = rA[j][0],
          by = rA[j][1];
        const cx = rB[j][0],
          cy = rB[j][1],
          dx = rB[i][0],
          dy = rB[i][1];
        const u = [cx - ax, cy - ay, zB - zA],
          v = [dx - bx, dy - by, zB - zA];
        let f = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const l = Math.hypot(...f) || 1;
        f = f.map(t => (hole ? -t : t) / l);
        fn.push(f);
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n,
          f = fn[i];
        const nv = (k, other) => sm[k] ? unit3(f[0] + other[0], f[1] + other[1], f[2] + other[2]) : f;
        const ni = nv(i, fn[(i + n - 1) % n]),
          nj = nv(j, fn[j]);
        const o = P.length / 3;
        P.push(rA[i][0], rA[i][1], zA, rA[j][0], rA[j][1], zA, rB[j][0], rB[j][1], zB, rB[i][0], rB[i][1], zB);
        N.push(...ni, ...nj, ...nj, ...ni);
        if (hole) I.push(o, o + 2, o + 1, o, o + 3, o + 2);else I.push(o, o + 1, o + 2, o, o + 2, o + 3);
      }
    };
    const cap = (ring, hs, z, up) => {
      const v2 = r => r.map(q => new THREE.Vector2(q[0], q[1]));
      const all = [ring, ...hs].flat();
      const tris = THREE.ShapeUtils.triangulateShape(v2(ring), hs.map(v2));
      const o = P.length / 3;
      for (const q of all) {
        P.push(q[0], q[1], z);
        N.push(0, 0, up ? 1 : -1);
      }
      for (const [a, b, c] of tris) {
        const s = (all[b][0] - all[a][0]) * (all[c][1] - all[a][1]) - (all[b][1] - all[a][1]) * (all[c][0] - all[a][0]);
        if (s > 0 === up) I.push(o + a, o + b, o + c);else I.push(o + a, o + c, o + b);
      }
    };
    const sm = smooth(ol),
      off = c => ol.map((_, i) => sharp[i] ? 0 : c);
    const top = c1 > 0 ? inset(ol, off(c1)) : ol,
      bot = c0 > 0 ? inset(ol, off(c0)) : ol;
    band(ol, z0 + c0, ol, z1 - c1, sm, false);
    if (c1 > 0) band(ol, z1 - c1, top, z1, sm, false);
    if (c0 > 0) band(bot, z0, ol, z0 + c0, sm, false);
    const hT = [],
      hB = [];
    for (const h of holes) {
      const hs = smooth(h),
        e1 = c1 > 0 ? hc : 0,
        e0 = c0 > 0 ? hc : 0;
      const t = e1 ? inset(h, h.map(() => -e1)) : h,
        b = e0 ? inset(h, h.map(() => -e0)) : h;
      band(h, z0 + e0, h, z1 - e1, hs, true);
      if (e1) band(h, z1 - e1, t, z1, hs, true);
      if (e0) band(b, z0, h, z0 + e0, hs, true);
      hT.push(t);
      hB.push(b);
    }
    cap(top, hT, z1, true);
    cap(bot, hB, z0, false);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2));
    g.setIndex(I);
    return g;
  }
  function kgLoft(st, faceted) {
    const m = st[0].ring.length,
      r0 = st[0].ring;
    let area = 0;
    for (let i = 0; i < m; i++) {
      const a = r0[i],
        b = r0[(i + 1) % m];
      area += a[0] * b[1] - a[1] * b[0];
    }
    if (area < 0) st = st.map(s => ({
      x: s.x,
      ring: [...s.ring].reverse()
    }));
    const P = [],
      I = [];
    for (const s of st) for (const [y, z] of s.ring) P.push(s.x, y, z);
    for (let k = 0; k < st.length - 1; k++) for (let i = 0; i < m; i++) {
      const a = k * m + i,
        b = k * m + (i + 1) % m,
        c = a + m,
        d = b + m;
      I.push(a, b, d, a, d, c);
    }
    for (const [k, flip] of [[0, false], [st.length - 1, true]]) {
      const c = P.length / 3,
        s = st[k];
      P.push(s.x, s.ring.reduce((t, q) => t + q[0], 0) / m, s.ring.reduce((t, q) => t + q[1], 0) / m);
      for (let i = 0; i < m; i++) {
        const a = k * m + i,
          b = k * m + (i + 1) % m;
        if (flip) I.push(c, a, b);else I.push(c, b, a);
      }
    }
    let g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    if (faceted) {
      g = g.toNonIndexed();
      g.setIndex([...Array(g.attributes.position.count).keys()]);
    }
    g.computeVertexNormals();
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    return g;
  }
  const rect = (x0, y0, x1, y1, c = [0, 0, 0, 0]) => {
    const r = [];
    c[0] ? r.push([x0, y0 + c[0]], [x0 + c[0], y0]) : r.push([x0, y0]);
    c[1] ? r.push([x1 - c[1], y0], [x1, y0 + c[1]]) : r.push([x1, y0]);
    c[2] ? r.push([x1, y1 - c[2]], [x1 - c[2], y1]) : r.push([x1, y1]);
    c[3] ? r.push([x0 + c[3], y1], [x0, y1 - c[3]]) : r.push([x0, y1]);
    return r;
  };
  const circle = (cx, cy, r, n) => Array.from({
    length: n
  }, (_, i) => [cx + Math.cos(i / n * Math.PI * 2) * r, cy + Math.sin(i / n * Math.PI * 2) * r]);
  const bez = (a, b, c, d, n) => Array.from({
    length: n
  }, (_, i) => {
    const t = (i + 1) / n,
      u = 1 - t;
    return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
  });
  const NS = 0.072,
    NR = 0.018,
    NY = B0 + 0.125;
  function beamOutline(x0, x1) {
    const r = [],
      nose = x0 === XL,
      sawn = x1 === XR,
      e = 0.006;
    r.push([nose ? XL + NS : x0, B0]);
    if (sawn) r.push([XR - e, B0], [XR, B0 + e], [XR, B1 - e], [XR - e, B1]);else r.push([x1, B0], [x1, B1]);
    if (nose) {
      r.push([XL + NR, B1]);
      for (let i = 1; i < 8; i++) {
        const a = Math.PI / 2 + i / 8 * Math.PI / 2;
        r.push([XL + NR + Math.cos(a) * NR, B1 - NR + Math.sin(a) * NR]);
      }
      r.push([XL, B1 - NR], [XL, NY]);
      r.push(...bez([XL, NY], [XL + NS * 0.45, NY], [XL + NS * 0.55, B0], [XL + NS, B0], 18).slice(0, -1));
    } else r.push([x0, B1]);
    return r;
  }
  const sumi = document.createElement('canvas');
  sumi.width = 2048;
  sumi.height = 1024;
  const sg = sumi.getContext('2d');
  sg.fillStyle = '#000';
  sg.fillRect(0, 0, 2048, 1024);
  sg.globalCompositeOperation = 'lighter';
  let kgS = 90417;
  const kr = () => (kgS = kgS * 16807 % 2147483647) / 2147483647;
  const RG = {
    bf: {
      x0: XL,
      y0: B0,
      w: XR - XL,
      h: B1 - B0,
      px: 0,
      py: 0,
      pw: 1472,
      ph: 448
    },
    bt: {
      x0: XL,
      y0: -BD / 2,
      w: XR - XL,
      h: BD,
      px: 0,
      py: 460,
      pw: 1472,
      ph: 408
    },
    pf: {
      x0: -PW / 2,
      y0: PF,
      w: PW,
      h: TT - PF,
      px: 1500,
      py: 0,
      pw: 210,
      ph: 1024
    }
  };
  const toPx = (r, x, y) => [r.px + (x - r.x0) / r.w * r.pw, r.py + (1 - (y - r.y0) / r.h) * r.ph];
  const pxu = r => r.pw / r.w;
  function seg(r, a, b, wd, al, knife, cap = 'round') {
    const [X0, Y0] = toPx(r, ...a),
      [X1, Y1] = toPx(r, ...b);
    sg.strokeStyle = knife ? `rgba(0,255,0,${al})` : `rgba(255,0,0,${al})`;
    sg.lineWidth = Math.max(0.6, wd * pxu(r));
    sg.lineCap = cap;
    sg.beginPath();
    sg.moveTo(X0, Y0);
    sg.lineTo(X1, Y1);
    sg.stroke();
  }
  function dot(r, x, y, rad, al) {
    const [X, Y] = toPx(r, x, y);
    sg.fillStyle = `rgba(255,0,0,${al})`;
    sg.beginPath();
    sg.arc(X, Y, Math.max(0.5, rad * pxu(r)), 0, 7);
    sg.fill();
  }
  function snap(r, a, b, wd) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.ceil(L * pxu(r) / 2);
    const tx = (b[0] - a[0]) / L,
      ty = (b[1] - a[1]) / L,
      nx = -ty,
      ny = tx;
    let dens = 0.7,
      wob = 0;
    for (let i = 0; i < n; i++) {
      dens = Math.min(1, Math.max(0.15, dens + (kr() - 0.5) * 0.16));
      wob = wob * 0.9 + (kr() - 0.5) * 0.00012;
      const t0 = i / n * L,
        t1 = (i + 1) / n * L;
      if (kr() < 0.004) {
        i += 1 + Math.floor(kr() * 3);
        continue;
      }
      const o = wob;
      seg(r, [a[0] + tx * t0 + nx * o, a[1] + ty * t0 + ny * o], [a[0] + tx * t1 + nx * o, a[1] + ty * t1 + ny * o], wd * (0.75 + dens * 0.4), 0.30 + dens * 0.62, false, 'butt');
      if (kr() < 0.20) {
        const s = (kr() < 0.5 ? -1 : 1) * wd * (0.8 + Math.pow(kr(), 2.2) * 5.5);
        dot(r, a[0] + tx * t0 + nx * s, a[1] + ty * t0 + ny * s, wd * (0.10 + kr() * 0.28), 0.5 + kr() * 0.5);
      }
    }
  }
  function knife(r, a, b, over = 0.006) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
      tx = (b[0] - a[0]) / L,
      ty = (b[1] - a[1]) / L;
    const A = [a[0] - tx * over, a[1] - ty * over],
      B = [b[0] + tx * over, b[1] + ty * over];
    seg(r, A, B, 0.0011, 0.95, true);
    const n = Math.ceil(L * pxu(r) / 3);
    for (let i = 0; i < n; i++) {
      const t0 = i / n,
        t1 = (i + 1) / n;
      seg(r, [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1], 0.0019, 0.25 + kr() * 0.40, false, 'butt');
    }
  }
  function brush(r, cp, cx, cy, s, w, end) {
    const P = cp.map(([x, y]) => [cx + x * s, cy + y * s]);
    const n = Math.ceil(s * pxu(r) * 2.4);
    const bristles = [-1, -0.6, -0.2, 0.2, 0.6, 1].map(o => ({
      o,
      dry: 0.55 + kr() * 0.45
    }));
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        u = 1 - t;
      const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0];
      const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1];
      const dx = -3 * u * u * P[0][0] + 3 * (u * u - 2 * u * t) * P[1][0] + 3 * (2 * u * t - t * t) * P[2][0] + 3 * t * t * P[3][0];
      const dy = -3 * u * u * P[0][1] + 3 * (u * u - 2 * u * t) * P[1][1] + 3 * (2 * u * t - t * t) * P[2][1] + 3 * t * t * P[3][1];
      const l = Math.hypot(dx, dy) || 1,
        nx = -dy / l,
        ny = dx / l;
      let rad = w * s * (0.72 + 0.5 * Math.exp(-t * 12));
      rad *= end === 'flick' ? 1 - 0.8 * Math.max(0, (t - 0.7) / 0.3) : 1 + 0.25 * Math.exp(-(1 - t) * 14);
      for (const b of bristles) {
        if (t > b.dry && kr() < (t - b.dry) * 2.4) continue;
        dot(r, x + nx * b.o * rad * 0.62, y + ny * b.o * rad * 0.62, rad * 0.46, 0.11);
      }
    }
  }
  function address(r, cx, cy, s) {
    brush(r, [[-0.28, 0.44], [-0.37, 0.16], [-0.35, -0.20], [-0.25, -0.36]], cx, cy + s * 0.62, s, 0.085, 'stop');
    brush(r, [[-0.25, -0.36], [-0.21, -0.33], [-0.17, -0.28], [-0.13, -0.22]], cx, cy + s * 0.62, s, 0.06, 'flick');
    brush(r, [[0.15, 0.30], [0.28, 0.24], [0.36, 0.08], [0.33, -0.12]], cx, cy + s * 0.62, s, 0.075, 'stop');
    brush(r, [[-0.30, 0.34], [-0.1, 0.36], [0.1, 0.37], [0.30, 0.35]], cx, cy - s * 0.55, s, 0.07, 'stop');
    brush(r, [[-0.20, 0.0], [-0.07, 0.01], [0.07, 0.02], [0.20, 0.01]], cx, cy - s * 0.55, s, 0.066, 'stop');
    brush(r, [[-0.40, -0.36], [-0.14, -0.34], [0.14, -0.33], [0.40, -0.36]], cx, cy - s * 0.55, s, 0.08, 'stop');
  }
  const PEGS = [[0.0, 0.0], [0.0, 0.10]];
  {
    const {
        bf,
        bt,
        pf
      } = RG,
      mid = (B0 + B1) / 2;
    snap(bf, [XL + 0.03, mid], [XR - 0.012, mid], 0.0030);
    snap(bf, [0, B0 + 0.004], [0, B1 - 0.004], 0.0026);
    for (const s of [-1, 1]) knife(bf, [s * PW / 2, B0 + 0.002], [s * PW / 2, B0 + 0.048]);
    for (const [x, y] of PEGS) {
      seg(bf, [x - 0.03, y], [x + 0.03, y], 0.0017, 0.7);
    }
    address(bf, 0.40, 0.112, 0.058);
    snap(bt, [XL + 0.03, 0], [XR - 0.012, 0], 0.0030);
    const mx = TW / 2 + GAP,
      mz = TD / 2 + GAP;
    knife(bt, [-mx, -mz], [mx, -mz]);
    knife(bt, [mx, -mz], [mx, mz]);
    knife(bt, [mx, mz], [-mx, mz]);
    knife(bt, [-mx, mz], [-mx, -mz]);
    for (const s of [-1, 1]) knife(bt, [s * PW / 2, -BD / 2 + 0.004], [s * PW / 2, BD / 2 - 0.004], 0.0);
    snap(pf, [0, PF + 0.025], [0, TT - 0.008], 0.0030);
    knife(pf, [-TW / 2 + 0.004, slotTop(-TW / 2 + 0.004)], [TW / 2 - 0.004, slotTop(TW / 2 - 0.004)], 0.004);
    address(pf, 0.058, -0.30, 0.050);
  }
  const sumiTex = new THREE.CanvasTexture(sumi);
  sumiTex.colorSpace = THREE.NoColorSpace;
  sumiTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const sumiUV = r => [new THREE.Vector4(r.x0, r.y0, 1 / r.w, 1 / r.h), new THREE.Vector4(r.px / 2048, 1 - (r.py + r.ph) / 1024, r.pw / 2048, r.ph / 1024)];
  const KG_GLSL = `
    varying vec3 vKP, vKN;
    uniform vec3 uKPale, uKDark;
    uniform vec2 uKPith, uKCkA;
    uniform vec4 uKCheck, uKFront, uKFrontUV, uKTop, uKTopUV;
    uniform float uKAxis, uKRing, uKTaper, uKLate, uKPore, uKRay, uKBump, uKSeed, uKSumiOn, uKWave;
    uniform sampler2D uWoodField, uKSumi;
    ${NOISE}
    vec3 kgF(vec2 p){ return texture2D(uWoodField, p/64.0).rgb; }
    float kgFade(vec2 q, float a, float b){
      return 1.0 - smoothstep(a, b, max(length(dFdx(q)), length(dFdy(q)))); }
    vec4 kgSumi(vec2 q, vec4 xf, vec4 uv){
      vec2 l = (q - xf.xy)*xf.zw;
      float inside = step(0.0, l.x)*step(0.0, l.y)*step(l.x, 1.0)*step(l.y, 1.0)*step(1e-6, xf.z);
      return texture2D(uKSumi, uv.xy + clamp(l, 0.0, 1.0)*uv.zw)*inside;
    }
    vec3 kgBump(vec3 posVS, vec3 nrm, float h, float scale){
      vec3 sx = dFdx(posVS), sy = dFdy(posVS);
      vec3 R1 = cross(sy, nrm), R2 = cross(nrm, sx);
      float det = dot(sx, R1);
      vec2 dH = vec2(dFdx(h), dFdy(h))*scale;
      vec3 grad = sign(det)*(dH.x*R1 + dH.y*R2);
      grad *= min(1.0, abs(det)*0.38/max(length(grad), 1e-20));
      return normalize(abs(det)*nrm - grad);
    }
    struct KW { vec3 col; float rough; float h; };
    KW kgWood(vec3 p, vec3 n){
      bool a0 = uKAxis < 0.5, a1 = uKAxis > 0.5 && uKAxis < 1.5;
      float along = a0 ? p.x : (a1 ? p.y : p.z);
      vec2 cs = a0 ? p.yz : (a1 ? p.xz : p.xy);
      vec2 ncs = a0 ? n.yz : (a1 ? n.xz : n.xy);
      float endg = smoothstep(0.80, 0.97, abs(a0 ? n.x : (a1 ? n.y : n.z)));
      vec2 sd = vec2(uKSeed, uKSeed*0.613);
      vec2 d = cs - uKPith;
      float r = length(d), ang = atan(d.y, d.x);
      /* rings wander a little along the log and round it */
      vec3 slow = kgF(vec2(along*0.42, 0.0) + d/max(r, 1e-4)*1.3 + sd);
      float g = (r + (slow.r - 0.5)*uKRing*2.4*uKWave + along*uKTaper)/uKRing;
      g += (kgF(vec2(g*0.173, 5.3) + sd).g - 0.5)*1.4*uKWave;
      float yr = floor(g), ph = fract(g);
      float yv = kgF(vec2(yr*0.391, 11.7) + sd).b;
      float lw = 0.10 + yv*0.24;
      float gpx = fwidth(g);
      /* the crisp edge where one year's latewood meets the next spring is
         kept a pixel wide, or it stairsteps up a post */
      float late = smoothstep(0.90 - lw, 0.99 - lw, ph)*(1.0 - smoothstep(1.0 - max(0.012, gpx*1.4), 1.0, ph));
      late *= 0.35 + 1.3*yv*yv;               /* some years barely show, a few stand out */
      late = mix(late, lw*0.8, smoothstep(0.22, 0.8, gpx));
      float early = (1.0 - smoothstep(0.0, 0.18, ph))*(1.0 - smoothstep(0.22, 0.8, gpx));
      vec2 tcs = normalize(vec2(-ncs.y, ncs.x) + vec2(1e-5, 0.0));
      float across = dot(cs, tcs);
      /* fibres, and pores: open rows in the earlywood of a ring-porous wood */
      vec2 fq = vec2(across*540.0, along*4.0) + sd;
      float fib = (kgF(fq).r - 0.5)*kgFade(fq, 0.2, 0.9)*(1.0 - endg);
      vec2 pq = mix(vec2(across*320.0, along*16.0), cs*330.0, endg) + sd*3.0;
      vec3 pf = kgF(pq);
      float pores = smoothstep(0.60, 0.74, pf.r)*smoothstep(0.35, 0.60, pf.b)*kgFade(pq, 0.25, 0.9);
      pores *= mix(0.12, 1.0, uKPore)*mix(0.35, 1.0, early*uKPore);
      /* rays: ribbons on a radial face, fine spokes on the end */
      float qtr = abs(dot(normalize(ncs + vec2(1e-5, 0.0)), vec2(-d.y, d.x)/max(r, 1e-4)));
      vec2 rq = vec2(across*42.0 + g*0.6, along*3.0) + sd*1.7;
      float rays = smoothstep(0.66, 0.78, kgF(rq).r)*smoothstep(0.5, 0.9, qtr)*(1.0 - endg)*kgFade(rq, 0.3, 1.0);
      vec2 eq = vec2(ang*101.859, r*7.0) + sd;   /* 640/2pi: no seam */
      rays = (rays + smoothstep(0.70, 0.80, kgF(eq).r)*endg*kgFade(eq, 0.3, 1.0)*0.6)*uKRay;
      /* the plane: each pass leaves a slightly different sheen, and a
         hair of a ridge where the blade's corner ran */
      float tp = across/0.058 + (slow.g - 0.5)*0.5;
      float pass = hash1(vec2(floor(tp), uKSeed));
      float tdist = min(fract(tp), 1.0 - fract(tp))*0.058;
      float track = (1.0 - smoothstep(0.0003, 0.0012, tdist))*(1.0 - endg)*(0.5 + pass*0.5);
      /* finer than a pixel at a grazing turn, a hairline only crawls */
      track *= 1.0 - smoothstep(0.0004, 0.0016, fwidth(across));
      /* checks, opening toward a sawn end, along the rays from the pith */
      float ck = 0.0;
      float dEnd = min(abs(along - uKCheck.x), abs(along - uKCheck.y));
      for (int k = 0; k < 4; k++){
        float fk = float(k);
        float th = uKCkA.x + (hash1(vec2(fk, uKSeed)) - 0.5)*uKCkA.y;
        float ln = 0.022 + hash1(vec2(fk + 3.0, uKSeed))*0.05;
        float r0 = mix(uKCheck.z, uKCheck.w, 0.30 + 0.55*hash1(vec2(fk + 9.0, uKSeed)));
        vec2 dir = vec2(cos(th), sin(th));
        float perp = abs(dot(d, vec2(-dir.y, dir.x)));
        float t = clamp(1.0 - dEnd/ln, 0.0, 1.0)*step(0.0, dot(d, dir))*smoothstep(r0, r0 + 0.01, r);
        float w = 0.0014*t;
        ck = max(ck, sqrt(t)*(1.0 - smoothstep(w, w + fwidth(perp)*1.2, perp)));
      }
      ck *= step(0.001, uKCheck.w - uKCheck.z);
      /* long soft streaks down the length: the tree's colour, not noise */
      float streak = kgF(vec2(across*4.5, along*0.28) + sd*0.7).g - 0.5;
      float tone = late*uKLate*(1.0 + endg*0.35) + pores*0.40 - fib*0.20
                 + (slow.b - 0.5)*0.12 + (yv - 0.5)*0.06 + streak*0.30;
      KW w;
      w.col = mix(uKPale, uKDark, clamp(tone, 0.0, 0.92));
      w.col = mix(w.col, uKPale*1.10, clamp(rays, 0.0, 1.0)*0.55);
      w.col *= 1.0 - endg*0.17;
      w.col = mix(w.col, uKDark*0.42, ck*0.9);
      w.rough = mix(0.84 + late*0.10 + pores*0.25 + (pass - 0.5)*0.12 + track*0.14 - rays*0.10,
                    1.40 + pores*0.20, endg);
      /* the bump gives up its finest detail sooner than the colour does:
         through dFdx(h) the pores and fibres beat into moire on a face
         seen edge-on */
      w.h = late*0.16*(1.0 - smoothstep(0.15, 0.5, gpx)) - pores*0.55*kgFade(pq, 0.06, 0.25) + fib*0.10*kgFade(fq, 0.06, 0.25) + track*0.35 + rays*0.10 - ck*1.4;
      if (uKSumiOn > 0.5){
        vec4 sm = kgSumi(p.xy, uKFront, uKFrontUV)*step(0.9, n.z)
                + kgSumi(p.xz, uKTop, uKTopUV)*step(0.9, n.y);
        float ink = clamp(sm.r, 0.0, 1.0)*(0.88 + 0.12*(1.0 - late));
        w.col = mix(w.col, vec3(0.050, 0.041, 0.033), ink*0.93);
        w.col *= 1.0 - sm.g*0.32;
        w.rough = mix(w.rough, 1.30, ink*0.55);
        w.h -= sm.g*1.1 + ink*0.06;
      }
      return w;
    }`;
  function kgWood(o) {
    const m = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: o.rough,
      metalness: 0,
      ior: 1.45,
      specularIntensity: 0.78,
      envMapIntensity: 0.70,
      sheen: o.sheen || 0,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color(o.pale).multiplyScalar(0.55)
    });
    const [fx, fu] = o.front ? sumiUV(o.front) : [new THREE.Vector4(), new THREE.Vector4()];
    const [tx, tu] = o.top ? sumiUV(o.top) : [new THREE.Vector4(), new THREE.Vector4()];
    const U = {
      uKPale: {
        value: new THREE.Color(o.pale)
      },
      uKDark: {
        value: new THREE.Color(o.dark)
      },
      uKAxis: {
        value: o.axis
      },
      uKPith: {
        value: new THREE.Vector2(...o.pith)
      },
      uKRing: {
        value: o.ring
      },
      uKTaper: {
        value: o.taper || 0
      },
      uKLate: {
        value: o.late
      },
      uKPore: {
        value: o.pore || 0
      },
      uKRay: {
        value: o.ray || 0
      },
      uKBump: {
        value: (o.bump ?? 1) * 0.0022
      },
      uKWave: {
        value: o.wave ?? 1
      },
      uKCheck: {
        value: new THREE.Vector4(...(o.check || [0, 0, 0, 0]))
      },
      uKCkA: {
        value: new THREE.Vector2(...(o.checkAng || [0, 6.283]))
      },
      uKSeed: {
        value: ++woodMaterialSerial * 7.113
      },
      uKSumiOn: {
        value: o.front || o.top ? 1 : 0
      },
      uKSumi: {
        value: sumiTex
      },
      uKFront: {
        value: fx
      },
      uKFrontUV: {
        value: fu
      },
      uKTop: {
        value: tx
      },
      uKTopUV: {
        value: tu
      }
    };
    const field = {
      value: getWoodField()
    };
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U, {
        uWoodField: field
      });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKP, vKN;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vKP = position; vKN = normal;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + KG_GLSL).replace('#include <map_fragment>', 'KW kw = kgWood(vKP, normalize(vKN));\n diffuseColor.rgb *= kw.col;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness*kw.rough, 0.26, 1.0);').replace('#include <normal_fragment_maps>', 'normal = kgBump(-vViewPosition, normal, kw.h, uKBump);');
    };
    m.customProgramCacheKey = () => 'kigumi-wood';
    return m;
  }
  const beamMat = kgWood({
    pale: 0xbb976a,
    dark: 0x8a623e,
    rough: 0.50,
    sheen: 0.35,
    axis: 0,
    pith: [-2.30, 0.35],
    ring: 0.0105,
    taper: 0.004,
    late: 0.34,
    pore: 0.0,
    ray: 0.08,
    wave: 0.45,
    check: [XL, XR, 2.43, 2.52],
    checkAng: [-0.14, 0.09],
    front: RG.bf,
    top: RG.bt
  });
  const postMat = kgWood({
    pale: 0xa07852,
    dark: 0x563420,
    rough: 0.52,
    sheen: 0.30,
    axis: 1,
    pith: [0.010, -0.014],
    ring: 0.0105,
    taper: 0.05,
    late: 0.40,
    pore: 0.8,
    ray: 0.25,
    check: [PF, TT, 0.05, 0.19],
    front: RG.pf
  });
  const kashiMat = kgWood({
    pale: 0x9a7550,
    dark: 0x55341c,
    rough: 0.55,
    sheen: 0.2,
    axis: 0,
    pith: [0.55, -0.80],
    ring: 0.0048,
    late: 0.55,
    pore: 0.55,
    ray: 0.8,
    bump: 0.8
  });
  const headMat = kgWood({
    pale: 0x9c7650,
    dark: 0x4f321b,
    rough: 0.58,
    sheen: 0.2,
    axis: 0,
    pith: [-0.60, 0.95],
    ring: 0.0062,
    late: 0.36,
    pore: 0.8,
    ray: 0.95,
    wave: 0.6,
    check: [-0.08, 0.08, 0.36, 0.60],
    checkAng: [-0.98, 0.25],
    bump: 0.9
  });
  const handleMat = kgWood({
    pale: 0xae8a61,
    dark: 0x5e4025,
    rough: 0.50,
    sheen: 0.25,
    axis: 0,
    pith: [0.40, 0.60],
    ring: 0.0050,
    late: 0.40,
    pore: 0.4,
    ray: 0.5,
    bump: 0.7
  });
  const joint = new THREE.Group();
  joint.position.set(JX, 0, -3.40);
  joint.rotation.set(0, JR, 0);
  {
    const toY = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
    const post = new THREE.Mesh(kgPrism(rect(-PW / 2, -PW / 2, PW / 2, PW / 2, [MC, MC, MC, MC]), [], PF, SH, 0.003, MC).applyMatrix4(toY));
    const sz = WW / 2 + GAP,
      tc = 0.005;
    const tenon = rect(-TW / 2, SH, TW / 2, TT, [0, 0, tc, tc]);
    const low = rect(-TW / 2, SH, TW / 2, B1 - 0.004);
    const high = [[-TW / 2, slotTop(-TW / 2)], [TW / 2, slotTop(TW / 2)], [TW / 2, TT - tc], [TW / 2 - tc, TT], [-TW / 2 + tc, TT], [-TW / 2, TT - tc]];
    const sharpFoot = [true];
    const parts = [post, new THREE.Mesh(kgPrism(tenon, [], sz, TD / 2, 0, 0.005, sharpFoot)), new THREE.Mesh(kgPrism(tenon, [], -TD / 2, -sz, 0.005, 0, sharpFoot)), new THREE.Mesh(kgPrism(low, [], -sz, sz, 0, 0)), new THREE.Mesh(kgPrism(high, [], -sz, sz, 0, 0))];
    const postMesh = new THREE.Mesh(mergeMeshes(parts), postMat);
    postMesh.castShadow = true;
    postMesh.receiveShadow = true;
    postMesh.name = 'kgPost';
    joint.add(postMesh);
    jointBeam = new THREE.Group();
    jointBeam.name = 'kgBeam';
    joint.add(jointBeam);
    {
      const fz = TD / 2 + GAP,
        hx = TW / 2 + GAP,
        full = beamOutline(XL, XR);
      const holes = PEGS.map(([x, y]) => circle(x, y, 0.0234, 24));
      const slabs = [new THREE.Mesh(kgPrism(full, holes, fz, BD / 2, 0, MC, [], 0.0016)), new THREE.Mesh(kgPrism(full, [], -BD / 2, -fz, MC, 0)), new THREE.Mesh(kgPrism(beamOutline(XL, -hx), [], -fz, fz, 0, 0)), new THREE.Mesh(kgPrism(beamOutline(hx, XR), [], -fz, fz, 0, 0))];
      const beam = new THREE.Mesh(mergeMeshes(slabs), beamMat);
      beam.castShadow = true;
      beam.receiveShadow = true;
      jointBeam.add(beam);
    }
    {
      let s = 5;
      const jr = () => (s = s * 48271 % 2147483647) / 2147483647;
      const J = Array.from({
        length: 6
      }, () => [jr(), jr(), jr(), jr(), jr(), jr()]);
      const at = (x, k) => {
        const f = x / WL * 5,
          i = Math.min(4, Math.floor(f)),
          t = f - i;
        return J[i][k] * (1 - t) + J[i + 1][k] * t;
      };
      const ring = (x, shrink) => {
        const h = WH0 + (WH1 - WH0) * x / WL,
          w = WW / 2 * (1 - 0.06 * x / WL);
        const cb = 0.003 + at(x, 0) * 0.004,
          ct = 0.004 + at(x, 1) * 0.007,
          cu = 0.004 + at(x, 2) * 0.006;
        const s1 = 0.002 + at(x, 3) * 0.007,
          s2 = 0.002 + at(x, 4) * 0.008,
          rid = 0.30 + at(x, 5) * 0.4;
        const q = [[0, -w + cb], [0, w - cb], [cb, w - s1], [h * rid, w], [h - ct, w - s2], [h, w - ct], [h, -w + cu], [h - cu, -w + s2], [h * (1 - rid), -w], [cb, -w + s1]];
        const cy = h / 2;
        return q.map(([y, z]) => shrink ? [cy + (y - cy) * (1 - shrink / h * 2), z * (1 - shrink / w)] : [y, z]);
      };
      const st = [0, 0.005, 0.07, 0.14, 0.21, 0.28, WL - 0.008, WL].map((x, i, a) => ({
        x,
        ring: ring(x, i === 0 ? 0.004 : i === a.length - 1 ? 0.006 : 0)
      }));
      const redKashi = kashiMat.clone();
      redKashi.onBeforeCompile = kashiMat.onBeforeCompile;
      redKashi.customProgramCacheKey = kashiMat.customProgramCacheKey;
      redKashi.color.setRGB(0.80, 0.72, 0.66);
      redKashi.roughness = 0.80;
      redKashi.sheen = 0.08;
      const wedge = new THREE.Mesh(kgLoft(st, true), redKashi);
      wedge.castShadow = true;
      wedge.receiveShadow = true;
      wedge.name = 'kgWedge';
      wedge.position.set(W_HOME, B1, 0);
      joint.add(wedge);
      jointWedge = wedge;
    }
    {
      const HL = 0.22,
        RF = 0.050,
        RM = 0.061,
        ER = 0.009,
        L = 0.60;
      const LEAN = 0.62,
        CANT = 0.22;
      const prof = [[0, -HL / 2]];
      for (let i = 0; i <= 6; i++) {
        const a = i / 6 * Math.PI / 2;
        prof.push([RF - ER + Math.sin(a) * ER, -HL / 2 + ER - Math.cos(a) * ER]);
      }
      for (let i = 1; i < 12; i++) {
        const y = -HL / 2 + ER + i / 12 * (HL - 2 * ER),
          s = y / (HL / 2 - ER);
        prof.push([RF + (RM - RF) * (1 - s * s), y]);
      }
      for (let i = 0; i <= 6; i++) {
        const a = i / 6 * Math.PI / 2;
        prof.push([RF - ER + Math.cos(a) * ER, HL / 2 - ER + Math.sin(a) * ER]);
      }
      prof.push([0, HL / 2]);
      const headGeo = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 48);
      headGeo.rotateZ(-Math.PI / 2);
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.y = -L;
      const hs = [];
      const hl = L + 0.018;
      for (const [x, k] of [[0, 0.35], [0.003, 0.72], [0.010, 0.93], [0.022, 1.0], [0.10, 0.97], [L - 0.12, 0.84], [L - 0.07, 0.80], [hl, 0.80]]) {
        hs.push({
          x,
          ring: Array.from({
            length: 16
          }, (_, i) => {
            const a = i / 16 * Math.PI * 2;
            return [Math.cos(a) * 0.0215 * k, Math.sin(a) * 0.0175 * k];
          })
        });
      }
      const handle = new THREE.Mesh(kgLoft(hs, false), handleMat);
      handle.rotation.z = -Math.PI / 2;
      for (const m of [head, handle]) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
      const swing = new THREE.Group();
      swing.add(head, handle);
      const pivot = new THREE.Group();
      pivot.add(swing);
      pivot.rotation.x = -LEAN;
      pivot.visible = false;
      pivot.name = 'kgMallet';
      joint.add(pivot);
      jointMallet = pivot;
      swing.rotation.z = CANT;
      pivot.updateMatrix();
      swing.updateMatrix();
      head.updateMatrix();
      const M = new THREE.Matrix4().multiplyMatrices(pivot.matrix, swing.matrix);
      const c = new THREE.Vector3(0, -L, 0).applyMatrix4(M),
        v = new THREE.Vector3();
      M.multiply(head.matrix);
      const pts = [],
        hp = headGeo.attributes.position;
      for (let i = 0; i < hp.count; i++) pts.push(v.fromBufferAttribute(hp, i).applyMatrix4(M).clone());
      let fx = -1;
      for (const q of pts) fx = Math.max(fx, q.x);
      const seat = [];
      for (let k = 0; k <= 12; k++) {
        const h = W_HOME - W_DRIVE + k / 12 * W_DRIVE;
        let ly = 1;
        for (const q of pts) if (q.x > fx - 0.012 || q.x - fx + h > XL - 0.004) ly = Math.min(ly, q.y);
        seat.push(B1 + 0.004 - ly);
      }
      jointBeam.userData.kg = {
        home: W_HOME,
        drive: W_DRIVE,
        lead: 0.10,
        lift: 0.85,
        wy: B1,
        mx: -fx,
        seat,
        mz: -c.z,
        cant: CANT,
        lean: LEAN,
        jx: JX,
        peg: PEGS.map(q => q[1]),
        pegZ: BD / 2
      };
    }
    jointPegs = [];
    let s = 11;
    const jr = () => (s = s * 48271 % 2147483647) / 2147483647;
    for (const [px, py] of PEGS) {
      const R = Array.from({
          length: 9
        }, () => 0.0216 + jr() * 0.0016),
        tw = (jr() - 0.5) * 0.3;
      const ring = (k, t) => R.map((r, i) => {
        const a = (i + jr() * 0.12) / 9 * Math.PI * 2 + tw * t;
        return [Math.cos(a) * r * k, Math.sin(a) * r * k];
      });
      const st = [[-0.225, 0.62], [-0.212, 0.90], [-0.19, 0.97], [-0.08, 1.0], [0.0035, 1.0], [0.008, 0.80]].map(([x, k]) => ({
        x,
        ring: ring(k, (x + 0.225) / 0.233)
      }));
      const peg = new THREE.Mesh(kgLoft(st, true), kashiMat);
      peg.rotation.y = -Math.PI / 2;
      peg.position.set(px, py, BD / 2);
      peg.castShadow = true;
      peg.receiveShadow = true;
      peg.name = 'kgPeg' + jointPegs.length;
      joint.add(peg);
      jointPegs.push(peg);
    }
  }
  st3.add(joint);
}
st3.name = 'st3';

const selected=[jointBeam.parent],root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment()};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
