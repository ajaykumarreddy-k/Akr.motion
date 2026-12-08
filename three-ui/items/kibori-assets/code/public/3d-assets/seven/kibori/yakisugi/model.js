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

let charBurn = null,
  charTime = {
    value: 0
  };
const charBoards = [],
  charFlames = [];
const st4 = new THREE.Group();
st4.position.set(21.0, 0, -4.9);
st4.rotation.set(-0.022, 0.165, -0.012);
{
  const charTarget = new THREE.WebGLRenderTarget(1024, 2048, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  charTarget.texture.name = 'Yakisugi broken carbon laminae';
  charTarget.texture.colorSpace = THREE.NoColorSpace;
  charTarget.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const charBake = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: NOISE + `
      varying vec2 vUv;
      /* Alligator char on vertical grain: long checks up the grain, two to
         three times longer than wide, split at their own heights by cross
         cracks, lengths varying strongly; wider in the middle of the board.
         Cells as wide as tall read as cobbles at frame scale. Seeded in
         jittered strips, measured in board units so every crack keeps one
         width whichever way it runs, corners rounded by a smooth minimum. */
      vec2 siteOf(vec2 c){ vec2 h=hash2(c); return vec2(0.5+h.x*0.16,0.5+h.y*0.45); }
      bool gone(vec2 c){ return hash1(c+vec2(3.1,17.5))<0.10; }
      /* x: distance to the crack in board units; y: the cell's own number;
         zw: from the site, in cells; along: how nearly the crack runs up the
         grain (1) rather than across it (0) */
      vec4 checkCell(vec2 q,vec2 S,out float along){
        vec2 n=floor(q),f=fract(q),mg=vec2(0),mr=vec2(0);
        float md=1e4;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 g=vec2(float(x),float(y));
          if(gone(n+g))continue;
          vec2 r=g+siteOf(n+g)-f;
          float d=dot(r,r);
          if(d<md){md=d;mr=r;mg=g;}
        }
        const float K=0.0035;
        float acc=0.0,al=0.0;
        for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
          vec2 g=mg+vec2(float(x),float(y));
          if(gone(n+g))continue;
          vec2 r=g+siteOf(n+g)-f;
          vec2 dr=r-mr;
          if(dot(dr,dr)<1e-5)continue;
          /* the border found in cells, where the cells are long, but its
             distance measured in board units */
          vec2 nw=normalize(normalize(dr)/S);
          float w=exp(-dot(0.5*(mr+r)*S,nw)/K);
          acc+=w; al+=w*abs(nw.x);
        }
        along=al/max(acc,1e-12);
        return vec4(-K*log(max(acc,1e-12)),hash1(n+mg+vec2(27.8,4.3)),mr);
      }
      void main(){
        vec2 p=vUv*vec2(1.98,2.5)-vec2(0.99,1.25);
        vec2 warp=vec2(gnoise(p*vec2(8.0,5.0)+13.0),
                       gnoise(p*vec2(5.0,8.0)+27.0))-0.5;
        float bi=floor(vUv.x*3.0),bx=(fract(vUv.x*3.0)-0.5)*0.66;
        /* strips widest in the middle of the board (x + 0.9x^3 narrows them
           steadily toward the edges), wandering with the grain; lengths vary
           by an added wander, never by dividing by a size that changes
           across the board, which shears the cells */
        /* each board its own scale, aspect, height offset and a hair of
           turn, and the checks swell and shrink slowly up and across it:
           one size and one lattice everywhere read as a tiled texture */
        float bs=0.84+0.32*hash1(vec2(bi,4.7)),ba=0.88+0.26*hash1(vec2(bi,2.1));
        float ang=(hash1(vec2(bi,9.2))-0.5)*0.07;
        float ry=bx*sin(ang)+p.y*cos(ang),rx=bx*cos(ang)-p.y*sin(ang);
        ry+=0.055*sin(ry*2.3+bi*2.1)+0.030*sin(ry*5.1+bi*4.4);
        /* checks about 1.6 times as long as wide: at 2.5 they read as long
           fish scales rather than alligator blocks */
        float SW=0.046*bs,SH=0.074*bs*ba;
        float wS=SW/(1.0+2.7*bx*bx);
        vec2 slow=vec2(gnoise(vec2(rx,ry)*vec2(2.1,1.3)+bi*5.3),
                       gnoise(vec2(rx,ry)*vec2(1.6,1.1)+bi*5.3+9.1))-0.5;
        vec2 q=vec2((rx+0.9*rx*rx*rx)/SW+bi*37.0+(gnoise(vec2(rx*3.0+bi,ry*1.4))-0.5)*0.40,
                    ry/SH+bi*11.3+(gnoise(vec2(rx*4.0+bi*3.0,ry*1.2))-0.5)*1.4)
               +warp*vec2(0.10,0.25)+slow*vec2(1.8,1.3);
        float along;
        vec4 flake=checkCell(q,vec2(wS,SH),along);
        /* a slow field of its own for the depth and gloss of the crowns */
        float patchG=gnoise(vec2(rx,ry)*vec2(2.6,1.7)+bi*3.7+21.0);
        /* the checks up the grain open deeper and a little wider, never
           so deep the board's body shows through */
        float e=flake.x;
        float width=0.0015+0.0010*gnoise(p*vec2(17.0,13.0))+0.0010*along;
        float soft=max(0.0004,fwidth(e)*0.6);
        float fissure=1.0-smoothstep(width-soft,width+0.0005+soft,e);
        float crack=fissure;
        float intact=1.0-fissure;
        float striae=fbm(p*vec2(190.0,30.0)+warp*0.25,2);
        float powder=fbm(p*vec2(275.0,205.0)+17.1,2);
        float ashPatch=fbm(p*vec2(13.0,11.0)+44.0,3);
        /* each check slightly domed: a glossy crown, shoulders rolling down
           into the cracks, tipped a little its own way */
        float sh=clamp((e-width)/(0.36*wS),0.0,1.0);
        float dome=(1.0-(1.0-sh)*(1.0-sh)*(1.0-sh))*intact*0.0026*(0.70+0.60*patchG);
        vec2 tilt=vec2(sin(flake.y*31.7),cos(flake.y*47.3));
        float faceTilt=dot(flake.zw*vec2(wS,SH),tilt)*0.04;
        float height=((flake.y-0.5)*0.0006+faceTilt)*intact
                    +dome-fissure*(0.0028+0.0010*along)
                    +(striae-0.5)*0.00030+(powder-0.5)*0.00010;
        float ash=(1.0-sh)*intact*smoothstep(0.45,0.66,ashPatch)*0.6
                 +smoothstep(0.58,0.70,ashPatch)*0.18;
        float tone=0.005+flake.y*0.010+(striae-0.5)*0.004
                  +(powder-0.5)*0.002+ash*0.006;
        /* glossy crowns with a silvered, faintly blue sheen; duller
           shoulders; dull checks */
        float roughness=clamp(0.17+flake.y*0.10+(1.0-sh)*0.22+(powder-0.5)*0.06
                             +crack*0.62+ash*0.22+(0.5-patchG)*0.16,0.14,0.97);
        gl_FragColor=vec4(height,tone,roughness,crack);
      }`,
    depthTest: false,
    depthWrite: false
  });
  const beforeCharBake = renderer.getRenderTarget(),
    oldCharQuad = quadMesh.material;
  try {
    pass(charBake, charTarget);
  } finally {
    renderer.setRenderTarget(beforeCharBake);
    quadMesh.material = oldCharQuad;
    charBake.dispose();
  }
  st4.userData.carbonAtlas = charTarget;
  const charMap = {
    value: charTarget.texture
  };
  const charMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.0,
    envMapIntensity: 0.66
  });
  charBurn = {
    value: 1
  };
  charTime = {
    value: 0
  };
  const CHAR_DISPLACE_GLSL = `
    uniform float uBurn;
    uniform sampler2D uCharMap;
    /* Each board catches on its own and burns on its own clock, and the
       front runs up the grain in tongues rather than as a level line. */
    float boardOf(vec2 atlasUv){ return min(floor(atlasUv.x*3.0 - 1e-4), 2.0); }
    float charFront(vec2 p, float id){
      /* three clocks well apart: one leads, one follows, one lags */
      float delay = id < 0.5 ? 0.0 : (id < 1.5 ? 0.20 : -0.16);
      /* a ragged front: broad waves where the board burns faster or
         slower, fingers running ahead up the grain, and a fine tatter; the
         last of it goes quickly, so every board is black to the top */
      float wave = (gnoise(vec2(p.x*3.6 + id*2.3, p.y*0.35 + id*1.7)) - 0.5)*0.17;
      float finger = pow(gnoise(vec2(p.x*30.0 + id*9.1, p.y*0.8 + id*3.7)), 3.0)*0.11;
      float tatter = (gnoise(vec2(p.x*85.0 + id*5.0, p.y*3.0)) - 0.5)*0.022;
      return uBurn*1.50 - 0.20 - delay + wave + finger + tatter + 0.10*smoothstep(0.80, 1.0, uBurn);
    }
    float charAmount(vec2 p, float id){
      float fr = charFront(p, id);
      return 1.0-smoothstep(fr-0.035,fr+0.005,p.y*0.40+0.5);
    }
    float charHeight(vec2 p,vec2 atlasUv){
      return texture2D(uCharMap,atlasUv).r*charAmount(p, boardOf(atlasUv));
    }
  `;
  const FIRE_GLSL = `
    float frontY(float x,float y,float id){ return (charFront(vec2(x,y),id)-0.5)/0.40; }
    /* over the last eighth of the dwell the fire dies down to nothing */
    float fireLeft(){ return clamp((1.0-uBurn)/0.12,0.0,1.0); }
    vec3 fireTongues(vec2 p,float id,float t,float halo){
      const float TS=0.10;
      float kx=floor(p.x/TS);
      float lick=gnoise(vec2(p.x*19.0+id*3.1,p.y*6.0-t*3.4));
      vec3 col=vec3(0.0);
      /* a low bed of flame along the front joins the roots */
      float yB=frontY(p.x,p.y,id);
      float aB=p.y-(min(yB,1.25)-0.045);
      float bedH=0.022+0.02*lick;
      float bed=smoothstep(-0.03,0.0,aB)*(1.0-smoothstep(bedH*0.3,bedH,aB))
               *(1.0-smoothstep(0.26,0.33,abs(p.x)))*(1.0-halo)
               *(1.0-smoothstep(0.0,0.25,yB-1.25));
      float left=fireLeft();
      col+=vec3(1.3,0.45,0.07)*bed*left;
      for(int j=-1;j<=1;j++){
        float k=kx+float(j);
        float h1=hash1(vec2(k,id*7.13+1.7)),h2=hash1(vec2(k*1.37+5.1,id*3.3+9.0)),
              h3=hash1(vec2(k+11.3,id+2.9));
        float cx=(k+0.5+(h1-0.5)*0.30)*TS;
        if(abs(cx)>0.23)continue;                  /* kept to its own board */
        /* dying, the tongues go out one by one, the last few small and low */
        if(fract(h1*7.31+h2*3.17)>0.25+0.75*sqrt(left))continue;
        if(h3<0.18)continue;                       /* a gap in the row */
        float yF=frontY(cx,p.y,id);
        float past=clamp((yF-1.25)*3.0,0.0,1.0);   /* burnt out of the top */
        float gone=smoothstep(0.35,1.0,clamp((yF-1.25)*1.2,0.0,1.0));
        float a=p.y-(min(yF,1.25)-0.045);
        float fl=gnoise(vec2(t*(1.6+h3*1.5)+h1*23.0,k*3.1+id*7.7));
        /* it flares as it nears and leaves the top, then dies down */
        /* heights stepped by the golden ratio along the row, so every board
           has a tall one and short ones, never a level row that reads as a band */
        float hf=mix(fract((k+id*2.0)*0.618034+0.13),h2,0.35);
        float hh=(0.06+0.55*pow(hf,1.6))*(0.40+1.2*fl)*(0.35+0.65*left)
                *(1.0+0.35*smoothstep(0.70,1.25,yF))*(1.0+0.6*past)*(1.0-0.75*gone);
        float r=a/hh;
        if(r<-0.4||r>1.8)continue;
        float sway=sin(a*9.0-t*(4.5+2.0*h1)+h2*6.3)*0.028*r+a*0.04+(lick-0.5)*0.035*r;
        float dx=p.x-cx-sway;
        float w0=TS*(0.20+0.08*h3+0.14*hf)*(1.0+halo*0.6)*(1.0+0.35*past);
        float w=w0*sqrt(max(1.0-r,0.0))*(0.70+0.30*smoothstep(-0.25,0.22,r));
        float edge=abs(dx)/max(w,1e-4);
        float body=(1.0-smoothstep(0.30+0.3*halo,1.0,edge))
                  *smoothstep(-0.22+0.1*halo,0.02,r)*(1.0-0.8*gone);
        float core=(1.0-smoothstep(0.0,0.55,edge))*(1.0-smoothstep(0.15,0.65,r));
        float ph=fract(t*(0.8+0.6*h1)+h2*3.7);
        float fs=w0*0.55*(1.0-ph),ry=(a-hh*(0.95+0.5*ph))*0.45;
        float puff=step(0.45,h3)*(1.0-ph)*(1.0-ph)*(1.0-halo)*(1.0-gone)
                  *exp(-(dx*dx+ry*ry)/max(fs*fs,1e-6));
        vec3 c=mix(vec3(2.9,1.05,0.18),vec3(1.3,0.20,0.03),smoothstep(0.35,1.0,r));
        c=mix(c,vec3(4.0,2.2,0.70),core*(1.0-halo));
        col+=(c*body*(1.0-0.40*clamp(r,0.0,1.0))+vec3(1.5,0.30,0.04)*puff)*sqrt(left);
      }
      return col;
    }`;
  charMat.onBeforeCompile = sh => {
    sh.uniforms.uBurn = charBurn;
    sh.uniforms.uCharMap = charMap;
    sh.uniforms.uCharT = charTime;
    sh.uniforms.uWoodField = {
      value: getWoodField()
    };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;\nvarying vec2 vCharUv;\n' + NOISE + CHAR_DISPLACE_GLSL).replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;vCharUv=uv;\ntransformed.z+=charHeight(position.xy,uv);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;\nvarying vec2 vCharUv;\nuniform sampler2D uWoodField;\nuniform float uCharT;\n' + NOISE + CHAR_DISPLACE_GLSL + FIRE_GLSL).replace('#include <color_fragment>', `
        #include <color_fragment>
        vec4 carbon=texture2D(uCharMap,vCharUv);
        float bid=boardOf(vCharUv);
        float burnt=charAmount(vOP.xy,bid);
        float by=vOP.y*0.40+0.5,fr=charFront(vOP.xy,bid);
        vec2 rawP=vec2(vCharUv.x*1.98,vOP.y);
        vec3 rawField=texture2D(uWoodField,(rawP*vec2(42.0,2.1)+7.3)/64.0).rgb;
        float rawFine=texture2D(uWoodField,(rawP*vec2(155.0,8.0)+19.0)/64.0).r;
        /* Sawn sugi before the fire: pale earlywood with crisp, straight
           latewood lines and a broad cathedral figure up the middle of each
           board, eased arrises catching a sliver of light. Soft streaks
           alone read as hanging cloth. */
        float bu=fract(vCharUv.x*3.0), bi=floor(vCharUv.x*3.0);
        float longF=texture2D(uWoodField,(rawP*vec2(118.0,0.85)+31.0)/64.0).r;
        float lateLine=smoothstep(0.55,0.64,longF)*(1.0-smoothstep(0.64,0.76,longF));
        float arch=abs(fract(vOP.y*0.42+(bu-0.5)*(bu-0.5)*2.6+bi*0.37)-0.5)*2.0;
        float figure=smoothstep(0.82,0.97,arch)*(1.0-smoothstep(0.10,0.40,abs(bu-0.5)));
        float late=clamp(smoothstep(0.49,0.72,rawField.r)*0.42+lateLine*0.50+figure*0.36
                         +(rawFine-0.45)*0.06,0.0,1.0);
        vec3 rawCol=mix(vec3(0.255,0.148,0.077),vec3(0.098,0.045,0.019),late);
        float edgeD=min(bu,1.0-bu);
        rawCol*=0.80+0.20*smoothstep(0.0,0.030,edgeD);
        rawCol+=vec3(0.060,0.042,0.024)*(1.0-smoothstep(0.003,0.010,edgeD));
        vec3 charCol=mix(vec3(carbon.g)*vec3(0.92,0.97,1.06),
                         vec3(0.0012,0.0010,0.0009),carbon.a*0.96);
        rawCol=mix(rawCol,rawCol*vec3(0.42,0.28,0.18),(1.0-smoothstep(fr,fr+0.09,by))*0.85);
        diffuseColor.rgb=mix(rawCol,charCol,burnt);
        float charRough=mix(0.78,carbon.b,burnt);
        /* Cool, finished carbon has no gold or orange seams. Ember emission
           exists only in the narrow active front while fire crosses it. */
        float band=(by-fr+0.022)/0.038;
        float ember=exp(-band*band)*(0.10+carbon.a*1.10)
                    *smoothstep(0.015,0.08,uBurn)*(1.0-smoothstep(0.90,0.995,uBurn))
                    *smoothstep(0.35,0.85,burnt);     /* never on the bare wood ahead */
        /* once the front has left the top, the top edge smoulders on and
           cools: the last of the fire at the end of the dwell */
        float rimPast=(fr-1.0)/0.45;
        ember+=smoothstep(0.955,0.995,by)*carbon.a*1.2*smoothstep(0.0,0.08,rimPast)
               *mix(1.0,0.25,clamp(rimPast,0.0,1.0))*(1.0-0.75*smoothstep(0.90,1.0,uBurn));
        float charSurface=carbon.r*burnt;
        /* the tongues standing off the board light the wood behind them,
           brighter under each tongue and dim in the gaps */
        float fireLive=smoothstep(0.015,0.08,uBurn)*fireLeft();
        float ay=vOP.y-min((fr-0.5)/0.40,1.25);
        vec3 flameCol=vec3(0.0);
        if(fireLive>0.0&&ay>-0.15&&ay<0.9) flameCol=fireTongues(vOP.xy,bid,uCharT,1.0)*0.16*fireLive;
      `).replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        /* View-space surface gradients preserve the dark crevices and
           broad planar highlights under a moving light. */
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
        vec3 r1=cross(sy,normal),r2=cross(normal,sx);
        float det=dot(sx,r1);
        vec3 grad=sign(det)*(dFdx(charSurface)*r1+dFdy(charSurface)*r2);
        grad*=min(1.0,abs(det)*0.62/max(length(grad),1e-12));
        normal=normalize(abs(det)*normal-grad);
      `).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=charRough;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(2.8,0.43,0.045)*ember+flameCol;');
  };
  const charDepth = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking
  });
  charDepth.onBeforeCompile = sh => {
    sh.uniforms.uBurn = charBurn;
    sh.uniforms.uCharMap = charMap;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + NOISE + CHAR_DISPLACE_GLSL).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z+=charHeight(position.xy,uv);');
  };
  const rackMat = woodMat({
    pale: 0x5a4028,
    dark: 0x24170c,
    rough: 0.84,
    grain: 1.0,
    axis: 1,
    ringFreq: 8.0,
    offAxis: 2.4,
    bump: 0.08,
    checks: 0.3
  });
  const rack = new THREE.Group();
  rack.quaternion.setFromEuler(st4.rotation).invert().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), st4.rotation.y));
  st4.add(rack);
  const FLOOR_Y = -2.20 - st4.position.y,
    SILL = -1.19,
    RAIL_Y = -1.02,
    RAIL_BACK = 0.06;
  const _p = new THREE.Vector3();
  let footBack = 0;
  for (const [i, bx, ry] of [[0,-0.745,0.10]]) {
    const rz = 0;
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 2.5, 150, 260), charMat);
    b.customDepthMaterial = charDepth;
    const charUv = b.geometry.attributes.uv;
    for (let v = 0; v < charUv.count; v++) charUv.setX(v, (charUv.getX(v) + i) / 3);
    b.rotation.set(0.03, ry, rz);
    b.position.set(bx, 0, 0);
    b.updateMatrix();
    let low = 1e9;
    for (const [x, z] of [[-0.33, 0], [0.33, 0], [-0.33, -0.060], [0.33, -0.060]]) low = Math.min(low, _p.set(x, -1.25, z).applyMatrix4(b.matrix).y);
    b.position.y += SILL - low;
    b.updateMatrix();
    const yl = (RAIL_Y + 0.042 - b.position.y) / Math.cos(0.03);
    let front = -1e9;
    for (const x of [-0.33, 0.33]) front = Math.max(front, _p.set(x, yl, 0.003).applyMatrix4(b.matrix).z);
    b.position.z += RAIL_BACK - 0.0005 - front;
    b.updateMatrix();
    for (const x of [-0.33, 0.33]) footBack = Math.min(footBack, _p.set(x, -1.25, -0.060).applyMatrix4(b.matrix).z);
    b.castShadow = true;
    b.receiveShadow = true;
    rack.add(b);
    const edge = chamferBox(0.66, 2.5, 0.055, 0.006, rackMat, 'y');
    edge.position.copy(b.position).add(_p.set(0, 0, -0.032).applyEuler(b.rotation));
    edge.rotation.copy(b.rotation);
    rack.add(edge);
    charBoards.push([b, edge]);
    
  }
}
{}
st4.name = 'st4';
charBurn.value=1;
const selected=charBoards[0],root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment()};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
