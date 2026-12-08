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

function steelMat(col = 0xcfd3d6, rough = 0.19) {
  const m = new THREE.MeshStandardMaterial({
    color: col,
    roughness: Math.max(0.18, rough),
    metalness: 1.0,
    envMapIntensity: 0.94
  });
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vStP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStP = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vStP;\n' + NOISE).replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 sp = vStP.xy + vStP.z*vec2(0.31,0.17);
        float spw = max(length(dFdx(sp)),length(dFdy(sp)));
        float forge = gnoise(sp*24.0);
        forge = mix(forge,0.5,smoothstep(0.18,0.60,spw*24.0));
        /* Polishing marks alter the satin reflection, with only a trace in
           the albedo. They disappear smoothly below their pixel footprint. */
        float polish = gnoise(vec2(sp.x*420.0,sp.y*4.0));
        polish = mix(polish,0.5,smoothstep(0.15,0.55,spw*420.0));
        float lamination = smoothstep(0.38,0.63,gnoise(sp*vec2(3.0,12.0)));
        diffuseColor.rgb *= (0.96 + forge*0.06)*(0.97 + lamination*0.03);
        float stRough = clamp(roughness + (forge-0.5)*0.075
                              + (polish-0.5)*0.13 + (1.0-lamination)*0.035,
                              0.15,0.86);
      `).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = stRough;');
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

let chestDrawers = null,
  chestBake = null,
  chestLastP = -1;
const st7 = new THREE.Group();
/* y = 0 is the floorboards: the base stands on them, the case on the base */
st7.position.set(42.0, -2.20, -4.4);
st7.rotation.set(0, -0.185, 0);
{
  /* The stations after this one draw their grain seeds from the woodMat
     serial, so it is handed back where the old build left it. */
  const serial0 = woodMaterialSerial;
  /* Keyaki under fuki-urushi: raw lacquer rubbed in and wiped off, coat
     after coat. The figure goes deep and warm rather than orange, pores and
     end grain drink it dark, and the arrises, where hands have been for a
     century, are rubbed back toward the wood. */
  const URUSHI = `{
    vec3 an = abs(normalize(vWoodNormal));
    vec3 ga = uAxis < 0.5 ? vec3(1,0,0) : (uAxis < 1.5 ? vec3(0,1,0) : vec3(0,0,1));
    float eg = pow(dot(an, ga), 6.0);
    float arris = smoothstep(0.03, 0.17, 1.0 - max(an.x, max(an.y, an.z)));
    float rub = arris*smoothstep(-0.12, 0.30, gnoise(vOP.xy*31.0 + vOP.zx*17.0));
    vec3 c = diffuseColor.rgb;
    float l = dot(c, vec3(0.3, 0.55, 0.15))/dot(uPale, vec3(0.3, 0.55, 0.15));
    c *= pow(clamp(l, 0.03, 1.2), uLac.x)*(1.0 - eg*uLac.y);
    c *= mix(vec3(1.0), vec3(1.0, 0.88, 0.76), uLac.z);
    diffuseColor.rgb = mix(c, uPale*0.95, rub*uLac.w);
    W.rough = mix(W.rough, 1.35, rub*0.6);
  }`;
  /* A board is sawn at a slant to its log, so the pith runs off through its
     face and the rings come up as nested flames: the wood field is sheared
     along the board's length (uFig) instead of only offset. */
  const lacquer = (m, cc, ccr, fig, lac) => {
    const f0 = m.onBeforeCompile,
      U = {
        uFig: {
          value: new THREE.Vector4(...fig)
        },
        uLac: {
          value: new THREE.Vector4(...lac)
        }
      };
    m.userData.U2 = U;
    m.clearcoat = cc;
    m.clearcoatRoughness = ccr;
    m.onBeforeCompile = sh => {
      f0(sh);
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uFig;').replace('vOP=position;', 'vOP=position+vec3(0.0,uFig.z+position.x*uFig.x,uFig.w+position.x*uFig.y);');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uLac;');
    };
    m.customProgramCacheKey = () => 'kb-sashimono-urushi';
    return m;
  };
  const keyaki = axis => lacquer(woodMat({
    pale: 0x4f2b16,
    dark: 0x251108,
    rough: 0.62,
    grain: 2.1,
    axis,
    ringFreq: 4.2,
    offAxis: 1.15,
    bump: 0.03,
    rays: 0.35,
    checks: 0.02,
    tool: 0.12,
    extra: URUSHI
  }), 0.32, 0.46, [0, 0, 0, 0], [0.5, 0.55, 0.15, 0.5]);
  const keyakiH = keyaki(0),
    keyakiV = keyaki(1);
  /* the three fronts are cut in sequence from one wide board, so the figure
     runs on across them: flat-sawn, the flames keyaki is kept for */
  /* finer and quieter than it was: bold swirls read as clip art, not as keyaki under lacquer */
  const frontMat = lacquer(woodMat({
    pale: 0x57301a,
    dark: 0x2c150a,
    rough: 0.55,
    grain: 1.75,
    axis: 0,
    ringFreq: 34,
    offAxis: 0.0,
    bump: 0.03,
    rays: 0.4,
    checks: 0.015,
    tool: 0.1,
    extra: URUSHI
  }), 0.42, 0.40, [0, 0.22, -0.67, -0.45], [0.5, 0.5, 0.15, 0.5]);
  /* drawer boxes in bare kiri: pale, light, and it swells tight in the damp */
  const kiri = axis => woodMat({
    pale: 0xceb48c,
    dark: 0x957657,
    rough: 0.86,
    grain: 2.4,
    axis,
    ringFreq: 15,
    offAxis: 6.5,
    bump: 0.018,
    rays: 0.15,
    checks: 0.0
  });
  const kiriZ = kiri(2),
    kiriX = kiri(0);
  /* the base in kuro-urushi, near black, so the chest stands off it */
  const standMat = lacquer(woodMat({
    pale: 0x2a140a,
    dark: 0x080302,
    rough: 0.5,
    grain: 1.2,
    axis: 0,
    ringFreq: 5.0,
    offAxis: 1.4,
    bump: 0.03,
    rays: 0.2,
    checks: 0.02,
    extra: URUSHI
  }), 0.5, 0.3, [0, 0, 0, 0], [0.4, 0.4, 0.1, 0.7]);
  /* black forged iron; the bails are rubbed bright where hands take them */
  const iron = steelMat(0x34302a, 0.33),
    nailMat = steelMat(0x68625a, 0.30),
    worn = steelMat(0x7a746a, 0.27);
  const washi = new THREE.MeshStandardMaterial({
    color: 0xf0ead9,
    roughness: 0.95
  });
  const cord = new THREE.MeshStandardMaterial({
    color: 0x3a2616,
    roughness: 0.8
  });
  const shadowBlack = new THREE.MeshStandardMaterial({
    color: 0x040303,
    roughness: 0.95
  });
  const indexed = g => {
    if (!g.index) g.setIndex(Array.from({
      length: g.attributes.position.count
    }, (_, i) => i));
    return g;
  };
  const put = (bucket, m, x, y, z) => {
    m.position.set(x, y, z);
    bucket.push(m);
    return m;
  };
  const attach = (parent, parts, mat) => {
    if (!parts.length) return;
    parent.add(new THREE.Mesh(mergeMeshes(parts), mat));
  };
  /* a basis, a corner, and the handedness put right so faces stay outward */
  const _M = new THREE.Matrix4(),
    _o = new THREE.Vector3();
  const frame = (geo, u, v, w, x, y, z) => {
    _M.makeBasis(u, v, w);
    if (_M.determinant() < 0) _M.makeBasis(u.clone().negate(), v, w);
    geo.applyMatrix4(_M.setPosition(_o.set(x, y, z)));
    return new THREE.Mesh(geo);
  };
  const X = new THREE.Vector3(1, 0, 0),
    Y = new THREE.Vector3(0, 1, 0),
    Z = new THREE.Vector3(0, 0, 1);
  const nX = X.clone().negate(),
    nY = Y.clone().negate(),
    nZ = Z.clone().negate();
  /* One dovetailed joint line: pins (the pin board's end grain, narrow at
     the tail board's end, half pins at both edges) and the tails between.
     u runs along the joint, v in from the tail board's end, w through it. */
  const dovetails = (len, depth, thick, n, wn, ww) => {
    const pins = [],
      tails = [],
      c = u => Math.max(-len / 2, Math.min(len / 2, u));
    const us = Array.from({
      length: n
    }, (_, k) => -len / 2 + k * len / (n - 1));
    const quad = (a, b, c2, d) => {
      const s = new THREE.Shape();
      s.moveTo(a, 0);
      s.lineTo(b, 0);
      s.lineTo(c2, depth);
      s.lineTo(d, depth);
      s.closePath();
      return s;
    };
    us.forEach((u, k) => {
      pins.push(quad(c(u - wn / 2), c(u + wn / 2), c(u + ww / 2), c(u - ww / 2)));
      if (k < n - 1) tails.push(quad(u + wn / 2, us[k + 1] - wn / 2, us[k + 1] - ww / 2, u + ww / 2));
    });
    const ex = s => indexed(new THREE.ExtrudeGeometry(s, {
      depth: thick,
      bevelEnabled: false
    }));
    return {
      pins: ex(pins),
      tails: ex(tails)
    };
  };
  /* domed nail heads, turned to face along n */
  const nailGeo = new THREE.SphereGeometry(0.0034, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  const _q = new THREE.Quaternion();
  const nail = (bucket, x, y, z, n, r = 1) => {
    const m = new THREE.Mesh(nailGeo);
    m.scale.set(r, 0.55 * r, r);
    m.quaternion.copy(_q.setFromUnitVectors(Y, n));
    return put(bucket, m, x, y, z);
  };
  /* flat forged plate from an outline, face out along +z, back on z = 0 */
  const plate = (shape, t) => {
    const g = indexed(new THREE.ExtrudeGeometry(shape, {
      depth: t,
      bevelEnabled: true,
      bevelSize: 0.0007,
      bevelThickness: 0.0007,
      bevelSegments: 2,
      curveSegments: 10
    }));
    g.translate(0, 0, 0.0007);
    return g;
  };
  const tube = (pts, r, seg = 90) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 6, false);
  const W = 1.00,
    H = 0.98,
    D = 0.46,
    T = 0.024,
    HB = 0.18; /* case, boards, base */
  const TD = 0.020,
    OPEN = [0.232, 0.300, 0.360]; /* dividers; openings, top down */
  const WO = W - 2 * T,
    TF = 0.022,
    TS = 0.011,
    TBOT = 0.008; /* opening; front, kiri, bottom */
  const GAP = 0.0015,
    CLR = 0.005,
    LD = D - 0.012 - 0.006; /* hairline; over the sides; length */
  const ZF = D / 2,
    ZB = ZF - LD; /* the front plane; a drawer's back */
  /* each opening's floor, the runner its drawer rides on */
  const yRun = [];
  {
    let y = HB + H - T;
    for (const h of OPEN) {
      yRun.push(y - h);
      y -= h + TD;
    }
  }

  /* ---- the case ---- */
  const cH = [],
    cV = [],
    irons = [],
    nails = [],
    bails = [];
  for (const sx of [-1, 1]) put(cV, chamferBox(T, H - 2 * T, D, 0.003, keyakiV), sx * (W / 2 - T / 2), HB + H / 2, 0);
  for (const y of [HB + T / 2, HB + H - T / 2]) put(cH, chamferBox(W - 2 * T, T, D, 0.003, keyakiH), 0, y, 0);
  put(cH, chamferBox(WO, H - 2 * T, 0.012, 0.002, keyakiH), 0, HB + H / 2, -D / 2 + 0.006);
  /* the dividers stop short of the back: behind the drawers the air is one body */
  const dz0 = -D / 2 + 0.042;
  for (let i = 0; i < 2; i++) put(cH, chamferBox(WO, TD, ZF - dz0, 0.002, keyakiH), 0, yRun[i] - TD / 2, (ZF + dz0) / 2);
  /* through dovetails at all four corners: fine pins, wide tails, the top's
     end grain dark on the sides and the sides' end grain dark on the top */
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const j = dovetails(D, T, T, 9, 0.010, 0.021);
    const v = sy > 0 ? nY : Y,
      w = sx > 0 ? X : nX,
      x = sx * (W / 2 - T),
      y = sy > 0 ? HB + H : HB;
    cH.push(frame(j.pins, Z, v, w, x, y, 0));
    cV.push(frame(j.tails, Z, v, w, x, y, 0));
  }
  /* Forged corner irons (sumi-kanagu): an L on the front edges, pointed at
     the ends and kept inside the board edges so no drawer rubs on them,
     folded round onto the side and the top, and nailed. */
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const a = 0.132,
      b = 0.021,
      s = new THREE.Shape(),
      P = (x, y) => [sx * x, sy * y];
    s.moveTo(...P(0, 0));
    s.lineTo(...P(-a + 0.014, 0));
    s.lineTo(...P(-a, -b / 2));
    s.lineTo(...P(-a + 0.014, -b));
    s.lineTo(...P(-b, -b));
    s.lineTo(...P(-b, -a + 0.014));
    s.lineTo(...P(-b / 2, -a));
    s.lineTo(...P(0, -a + 0.014));
    s.closePath();
    const x0 = sx * W / 2,
      y0 = sy > 0 ? HB + H : HB;
    irons.push(put([], new THREE.Mesh(plate(s, 0.0022)), x0, y0, ZF));
    put(irons, chamferBox(0.0024, b, 0.075, 0.0008, iron), x0 + sx * 0.0012, y0 - sy * b / 2, ZF - 0.0375);
    if (sy > 0) put(irons, chamferBox(b, 0.0024, 0.075, 0.0008, iron), x0 - sx * b / 2, y0 + 0.0012, ZF - 0.0375);
    for (const [u, v] of [[b / 2, b / 2], [0.058, b / 2], [0.104, b / 2], [b / 2, 0.058], [b / 2, 0.104]]) nail(nails, x0 - sx * u, y0 - sy * v, ZF + 0.0029, Z);
    nail(nails, x0 + sx * 0.0024, y0 - sy * b / 2, ZF - 0.050, sx > 0 ? X : nX);
    if (sy > 0) nail(nails, x0 - sx * b / 2, y0 + 0.0024, ZF - 0.050, Y);
  }
  /* Carrying handles (sao-tsu) high on both sides, big enough for the pole
     two men would carry it out on in a fire; the bail hangs flat. */
  for (const sx of [-1, 1]) {
    const x0 = sx * W / 2,
      yc = HB + 0.745,
      s = new THREE.Shape(),
      pw = 0.105,
      ph = 0.030;
    s.moveTo(-pw + ph, -ph);
    s.lineTo(pw - ph, -ph);
    s.absarc(pw - ph, 0, ph, -Math.PI / 2, Math.PI / 2);
    s.lineTo(-pw + ph, ph);
    s.absarc(-pw + ph, 0, ph, Math.PI / 2, Math.PI * 1.5);
    irons.push(frame(plate(s, 0.003), sx > 0 ? nZ : Z, Y, sx > 0 ? X : nX, x0, yc, 0));
    for (const u of [-0.085, 0.085]) nail(nails, x0 + sx * 0.0045, yc, u, sx > 0 ? X : nX, 1.3);
    /* the bail's ends turn in through two eyes standing off the plate */
    const xb = x0 + sx * 0.0152,
      pts = [new THREE.Vector3(xb, yc + 0.009, -0.083)];
    for (let k = 0; k <= 40; k++) {
      const a = Math.PI * k / 40;
      pts.push(new THREE.Vector3(xb, yc + 0.003 - Math.sin(a) * 0.078, -Math.cos(a) * 0.066));
    }
    pts.push(new THREE.Vector3(xb, yc + 0.009, 0.083));
    bails.push(new THREE.Mesh(tube(pts, 0.0060, 70)));
    for (const u of [-0.074, 0.074]) {
      put(irons, new THREE.Mesh(new THREE.TorusGeometry(0.0098, 0.0030, 6, 16)), x0 + sx * 0.0145, yc + 0.009, u);
      nail(nails, xb, yc + 0.009, u + Math.sign(u) * 0.009, Math.sign(u) > 0 ? Z : nZ, 1.1);
    }
  }
  attach(st7, cH, keyakiH);
  attach(st7, cV, keyakiV);

  /* ---- the base: a low daiza, bracket feet cut from the skirt boards ---- */
  const base = [],
    baseIron = [];
  const WB = W + 0.036,
    DB = D + 0.036,
    SK = 0.022;
  put(base, chamferBox(WB, 0.026, DB, 0.006, standMat), 0, HB - 0.013, 0);
  const skirt = len => {
    const s = new THREE.Shape(),
      h = HB - 0.026 - 0.004,
      f = 0.078,
      r = 0.062,
      e = len / 2 - f;
    s.moveTo(-len / 2, 0);
    s.lineTo(-e, 0);
    s.bezierCurveTo(-e + 0.004, r * 0.8, -e + 0.026, r, -e + 0.064, r);
    s.lineTo(-0.075, r);
    s.quadraticCurveTo(-0.020, r, 0, r + 0.022);
    s.quadraticCurveTo(0.020, r, 0.075, r);
    s.lineTo(e - 0.064, r);
    s.bezierCurveTo(e - 0.026, r, e - 0.004, r * 0.8, e, 0);
    s.lineTo(len / 2, 0);
    s.lineTo(len / 2, h);
    s.lineTo(-len / 2, h);
    s.closePath();
    const g = indexed(new THREE.ExtrudeGeometry(s, {
      depth: SK - 0.004,
      bevelEnabled: true,
      bevelSize: 0.002,
      bevelThickness: 0.002,
      bevelSegments: 2,
      curveSegments: 18
    }));
    g.translate(0, 0.002, 0.002);
    return g;
  };
  for (const sz of [-1, 1]) base.push(frame(skirt(WB - 0.012), sz > 0 ? X : nX, Y, sz > 0 ? Z : nZ, 0, 0, sz * (DB / 2 - 0.004 - SK)));
  for (const sx of [-1, 1]) base.push(frame(skirt(DB - 0.008 - 2 * SK - 0.002), sx > 0 ? nZ : Z, Y, sx > 0 ? X : nX, sx * (WB / 2 - 0.004 - SK), 0, 0));
  /* iron shoes over each foot, where a century of sweeping wears it */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x0 = sx * (WB / 2 - 0.004),
      z0 = sz * (DB / 2 - 0.004);
    put(baseIron, chamferBox(0.060, 0.046, 0.0024, 0.0008, iron), x0 - sx * 0.030, 0.026, z0 + sz * 0.0012);
    put(baseIron, chamferBox(0.0024, 0.046, 0.060, 0.0008, iron), x0 + sx * 0.0012, 0.026, z0 - sz * 0.030);
    nail(nails, x0 - sx * 0.036, 0.026, z0 + sz * 0.0024, sz > 0 ? Z : nZ);
    nail(nails, x0 + sx * 0.0024, 0.026, z0 - sz * 0.036, sx > 0 ? X : nX);
  }
  attach(st7, base, standMat);
  attach(st7, baseIron, iron);

  /* ---- three drawers ---- */
  /* Each is a front of keyaki on a box of kiri, riding on its two sides:
     the sides sit on the runner, the box stands 5 mm clear of the divider
     above, and the front sits in its opening with a hairline all round. */
  const RHO_K = 690,
    RHO_Q = 290;
  chestDrawers = [];
  const phys = [];
  for (let i = 0; i < 3; i++) {
    const yr = yRun[i],
      ho = OPEN[i],
      hs = ho - CLR,
      yc = yr + ho / 2;
    const tilt = new THREE.Group(),
      slide = new THREE.Group();
    /* it tips on the front edge of its runner */
    tilt.position.set(0, yr, ZF);
    slide.position.set(0, -yr, -ZF);
    tilt.add(slide);
    st7.add(tilt);
    chestDrawers.push({
      tilt,
      slide,
      z0: -ZF
    });
    const fr = [],
      kz = [],
      kx = [],
      ir = [],
      nl = [],
      wa = [],
      co = [],
      bl = [],
      bw = [];
    const xs = WO / 2 - 0.0015,
      xi = xs - TS,
      fh = ho - 2 * GAP,
      fw = 2 * xs - 0.0012;
    /* the front: one board, the arris eased so the hairline catches light */
    put(fr, chamferBox(fw, fh, TF, 0.0028, frontMat), 0, yc, ZF - TF / 2);
    /* kiri sides, back and bottom; the back is kept low, which is the way
       the air gets round it */
    for (const sx of [-1, 1]) put(kz, chamferBox(TS, hs, LD - TF - TS, 0.0012, kiriZ), sx * (xs - TS / 2), yr + hs / 2, (ZB + TS + ZF - TF) / 2);
    put(kx, chamferBox(2 * xi, hs - 0.012, TS, 0.0012, kiriX), 0, yr + (hs - 0.012) / 2, ZB + TS / 2);
    put(kx, chamferBox(2 * xi, TBOT, LD - TF - TS, 0.001, kiriX), 0, yr + 0.002 + TBOT / 2, (ZB + TS + ZF - TF) / 2);
    for (const sx of [-1, 1]) {
      const w = sx > 0 ? X : nX;
      /* through dovetails at the back: the back's end grain in the sides */
      const hb = hs - 0.012,
        jb = dovetails(hb, TS, TS, 6, 0.010, 0.024);
      kx.push(frame(jb.pins, Y, Z, w, sx * xi, yr + hb / 2, ZB));
      kz.push(frame(jb.tails, Y, Z, w, sx * xi, yr + hb / 2, ZB));
      put(kz, chamferBox(TS, 0.012, TS, 0.001, kiriZ), sx * (xs - TS / 2), yr + hs - 0.006, ZB + TS / 2);
      /* half-blind at the front: the kiri tails run into the keyaki front
         and stop short of its face */
      const jf = dovetails(fh, TF - 0.006, TS, 6, 0.010, 0.024);
      kz.push(frame(jf.tails, Y, nZ, w, sx * xi, yc, ZF - 0.006));
    }
    /* small forged corners on the front */
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const a = 0.056,
        b = 0.013,
        s = new THREE.Shape(),
        P = (x, y) => [sx * x, sy * y];
      s.moveTo(...P(0, 0));
      s.lineTo(...P(-a, 0));
      s.lineTo(...P(-a, -b * 0.55));
      s.lineTo(...P(-b, -b));
      s.lineTo(...P(-b * 0.55, -a));
      s.lineTo(...P(0, -a));
      s.closePath();
      const x0 = sx * (fw / 2 - 0.0025),
        y0 = yc + sy * (fh / 2 - 0.0025);
      ir.push(put([], new THREE.Mesh(plate(s, 0.0016)), x0, y0, ZF));
      for (const [u, v] of [[0.0065, 0.0065], [0.044, 0.0055], [0.0055, 0.044]]) nail(nl, x0 - sx * u, y0 - sy * v, ZF + 0.0023, Z, 0.75);
    }
    /* Warabite pulls: a long backplate, two pins, and a bail whose ends
       curl up into fiddleheads round them, hanging flat under its own weight. */
    const pulls = i === 0 ? [-0.30, 0.30] : [-0.27, 0.27];
    for (const cx of pulls) {
      const py = yc + 0.012,
        s = new THREE.Shape(),
        pw = 0.064,
        ph = 0.026;
      s.moveTo(-pw + ph, -ph);
      s.lineTo(pw - ph, -ph);
      s.absarc(pw - ph, 0, ph, -Math.PI / 2, Math.PI / 2);
      s.lineTo(-pw + ph, ph);
      s.absarc(-pw + ph, 0, ph, Math.PI / 2, Math.PI * 1.5);
      ir.push(put([], new THREE.Mesh(plate(s, 0.0022)), cx, py, ZF));
      /* the bail rests on its plate: plate face, then the bail's radius */
      const zb = ZF + 0.0036 + 0.0025,
        ex = 0.032,
        ey = py + 0.006,
        curlL = [];
      for (let k = 0; k <= 24; k++) {
        const u = k / 24,
          a = Math.PI - 2.3 * Math.PI * (1 - u),
          r = 0.0048 + 0.0066 * u;
        curlL.push(new THREE.Vector3(cx - ex + Math.cos(a) * r, ey + Math.sin(a) * r, zb));
      }
      const pts = [...curlL];
      for (const [x, y] of [[-0.046, -0.004], [-0.042, -0.017], [-0.026, -0.0225], [0, -0.0235], [0.026, -0.0225], [0.042, -0.017], [0.046, -0.004]]) pts.push(new THREE.Vector3(cx + x, py + y, zb));
      pts.push(...curlL.map(v => new THREE.Vector3(2 * cx - v.x, v.y, v.z)).reverse());
      bw.push(new THREE.Mesh(tube(pts, 0.0025, 130)));
      for (const sx of [-1, 1]) {
        /* the pin each fiddlehead turns on, and its riveted head */
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.0017, 0.0017, zb - ZF + 0.002, 8));
        pin.rotation.x = Math.PI / 2;
        put(ir, pin, cx + sx * ex, ey, ZF + (zb - ZF + 0.002) / 2);
        nail(nl, cx + sx * ex, ey, zb + 0.0018, Z, 1.05);
        nail(nl, cx + sx * (pw - ph * 0.6), py - 0.012, ZF + 0.0036, Z, 0.8);
      }
    }
    /* the lock plate on the top drawer: its bolt springs home as it shuts */
    if (i === 0) {
      const s = new THREE.Shape();
      s.moveTo(-0.058, -0.050);
      s.lineTo(0.058, -0.050);
      s.quadraticCurveTo(0.064, -0.050, 0.064, -0.044);
      s.lineTo(0.064, 0.028);
      s.quadraticCurveTo(0.064, 0.042, 0.046, 0.044);
      s.quadraticCurveTo(0.013, 0.046, 0, 0.058);
      s.quadraticCurveTo(-0.013, 0.046, -0.046, 0.044);
      s.quadraticCurveTo(-0.064, 0.042, -0.064, 0.028);
      s.lineTo(-0.064, -0.044);
      s.quadraticCurveTo(-0.064, -0.050, -0.058, -0.050);
      const hole = new THREE.Path(),
        ky = 0.006;
      hole.moveTo(-0.0028, ky - 0.026);
      hole.lineTo(0.0028, ky - 0.026);
      hole.lineTo(0.0028, ky - 0.0069);
      hole.absarc(0, ky, 0.0075, -1.19, Math.PI + 1.19, false);
      hole.lineTo(-0.0028, ky - 0.026);
      s.holes.push(hole);
      ir.push(put([], new THREE.Mesh(plate(s, 0.0026)), 0, yc - 0.004, ZF));
      put(bl, chamferBox(0.020, 0.036, 0.002, 0.0005, shadowBlack), 0, yc - 0.004 + ky - 0.010, ZF + 0.0006);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0108, 0.0017, 6, 28));
      put(ir, ring, 0, yc - 0.004 + ky, ZF + 0.0040);
      for (const [x, y] of [[-0.052, -0.040], [0.052, -0.040], [-0.052, 0.030], [0.052, 0.030], [0, 0.044], [0, -0.040]]) nail(nl, x, yc - 0.004 + y, ZF + 0.0040, Z, 0.9);
    }
    /* kimono in their washi tatōshi, which is why the middle one is heavy */
    let load = 0,
      loadZ = 0;
    if (i === 1) {
      const y0 = yr + 0.002 + TBOT;
      for (let k = 0; k < 2; k++) {
        const th = 0.026,
          pk = put(wa, chamferBox(0.80 - k * 0.02, th, 0.355, 0.006, washi), 0.006 - k * 0.012, y0 + th / 2 + k * th, 0.004 + k * 0.006);
        pk.rotation.y = k * 0.012;
        if (k === 1) for (const u of [-0.24, 0.24]) {
          const c = put(co, chamferBox(0.004, 0.0016, 0.35, 0.0006, cord), pk.position.x + u, y0 + 2 * th + 0.0006, pk.position.z);
          c.rotation.y = pk.rotation.y;
        }
      }
      load = 6.0;
      loadZ = 0.007;
    }
    attach(slide, fr, frontMat);
    attach(slide, kz, kiriZ);
    attach(slide, kx, kiriX);
    attach(slide, ir, iron);
    attach(slide, nl, nailMat);
    attach(slide, bw, worn);
    attach(slide, wa, washi);
    attach(slide, co, cord);
    attach(slide, bl, shadowBlack);
    /* mass and balance from the boards themselves */
    const mF = fw * fh * TF * RHO_K,
      mBox = (2 * hs * (LD - TF) + 2 * xi * (hs - 0.012) + 2 * xi * (LD - TF - TS)) * TS * RHO_Q * 0.93;
    const mIron = i === 0 ? 0.62 : 0.46,
      m = mF + mBox + mIron + load;
    /* centre of mass, measured forward from the back */
    const xc = (mF * (LD - TF / 2) + mBox * (LD * 0.47) + mIron * LD + load * (loadZ - ZB)) / m;
    phys.push({
      A: WO * ho,
      m,
      xc,
      hs
    });
  }
  attach(st7, irons, iron);
  attach(st7, nails, nailMat);
  attach(st7, bails, worn);

  /* ---- the drawers, simulated once ---- */
  /* Nothing here is keyed. Each drawer is a body on its runners — mass,
     Coulomb and viscous friction, tipping on the runner's front edge once
     it is drawn past its balance until the back catches the divider above
     — and all three share one body of air in the case. It leaves by the
     hairlines round a shut front, or over the low back and out of the open
     top of a drawer standing proud of its opening; so a drawer shut
     briskly squeezes it, and the loosest shut drawer is what gives. The
     scroll moves a hand, not the drawers: a spring-damper to a target,
     acting only while it holds one. Integrated once, here, and sampled by
     p, so scrolling back plays the same frames in reverse. */
  const C = {
    V: 0.33,
    wo: WO,
    tf: TF,
    L: LD,
    clr: CLR,
    hair: 6e-4,
    leak: 1.5e-3,
    slot: 0.014,
    visc: 6,
    kh: 900,
    ch: 90,
    rest: 0.08,
    T: 11.4,
    N: 1200,
    /* the fit, which a maker feels in the hand: the top drawer snug and on
       its lock, the middle tight under its load, the bottom one easy */
    fit: [[0.30, 0.22, true], [0.50, 0.32, false], [0.18, 0.12, false]],
    /* [drawer, grip, release, moves [from s, to s, target m]]; the shoves aim
       past shut and let go once the drawer is home */
    /* each drawer that is about to be shut is held open long enough to be
       seen open — about a tenth of the dwell — before the shove */
    hand: [[0, 1.40, 4.75, [[1.40, 2.50, 0.22], [3.70, 4.05, -0.03]], true], [2, 5.20, 7.90, [[5.20, 6.20, 0.25], [7.30, 7.50, -0.03]], true], [1, 8.70, 10.60, [[8.70, 10.30, 0.33]], false]],
    /* the scroll runs slower through each shove, so the puff has room */
    slow: [[3.65, 4.55], [7.30, 8.05]],
    slowK: 2.6
  };
  const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (10 + u * (-15 + 6 * u));
  const g = 9.81,
    dt = 1 / 4000,
    KAP = 1.4 * 101325 / C.V,
    VENT = Math.sqrt(2 / 1.2);
  const dr = phys.map((q, i) => ({
    ...q,
    mus: C.fit[i][0],
    muk: C.fit[i][1],
    lock: C.fit[i][2],
    z: 0,
    v: 0,
    th: 0,
    om: 0,
    opened: false,
    locked: false
  }));
  const hand = C.hand.map(([d, t0, t1, moves, home]) => ({
    d,
    t0,
    t1,
    moves,
    home,
    z0: null,
    off: false
  }));
  const slow = t => {
    let w = 1;
    for (const [a, b] of C.slow) w += (C.slowK - 1) * sm((t - a + 0.15) / 0.15) * sm((b + 0.15 - t) / 0.15);
    return w;
  };
  const steps = Math.round(C.T / dt),
    N = C.N,
    nd = dr.length;
  let tauT = 0;
  for (let s = 0; s < steps; s++) tauT += slow(s * dt) * dt;
  const zs = dr.map(() => new Float32Array(N + 1)),
    ths = dr.map(() => new Float32Array(N + 1));
  const a2 = C.wo * C.slot,
    ia2 = 1 / (a2 * a2);
  /* the angle at which the top of a drawer's back meets the divider above */
  const tipMax = d => {
    const L = C.L - d.z;
    if (L < 0.06) return 0.2;
    return Math.max(0, Math.asin(Math.min(1, (d.hs + C.clr) / Math.hypot(d.hs, L))) - Math.atan2(d.hs, L));
  };
  let p = 0,
    tau = 0,
    k = 0;
  for (let s = 0; s < steps; s++) {
    const t = s * dt;
    while (k <= N && k * tauT / N <= tau) {
      for (let i = 0; i < nd; i++) {
        zs[i][k] = dr[i].z;
        ths[i][k] = dr[i].th;
      }
      k++;
    }
    tau += slow(t) * dt;
    let flow = 0,
      vent = 0.62 * C.leak;
    for (let i = 0; i < nd; i++) {
      const d = dr[i],
        a1 = C.hair + C.wo * Math.max(0, d.z - C.tf);
      flow += d.A * d.v;
      vent += 0.62 / Math.sqrt(1 / (a1 * a1) + ia2);
    }
    p = (p - dt * KAP * flow) / (1 + dt * KAP * vent * VENT / Math.sqrt(Math.abs(p) + 2));
    for (let i = 0; i < nd; i++) {
      const d = dr[i];
      let F = p * d.A - C.visc * d.v;
      for (const q of hand) {
        if (q.d !== i || q.off || t < q.t0 || t >= q.t1) continue;
        if (q.z0 === null) q.z0 = d.z;
        let zt = q.z0,
          vt = 0;
        for (const [a, b, z1] of q.moves) {
          if (t < a) break;
          const u = Math.min(1, (t - a) / (b - a)),
            from = zt;
          zt = from + (z1 - from) * sm(u);
          vt = (z1 - from) * 30 * u * u * (1 - u) * (1 - u) / (b - a);
        }
        if (q.home && t > q.moves[q.moves.length - 1][0] && d.z < 0.0015) {
          q.off = true;
          continue;
        }
        F += C.kh * (zt - d.z) + C.ch * (vt - d.v);
        if (d.z > 0.05) d.opened = true;
      }
      if (d.locked) continue;
      /* flat on the runner, or tipped and wedged: then both edges bear */
      const sC = d.z - (C.L - d.xc),
        tip = sC > 0 || d.th > 0;
      const wedged = sC > 0 && d.th >= tipMax(d) - 1e-6;
      const Nn = d.m * g * (wedged ? 1 + 2 * sC / Math.max(0.05, C.L - d.z) : 1);
      if (Math.abs(d.v) < 1e-4) {
        if (Math.abs(F) <= d.mus * Nn) d.v = 0;else d.v += dt * (F - Math.sign(F) * d.muk * Nn) / d.m;
      } else {
        const v1 = d.v + dt * (F - Math.sign(d.v) * d.muk * Nn) / d.m;
        d.v = Math.sign(v1) !== Math.sign(d.v) && Math.abs(F) <= d.mus * Nn ? 0 : v1;
      }
      d.z += d.v * dt;
      if (d.z < 0) {
        d.z = 0;
        if (d.v < 0) d.v *= -C.rest;
        if (d.lock && d.opened) {
          d.locked = true;
          d.v = 0;
        }
      }
      if (!tip) continue;
      const I = d.m * (C.L * C.L / 12 + sC * sC);
      d.om += dt * (d.m * g * sC * Math.cos(d.th) - 0.6 * d.om) / I;
      d.th += d.om * dt;
      if (d.th < 0) {
        d.th = 0;
        if (d.om < 0) d.om = 0;
      }
      const tm = tipMax(d);
      if (d.th > tm) {
        d.th = tm;
        if (d.om > 0) d.om = 0;
      }
    }
  }
  while (k <= N) {
    for (let i = 0; i < nd; i++) {
      zs[i][k] = dr[i].z;
      ths[i][k] = dr[i].th;
    }
    k++;
  }
  chestBake = {
    n: N,
    z: zs,
    th: ths
  };
  st7.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  woodMaterialSerial = serial0 + 7;
}
{
  const L = new THREE.PointLight(0xffd4a8, 3.2, 6.4, 2.0);
  L.position.set(-1.55, 2.90, 2.10);
  st7.add(L);
}
st7.name = 'st7';


const selected=st7.children.filter(o=>!o.isLight),root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment(),openLabel:'Open drawers',setOpen(value){const B=chestBake,k=Math.max(0,Math.min(1,value))*.76*B.n,i=Math.min(B.n-1,Math.floor(k)),f=k-i;for(let d=0;d<3;d++){const z=B.z[d],th=B.th[d],dr=chestDrawers[d];dr.slide.position.z=dr.z0+z[i]+(z[i+1]-z[i])*f;dr.tilt.rotation.x=th[i]+(th[i+1]-th[i])*f;}}};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
