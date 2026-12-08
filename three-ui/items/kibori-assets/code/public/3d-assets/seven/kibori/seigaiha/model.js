import * as THREE_SOURCE from 'three';

export async function createAsset(renderer,options={}){
const resources=new Set(),classes=new Map();const THREE=new Proxy(THREE_SOURCE,{get(target,key){const value=target[key];if(typeof value!=='function'||!/(?:Geometry|Material|Texture|RenderTarget)$|^PMREMGenerator$/.test(String(key)))return value;if(!classes.has(key))classes.set(key,new Proxy(value,{construct(Constructor,args){const instance=Reflect.construct(Constructor,args);resources.add(instance);if(key==='PMREMGenerator')for(const method of ['fromScene','fromEquirectangular','fromCubemap']){const original=instance[method].bind(instance);instance[method]=(...args)=>{const target=original(...args);resources.add(target);return target;};}return instance;}}));return classes.get(key);}});const disposeResources=root=>{root?.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]).filter(Boolean)){resources.add(m);for(const t of Object.values(m))if(t?.isTexture)resources.add(t);for(const u of Object.values(m.uniforms||{}))if(u.value?.isTexture)resources.add(u.value);}});for(const resource of resources)resource.dispose?.();resources.clear();};
try{const built=await(async()=>{





function pass(mat,target){const scene=new THREE.Scene(),geo=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geo,mat);scene.add(mesh);const previous=renderer.getRenderTarget();renderer.setRenderTarget(target||null);renderer.render(scene,new THREE.OrthographicCamera(-1,1,1,-1,0,1));renderer.setRenderTarget(previous);geo.dispose();}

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

const RELIEF_GLSL = /* glsl */`
  /* Seigaiha is cut into a continuous board. Every fan returns to the same
     stock plane at its boundary: there is no raised tile or abrupt step
     for the triangulation to turn into a sawtooth seam. */
  float reliefH(vec2 p){
    const float R=0.314;
    const float pitch=R*2.0;
    const float rowPitch=R*0.52;
    float baseRow=floor(p.y/rowPitch);
    float height=0.0;
    /* Back-to-front fans. The lower staggered fan neatly covers the feet
       of the one behind it, with a smooth, uncarved landing at every join. */
    for(int k=0;k<4;k++){
      float row=baseRow+1.0-float(k);
      float offset=mod(row,2.0)*R;
      float col=floor((p.x-offset+R)/pitch);
      vec2 local=p-vec2(col*pitch+offset,row*rowPitch);
      float d=length(local);
      float support=(1.0-smoothstep(R-0.010,R+0.005,d))
                   *smoothstep(-0.006,0.014,local.y);
      /* Exact concentric arcs: the previous angle wobble visibly kinked
         the smaller rings. The wood shader supplies hand-made texture;
         the engraved Seigaiha geometry keeps a deliberate compass line. */
      float flute=abs(fract((d-0.040)/0.041+0.5)-0.5)*0.041;
      float groove=1.0-smoothstep(0.0018,0.0115,flute);
      groove*=smoothstep(0.023,0.029,d)*(1.0-smoothstep(0.298,0.303,d));
      float cut=-0.48*groove;
      height=mix(height,cut,support);
    }
    return height;
  }

  /* The gouge works the board a row of fans at a time, each row a little
     ahead of or behind its neighbours, so the front is a ragged staircase
     down the board rather than a straight wipe. */
  float carveFront(vec2 p){
    float row = floor(p.y/(0.314*0.52));
    float jit = fract(sin(row*12.9898)*43758.5453) - 0.5;
    /* a narrow band cut on arrival; the rows fall into line as the last
       of the board is cut, so every row is done as the dwell's carve ends */
    return 0.04 + uCarve*0.975 + jit*0.085*(1.0 - smoothstep(0.80, 1.0, uCarve)) + sin(p.y/uSize.y*37.0)*0.004;
  }
  /* measured from the right: a narrow band at the far edge is cut before
     we arrive, and the gouge works out from there across the open board */
  float carveMask(vec2 p){
    float nx=0.5-p.x/uSize.x;
    float fr=carveFront(p);
    return 1.0-smoothstep(fr-0.011,fr+0.003,nx);
  }
`;

function buildRelief(w, h, depth) {
  /* One half-float atlas stores height plus its two surface gradients.
     The contour construction is continuous before sampling; a finer mesh
     only follows the narrow flute curvature, rather than hiding bad seams. */
  /* The camera can fill a Retina viewport with this panel. A 1536×1024
     height field became visibly blocky at the dark flute shoulders; bake
     two samples per old texel before the displacement and normal lookups. */
  const heightTarget = new THREE.WebGLRenderTarget(3072, 2048, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false
  });
  heightTarget.texture.name = 'kibori-carved-relief-height';
  heightTarget.texture.colorSpace = THREE.NoColorSpace;
  const size = new THREE.Vector2(w, h);
  const bakeMat = new THREE.ShaderMaterial({
    uniforms: {
      uSize: {
        value: size
      },
      uCarve: {
        value: 1
      }
    },
    vertexShader: QUAD_VS,
    fragmentShader: `
      varying vec2 vUv;
      uniform vec2 uSize;
      uniform float uCarve;
      ${NOISE}
      ${RELIEF_GLSL}
      void main(){
        vec2 p=(vUv-0.5)*uSize;
        float height=reliefH(p);
        vec2 gradient=vec2(dFdx(height)/max(dFdx(p.x),1e-6),
                           dFdy(height)/max(dFdy(p.y),1e-6));
        gl_FragColor=vec4(height,gradient,clamp(-height/0.50,0.0,1.0));
      }`,
    depthTest: false,
    depthWrite: false
  });
  const previousTarget = renderer.getRenderTarget();
  const previousQuadMaterial = quadMesh.material;
  try {
    pass(bakeMat, heightTarget);
  } finally {
    renderer.setRenderTarget(previousTarget);
    quadMesh.material = previousQuadMaterial;
    bakeMat.dispose();
  }
  const sampledRelief = /* glsl */`
    uniform float uDepth, uCarve;
    uniform vec2 uSize;
    uniform sampler2D uReliefHeight;
    vec4 reliefSample(vec2 p){
      vec2 uv=clamp(p/uSize+0.5,vec2(0.0),vec2(1.0));
      return texture2D(uReliefHeight,uv);
    }
    float reliefH(vec2 p){return reliefSample(p).r;}
    /* The gouge works the board a row of fans at a time, each row a little
       ahead of or behind its neighbours, so the front is a ragged staircase
       down the board rather than a straight wipe. */
    float carveFront(vec2 p){
      float row = floor(p.y/(0.314*0.52));
      float jit = fract(sin(row*12.9898)*43758.5453) - 0.5;
      return 0.04 + uCarve*0.975 + jit*0.085*(1.0 - smoothstep(0.80, 1.0, uCarve)) + sin(p.y/uSize.y*37.0)*0.004;
    }
    float carveMask(vec2 p){
      float nx=0.5-p.x/uSize.x;
      float fr=carveFront(p);
      return 1.0-smoothstep(fr-0.011,fr+0.003,nx);
    }
  `;
  const geo = new THREE.PlaneGeometry(w, h, 704, 432);
  const mat = woodMat({
    pale: 0xc8a579,
    dark: 0x9b774d,
    rough: 0.58,
    grain: 1.8,
    axis: 0,
    ringFreq: 8.0,
    offAxis: 2.8,
    bump: 0.018,
    tool: 0.30,
    checks: 0.02
  });
  const U = mat.userData.U;
  U.uDepth = {
    value: depth
  };
  U.uSize = {
    value: size
  };
  U.uCarve = {
    value: 1
  };
  U.uReliefHeight = {
    value: heightTarget.texture
  };
  const reliefUniforms = {
    uDepth: U.uDepth,
    uSize: U.uSize,
    uCarve: U.uCarve,
    uReliefHeight: U.uReliefHeight
  };
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = sh => {
    prev(sh);
    Object.assign(sh.uniforms, reliefUniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${sampledRelief}`).replace('#include <begin_vertex>', `#include <begin_vertex>
         vOP = position;
         transformed.z += reliefH(position.xy)*uDepth*carveMask(position.xy);`);
    sh.fragmentShader = sh.fragmentShader.replace('/*__WOOD_END__*/', sampledRelief).replace('normal = bumpNormal(-vViewPosition, normal, W.h, uBump);', `{
           /* Baked height and gradients share one texture tap. The moving
              carve front uses the product rule, so it shades exactly the
              same shallow cuts as the geometry and its shadow caster. */
           vec4 relief=reliefSample(vOP.xy);
           float cm=carveMask(vOP.xy);
           float fr=carveFront(vOP.xy);
           float ct=clamp((0.5-vOP.x/uSize.x-fr+0.011)/0.014,0.0,1.0);
           float maskDX=6.0*ct*(1.0-ct)/(0.014*uSize.x);
           vec2 slope=relief.gb*cm+vec2(relief.r*maskDX,0.0);
           vec3 nOS=normalize(vec3(-slope*uDepth,1.0));
           normal=normalize(vNMat*nOS);
           normal=bumpNormal(-vViewPosition,normal,W.h,uBump);
           /* the flutes kept dark, so the finished wave keeps its steps
              under the aged tone rather than going to flat beige */
           diffuseColor.rgb*=mix(1.0,0.60,relief.a*cm);
           /* a cut ages with the time since it was made: just behind the
              gouge the wood is fresh — pale and warm, straw-coloured — and
              the longer a cut stands open the greyer and duller it goes. A
              change of colour, not of light: told apart only by brightness,
              the two read as the board's own falloff under the lamp. As the
              gouge finishes the newest cuts catch up, eased over the dwell's
              last fifth, so nothing brightens at the end. */
           float behindFr=fr-(0.5-vOP.x/uSize.x);
           float cutA=smoothstep(-0.004,0.010,behindFr);
           float age=1.0-exp(-max(behindFr,0.0)/0.20);
           age=mix(age,1.0,smoothstep(0.74,1.0,uCarve));
           float lum=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11));
           vec3 fresh=diffuseColor.rgb*vec3(1.22,1.04,0.70)+vec3(0.06,0.04,0.0);
           /* aged cedar goes grey-brown, not plaster: some of its colour kept */
           vec3 aged=mix(vec3(lum),diffuseColor.rgb,0.62)*vec3(0.84,0.79,0.72);
           /* and as the whole board evens out, it settles to cedar in raking
              light — the uncut board's own hue, a shade down — not the grey
              the open cuts go while the work is on: left grey, the finished
              wave was duller than the plank it came out of */
           aged=mix(aged,diffuseColor.rgb*vec3(0.85,0.82,0.78),smoothstep(0.74,1.0,uCarve));
           diffuseColor.rgb=mix(diffuseColor.rgb,mix(fresh,aged,age),cutA);
         }`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  /* CPU picking sees the undisplaced plane, just as Mesh.raycast did.
     Its 608,256 coplanar triangles have exactly the same hit surface as
     two triangles. Keep every displayed vertex and shader unchanged. */
  const pickMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.raycast = geo.userData.inspectRaycast = function (raycaster, hits) {
    pickMesh.matrixWorld.copy(this.matrixWorld);
    pickMesh.material = this.material;
    const first = hits.length;
    pickMesh.raycast(raycaster, hits);
    for (let i = first; i < hits.length; i++) hits[i].object = this;
  };
  const depthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking
  });
  depthMat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, reliefUniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${sampledRelief}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed.z += reliefH(position.xy)*uDepth*carveMask(position.xy);`);
  };
  mesh.customDepthMaterial = depthMat;
  mesh.userData.reliefHeightTarget = heightTarget;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

let reliefCarve = null,
  reliefGouge = null,
  reliefPanel = null;
const st2 = new THREE.Group();
st2.position.set(7.0, 0.05, -4.55);
const RELIEF_FLOOR_PROPS = [];
{
  const W = 4.3,
    H = 2.75;
  const panel = buildRelief(W - 0.26, H - 0.26, 0.026);
  panel.position.z = 0.088;
  st2.add(panel);
  reliefCarve = panel.material.userData.U.uCarve;
  reliefPanel = panel;
  const backing = new THREE.Mesh(new THREE.BoxGeometry(W - 0.26, H - 0.26, 0.12), woodMat({
    pale: 0x8a5c30,
    dark: 0x3a2210,
    rough: 0.72,
    grain: 2.0,
    axis: 0,
    bump: 0.10
  }));
  backing.position.z = 0.012;
  backing.receiveShadow = true;
  st2.add(backing);
  const fmH = woodMat({
    pale: 0x765030,
    dark: 0x3b2311,
    rough: 0.47,
    grain: 1.7,
    axis: 0,
    ringFreq: 9.0,
    offAxis: 2.6,
    bump: 0.030,
    checks: 0.02
  });
  const fmV = woodMat({
    pale: 0x765030,
    dark: 0x3b2311,
    rough: 0.47,
    grain: 1.7,
    axis: 1,
    ringFreq: 9.0,
    offAxis: 2.6,
    bump: 0.030,
    checks: 0.02
  });
  const moulding = [[0.000, 0.032], [0.000, 0.130], [0.003, 0.140], [0.008, 0.149], [0.016, 0.154], [0.024, 0.156], [0.043, 0.156], [0.051, 0.150], [0.057, 0.140], [0.063, 0.132], [0.072, 0.130], [0.134, 0.130], [0.144, 0.128], [0.150, 0.118], [0.159, 0.116], [0.166, 0.119], [0.171, 0.125], [0.176, 0.128], [0.181, 0.125], [0.186, 0.117], [0.190, 0.104], [0.190, 0.032]];
  function miterRail(length, across, side, vertical, profile, material) {
    const pos = [],
      uv = [],
      idx = [];
    const point = (t, z, end) => {
      const along = end * (length / 2 - t - 0.0013),
        cross = side * (across / 2 - t);
      return vertical ? [cross, along, z] : [along, cross, z];
    };
    const add = p => {
      pos.push(...p);
      uv.push(p[0], p[1]);
    };
    for (let i = 0; i < profile.length; i++) {
      const a = profile[i],
        b = profile[(i + 1) % profile.length],
        n = pos.length / 3;
      add(point(...a, -1));
      add(point(...a, 1));
      add(point(...b, 1));
      add(point(...b, -1));
      if (vertical ? side < 0 : side > 0) idx.push(n, n + 2, n + 1, n, n + 3, n + 2);else idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    const cap = THREE.ShapeUtils.triangulateShape(profile.map(([t, z]) => new THREE.Vector2(t, z)), []);
    for (const end of [-1, 1]) {
      const n = pos.length / 3;
      for (const v of profile) add(point(...v, end));
      const outward = vertical ? new THREE.Vector3(-side, end, 0) : new THREE.Vector3(end, -side, 0);
      for (const tri of cap) {
        const a = new THREE.Vector3().fromArray(pos, (n + tri[0]) * 3);
        const b = new THREE.Vector3().fromArray(pos, (n + tri[1]) * 3);
        const c = new THREE.Vector3().fromArray(pos, (n + tri[2]) * 3);
        const normal = b.sub(a).cross(c.sub(a));
        const face = normal.dot(outward) < 0 ? [tri[0], tri[2], tri[1]] : tri;
        idx.push(...face.map(i => i + n));
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, material);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  for (const side of [-1, 1]) {
    st2.add(miterRail(W, H, side, false, moulding, fmH));
    st2.add(miterRail(H, W, side, true, moulding, fmV));
  }
  const rebateMat = new THREE.MeshStandardMaterial({
    color: 0x38230f,
    roughness: 0.78
  });
  const rebate = [[0.149, 0.119], [0.153, 0.119], [0.153, 0.1165], [0.149, 0.1165]];
  for (const side of [-1, 1]) {
    st2.add(miterRail(W, H, side, false, rebate, rebateMat));
    st2.add(miterRail(H, W, side, true, rebate, rebateMat));
  }
  const splineMat = woodMat({
    pale: 0x4e2e17,
    dark: 0x251508,
    rough: 0.46,
    grain: 2.5,
    axis: 2,
    ringFreq: 12.0,
    offAxis: 1.0,
    bump: 0.018,
    checks: 0.0
  });
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const spline = chamferBox(0.052, 0.009, 0.002, 0.0008, splineMat);
    spline.position.set(sx * (W / 2 - 0.105), sy * (H / 2 - 0.105), 0.1315);
    spline.rotation.z = -sx * sy * Math.PI / 4;
    st2.add(spline);
  }
}
st2.name = 'st2';
{}
reliefCarve.value=1;
const selected=heroParts(st2,reliefPanel,.25),root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment()};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
