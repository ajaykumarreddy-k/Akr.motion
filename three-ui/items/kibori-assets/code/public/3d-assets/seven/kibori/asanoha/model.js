import * as THREE_SOURCE from 'three';

export async function createAsset(renderer,options={}){
const resources=new Set(),classes=new Map();const THREE=new Proxy(THREE_SOURCE,{get(target,key){const value=target[key];if(typeof value!=='function'||!/(?:Geometry|Material|Texture|RenderTarget)$|^PMREMGenerator$/.test(String(key)))return value;if(!classes.has(key))classes.set(key,new Proxy(value,{construct(Constructor,args){const instance=Reflect.construct(Constructor,args);resources.add(instance);if(key==='PMREMGenerator')for(const method of ['fromScene','fromEquirectangular','fromCubemap']){const original=instance[method].bind(instance);instance[method]=(...args)=>{const target=original(...args);resources.add(target);return target;};}return instance;}}));return classes.get(key);}});const disposeResources=root=>{root?.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]).filter(Boolean)){resources.add(m);for(const t of Object.values(m))if(t?.isTexture)resources.add(t);for(const u of Object.values(m.uniforms||{}))if(u.value?.isTexture)resources.add(u.value);}});for(const resource of resources)resource.dispose?.();resources.clear();};
try{const built=await(async()=>{





function pass(mat,target){const scene=new THREE.Scene(),geo=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geo,mat);scene.add(mesh);const previous=renderer.getRenderTarget();renderer.setRenderTarget(target||null);renderer.render(scene,new THREE.OrthographicCamera(-1,1,1,-1,0,1));renderer.setRenderTarget(previous);geo.dispose();}

const SHOJI=[];

function heroParts(group,anchor,margin){group.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(anchor).expandByScalar(margin),b=new THREE.Box3();return group.children.filter(o=>o===anchor||o.visible&&!o.isLight&&box.containsBox(b.setFromObject(o)));}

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

const WOOD_GLSL = /* glsl */`
  struct Wood { vec3 col; float rough; float h; };
  vec3 timberField(vec2 p){return texture2D(uWoodField,p/64.0).rgb;}
  float timberN(vec2 p){return timberField(p).r;}

  Wood woodSample(vec3 p){
    vec3 q=p*uGrainScale;
    vec2 cross2=(uAxis<0.5)?q.yz:(uAxis<1.5?q.xz:q.xy);
    float along=(uAxis<0.5)?q.x:(uAxis<1.5?q.y:q.z);
    vec3 grainAxis=(uAxis<0.5)?vec3(1,0,0):(uAxis<1.5?vec3(0,1,0):vec3(0,0,1));
    float endgrain=pow(abs(dot(normalize(vWoodNormal),grainAxis)),6.0);
    vec2 seed=vec2(uWoodSeed,uWoodSeed*0.637);
    float across=cross2.x+cross2.y*0.63;
    vec2 grainP=vec2(across,along);
    vec3 broad=timberField(grainP*vec2(0.92,0.22)+seed);
    vec3 curl=timberField(grainP*vec2(2.3,0.38)+seed+17.0);

    /* Sparse branch stubs deflect nearby fibres into little eyes. The
       influence dies before each cell boundary, so there is no tiled seam. */
    vec2 kg=grainP/vec2(1.85,4.6)+seed*0.19;
    vec2 ki=floor(kg),kr=hash2(ki+seed);
    vec2 kp=(fract(kg)-0.5-kr*0.23)*vec2(1.85,4.6);
    float hasKnot=step(0.71,hash1(ki+seed*2.7));
    float knotR=length(kp*vec2(1.0,0.30));
    vec2 edgeFade=smoothstep(vec2(0.0),vec2(0.15),fract(kg))
                 *smoothstep(vec2(0.0),vec2(0.15),1.0-fract(kg));
    float knotFlow=hasKnot*exp(-knotR*knotR*21.0)*edgeFade.x*edgeFade.y;
    float knotCore=hasKnot*(1.0-smoothstep(0.026,0.080,knotR));

    /* The pith wanders along the log. Nonuniform radial growth and a second
       slow field turn flat-sawn faces into long cathedral arcs, while the
       very same solid rings remain visible on the end cuts. */
    float pithDrift=(broad.r-0.5)*0.72+(curl.r-0.5)*0.19;
    vec2 radial=cross2+vec2(-pithDrift,uOffAxis+0.48);
    radial.x+=knotFlow*kp.x*0.85;
    float radius=length(radial*vec2(1.0,0.56));
    float growth=radius*uRingFreq;
    growth+=(timberN(vec2(growth*0.31,uWoodSeed+4.2))-0.5)*2.5;
    growth+=(curl.g-0.5)*0.80+knotFlow*0.60;
    float ring=floor(growth),phase=fract(growth);
    float annual=timberN(vec2(ring*0.73,uWoodSeed+25.0));
    float lateWidth=0.065+annual*0.21;
    float late=smoothstep(0.94-lateWidth,0.97-lateWidth,phase)
              *(1.0-smoothstep(0.965,1.0,phase));
    float ringPx=fwidth(growth);
    late=mix(late,lateWidth*0.65,smoothstep(0.16,0.72,ringPx));
    float early=pow(clamp(phase,0.0,1.0),1.6);
    early=mix(early,0.38,smoothstep(0.18,0.72,ringPx));

    /* Interrupted longitudinal pores follow the same wandering grain.
       End grain changes them into small open cells, never stretched lines. */
    float fiberX=across+pithDrift*0.25+knotFlow*kp.x*0.38;
    vec2 vesselP=mix(vec2(fiberX*96.0,along*7.5),cross2*88.0,endgrain);
    vec3 vessels=timberField(vesselP+seed);
    float vesselPx=max(length(dFdx(vesselP)),length(dFdy(vesselP)));
    float pores=smoothstep(0.59,0.75,vessels.r)*smoothstep(0.40,0.65,vessels.b);
    pores*=1.0-smoothstep(0.22,0.90,vesselPx);
    vec2 fibreP=vec2(fiberX*230.0,along*2.4)+seed;
    float fibres=(timberN(fibreP)-0.5)*(1.0-endgrain*0.75);
    float fibrePx=max(length(dFdx(fibreP)),length(dFdy(fibreP)));
    fibres*=1.0-smoothstep(0.18,0.85,fibrePx);
    vec2 rayP=vec2(across*13.0,along*115.0)+seed+31.0;
    vec3 rayField=timberField(rayP);
    float rays=smoothstep(0.64,0.78,rayField.r)*smoothstep(0.42,0.66,rayField.b)*uRays;
    float rayPx=max(length(dFdx(rayP)),length(dFdy(rayP)));
    rays*=1.0-smoothstep(0.15,0.65,rayPx);
    float checks=smoothstep(0.70,0.82,curl.b)*uChecks;
    checks*=smoothstep(0.46,0.66,vessels.b)*(1.0-endgrain*0.5);
    checks*=1.0-smoothstep(0.16,0.65,vesselPx);

    float tone=0.075+late*0.40+early*0.070+pores*0.25-fibres*0.16
              +(broad.g-0.5)*0.23+knotCore*0.44+knotFlow*0.075;
    Wood w;
    w.col=mix(uPale,uDark,clamp(tone,0.035,0.83));
    w.col*=0.93+annual*0.095+(curl.b-0.5)*0.045;
    w.col=mix(w.col,uDark*0.68,checks*0.33);
    w.col=mix(w.col,uPale*1.035,rays*0.26);
    w.col*=1.0-endgrain*(0.045+pores*0.10);
    w.rough=0.91+late*0.13+pores*0.19+(broad.b-0.5)*0.20
            -rays*0.075+knotCore*0.10+endgrain*0.14;
    float ringRelief=1.0-smoothstep(0.07,0.24,ringPx);
    float poreRelief=1.0-smoothstep(0.05,0.18,vesselPx);
    float tool=(timberN(vec2(along*17.0,across*0.4)+seed)-0.5)*uTool;
    w.h=late*0.20*ringRelief-pores*0.42*poreRelief+fibres*0.09
       +rays*0.06+tool*0.045-checks*0.20;
    return w;
  }

  vec3 bumpNormal(vec3 posVS,vec3 nrm,float h,float scale){
    vec3 sx=dFdx(posVS),sy=dFdy(posVS);
    vec3 R1=cross(sy,nrm),R2=cross(nrm,sx);
    float det=dot(sx,R1);
    vec2 dH=vec2(dFdx(h),dFdy(h))*scale;
    vec3 grad=sign(det)*(dH.x*R1+dH.y*R2);
    float lim=abs(det)*0.38;
    grad*=min(1.0,lim/max(length(grad),1e-20));
    return normalize(abs(det)*nrm-grad);
  }
`;

function woodMat(o = {}) {
  const {
    pale = 0xc39a68,
    dark = 0x6d4526,
    rough = 0.62,
    grain = 1.0,
    axis = 1,
    ringFreq = 5.2,
    offAxis = 0.0,
    bump = 0.11,
    metal = 0.0,
    rays = 0.8,
    checks = 0.22,
    tool = 0.0,
    extra = null
  } = o;
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: Math.max(0.43, rough),
    metalness: metal,
    clearcoat: 0,
    ior: 1.43,
    specularIntensity: 0.72,
    envMapIntensity: 0.66
  });
  const U = {
    uPale: {
      value: new THREE.Color(pale)
    },
    uDark: {
      value: new THREE.Color(dark)
    },
    uGrainScale: {
      value: grain
    },
    uAxis: {
      value: axis
    },
    uRingFreq: {
      value: ringFreq
    },
    uOffAxis: {
      value: offAxis
    },
    uBump: {
      value: bump * 0.020
    },
    uRays: {
      value: rays
    },
    uChecks: {
      value: checks
    },
    uTool: {
      value: tool
    },
    uWoodSeed: {
      value: ++woodMaterialSerial * 7.113
    }
  };
  /* Keep render-target textures outside userData: material clones serialize
     userData, while every cloned shader can safely share this stable field. */
  const fieldUniform = {
    value: getWoodField()
  };
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, {
      uWoodField: fieldUniform
    });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;\nvarying mat3 vNMat;\nvarying vec3 vWoodNormal;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vOP=position;vNMat=normalMatrix;vWoodNormal=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
         varying vec3 vOP,vWoodNormal;
         varying mat3 vNMat;
         uniform vec3 uPale,uDark;
         uniform float uGrainScale,uAxis,uRingFreq,uOffAxis,uBump;
         uniform float uRays,uChecks,uTool,uWoodSeed;
         uniform sampler2D uWoodField;
         ${NOISE}
         ${WOOD_GLSL}
         /*__WOOD_END__*/`).replace('#include <map_fragment>', `Wood W=woodSample(vOP);
         diffuseColor.rgb*=W.col;
         ${extra || ''}`).replace('#include <roughnessmap_fragment>', `float roughnessFactor=clamp(roughness*W.rough,0.35,1.0);`).replace('#include <normal_fragment_maps>', `normal = bumpNormal(-vViewPosition, normal, W.h, uBump);`);
  };
  return m;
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

function chamferBox(w, h, d, c, mat, along = 'z') {
  /* Small, genuinely round arrises catch a continuous studio highlight.
     The six centre faces remain planar; only the edge and corner patches
     curve. Dimensions and grain axes stay exact, including the sawn ends. */
  const r = Math.max(0.0001, Math.min(c, w * 0.24, h * 0.24, d * 0.24));
  const segments = r < 0.008 ? 3 : 5;
  const g = new THREE.BoxGeometry(1, 1, 1, segments, segments, segments);
  const pos = g.attributes.position,
    normal = g.attributes.normal;
  const halfCell = 0.5 / segments;
  const core = new THREE.Vector3(w / 2 - r, h / 2 - r, d / 2 - r);
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    n.set(x - Math.sign(x) * halfCell, y - Math.sign(y) * halfCell, z - Math.sign(z) * halfCell).normalize();
    pos.setXYZ(i, Math.sign(x) * core.x + n.x * r, Math.sign(y) * core.y + n.y * r, Math.sign(z) * core.z + n.z * r);
    normal.setXYZ(i, n.x, n.y, n.z);
  }
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function asanohaBars(w, h, s) {
  const dy = s * Math.sqrt(3) / 2;
  const cols = Math.ceil(w / s) + 4,
    rows = Math.ceil(h / dy) + 4;
  const V = (i, j) => new THREE.Vector2((i + (j & 1 ? 0.5 : 0)) * s - w / 2 - s, j * dy - h / 2 - dy);
  const segs = [],
    seen = new Set();
  const key = (a, b) => {
    const k1 = `${a.x.toFixed(3)},${a.y.toFixed(3)}`,
      k2 = `${b.x.toFixed(3)},${b.y.toFixed(3)}`;
    return k1 < k2 ? k1 + '|' + k2 : k2 + '|' + k1;
  };
  const push = (a, b) => {
    const k = key(a, b);
    if (!seen.has(k)) {
      seen.add(k);
      segs.push([a, b]);
    }
  };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = V(i, j),
      b = V(i + 1, j);
    const apexUp = j & 1 ? V(i + 1, j + 1) : V(i, j + 1);
    const c1 = V(i, j + 1),
      c2 = V(i + 1, j + 1);
    const apexDown = j & 1 ? V(i, j) : V(i + 1, j);
    /* the lattice itself */
    push(a, b);
    push(a, apexUp);
    push(b, apexUp);
    /* asanoha: three spokes from each triangle's corners to its centroid */
    const gU = new THREE.Vector2((a.x + b.x + apexUp.x) / 3, (a.y + b.y + apexUp.y) / 3);
    segs.push([a, gU], [b, gU], [apexUp, gU]);
    const gD = new THREE.Vector2((c1.x + c2.x + apexDown.x) / 3, (c1.y + c2.y + apexDown.y) / 3);
    segs.push([c1, gD], [c2, gD], [apexDown, gD]);
  }
  const hw = w / 2 - 0.01,
    hh = h / 2 - 0.01;
  return segs.filter(([p, q]) => {
    const mx = (p.x + q.x) / 2,
      my = (p.y + q.y) / 2;
    return Math.abs(mx) < hw && Math.abs(my) < hh;
  });
}

const KUMIKO_FLIGHT = /* glsl */`
  float kumikoOut(float t){
    if (t < 0.40){ float u = 1.0 - t/0.40; return mix(0.12, 0.45, u*u); }
    if (t < 0.72) return mix(0.12, 0.10, (t - 0.40)/0.32);
    if (t < 0.80){ float s = (t - 0.72)/0.08; return mix(0.10, -0.03, s*s); }
    return mix(-0.03, 0.0, smoothstep(0.80, 1.0, t));
  }`;

function buildKumiko(w, h, s, barW, barD, mat) {
  /* True cut polygons replace scaled overlapping boxes. At each junction,
     angle-bisector miters partition the timber; the complete prism is then
     clipped to the actual frame opening, including its width. */
  const hw = w / 2 - 0.002,
    hh = h / 2 - 0.002;
  const raw = asanohaBars(w + s * 2, h + s * 2, s);
  const key = p => `${p.x.toFixed(5)},${p.y.toFixed(5)}`;
  const nodes = new Map(),
    unique = new Map();
  const tau = Math.PI * 2;
  const angle = (x, y) => (Math.atan2(y, x) + tau) % tau;
  for (const [a, b] of raw) {
    const ka = key(a),
      kb = key(b),
      edge = ka < kb ? ka + '|' + kb : kb + '|' + ka;
    if (unique.has(edge) || a.distanceTo(b) < 1e-6) continue;
    unique.set(edge, [a, b]);
    for (const [p, q] of [[a, b], [b, a]]) {
      const k = key(p);
      if (!nodes.has(k)) nodes.set(k, {
        p,
        angles: []
      });
      nodes.get(k).angles.push(angle(q.x - p.x, q.y - p.y));
    }
  }
  for (const node of nodes.values()) node.angles.sort((a, b) => a - b);
  const clip = (poly, nx, ny, c) => {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i],
        b = poly[(i + 1) % poly.length];
      const da = a.x * nx + a.y * ny - c,
        db = b.x * nx + b.y * ny - c;
      const ina = da >= -1e-9,
        inb = db >= -1e-9;
      if (ina) out.push(a);
      if (ina !== inb) {
        const t = da / (da - db);
        out.push(new THREE.Vector2(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t));
      }
    }
    return out;
  };
  const clean = poly => {
    let out = poly.filter((p, i) => !i || p.distanceToSquared(poly[i - 1]) > 1e-14);
    if (out.length > 1 && out[0].distanceToSquared(out[out.length - 1]) < 1e-14) out.pop();
    for (let pass = 0; pass < 3; pass++) out = out.filter((p, i) => {
      const a = out[(i + out.length - 1) % out.length],
        b = out[(i + 1) % out.length];
      return Math.abs((p.x - a.x) * (b.y - p.y) - (p.y - a.y) * (b.x - p.x)) > 1e-10;
    });
    return out;
  };
  const area = poly => poly.reduce((v, p, i) => {
    const q = poly[(i + 1) % poly.length];
    return v + p.x * q.y - p.y * q.x;
  }, 0) / 2;
  const miter = (poly, p, q) => {
    const angles = nodes.get(key(p)).angles;
    if (angles.length < 2) return poly;
    const theta = angle(q.x - p.x, q.y - p.y);
    let nearest = 0;
    for (let i = 1; i < angles.length; i++) if (Math.abs(angles[i] - theta) < Math.abs(angles[nearest] - theta)) nearest = i;
    const prev = angles[(nearest + angles.length - 1) % angles.length];
    const next = angles[(nearest + 1) % angles.length];
    const low = theta - (theta - prev + tau) % tau / 2;
    const high = theta + (next - theta + tau) % tau / 2;
    let nx = -Math.sin(low),
      ny = Math.cos(low);
    poly = clip(poly, nx, ny, p.x * nx + p.y * ny);
    nx = Math.sin(high);
    ny = -Math.cos(high);
    return clip(poly, nx, ny, p.x * nx + p.y * ny);
  };
  const bars = [];
  for (const [a, b] of unique.values()) {
    const u = b.clone().sub(a).normalize(),
      n = new THREE.Vector2(-u.y, u.x);
    let poly = [a.clone().addScaledVector(n, barW / 2), a.clone().addScaledVector(n, -barW / 2), b.clone().addScaledVector(n, -barW / 2), b.clone().addScaledVector(n, barW / 2)];
    poly = miter(miter(poly, a, b), b, a);
    for (const [nx, ny, c] of [[1, 0, -hw], [-1, 0, -hw], [0, 1, -hh], [0, -1, -hh]]) poly = clip(poly, nx, ny, c);
    poly = clean(poly);
    if (poly.length < 3 || area(poly) < barW * barW * 0.025) continue;
    const center = a.clone().add(b).multiplyScalar(0.5);
    const structural = Math.abs(Math.sin(Math.atan2(u.y, u.x) * 3)) < 1e-5;
    /* The three leaves of a triangle arrive together as a complete motif. */
    const na = nodes.get(key(a)),
      nb = nodes.get(key(b));
    const anchor = !structural && na.angles.length === 3 ? a : !structural && nb.angles.length === 3 ? b : center;
    const travel = Math.max(0, Math.min(1, (anchor.x / w + 0.5) * 0.60 + (anchor.y / h + 0.5) * 0.40));
    /* the triangle grid is complete by 0.34; the asanoha only starts after,
       and a motif's three leaves go in one after another, a beat apart,
       the way a hand would press them — not as one stamped piece */
    let beat = 0;
    if (!structural && anchor !== center) {
      const o = anchor === a ? b : a,
        ang = Math.atan2(o.y - anchor.y, o.x - anchor.x);
      beat = Math.floor((ang + Math.PI * 1.5) / (Math.PI * 2) % 1 * 3) % 3;
    }
    const when = structural ? travel * 0.14 : 0.36 + travel * 0.52 + beat * 0.02;
    const clearance = Math.max(0, Math.min(...poly.map(p => Math.min(hw - Math.abs(p.x), hh - Math.abs(p.y)))));
    const t = Math.min(1, clearance / 0.10),
      lift = 0.055 * t * t * (3 - 2 * t);
    bars.push({
      a,
      b,
      u,
      n,
      center,
      poly,
      when,
      lift,
      structural,
      travel,
      beat
    });
  }
  /* spread the drops by count, not by distance: the corners hold few
     motifs, so timed on distance alone the last tenth of the build had
     almost nothing in flight and the panel looked finished early */
  {
    const order = bars.filter(bar => !bar.structural).map(bar => bar.travel).sort((p, q) => p - q);
    for (const bar of bars) if (!bar.structural) {
      let lo = 0,
        hi = order.length;
      while (lo < hi) {
        const m = lo + hi >> 1;
        if (order[m] < bar.travel) lo = m + 1;else hi = m;
      }
      /* a motif's three leaves a beat apart, but only just: spread wider,
         two or three rows of motifs were in the air at once */
      bar.when = 0.36 + lo / (order.length - 1) * 0.578 + bar.beat * 0.006;
    }
  }
  const pos = [],
    uv = [],
    col = [],
    wood = [],
    axes = [],
    timing = [],
    lift = [],
    idx = [];
  const seedColor = new THREE.Color(),
    pale = new THREE.Color(0xf7edd8),
    warm = new THREE.Color(0xd9c7a2);
  const pushVertex = (p, z, bar, seed) => {
    pos.push(p.x, p.y, z);
    uv.push(p.x / w + 0.5, p.y / h + 0.5);
    const x = p.x - bar.center.x,
      y = p.y - bar.center.y;
    wood.push(x * bar.u.x + y * bar.u.y, x * bar.n.x + y * bar.n.y + seed * 3.7, z);
    col.push(seedColor.r, seedColor.g, seedColor.b);
    timing.push(bar.when);
    lift.push(bar.lift);
    axes.push(bar.u.x, bar.u.y);
  };
  bars.forEach((bar, i) => {
    const poly = bar.poly,
      N = poly.length;
    const seed = (Math.imul(i + 1, 2654435761) >>> 0) / 4294967295;
    seedColor.copy(pale).lerp(warm, seed * 0.60);
    let bevel = Math.min(0.0011, barW * 0.055),
      inset = [];
    for (let j = 0; j < N; j++) {
      const p = poly[j],
        a = poly[(j + N - 1) % N],
        b = poly[(j + 1) % N];
      const e1 = p.clone().sub(a).normalize(),
        e2 = b.clone().sub(p).normalize();
      const n1 = new THREE.Vector2(-e1.y, e1.x),
        n2 = new THREE.Vector2(-e2.y, e2.x);
      const denom = 1 + n1.dot(n2);
      if (denom < 0.005) {
        bevel = 0;
        break;
      }
      inset.push(p.clone().addScaledVector(n1.add(n2), bevel / denom));
    }
    if (inset.length !== N || area(inset) <= 0 || area(inset) > area(poly)) bevel = 0;
    if (bevel > 0) for (const p of inset) for (let j = 0; j < N; j++) {
      const a = poly[j],
        b = poly[(j + 1) % N];
      if ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) < -1e-10) bevel = 0;
    }
    if (bevel === 0) inset = poly;
    const layers = bevel > 0 ? [[inset, -barD / 2], [poly, -barD / 2 + bevel], [poly, barD / 2 - bevel], [inset, barD / 2]] : [[poly, -barD / 2], [poly, barD / 2]];
    for (let j = 0; j < layers.length - 1; j++) for (let k = 0; k < N; k++) {
      const next = (k + 1) % N,
        start = pos.length / 3;
      pushVertex(layers[j][0][k], layers[j][1], bar, seed);
      pushVertex(layers[j][0][next], layers[j][1], bar, seed);
      pushVertex(layers[j + 1][0][next], layers[j + 1][1], bar, seed);
      pushVertex(layers[j + 1][0][k], layers[j + 1][1], bar, seed);
      idx.push(start, start + 1, start + 2, start, start + 2, start + 3);
    }
    for (const side of [-1, 1]) {
      const start = pos.length / 3;
      for (const p of inset) pushVertex(p, side * barD / 2, bar, seed);
      for (let j = 1; j < N - 1; j++) {
        if (side > 0) idx.push(start, start + j, start + j + 1);else idx.push(start, start + j + 1, start + j);
      }
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('aWoodPosition', new THREE.Float32BufferAttribute(wood, 3));
  geo.setAttribute('aWhen', new THREE.Float32BufferAttribute(timing, 1));
  geo.setAttribute('aLift', new THREE.Float32BufferAttribute(lift, 1));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  const normals = geo.attributes.normal,
    woodNormals = new Float32Array(normals.count * 3);
  for (let i = 0; i < normals.count; i++) {
    const nx = normals.getX(i),
      ny = normals.getY(i),
      ux = axes[i * 2],
      uy = axes[i * 2 + 1];
    woodNormals[i * 3] = nx * ux + ny * uy;
    woodNormals[i * 3 + 1] = -nx * uy + ny * ux;
    woodNormals[i * 3 + 2] = normals.getZ(i);
  }
  geo.setAttribute('aWoodNormal', new THREE.BufferAttribute(woodNormals, 3));
  geo.boundingBox.max.z += 0.055;
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 0.055;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.count = bars.length;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.barW = barW;
  mesh.userData.cutPolygons = bars.map(bar => bar.poly.map(p => [p.x, p.y]));
  mesh.userData.opening = {
    halfWidth: hw,
    halfHeight: hh
  };
  mesh.userData.craft = prog => {
    mat.userData.craft.value = Math.max(0, Math.min(1, prog));
  };
  const depthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking
  });
  depthMat.onBeforeCompile = sh => {
    sh.uniforms.uKumikoCraft = mat.userData.craft;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aWhen,aLift;uniform float uKumikoCraft;varying float vBuildAlpha;' + KUMIKO_FLIGHT).replace('#include <begin_vertex>', `#include <begin_vertex>
        float t=clamp((uKumikoCraft-aWhen)/0.012,0.0,1.0);
        vBuildAlpha=smoothstep(0.0,0.05,t);
        transformed.z+=kumikoOut(t)*aLift*2.0;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBuildAlpha;').replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nif(vBuildAlpha<0.25)discard;');
  };
  mesh.customDepthMaterial = depthMat;
  return mesh;
}

const kumikoMat = woodMat({
  pale: 0xf1e6cf,
  dark: 0xaf946d,
  rough: 0.70,
  grain: 1.6,
  axis: 0,
  ringFreq: 4.2,
  offAxis: 3.8,
  bump: 0.02,
  rays: 0.15,
  checks: 0.0
});
kumikoMat.transparent = true;
kumikoMat.vertexColors = true;
kumikoMat.userData.craft = {
  value: 0.48
};
/* Each fitted strip keeps its own longitudinal grain. Assembly only moves
   along depth: perimeter cuts and shared miter seams never leave their fit. */
const compileKumiko = kumikoMat.onBeforeCompile;
kumikoMat.onBeforeCompile = sh => {
  compileKumiko(sh);
  sh.uniforms.uKumikoCraft = kumikoMat.userData.craft;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aWoodPosition,aWoodNormal;attribute float aWhen,aLift;uniform float uKumikoCraft;varying float vAlpha;varying float vFly;' + KUMIKO_FLIGHT).replace('#include <begin_vertex>', `#include <begin_vertex>
      /* A strip comes in square to the panel and lined up with its miters,
         is held a finger's width off its seat — its shadow on the grid
         behind it — then pressed home a hair past and let settle; fully
         opaque from its first few frames: a long fade left half the lattice
         as see-through glass. Dropped in from above as well, the strips in
         flight crossed the fitted ones like spilt sticks. */
      float t=clamp((uKumikoCraft-aWhen)/0.012,0.0,1.0);
      vAlpha=step(1e-4,t);
      /* out of the lamp's reach while it travels, and only lit as it is
         pressed into place; seated, the strips are the dark side of a
         backlit screen, but warm hinoki still — darkened by a warm tint,
         not a flat grey, which turned them olive — in flight darker again */
      vFly=1.0-smoothstep(0.80,1.0,t);
      transformed.z+=kumikoOut(t)*aLift*2.0;`).replace(/vOP\s*=\s*position;/, 'vOP=aWoodPosition;').replace(/vWoodNormal\s*=\s*normal;/, 'vWoodNormal=aWoodNormal;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAlpha;varying float vFly;uniform float uKumikoCraft;').replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nif(vAlpha<0.002)discard;diffuseColor.a*=vAlpha;diffuseColor.rgb*=vec3(0.74,0.58,0.40)*(1.0-0.22*smoothstep(0.72,0.95,uKumikoCraft))*(1.0-0.60*vFly);');
};
let kumikoLattice = null;
/* the offcut bundle on the floor, used up as the strips go in (CRAFT[0]) */
const kumikoPile = [];
const st1 = new THREE.Group();
/* the panel stands on the floor on its own feet, plumb — it used to hang
   in the air with the offcut pile showing underneath it */
st1.position.set(0, -0.575, -5.2);
st1.rotation.set(0, -0.150, 0);
{
  const W = 4.55,
    H = 3.05,
    fw = 0.115,
    fd = 0.115;
  kumikoLattice = buildKumiko(W - 2 * fw, H - 2 * fw, 0.360, 0.021, 0.068, kumikoMat);
  st1.add(kumikoLattice);
  
  const railMat = woodMat({
    pale: 0x8a5f38,
    dark: 0x3d2412,
    rough: 0.62,
    grain: 1.5,
    axis: 0,
    ringFreq: 7.0,
    offAxis: 2.6,
    bump: 0.10
  }); /* grain along x */
  const stileMat = woodMat({
    pale: 0x8a5f38,
    dark: 0x3d2412,
    rough: 0.62,
    grain: 1.5,
    axis: 1,
    ringFreq: 7.0,
    offAxis: 2.6,
    bump: 0.10
  }); /* grain along y */
  for (const [w2, h2, x, y, horiz] of [[W, fw, 0, H / 2 - fw / 2, 1], [W, fw, 0, -H / 2 + fw / 2, 1], [fw, H - fw * 2, -W / 2 + fw / 2, 0, 0], [fw, H - fw * 2, W / 2 - fw / 2, 0, 0]]) {
    const b = chamferBox(w2, h2, fd, 0.0045, horiz ? railMat : stileMat);
    b.position.set(x, y, 0.005);
    b.castShadow = true;
    b.receiveShadow = true;
    st1.add(b);
  }
  /* two feet (ashi) under the stiles, down to the boards (floor at y -1.625
     here): each a low block, its top eased where the stile is let into it */
  for (const sx of [-1, 1]) {
    const foot = chamferBox(0.15, 0.10, 0.64, 0.018, woodMat({
      pale: 0x7a5230,
      dark: 0x33200e,
      rough: 0.64,
      grain: 1.4,
      axis: 2,
      ringFreq: 7.0,
      offAxis: 2.4,
      bump: 0.08
    }), 'z');
    foot.position.set(sx * (W / 2 - fw / 2), -H / 2 - 0.05, 0.005);
    foot.castShadow = true;
    foot.receiveShadow = true;
    st1.add(foot);
  }
  const borderMat = woodMat({
    pale: 0x9e7850,
    dark: 0x50341b,
    rough: 0.58,
    axis: 0,
    grain: 2,
    bump: 0.03
  });
  const beads = [];
  for (const [w, h, x, y] of [[W - 2 * fw, 0.016, 0, H / 2 - fw + 0.008], [W - 2 * fw, 0.016, 0, -H / 2 + fw - 0.008], [0.016, H - 2 * fw + 0.032, W / 2 - fw + 0.008, 0], [0.016, H - 2 * fw + 0.032, -W / 2 + fw - 0.008, 0]]) {
    const bead = chamferBox(w, h, 0.025, 0.007, borderMat);
    bead.position.set(x, y, 0.049);
    beads.push(bead);
  }
  const beadMesh = new THREE.Mesh(mergeMeshes(beads), borderMat);
  beadMesh.castShadow = true;
  beadMesh.receiveShadow = true;
  st1.add(beadMesh);
  // Paper sits directly behind the joinery. Lit through from behind, it
  // glows by the light it passes rather than by what falls on its face: a
  // dim front, so the room's key only faintly shows the strips' shadows,
  // and the lattice stands dark against it.
  const paperMat = new THREE.MeshStandardMaterial({
    color: 0x8a7f6b,
    roughness: 0.94,
    emissive: 0x000000,
    side: THREE.DoubleSide
  });
  paperMat.onBeforeCompile = sh => {
    sh.uniforms.uKumikoCraft = kumikoMat.userData.craft;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPaperUV;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaperUV=uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vPaperUV;uniform float uKumikoCraft;\n' + NOISE).replace('#include <color_fragment>', `#include <color_fragment>
        vec2 p=vPaperUV*vec2(4.6,3.1);
        float cloud=fbm(p*3.8,3);
        float fibre=gnoise(p*vec2(85.0,5.0)+cloud);
        float detail=1.0-smoothstep(0.1,0.6,max(length(dFdx(p)),length(dFdy(p)))*85.0);
        diffuseColor.rgb*=0.94+(cloud-0.5)*0.12+(fibre-0.5)*0.07*detail;
        /* the light behind is broad and even — a window's worth, not a bulb:
           a little fuller up and to the right, falling off only toward the
           frame, and uneven only where the sheet is thick or thin */
        vec2 pm=(vPaperUV-0.5)*vec2(${(W - 0.13).toFixed(3)},${(H - 0.13).toFixed(3)})-vec2(0.55,0.25);
        vec2 edge=min(vPaperUV,1.0-vPaperUV)*vec2(${(W - 0.13).toFixed(3)},${(H - 0.13).toFixed(3)});
        float glow=(0.78+0.22/(1.0+0.10*dot(pm,pm)))*(0.82+0.18*smoothstep(0.0,0.45,min(edge.x,edge.y)));
        /* and fuller as the lattice closes over it, so the finished panel
           still glows between its strips instead of going to board */
        glow*=1.0+0.55*smoothstep(0.72,0.95,uKumikoCraft);
        totalEmissiveRadiance+=vec3(1.0,0.64,0.32)*glow*0.68
          *(0.92-(cloud-0.5)*0.75-(fibre-0.5)*0.15*detail);`);
  };
  const shoji = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.13, H - 0.13), paperMat);
  shoji.position.set(0, 0, -0.066);
  shoji.receiveShadow = true;
  st1.add(shoji);
  /* the same glow lights the room in 5f — above all the strips' sides */
  st1.updateMatrixWorld();
  SHOJI.push({
    c: shoji.getWorldPosition(new THREE.Vector3()),
    hw: (W - 0.13) / 2,
    hh: (H - 0.13) / 2,
    yaw: st1.rotation.y,
    gain: 0.50,
    sun: 0,
    hot: [1.10, 0.50],
    sharp: 1.4,
    kind: -1,
    seed: -1,
    mull: 99
  });
  const glowLight = new THREE.PointLight(0xffd9a2, 4.2, 12, 2.0);
  glowLight.position.set(0.3, 0.3, -0.9);
  st1.add(glowLight);
}

kumikoLattice.userData.craft(1);
const selected=heroParts(st1,kumikoLattice,.2),root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment()};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
