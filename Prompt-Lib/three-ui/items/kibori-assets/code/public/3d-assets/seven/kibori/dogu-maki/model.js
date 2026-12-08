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

function chiselGeometry() {
  /* Profile drawn as x = thickness, y = -length; extruded along z = width.
     rotateY(90°) then puts thickness on Z and width on X, so the blade runs
     down -Y in line with the handle. */
  const s = new THREE.Shape();
  s.moveTo(-0.0052, 0.000);
  s.lineTo(-0.0052, -0.205);
  s.lineTo(0.0000, -0.208); /* the edge */
  s.lineTo(0.0052, -0.150); /* the bevel */
  s.lineTo(0.0052, 0.000);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.0414,
    bevelEnabled: true,
    bevelSize: 0.0003,
    bevelThickness: 0.0003,
    bevelSegments: 2,
    curveSegments: 2,
    steps: 1
  });
  g.translate(0, 0, -0.021);
  g.rotateY(Math.PI / 2);
  return g;
}

function buildChisel() {
  const g = new THREE.Group();
  const handleMat = woodMat({
    pale: 0xa87b46,
    dark: 0x5b3418,
    rough: 0.36,
    grain: 2.6,
    axis: 1,
    ringFreq: 7.0,
    offAxis: 2.2,
    bump: 0.045
  });
  const steel = steelMat(0xc9ced2, 0.16);
  const dark = steelMat(0x45484b, 0.40);
  const lathe = (profile, material, segments = 64) => new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments), material);
  /* Turned red oak: a narrow neck, a full palm swell and a rounded striking
     end. The silhouette is curved, rather than an eight-sided cone. */
  const handle = lathe([[0, 0.056], [0.020, 0.056], [0.024, 0.060], [0.026, 0.076], [0.029, 0.103], [0.033, 0.151], [0.035, 0.202], [0.035, 0.243], [0.033, 0.282], [0.030, 0.318], [0.028, 0.345], [0.025, 0.357], [0, 0.360]], handleMat);
  /* Both collars are hollow rolled rings, with rounded lips and a visible
     exposed wood end. Their internal faces also reflect the workshop. */
  const katsura = lathe([[0.0282, 0.338], [0.031, 0.339], [0.0322, 0.343], [0.0322, 0.360], [0.031, 0.364], [0.0272, 0.364], [0.0268, 0.359], [0.0276, 0.341], [0.0282, 0.338]], dark);
  const ferrule = lathe([[0.019, 0.041], [0.022, 0.041], [0.0255, 0.045], [0.027, 0.065], [0.026, 0.069], [0.0235, 0.070], [0.0225, 0.047], [0.019, 0.041]], dark);
  const neck = lathe([[0, -0.026], [0.018, -0.026], [0.016, -0.016], [0.010, 0.005], [0.0105, 0.023], [0.017, 0.041], [0, 0.041]], steel, 48);
  const blade = new THREE.Mesh(chiselGeometry(), steel);
  blade.position.y = -0.020;
  /* Dark forge scale stops short of the broad, polished cutting bevel. */
  const lamination = chamferBox(0.040, 0.118, 0.0012, 0.0003, dark);
  lamination.position.set(0, -0.080, -0.0056);
  for (const m of [handle, katsura, ferrule, neck, blade, lamination]) {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  return g;
}

let nomiChisel = null,
  nomiSet = null,
  nomiGlint = null,
  nomiRoll = null,
  nomiClothParts = [];
const NOMI_UP_S = 1.12;
const st5 = new THREE.Group();
st5.position.set(28.0, 0, -3.6);
st5.rotation.set(-0.018, -0.140, 0.010);
{
  const Y0 = -0.95,
    FAB = 0.0024;
  const SP = 0.19,
    PX0 = -0.34;
  const ZF = 0.832,
    ZM = 0.575,
    TIP = 0.786;
  const ZH = -0.215,
    ZFL = -0.372;
  const XS0 = PX0 - SP / 2,
    XS1 = PX0 + 5.5 * SP;
  const XC = XS0 - 0.075,
    XR = XS1 + 0.036;
  const XF0 = XC + 0.085;
  let sd5 = 0x2f6b1d;
  const r5 = () => {
    sd5 = sd5 + 0x6D2B79F5 | 0;
    let t = Math.imul(sd5 ^ sd5 >>> 15, 1 | sd5);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const sm = (a, b, x) => {
    const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const ridge = (x, z, R) => {
    const [ax, az, bx, bz, A, w] = R,
      dx = bx - ax,
      dz = bz - az;
    const t = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz),
      tc = Math.min(1, Math.max(0, t));
    const ex = x - ax - dx * tc,
      ez = z - az - dz * tc;
    return A * Math.exp(-(ex * ex + ez * ez) / (w * w)) * sm(0, 0.3, t) * sm(1, 0.7, t);
  };
  const lay = (x, z) => 0.0007 * (0.5 + 0.5 * Math.sin(x * 23 + z * 7) * Math.sin(z * 17 - x * 5)) + 0.0050 * sm(XR - 0.10, XR - 0.01, x) * Math.pow(0.5 + 0.5 * Math.sin(z * 29 + 0.8), 2);
  const WR = [[XC + 0.050, ZH + 0.06, XC + 0.042, ZF - 0.08, 0.0060, 0.016], [XC + 0.112, ZH + 0.14, XC + 0.120, 0.42, 0.0032, 0.014], [0.128, ZH + 0.02, 0.152, 0.26, 0.0036, 0.014], [0.322, 0.00, 0.305, 0.33, 0.0026, 0.013], [XR - 0.012, -0.12, 0.530, 0.20, 0.0060, 0.014], [XR - 0.010, 0.28, 0.668, 0.50, 0.0040, 0.014], [XR - 0.04, ZH + 0.03, 0.30, 0.06, 0.0100, 0.045], [-0.10, 0.05, 0.26, 0.36, 0.0060, 0.034]];
  for (let k = 0; k < 7; k++) {
    const x = XS0 + k * SP;
    WR.push([x + (r5() - 0.5) * 0.02, ZH + 0.02, x + (r5() - 0.5) * 0.03, ZM - 0.05 - r5() * 0.08, 0.0090 - 0.0007 * k, 0.028 + 0.008 * r5()]);
  }
  const hem = (x, z) => Math.max(sm(ZF - 0.017, ZF - 0.012, z) * 1.6 * FAB, sm(XR - 0.017, XR - 0.012, x) * 1.6 * FAB, sm(ZH + 0.016, ZH + 0.011, z) * 1.3 * FAB);
  function hTop(x, z) {
    let w = lay(x, z);
    for (const R of WR) w += ridge(x, z, R);
    w *= (1 - sm(ZM - 0.05, ZM - 0.01, z) * sm(XS0 - 0.02, XS0, x) * sm(XS1 + 0.02, XS1, x)) * sm(XC, XC + 0.025, x);
    return Y0 + FAB + w + hem(x, z);
  }
  const FF = [[XF0 + 0.02, ZH - 0.052, XR - 0.02, ZH - 0.061, 0.0080, 0.020], [XF0 + 0.10, ZH - 0.118, 0.40, ZH - 0.108, 0.0035, 0.014]];
  function hFlap(x, z) {
    let w = lay(x, z) * sm(XF0, XF0 + 0.025, x);
    for (const R of FF) w += ridge(x, z, R) * (0.75 + 0.25 * Math.sin(x * 6.1 + 0.7));
    w += 0.0045 * Math.exp(-((x - XR) * (x - XR) + (z - ZFL) * (z - ZFL)) / 0.0036) + 0.0045 * sm(ZFL + 0.07, ZFL + 0.01, z) * Math.pow(0.5 + 0.5 * Math.sin(x * 27 + 2.0), 2);
    return Y0 + FAB + w + Math.max(sm(ZH - 0.016, ZH - 0.011, z) * 1.3 * FAB, sm(ZFL + 0.017, ZFL + 0.012, z) * 1.6 * FAB, sm(XR - 0.017, XR - 0.012, x) * 1.6 * FAB, sm(XF0 + 0.017, XF0 + 0.012, x) * 1.6 * FAB);
  }
  const NW = 512,
    NT = 32,
    REP = 190 / NT;
  const weaveN = new Uint8Array(NW * NW * 4),
    weaveI = new Uint8Array(NW * NW * 4);
  {
    const H = new Float32Array(NW * NW),
      px = NW / NT,
      th = [];
    for (let i = 0; i < 2 * NT; i++) th.push({
      w: 0.80 + 0.18 * r5(),
      t: r5(),
      s: r5(),
      a: r5() * 0.32
    });
    const slub = (T, u) => {
      const d = (u - T.s + 1.5) % 1 - 0.5;
      return 1 + T.a * Math.exp(-d * d / 0.0081);
    };
    for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++) {
      const a = (x + 0.5) / px,
        b = (y + 0.5) / px,
        A = Math.floor(a),
        B = Math.floor(b);
      const TA = th[A],
        TB = th[NT + B];
      const ca = (a - A - 0.5) / (0.5 * Math.min(0.98, TA.w * slub(TA, b / NT)));
      const cb = (b - B - 0.5) / (0.5 * Math.min(0.98, TB.w * slub(TB, a / NT)));
      const hw = Math.sqrt(Math.max(0, 1 - ca * ca)) * (0.62 + 0.38 * Math.sin(Math.PI * (b + A)));
      const hf = Math.sqrt(Math.max(0, 1 - cb * cb)) * (0.62 - 0.38 * Math.sin(Math.PI * (a + B)));
      const i = y * NW + x;
      H[i] = Math.max(hw, hf);
      weaveI[i * 4] = Math.round(H[i] * 255);
      weaveI[i * 4 + 1] = Math.round((hw >= hf ? TA.t : TB.t) * 255);
      weaveI[i * 4 + 2] = 0;
      weaveI[i * 4 + 3] = 255;
    }
    for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++) {
      const i = y * NW + x,
        S = 2.4;
      const gx = (H[y * NW + (x + 1) % NW] - H[y * NW + (x + NW - 1) % NW]) * 0.5 * S;
      const gy = (H[(y + 1) % NW * NW + x] - H[(y + NW - 1) % NW * NW + x]) * 0.5 * S;
      const l = Math.hypot(gx, gy, 1);
      weaveN[i * 4] = Math.round((-gx / l * 0.5 + 0.5) * 255);
      weaveN[i * 4 + 1] = Math.round((-gy / l * 0.5 + 0.5) * 255);
      weaveN[i * 4 + 2] = Math.round((1 / l * 0.5 + 0.5) * 255);
      weaveN[i * 4 + 3] = 255;
    }
  }
  const weaveTex = (data, rep) => {
    const t = new THREE.DataTexture(data, NW, NW, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    t.repeat.set(rep, rep);
    t.needsUpdate = true;
    return t;
  };
  const weaveMap = weaveTex(weaveN, REP),
    weaveInfo = weaveTex(weaveI, REP);
  const f = v => v.toFixed(4);
  const STITCH = `
    float stLine(float d, float a, inout float th, inout float gr){
      float ph = fract(a/0.0105), x = ph/0.74;
      float arch = x < 1.0 ? 1.0 - (2.0*x - 1.0)*(2.0*x - 1.0) : 0.0;
      th = max(th, sqrt(max(0.0, 1.0 - d*d/1.56e-6)*arch));
      gr = max(gr, exp(-d*d/1.2e-5));
      return cos(6.2832*a/0.0105)*exp(-d*d/3.0e-5);
    }
    vec3 stitchAt(vec2 c, float kind){
      float th = 0.0, gr = 0.0, pk = 0.0;
      if (kind < 0.5){
        pk += stLine(abs(c.y - ${f(ZF - 0.011)}), c.x, th, gr);
        pk += stLine(abs(c.y - ${f(ZH + 0.009)}), c.x, th, gr);
        pk += stLine(abs(c.y - ${f(ZH - 0.009)}), c.x, th, gr);
        pk += stLine(abs(c.y - ${f(ZFL + 0.011)}), c.x, th, gr);
        pk += stLine(abs(c.x - ${f(XR - 0.011)}), c.y, th, gr);
        if (c.y < ${f(ZH)}) pk += stLine(abs(c.x - ${f(XF0 + 0.011)}), c.y, th, gr);
      } else {
        float k = floor((c.x - ${f(XS0)})/${f(SP)} + 0.5);
        float lx = k < 0.5 ? ${f(XS0 + 0.011)} : (k > 5.5 ? ${f(XS1 - 0.011)} : ${f(XS0)} + k*${f(SP)});
        if (c.y > ${f(ZM)}) pk += stLine(abs(c.x - lx), c.y, th, gr);
        pk += stLine(abs(c.y - ${f(ZM + 0.011)}), c.x, th, gr);
        pk += stLine(abs(c.y - ${f(ZF - 0.011)}), c.x, th, gr);
      }
      return vec3(th, th*0.0011 - gr*0.0006 + pk*0.0002, gr);
    }`;
  const clothMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.92,
    sheen: 1.0,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color(0x26344f),
    normalMap: weaveMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    side: THREE.DoubleSide,
    envMapIntensity: 0.55
  });
  clothMat.onBeforeCompile = sh => {
    sh.uniforms.uWeave = {
      value: weaveInfo
    };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aWear;\nattribute float aKind;\nvarying float vWear;\nvarying float vKind;\nvarying vec2 vCl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWear = aWear; vKind = aKind; vCl = uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uWeave;\nvarying float vWear;\nvarying float vKind;\nvarying vec2 vCl;\n' + NOISE + STITCH).replace('#include <color_fragment>', `
        #include <color_fragment>
        vec4 wv = texture2D(uWeave, vNormalMapUv);
        vec3 st = stitchAt(vCl, vKind);
        /* indigo lets go first on the tops of the threads, where it rubs */
        float fade = clamp(vWear*(0.30 + 1.0*wv.r) + (fbm(vCl*5.0 + 3.1, 3) - 0.5)*0.34, 0.0, 1.0);
        vec3 cloth = mix(vec3(0.0046,0.0090,0.0270), vec3(0.026,0.044,0.088), fade)
                   * (0.86 + 0.22*wv.g)*mix(0.80, 1.0, wv.r)*(1.0 - 0.35*st.z);
        float thread = smoothstep(0.04, 0.30, st.x);
        diffuseColor.rgb *= mix(cloth, vec3(0.22,0.20,0.155)*(0.55 + 0.45*st.x), thread);
      `).replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(mix(0.97, 0.84, wv.r), 0.72, thread);
      `).replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        {
          vec2 e = vec2(0.00022, 0.0);
          vec2 g = vec2(stitchAt(vCl + e.xy, vKind).y - st.y, stitchAt(vCl + e.yx, vKind).y - st.y)/e.x;
          g *= 1.0 - smoothstep(0.0012, 0.004, length(fwidth(vCl)));
          normal = normalize(normal - g.x*tbn[0] - g.y*tbn[1]);
        }
      `);
  };
  const axis = (a, b, n, lo, hi) => {
    const out = [];
    if (lo) for (let k = -4; k < 0; k++) out.push([a, k]);
    for (let i = 0; i <= n; i++) out.push([a + (b - a) * i / n, 0]);
    if (hi) for (let k = 1; k <= 4; k++) out.push([b, k]);
    return out;
  };
  function place(o, u, ku, v, kv, y, rcu, rcv) {
    const pu = Math.abs(ku) * 0.23 * Math.PI,
      pv = Math.abs(kv) * 0.23 * Math.PI,
      h = Math.hypot(pu, pv);
    const rc = ku && kv ? Math.max(rcu, rcv) : ku ? rcu : rcv,
      sn = h ? rc * Math.sin(h) / h : 0;
    o[0] = u + Math.sign(ku) * sn * pu;
    o[1] = y - rc * (1 - Math.cos(h));
    o[2] = v + Math.sign(kv) * sn * pv;
    o[3] = u + Math.sign(ku) * rcu * pu;
    o[4] = v + Math.sign(kv) * rcv * pv;
  }
  function gridNormals(P, N, nu, nv, base) {
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * nu,
        i0 = a + Math.max(0, i - 1),
        i1 = a + Math.min(nu - 1, i + 1);
      const j0 = base + Math.max(0, j - 1) * nu + i,
        j1 = base + Math.min(nv - 1, j + 1) * nu + i;
      const ux = P[i1 * 3] - P[i0 * 3],
        uy = P[i1 * 3 + 1] - P[i0 * 3 + 1],
        uz = P[i1 * 3 + 2] - P[i0 * 3 + 2];
      const vx = P[j1 * 3] - P[j0 * 3],
        vy = P[j1 * 3 + 1] - P[j0 * 3 + 1],
        vz = P[j1 * 3 + 2] - P[j0 * 3 + 2];
      let nx = vy * uz - vz * uy,
        ny = vz * ux - vx * uz,
        nz = vx * uy - vy * ux;
      let l = Math.hypot(nx, ny, nz);
      if (l < 1e-12) {
        nx = 0;
        ny = 1;
        nz = 0;
        l = 1;
      }
      const k = (a + i) * 3;
      N[k] = nx / l;
      N[k + 1] = ny / l;
      N[k + 2] = nz / l;
    }
  }
  function sheetBuilder() {
    const B = {
      pos: [],
      uv: [],
      wear: [],
      kind: [],
      idx: [],
      grids: []
    };
    B.grid = (nu, nv, fn, kind) => {
      const base = B.pos.length / 3,
        o = [0, 0, 0, 0, 0, 0];
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        fn(o, i, j);
        B.pos.push(o[0], o[1], o[2]);
        B.uv.push(o[3], o[4]);
        B.wear.push(o[5]);
        B.kind.push(kind);
      }
      for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) {
        const a = base + j * nu + i,
          b = a + 1,
          c = a + nu,
          d = c + 1;
        B.idx.push(a, c, b, b, c, d);
      }
      B.grids.push({
        base,
        nu,
        nv,
        fn
      });
      return base;
    };
    B.geometry = () => {
      const g = new THREE.BufferGeometry(),
        P = new Float32Array(B.pos),
        N = new Float32Array(P.length);
      for (const G of B.grids) if (G.nu > 1) gridNormals(P, N, G.nu, G.nv, G.base);
      g.setAttribute('position', new THREE.BufferAttribute(P, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2));
      g.setAttribute('aWear', new THREE.Float32BufferAttribute(B.wear, 1));
      g.setAttribute('aKind', new THREE.Float32BufferAttribute(B.kind, 1));
      g.setIndex(B.idx);
      g.computeBoundingSphere();
      return g;
    };
    return B;
  }
  const fadeAt = (x, z) => 0.10 + 0.10 * (0.5 + 0.5 * Math.sin(x * 4.3 + 1.1) * Math.sin(z * 3.7 - 0.4));
  const S = sheetBuilder();
  {
    const us = axis(XC, XR, 94, false, true),
      vs = axis(ZH, ZF, 78, false, true);
    S.grid(us.length, vs.length, (o, i, j) => {
      const [u, ku] = us[i],
        [v, kv] = vs[j],
        y = hTop(u, v),
        rc = (FAB + hem(u, v)) * 0.5;
      place(o, u, ku, v, kv, y, rc, rc);
      o[5] = fadeAt(u, v) + (y - Y0 - FAB - hem(u, v)) * 60 + (ku || kv ? 0.35 : 0);
    }, 0);
  }
  {
    const us = axis(XF0, XR, 84, true, true),
      vs = axis(ZFL, ZH, 18, true, false);
    S.grid(us.length, vs.length, (o, i, j) => {
      const [u, ku] = us[i],
        [v, kv] = vs[j],
        y = hFlap(u, v),
        rc = FAB * 1.3;
      place(o, u, ku, v, kv, y, rc, rc);
      o[5] = fadeAt(u, v) + 0.08 + (y - Y0 - FAB) * 80 + (ku || kv ? 0.35 : 0);
    }, 0);
  }
  const K = 0.80,
    LAY = 0.0050,
    TURNS = 6.0;
  const endBand = z => Math.max(sm(ZF - 0.017, ZF - 0.012, z), sm(ZH + 0.016, ZH + 0.011, z));
  const R0 = z => 0.040 + 0.004 * endBand(z) + 0.0011 * Math.sin(z * 8.3 + 0.4) + 0.0006 * Math.sin(z * 21.0);
  const rollC = z => Y0 + FAB + hem(XC, z) + K * R0(z);
  const rollR = (phi, z) => R0(z) - phi / (2 * Math.PI) * LAY;
  {
    const PHI = [],
      vs = axis(ZH, ZF, 36, false, false);
    for (let i = 0; i <= 36; i++) PHI.push(2 * Math.PI * i / 36);
    for (let i = 1; i <= (TURNS - 1) * 18; i++) PHI.push(2 * Math.PI * (1 + i / 18));
    S.grid(PHI.length, vs.length, (o, i, j) => {
      const phi = PHI[i],
        z = vs[j][0],
        R = rollR(phi, z);
      o[0] = XC - R * Math.sin(phi);
      o[1] = rollC(z) - K * R * Math.cos(phi);
      o[2] = z;
      o[3] = XC - phi * (R0(z) - phi / (4 * Math.PI) * LAY) * (1 + K) * 0.5;
      o[4] = z;
      o[5] = phi < 2 * Math.PI ? 0.22 + 0.30 * (0.5 - 0.5 * Math.cos(phi)) + 0.30 * endBand(z) : 0.2;
    }, 0);
    for (const [z, s] of [[ZF, 1], [ZH, -1]]) {
      S.grid(PHI.length, 2, (o, i, j) => {
        const phi = PHI[i],
          R = rollR(phi, z) - j * FAB * 1.15;
        o[0] = XC - R * Math.sin(phi);
        o[1] = rollC(z) - K * R * Math.cos(phi);
        o[2] = z + s * 0.0004;
        o[3] = XC - phi * R0(z);
        o[4] = z + s * (0.002 + j * FAB);
        o[5] = 0.55;
      }, 0);
    }
  }
  const sheet = new THREE.Mesh(S.geometry(), clothMat);
  sheet.castShadow = true;
  sheet.receiveShadow = true;
  sheet.name = 'nomiCloth';
  st5.add(sheet);
  const CR = [];
  for (let i = 0; i < 6; i++) {
    const cx = PX0 + i * SP,
      L = [];
    for (let k = 0; k < 4; k++) L.push([cx + (r5() - 0.5) * 0.12, ZM + 0.02 + r5() * 0.08, cx + (r5() - 0.5) * 0.14, ZF - 0.03 - r5() * 0.10, 0.0030 + 0.0030 * r5(), 0.007 + 0.007 * r5()]);
    CR.push(L);
  }
  const P = sheetBuilder();
  const sleeveU = [],
    sleeveV = axis(ZM, ZF, 44, true, true);
  for (let i = 0; i < 6; i++) {
    const cx = PX0 + i * SP;
    sleeveU.push(axis(cx - SP / 2, cx + SP / 2, 30, i === 0, i === 5));
  }
  const smax = (a, b, k) => {
    const h = Math.min(1, Math.max(0, 0.5 + 0.5 * (b - a) / k));
    return a + (b - a) * h + k * h * (1 - h);
  };
  const NECK = [[-0.026, 0.018], [-0.016, 0.016], [0.005, 0.010], [0.023, 0.0105], [0.041, 0.022], [0.045, 0.0255], [0.065, 0.027], [0.070, 0.026], [0.076, 0.026], [0.103, 0.029], [0.120, 0.031]];
  const SECT = [];
  {
    const raw = [];
    for (let k = 0; k <= 360; k++) {
      const ly = -0.240 + k * 0.001;
      let w = -1,
        t = -1;
      if (ly >= -0.228 && ly <= -0.020) {
        w = 0.0207;
        t = 0.0052 * Math.min(1, (ly + 0.228) / 0.004 + 0.1);
      }
      if (ly >= -0.026) {
        let r = 0.031;
        for (let n = 1; n < NECK.length; n++) if (ly <= NECK[n][0]) {
          const [y0, r0] = NECK[n - 1],
            [y1, r1] = NECK[n];
          r = r0 + (r1 - r0) * (ly - y0) / (y1 - y0);
          break;
        }
        w = Math.max(w, r);
        t = Math.max(t, r);
      }
      raw.push([w, t]);
    }
    for (let k = 0; k <= 360; k++) {
      let w = -1,
        t = -1;
      for (let d = -35; d <= 35; d++) {
        const q = raw[k + d];
        if (!q || q[1] < 0) continue;
        w = Math.max(w, q[0] - 0.0005 * Math.abs(d));
        t = Math.max(t, q[1] - 0.0003 * Math.abs(d));
      }
      SECT.push([Math.max(0, w), t]);
    }
  }
  function section(ly, s, out) {
    const k = Math.round((ly + 0.240) * 1000);
    if (ly < -0.228 || k > 360) {
      out[0] = out[1] = -1;
      return;
    }
    out[0] = SECT[k][0] * s;
    out[1] = SECT[k][1] * s;
  }
  const sec = [0, 0],
    PAD = 0.0035,
    CLR = 0.0011,
    DRAPE = 0.042,
    SWELL = 0.034;
  function sleeveRest(i, x, z, out) {
    const xl = PX0 + (i - 0.5) * SP,
      lat = (x - xl) / SP;
    const env = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, lat)))), 0.8) * sm(ZF - 0.012, ZF - 0.045, z);
    let cr = 0;
    for (const R of CR[i]) cr += ridge(x, z, R);
    out[0] = hTop(x, z) + FAB * (1 + sm(ZM + 0.016, ZM + 0.011, z));
    out[1] = env * (cr + 0.0018 + 0.0026 * sm(ZM + 0.05, ZM + 0.004, z));
  }
  const fall = u => u >= 1 ? 0 : 1 - u * u * (3 - 2 * u);
  function sleeveAt(i, x, z, c, base, cr) {
    const Q = c.pose,
      hx = x - Q.ox,
      hz = z - Q.oz;
    const ins = Math.min(1, Math.max(0, (Q.tz - ZM) / 0.015));
    if (ins <= 0) return base + cr;
    const w = -(hx * Q.sy + hz * Q.cy) / Q.ct,
      l = hx * Q.cy - hz * Q.sy,
      ax = Q.oy + w * Q.st;
    const xl = PX0 + (i - 0.5) * SP,
      dSeam = Math.max(0, Math.min(x - xl, xl + SP - x));
    const clr = FAB * (1 + sm(ZM + 0.016, ZM + 0.011, z)) + CLR,
      drape = DRAPE + 0.02 * sm(ZM + 0.06, ZM, z);
    let tent,
      cover = 0;
    section(w / Q.s, Q.s, sec);
    if (sec[0] > 0) {
      cover = 1;
      const top = ax + sec[1] / Q.ct + clr,
        e = Math.abs(l) - sec[0] - PAD;
      tent = e <= 0 ? top : base + (top - base) * fall(e / Math.min(drape, e + dSeam + 1e-5));
    } else {
      const db = (-0.228 * Q.s - w) * Q.ct,
        top = Q.oy - 0.228 * Q.s * Q.st + 0.0012 * Q.s + clr;
      const e = Math.max(0, Math.abs(l) - 0.0207 * Q.s - PAD);
      tent = base + (top - base) * fall(db / 0.024) * fall(e / Math.min(drape, e + dSeam + 1e-5)) * ins;
    }
    const depth = Math.min(1, Math.max(0, (Q.tz - ZM) / (TIP - ZM)));
    const lat = Math.min(1, Math.max(0, (x - xl) / SP));
    const fill = SWELL * depth * Math.exp(-l * l / 0.0025) * Math.pow(Math.sin(Math.PI * lat), 0.6) * sm(ZM - 0.012, ZM + 0.004, z) * (1 - 0.55 * Math.min(1, Math.max(0, (z - ZM) / (TIP - ZM)))) * fall(Math.max(0, z - Q.tz) / 0.05);
    return smax(smax(base + cr * (1 - 0.85 * cover), tent, 0.0012), base + fill, 0.003);
  }
  let nSleeve = 0;
  for (let i = 0; i < 6; i++) nSleeve += sleeveU[i].length * sleeveV.length;
  const SB = new Float32Array(nSleeve),
    SC = new Float32Array(nSleeve),
    rest = [0, 0];
  for (let i = 0; i < 6; i++) {
    const us = sleeveU[i];
    P.grid(us.length, sleeveV.length, (o, a, b) => {
      const [u, ku] = us[a],
        [v, kv] = sleeveV[b],
        k = P.pos.length / 3;
      sleeveRest(i, u, v, rest);
      SB[k] = rest[0];
      SC[k] = rest[1];
      const rc = (rest[0] - Y0) * 0.5;
      place(o, u, ku, v, kv, rest[0] + rest[1], rc, kv < 0 ? FAB * 0.9 : rc);
      o[5] = 0.14 + fadeAt(u, v) * 0.6 + (kv < 0 || v < ZM + 0.016 ? 0.45 : 0) + 0.22 * Math.exp(-Math.pow((u - PX0 - i * SP) / 0.03, 2)) + (ku ? 0.3 : 0);
    }, 1);
  }
  const sleeveGeo = P.geometry();
  const sleeves = new THREE.Mesh(sleeveGeo, clothMat);
  sleeves.castShadow = true;
  sleeves.receiveShadow = true;
  sleeves.name = 'nomiSleeves';
  sleeveGeo.boundingSphere.radius += 0.05;
  st5.add(sleeves);
  const CORD = 0.0034;
  const cordPts = [];
  {
    const PH0 = 5 * Math.PI,
      PH1 = 0.5 * Math.PI,
      n = 180;
    for (let k = 0; k <= n; k++) {
      const a = PH0 + (PH1 - PH0) * k / n,
        turn = (PH0 - a) / (2 * Math.PI);
      const z = ZF - 0.01275 + 0.040 * Math.cos(a) - 0.0075 * turn;
      const zr = Math.min(z, ZF),
        aa = (a % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
      const R = rollR(aa, zr),
        C = rollC(zr);
      const y = C - (K * R + FAB + CORD + 0.0007) * Math.cos(a);
      cordPts.push(new THREE.Vector3(XC - (R + FAB + CORD + 0.0007) * Math.sin(a), Math.max(Y0 + CORD + 0.0006, y - 1.6 * Math.max(0, z - ZF - CORD)), z));
    }
    const e = cordPts[cordPts.length - 1],
      yb = Y0 + CORD + 0.0006;
    for (const [dx, y, dz] of [[-0.002, e.y - 0.018, 0.004], [-0.010, yb + 0.001, 0.012], [-0.030, yb, 0.028], [-0.065, yb, 0.050], [-0.100, yb, 0.085], [-0.118, yb, 0.130]]) cordPts.push(new THREE.Vector3(e.x + dx, y, e.z + dz));
  }
  const cordMat = new THREE.MeshStandardMaterial({
    color: 0x3b2415,
    roughness: 0.62,
    normalMap: weaveTex(weaveN, 1),
    normalScale: new THREE.Vector2(0.8, 0.8)
  });
  cordMat.normalMap.repeat.set(60, 1.2);
  const cordPath = new THREE.CatmullRomCurve3(cordPts, false, 'centripetal');
  const cordGeo = new THREE.TubeGeometry(cordPath, 260, CORD, 7, false);
  const cord = new THREE.Mesh(cordGeo, cordMat);
  cord.castShadow = true;
  cord.receiveShadow = true;
  cord.name = 'nomiCord';
  st5.add(cord);
  nomiClothParts = [sheet, sleeves, cord];
  for (const k of [0, cordPts.length - 1]) {
    const knot = new THREE.Mesh(new THREE.SphereGeometry(CORD * 1.3, 12, 8), cordMat);
    knot.position.copy(cordPts[k]);
    knot.castShadow = true;
    st5.add(knot);
    if (k) knot.position.y = Y0 + CORD * 1.3;
  }
  const UNDER = [[-0.228, 0.0, 0.0207], [-0.213, 0.0013, 0.0207], [-0.199, 0.0026, 0.0207], [-0.185, 0.0039, 0.0207], [-0.170, 0.0052, 0.0207], [-0.150, 0.0056, 0.0207], [-0.120, 0.0062, 0.0207], [-0.085, 0.0062, 0.0207], [-0.050, 0.0062, 0.0207], [-0.026, 0.018, 0.018], [0.005, 0.010, 0.010], [0.041, 0.022, 0.022], [0.045, 0.0255, 0.0255], [0.055, 0.0265, 0.0265], [0.065, 0.027, 0.027], [0.103, 0.029, 0.029], [0.151, 0.033, 0.033], [0.202, 0.035, 0.035], [0.243, 0.035, 0.035], [0.282, 0.033, 0.033], [0.350, 0.0322, 0.0322]];
  const req = new Float32Array(UNDER.length),
    wk = new Float32Array(UNDER.length);
  function pose(c, dx, yaw, back) {
    if (c.pose && dx === c.pose.dx && yaw === c.pose.yaw && back === c.pose.back) return;
    const s = c.s,
      sy = Math.sin(yaw),
      cy = Math.cos(yaw);
    const fx = c.x + dx,
      fz = TIP - 0.293 * s - back;
    for (let k = 0; k < UNDER.length; k++) {
      const [ly, drop, hw] = UNDER[k],
        a = (0.065 - ly) * s,
        x = fx + sy * a,
        z = fz + cy * a;
      const l = (drop > hw * 0.99 ? 0.7 : 1) * hw * s,
        dl = drop > hw * 0.99 ? 0.714 * drop : drop;
      wk[k] = ly * s;
      const l2 = 0.5 * l,
        dl2 = drop > hw * 0.99 ? 0.866 * drop : drop;
      req[k] = Math.max(hTop(x, z) + drop * s, hTop(x + cy * l, z - sy * l) + dl * s, hTop(x - cy * l, z + sy * l) + dl * s, hTop(x + cy * l2, z - sy * l2) + dl2 * s, hTop(x - cy * l2, z + sy * l2) + dl2 * s);
    }
    const wc = 0.04 * s;
    let best = 1e9,
      m0 = 0,
      y0 = 0;
    for (let i = 0; i < UNDER.length; i++) if (wk[i] < wc) for (let j = 0; j < UNDER.length; j++) if (wk[j] > wc) {
      const m = (req[j] - req[i]) / (wk[j] - wk[i]),
        b = req[i] - m * wk[i];
      let ok = true;
      for (let k = 0; k < UNDER.length && ok; k++) ok = b + m * wk[k] >= req[k] - 1e-7;
      if (ok && b + m * wc < best) {
        best = b + m * wc;
        m0 = m;
        y0 = b;
      }
    }
    const th = Math.atan(m0),
      ct = Math.cos(th),
      st = Math.sin(th);
    const ox = fx + sy * 0.065 * s,
      oz = fz + cy * 0.065 * s;
    c.o.rotation.order = 'YXZ';
    c.o.rotation.set(-Math.PI / 2 + th, yaw, 0);
    c.o.position.set(ox, y0, oz);
    const Q = c.pose || (c.pose = {});
    Q.ox = ox;
    Q.oy = y0;
    Q.oz = oz;
    Q.sy = sy;
    Q.cy = cy;
    Q.st = st;
    Q.ct = ct;
    Q.s = s;
    Q.tz = oz + cy * 0.228 * s * ct;
    Q.dx = dx;
    Q.yaw = yaw;
    Q.back = back;
    Q.moved = true;
  }
  const LOOSE = [[-0.035, -0.186, 0.171], [-0.008, 0.380, 0.035], [-0.014, -0.171, 0.138], [-0.042, -0.471, 0.034], [0.023, -0.113, 0.071], [0.031, 0.165, 0.059]];
  nomiSet = [];
  for (let i = 0; i < 6; i++) {
    const c = buildChisel(),
      s = 0.86 + i * 0.046;
    c.scale.setScalar(s);
    c.name = 'nomi' + i;
    const mats = [];
    c.traverse(o => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        mats.push(o.material);
      }
    });
    st5.add(c);
    const [dx, yaw, gap] = LOOSE[i];
    const e = {
      o: c,
      mats,
      s,
      x: PX0 + i * SP,
      y: 0,
      z: 0,
      ry: 0,
      rz: 0,
      dx,
      yaw,
      pull: TIP - ZM + gap,
      pose: null
    };
    pose(e, 0, 0, 0);
    e.y = c.position.y;
    e.z = c.position.z;
    nomiSet.push(e);
  }
  const _q = new THREE.Vector3();
  const po = [0, 0, 0, 0, 0];
  function sleevesUpdate() {
    const A = sleeveGeo.attributes.position,
      Pa = A.array,
      o = po;
    let dirty = false;
    for (let i = 0; i < 6; i++) {
      const c = nomiSet[i];
      if (!c.pose.moved) continue;
      c.pose.moved = false;
      dirty = true;
      const G = P.grids[i],
        us = sleeveU[i];
      for (let b = 0; b < G.nv; b++) {
        const v = sleeveV[b][0],
          kv = sleeveV[b][1];
        for (let a = 0; a < G.nu; a++) {
          const u = us[a][0],
            ku = us[a][1],
            k = G.base + b * G.nu + a,
            rc = (SB[k] - Y0) * 0.5;
          place(o, u, ku, v, kv, sleeveAt(i, u, v, c, SB[k], SC[k]), rc, kv < 0 ? FAB * 0.9 : rc);
          Pa[k * 3] = o[0];
          Pa[k * 3 + 1] = o[1];
          Pa[k * 3 + 2] = o[2];
        }
      }
      gridNormals(Pa, sleeveGeo.attributes.normal.array, G.nu, G.nv, G.base);
    }
    if (dirty) {
      A.needsUpdate = true;
      sleeveGeo.attributes.normal.needsUpdate = true;
    }
  }
  nomiRoll = {
    pose,
    sleeves: sleevesUpdate,
    hTop
  };
  sleevesUpdate();
}
{}
st5.name = 'st5';

const selected=nomiClothParts.concat((nomiSet||[]).map(c=>c.o)),root=new THREE.Group();
for(const o of selected){if(!o)continue;o.updateWorldMatrix(true,true);scene.attach(o);root.attach(o);}
return {root,environment:buildEnvironment()};
})();return {...built,dispose(){built.dispose?.();disposeResources(built.root);}};}catch(error){disposeResources();throw error;}
}
