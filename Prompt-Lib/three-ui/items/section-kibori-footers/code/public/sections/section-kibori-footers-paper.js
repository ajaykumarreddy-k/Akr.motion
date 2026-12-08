var VW = 1;
var VH = 1;
var footEl = document.getElementById('foot');
var footTear = (() => {
  const sheet = footEl.querySelector('.paper-scroll'), wrap = footEl.querySelector('.wrap');
  const TOP_PAD = 34;                     /* #foot's padding-top: the deckle band */
  const prng = s => () => { s = s + 0x6D2B79F5 | 0; let q = Math.imul(s ^ s >>> 15, 1 | s);
    q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0)/4294967296; };
  const live = prng(0x51ed27);            /* sparks and glints */
  const h1 = (i, s) => { let n = Math.imul(i, 374761393) + Math.imul(s, 668265263) | 0;
    n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0)/4294967296; };
  const n1 = (x, s) => { const i = Math.floor(x), f = x - i, u = f*f*(3 - 2*f);
    const a = h1(i, s); return a + (h1(i + 1, s) - a)*u; };
  const fbm = (x, s, o) => { let v = 0, a = 0.5, n = 0;
    for (let k = 0; k < o; k++){ v += a*n1(x, s + k*31); n += a; x *= 2.07; a *= 0.5; } return v/n; };
  const clampN = (x, a, b) => x < a ? a : (x > b ? b : x);
  const x0f = (rf, W) => (rf()*W) | 0;
  /* limits that bend instead of cutting: a hard clamp tears in a ruler line */
  const softHi = (v, hi, k) => v > hi - k ? hi - k*Math.exp(-(v - hi + k)/k) : v;
  const softLo = (v, lo, k) => v < lo + k ? lo + k*Math.exp((v - lo - k)/k) : v;

  /* A torn edge is not a wave. The tear runs straight for a while, turns,
     runs again; the fibres fray it at the finest scale. So: a slope that
     wanders and now and then kicks, pulled back to the line, over a few
     slow lobes, with a pixel of fray on top. In px, for amplitude A. */
  function tearLine(n, A, rf, seed){
    const y = new Float32Array(n);
    let s = 0, v = 0, m = 0, q = 0;
    for (let i = 0; i < n; i++){
      s += -s*0.08 + (rf() - 0.5)*0.40;
      if (rf() < 0.006) s += (rf() - 0.5)*4.0;
      v += s*0.5; v -= v*0.02;
      y[i] = v; m += v; q += v*v;
    }
    m /= n; const sd = Math.sqrt(Math.max(1e-6, q/n - m*m));
    for (let i = 0; i < n; i++){
      y[i] = A*(0.14*(y[i] - m)/sd + 1.7*(fbm(i/320, seed, 2) - 0.5) + 0.55*(fbm(i/64, seed + 3, 2) - 0.5)
                + 0.16*(fbm(i/9, seed + 7, 2) - 0.5)) + (rf() - 0.5)*0.45;
    }
    return y;
  }

  /* the paper itself, as two small wrapped tiles: formation clouds, laid
     at twice their size, and a device-pixel grain over them — a full-size
     tile computed pixel by pixel costs a dropped frame on the way in */
  function paperTile(rgb, amp, grain, seed){
    const S = 128, c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
    /* value noise on wrapped lattices, looked up rather than hashed per pixel */
    const lat = [4, 11, 29].map((L, k) => { const a = new Float32Array(L*L);
      for (let i = 0; i < L*L; i++) a[i] = h1(i, seed + k); return a; });
    const vn = (x, y, L, a) => { const fx = x*L/S, fy = y*L/S, i = fx | 0, j = fy | 0;
      const u = fx - i, v = fy - j, su = u*u*(3-2*u), sv = v*v*(3-2*v);
      const i1 = (i + 1)%L, j0 = j*L, j1 = ((j + 1)%L)*L;
      const p = a[j0 + i] + (a[j0 + i1] - a[j0 + i])*su, q = a[j1 + i] + (a[j1 + i1] - a[j1 + i])*su;
      return p + (q - p)*sv; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++){
      const f = vn(x,y,4,lat[0])*0.5 + vn(x,y,11,lat[1])*0.3 + vn(x,y,29,lat[2])*0.2;
      const k = 1 + (f - 0.5)*amp, o = (y*S + x)*4;
      d[o] = rgb[0]*k; d[o+1] = rgb[1]*k; d[o+2] = rgb[2]*k; d[o+3] = 255;
    }
    g.putImageData(img, 0, 0);
    const n = document.createElement('canvas'); n.width = n.height = S;
    const gn = n.getContext('2d'), gi = gn.createImageData(S, S), gd = gi.data;
    for (let o = 0; o < gd.length; o += 4){
      const r = h1(o, seed + 9), v = r < 0.5 ? 0 : 255;
      gd[o] = gd[o+1] = gd[o+2] = v; gd[o+3] = Math.abs(r - 0.5)*2*grain;
    }
    gn.putImageData(gi, 0, 0);
    return [c, n];
  }
  let tiles = null;

  const bands = Array.from(footEl.querySelectorAll('.tear'), (cv, k) => ({
    cv, g: cv.getContext('2d'), top: k === 0, state: 0, t0: 0, glint: null, rest: 0,
    W: 0, H: 0, Ha: 0, dpr: 1, E: null, B: null, nc: 0, ta: null, vd: null, te: null, tDone: 0,
    yf: null, bk: null, br: null, ht: null, jg: null, fx: null, tb: null, y2: null, h2: null,
    T: null, tc: null, wd: null, sc: null,
    black: null, brown: null, crk: null,
  }));
  /* sparks: a fixed pool, in each band's own depth space */
  const NP = 120, P = {x: new Float32Array(NP), y: new Float32Array(NP), vx: new Float32Array(NP),
    vy: new Float32Array(NP), age: new Float32Array(NP), life: new Float32Array(NP),
    kind: new Uint8Array(NP), band: new Int8Array(NP).fill(-1)};

  /* depth space: 0 at the sheet's edge, growing into the sheet */
  const toDepth = (b, g) => b.top ? g.setTransform(b.dpr, 0, 0, b.dpr, 0, 0)
                                  : g.setTransform(b.dpr, 0, 0, -b.dpr, 0, b.H*b.dpr);
  const edgePath = (g, W, arr, step, y0) => {
    g.beginPath(); g.moveTo(-4, y0);
    for (let i = 0; i < arr.length; i++) g.lineTo(Math.min(W + 4, i*step), arr[i]);
    g.lineTo(W + 4, arr[arr.length - 1]); g.lineTo(W + 4, y0); g.closePath();
  };
  /* a scrap: its own torn top across (or the sheet's edge), its tear back */
  const scrapPath = (g, W, top, edge) => {
    const n = edge.length;
    g.beginPath();
    if (top){ g.moveTo(-4, top[0]); for (let i = 0; i < n; i++) g.lineTo(i, top[i]); g.lineTo(W + 4, top[n - 1]); }
    else { g.moveTo(-4, -4); g.lineTo(W + 4, -4); }
    g.lineTo(W + 4, edge[n - 1]);
    for (let i = n - 1; i >= 0; i--) g.lineTo(i, edge[i]);
    g.lineTo(-4, edge[0]); g.closePath();
  };
  /* A torn edge thins the sheet before it parts — a paler feathered strip
     inside it — and pulls fibres out past it. dir: +1 if the paper lies
     above the edge (in depth), -1 if below. */
  function fray(g, W, edge, dir, sumi, kind, rf, feather){
    const n = edge.length;
    if (feather){
      g.fillStyle = sumi ? 'rgba(118,110,98,0.34)' : 'rgba(214,178,128,0.36)';
      g.beginPath(); g.moveTo(0, edge[0]);
      for (let i = 0; i < n; i += 2){
        const w = 0.4 + 3.2*Math.pow(fbm(i/26, kind*13 + 3 + dir, 3), 2.2) + 0.6*n1(i/3.1, kind + 5);
        g.lineTo(i, edge[i] - dir*w);
      }
      for (let i = (n - 1) & ~1; i >= 0; i -= 2) g.lineTo(i, edge[i] + dir*0.4);
      g.closePath(); g.fill();
      return;
    }
    g.strokeStyle = sumi ? 'rgb(214,206,190)' : 'rgb(232,202,160)';
    for (let x = 0; x < W; x += 0.45 + rf()*0.9){
      if (rf() < 0.35) continue;
      const i = Math.min(n - 1, x | 0), yE = edge[i];
      const long = rf() < 0.05;
      const len = long ? 5 + rf()*10 : 0.8 + rf()*rf()*5.5;
      const ang = dir*Math.PI/2 + (rf() - 0.5)*(long ? 2.2 : 1.7);
      const y0 = yE - dir*rf()*2.2, dx = Math.cos(ang)*len, dy = Math.sin(ang)*len;
      g.globalAlpha = long ? 0.18 + rf()*0.22 : 0.30 + rf()*0.45;
      g.lineWidth = long ? 0.3 + rf()*0.25 : 0.35 + rf()*0.4;
      const bend = (rf() - 0.5)*len*0.5;
      g.beginPath(); g.moveTo(x, y0);
      g.quadraticCurveTo(x + dx/2 + bend, y0 + dy/2, x + dx, y0 + dy); g.stroke();
    }
    g.globalAlpha = 1;
  }
  /* where the fire stopped it went a little way into the washi: a patchy
     toasting just past the outermost tear, drawn under the paper. The band
     is drawn off to the side and only its blurred shadow lands, so it has
     no rim of its own. */
  function scorch(g, W, edge, dir, dpr){
    const n = edge.length, X = 20000;
    g.save();
    g.beginPath();
    for (let i = 0; i < n; i += 2) g.lineTo(X + i, edge[i]);
    for (let i = (n - 1) & ~1; i >= 0; i -= 2)
      g.lineTo(X + i, edge[i] + dir*(1.5 + 7*Math.pow(fbm(i/70, 57, 3), 1.8)));
    g.closePath();
    g.shadowColor = 'rgba(92,44,12,0.50)'; g.shadowBlur = 3*dpr; g.shadowOffsetX = -X*dpr; g.shadowOffsetY = 0;
    g.fillStyle = '#000'; g.fill();
    g.restore();
  }
  /* one sheet of torn paper, fibres and all, into its own canvas */
  function paintLayer(b, top, edge, kind, rf){
    const {W, Ha, dpr} = b, c = document.createElement('canvas');
    c.width = Math.round(W*dpr); c.height = Math.ceil(Ha*dpr);
    const g = c.getContext('2d');
    const flip = () => b.top ? g.setTransform(dpr,0,0,dpr,0,0) : g.setTransform(dpr,0,0,-dpr,0,Ha*dpr);
    const sumi = kind === 0, n = edge.length;
    const tl = tiles[kind], pat = g.createPattern(tl[0], 'repeat');
    pat.setTransform(new DOMMatrix([2, 0, 0, 2, 0, 0]));
    flip();
    if (!sumi){
      /* the char creep goes beyond whichever tear is outermost */
      const out = new Float32Array(n);
      for (let i = 0; i < n; i++) out[i] = Math.max(edge[i], b.E[i]);
      scorch(g, W, out, 1, dpr);
      if (b.T) scorch(g, W, b.T, -1, dpr);
    }
    scrapPath(g, W, top, edge);
    /* a wide soft shadow and a tight contact one: it lies on the sheet */
    g.fillStyle = pat;
    g.shadowColor = sumi ? 'rgba(20,12,6,0.30)' : 'rgba(40,22,8,0.22)';
    g.shadowBlur = (sumi ? 9 : 6)*dpr; g.shadowOffsetY = (sumi ? 3.2 : 2.2)*dpr;
    g.fill();
    g.shadowColor = sumi ? 'rgba(14,8,4,0.55)' : 'rgba(34,18,6,0.42)';
    g.shadowBlur = 2.2*dpr; g.shadowOffsetY = 1.1*dpr;
    g.fill();
    g.shadowColor = 'transparent';
    g.save(); g.clip();
    g.save(); g.setTransform(1,0,0,1,0,0);
    g.fillStyle = g.createPattern(tl[1], 'repeat'); g.fillRect(0, 0, c.width, c.height);
    g.restore();
    /* long kozo fibres in the body of the sheet */
    const area = W*Ha, nf = Math.round(area/(sumi ? 420 : 520));
    g.lineCap = 'round';
    for (let k = 0; k < nf; k++){
      const x0 = rf()*W, i0 = Math.min(n - 1, x0 | 0), y0 = top ? top[i0] + rf()*(edge[i0] - top[i0]) : rf()*edge[i0];
      const ang = (rf() - 0.5)*0.9 + (rf() < 0.18 ? Math.PI/2 : 0);
      const len = 6 + rf()*rf()*48, bend = (rf() - 0.5)*len*0.6;
      const pale = rf() < 0.5;
      /* at a whisper: any brighter and the sumi reads as scratched */
      g.strokeStyle = sumi ? (pale ? 'rgba(150,140,124,0.055)' : 'rgba(0,0,0,0.22)')
                           : (pale ? 'rgba(214,176,128,0.12)' : 'rgba(58,34,16,0.18)');
      g.lineWidth = 0.3 + rf()*0.45;
      const dx = Math.cos(ang)*len, dy = Math.sin(ang)*len;
      g.beginPath(); g.moveTo(x0, y0);
      g.quadraticCurveTo(x0 + dx/2 - dy/len*bend, y0 + dy/2 + dx/len*bend, x0 + dx, y0 + dy); g.stroke();
    }
    if (!sumi) for (let k = 0; k < area/2600; k++){          /* bark in the kraft */
      const i0 = Math.min(n - 1, x0f(rf, W)), y0 = top ? top[i0] + rf()*(edge[i0] - top[i0]) : rf()*edge[i0], x0 = i0;
      g.fillStyle = rf() < 0.5 ? 'rgba(40,22,10,0.32)' : 'rgba(226,190,140,0.20)';
      g.beginPath(); g.ellipse(x0, y0, 0.4 + rf()*1.1, 0.3 + rf()*0.6, rf()*3.14, 0, 6.2832); g.fill();
    }
    fray(g, W, edge, 1, sumi, kind, rf, true);
    if (top && sumi) fray(g, W, top, -1, sumi, kind, rf, true);
    g.restore();
    fray(g, W, edge, 1, sumi, kind, rf, false);
    if (top && sumi) fray(g, W, top, -1, sumi, kind, rf, false);
    return c;
  }

  /* the char's own cracks, which glow for a moment behind the line */
  function paintCracks(b, rf){
    const {W, Ha} = b, c = document.createElement('canvas');
    c.width = Math.round(W); c.height = Math.ceil(Ha);
    const g = c.getContext('2d');
    if (b.top) g.setTransform(1,0,0,1,0,0); else g.setTransform(1,0,0,-1,0,Ha);
    scrapPath(g, W, b.T, b.E); g.clip();
    const cs = 10, nx = Math.ceil(W/cs) + 2, ny = Math.ceil(Ha/cs) + 2;
    const px = new Float32Array(nx*ny), py = new Float32Array(nx*ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      px[j*nx + i] = (i - 1 + rf())*cs; py[j*nx + i] = (j - 1 + rf())*cs;
    }
    g.strokeStyle = 'rgba(255,120,36,0.85)'; g.lineWidth = 0.8; g.lineCap = 'round';
    g.beginPath();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const k = j*nx + i;
      if (i + 1 < nx && rf() < 0.62){ g.moveTo(px[k], py[k]);
        g.lineTo((px[k] + px[k+1])/2 + (rf()-0.5)*3, (py[k] + py[k+1])/2 + (rf()-0.5)*3); g.lineTo(px[k+1], py[k+1]); }
      if (j + 1 < ny && rf() < 0.62){ g.moveTo(px[k], py[k]);
        g.lineTo((px[k] + px[k+nx])/2 + (rf()-0.5)*3, (py[k] + py[k+nx])/2 + (rf()-0.5)*3); g.lineTo(px[k+nx], py[k+nx]); }
    }
    g.stroke();
    return c;
  }

  let kW = 0, kH = 0, kD = 0, keyAt = 0, built = false;
  const sizedFor = () => kW === VW && kH === VH && kD === (window.devicePixelRatio || 1);
  const markSize = () => { kW = VW; kH = VH; kD = window.devicePixelRatio || 1; keyAt = 0; };
  /* on a phone the sheet scrolls, and the paper rides with it: the head
     leaves with the first lines and the foot arrives with the last */
  function ride(){
    const st = sheet.scrollTop, rest = bands[1].rest = sheet.scrollHeight - sheet.clientHeight - st;
    const a = `translate3d(0,${(-Math.min(st, bands[0].H + 8)).toFixed(1)}px,0)`;
    const z = `translate3d(0,${Math.min(Math.max(0, rest), bands[1].H + 8).toFixed(1)}px,0)`;
    if (bands[0].cv._t !== a){ bands[0].cv._t = a; bands[0].cv.style.transform = a; }
    if (bands[1].cv._t !== z){ bands[1].cv._t = z; bands[1].cv.style.transform = z; }
  }
  sheet.addEventListener('scroll', ride, {passive: true});
  function measure(){
    const sr = sheet.getBoundingClientRect(), st = sheet.scrollTop;
    const q = s => footEl.querySelector(s).getBoundingClientRect();
    const i = q('.foot-intro'), a = q('.workshop-art'), bs = q('.base');
    /* a sheet taller than the screen scrolls under the paper: then the
       wrap's own padding is the room */
    const pad = getComputedStyle(wrap);
    const top = Math.max(parseFloat(pad.paddingTop), Math.min(i.top, a.top) - sr.top + st);
    const bot = Math.max(parseFloat(pad.paddingBottom), sr.height - (bs.bottom - sr.top + st));
    return [TOP_PAD + Math.max(24, top), Math.max(24, bot)];
  }
  function build(){
    if (!tiles) tiles = [paperTile([30, 26, 22], 0.42, 9, 3), paperTile([122, 84, 50], 0.26, 12, 5)];
    const W = footEl.clientWidth, clear = measure();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    bands.forEach((b, k) => {
      const rf = prng(b.top ? 0x7a3d51 : 0x2c91e7), seed = b.top ? 11 : 23;
      const C = clear[k], lip = b.top ? TOP_PAD : 0, room = C - lip;
      const n = W + 1, A = clampN(room*0.30, 7, 46);
      const gE = clampN(room*0.32, 14, 44), gB = clampN(room*0.20, 8, 28);   /* clear of the type */
      b.W = W; b.dpr = dpr;
      /* The sumi is a scrap, not a bar: at the head it has a torn top of its
         own, a finger below the sheet's edge, so cream shows above it on the
         way up; and its depth swells and pinches along the width, from about
         half to about one and a half times its mean. The kraft is torn
         separately and shows below it, a sliver here, a hand's width there,
         and neither comes within a fifth of the band of the type. */
      const thM = clampN(room*0.31, 16, 46);
      const T = b.top ? tearLine(n, 13, rf, seed + 70) : null;
      const E = tearLine(n, A*0.55, rf, seed), B = tearLine(n, A*0.8, rf, seed + 40);
      let maxB = 0;
      for (let i = 0; i < n; i++){
        const side = A*(b.top ? 0.1 : 0.5)*Math.pow(Math.max(0, 1 - Math.min(i, W - i)/(W*0.10)), 2);
        /* its own top sits a finger below the sheet's edge on the way up,
           and always just above the head of the screen once it has landed */
        if (T) T[i] = softLo(softHi(lip - 14 + 16*(fbm(i/300, seed + 71, 2) - 0.5) + T[i], lip - 1, 7), 7, 3);
        const t0 = T ? T[i] : 0;
        const th = thM*(1 + 0.95*(fbm(i/210, seed + 50, 3) - 0.5)*2);
        E[i] = softLo(softHi(t0 + th + E[i] + side, lip + room - gE, 10), t0 + 12, 4);
        B[i] = Math.max(E[i] - 3, softHi(t0 + th + A*0.40 + B[i] + side, lip + room - gB, 10));
        if (B[i] > maxB) maxB = B[i];
      }
      b.T = T; b.E = E; b.B = B;
      b.Ha = Math.ceil(Math.max(maxB, 0) + 18);
      b.H = b.top ? Math.ceil(C) : Math.ceil(C + 110);
      b.cv.width = Math.round(W*dpr); b.cv.height = Math.round(b.H*dpr); b.cv.style.height = b.H + 'px';
      /* the kraft's own top stays tucked under the sumi's */
      let TK = null;
      if (T){ TK = new Float32Array(n); for (let i = 0; i < n; i++) TK[i] = T[i] + 6; }
      b.brown = paintLayer(b, TK, B, 1, rf); b.black = paintLayer(b, T, E, 0, rf); b.crk = paintCracks(b, rf);
      /* the burn's plan: where it catches, how fast it runs along the edge
         and how fast it eats in, per 2px column */
      const nc = b.nc = Math.floor(W/2) + 1;
      b.ta = new Float32Array(nc); b.vd = new Float32Array(nc); b.te = new Float32Array(nc); b.jg = new Float32Array(nc);
      b.fx = new Float32Array(nc); b.tb = new Float32Array(nc); b.y2 = new Float32Array(nc); b.h2 = new Float32Array(nc);
      b.tc = new Float32Array(nc); b.wd = new Float32Array(nc); b.sc = new Float32Array(nc);
      b.yf = new Float32Array(nc); b.bk = new Float32Array(nc); b.br = new Float32Array(nc); b.ht = new Float32Array(nc);
      const pts = (W > 900 ? [0.13, 0.55, 0.88] : [0.24, 0.76]).map(f => [W*(f + (rf() - 0.5)*0.10), rf()*0.24]);
      b.tDone = 0;
      for (let c = 0; c < nc; c++){
        const x = c*2; let ta = 9;
        for (const [px, pt] of pts) ta = Math.min(ta, pt + Math.abs(x - px)/1150);
        b.ta[c] = ta + (fbm(x/45, seed + 3, 2) - 0.5)*0.16;
        b.vd[c] = 135*(0.62 + 0.76*fbm(x/80, seed + 5, 3));
        /* the front is ragged at the scale of a fingertip, not serrated */
        b.jg[c] = 7*(fbm(x/24, seed + 8, 2) - 0.5);
        /* some of the line blazes, some only smoulders, and a stretch here
           and there has not caught at all */
        b.fx[c] = Math.min(1, Math.max(0, (fbm(x/110, seed + 6, 3) - 0.36)/0.20));
        /* how wide the ember is here, 2 to 8px when it is at its hottest */
        b.wd[c] = Math.min(1, Math.max(0, (fbm(x/26, seed + 12, 3) - 0.30)/0.42));
        const t0 = b.tc[c] = T ? T[Math.min(n - 1, x)] : 0;
        b.te[c] = b.ta[c] + (E[Math.min(n - 1, x)] - t0)/b.vd[c];
        b.tb[c] = b.ta[c] + (B[Math.min(n - 1, x)] - t0)/b.vd[c];
        if (b.tb[c] > b.tDone) b.tDone = b.tb[c];
      }
      b.tDone += 2.4;
      if (b.state === 1) b.state = 2;
      if (b.state === 2) drawStill(b);
      else b.g.clearRect(0, 0, b.cv.width, b.cv.height);
    });
    built = true;
    ride();
  }

  function drawStill(b){
    const g = b.g;
    g.setTransform(1,0,0,1,0,0); g.clearRect(0, 0, b.cv.width, b.cv.height);
    const oy = b.top ? 0 : (b.H - b.Ha)*b.dpr;
    g.drawImage(b.brown, 0, oy); g.drawImage(b.black, 0, oy);
  }
  /* a layer revealed up to a per-column depth */
  function clipDraw(b, depth, img){
    const g = b.g;
    g.save(); toDepth(b, g);
    edgePath(g, b.W, depth, 2, -4); g.clip();
    g.setTransform(1,0,0,1,0,0);
    g.drawImage(img, 0, b.top ? 0 : (b.H - b.Ha)*b.dpr);
    g.restore();
  }
  /* the band just behind the line, where the char's cracks still glow */
  function crackBand(b, lo, hi, alpha){
    const g = b.g, nc = b.nc, yf = b.yf, ht = b.ht;
    g.save(); toDepth(b, g);
    g.beginPath();
    for (let c = 0; c < nc; c++) g.lineTo(c*2, yf[c] - lo*ht[c]);
    for (let c = nc - 1; c >= 0; c--) g.lineTo(c*2, yf[c] - hi*ht[c]);
    g.closePath(); g.clip();
    if (b.top) g.setTransform(b.dpr,0,0,b.dpr,0,0); else g.setTransform(b.dpr,0,0,b.dpr,0,(b.H - b.Ha)*b.dpr);
    g.globalAlpha = alpha; g.globalCompositeOperation = 'lighter';
    g.drawImage(b.crk, 0, 0);
    g.restore();
  }
  /* The ember is a band, not a filament: 2 to 8px, widest where it is
     hottest — a soft orange glow, a denser orange body, and a gold core only
     where it is at its hottest — and nothing where the edge has not caught.
     Bucketed by heat, so a frame is a dozen fills rather than a stroke per
     pixel. It never rises past the scrap's own top. */
  /* lv: which runs to draw (0 = none) — a heat bucket, or all that are lit;
     lo: the heat at which this layer's width reaches zero, so the gold core
     tapers in and out instead of starting and stopping like a dash */
  const lvOf = h => h < 0.05 ? 0 : Math.min(4, Math.ceil(h*4));
  const bandW = (wd, h, cap, lo) => (2 + 6*wd)*Math.pow(Math.max(0, (Math.min(h, cap) - lo)/(1 - lo)), 0.6);
  /* the burning edge beads and pinches along its length: an even stroke read as neon */
  const bead = q => 0.55 + 0.9*(0.5 + 0.5*Math.sin(q*0.55 + Math.sin(q*0.13)*2.2));
  function runs(b, g, ys, ht, cap, L, k, lo, ox){
    const nc = b.nc, wd = b.wd, tc = b.tc;
    const on = c => L ? lvOf(ht[c]) === L : ht[c] > Math.max(0.05, lo);
    let any = false;
    g.beginPath();
    for (let c = 0; c < nc;){
      if (!on(c)){ c++; continue; }
      let c1 = c; while (c1 + 1 < nc && on(c1 + 1)) c1++;
      const a = Math.max(0, c - 1), z = Math.min(nc - 1, c1 + 1);
      for (let q = a; q <= z; q++){
        const y = Math.min(ys[q], Math.max(tc[q], ys[q] - 0.62*k*bandW(wd[q], ht[q], cap, lo)*bead(q)));
        if (q === a) g.moveTo(ox + q*2, y); else g.lineTo(ox + q*2, y);
      }
      for (let q = z; q >= a; q--) g.lineTo(ox + q*2, ys[q] + 0.38*k*bandW(wd[q], ht[q], cap, lo)*bead(q));
      g.closePath(); any = true; c = c1 + 1;
    }
    return any;
  }
  const GLOW = ['rgba(255,64,8,0.30)', 'rgba(255,66,8,0.42)', 'rgba(255,70,10,0.54)', 'rgba(255,76,12,0.66)'];
  function ember(b, ys, ht, cap){
    const g = b.g;
    g.save(); toDepth(b, g);
    g.globalCompositeOperation = 'lighter';
    /* a soft orange glow, brighter where hotter */
    for (let L = 1; L <= 4; L++) if (runs(b, g, ys, ht, cap, L, 1.7, 0, OFF)) softFill(b, g, GLOW[L - 1], 3 + 1.8*L);
    g.shadowColor = 'transparent';
    /* the ember's body: its width is its heat */
    /* wide enough to read at a glance: a hairline of fire read as a crack */
    if (runs(b, g, ys, ht, cap, 0, 1.05, 0, 0)){ g.fillStyle = 'rgb(255,104,22)'; g.globalAlpha = 0.86; g.fill(); }
    /* and a gold core only where it is at its hottest */
    if (runs(b, g, ys, ht, cap, 0, 0.46, 0.62, OFF)){ g.globalAlpha = 1; softFill(b, g, 'rgba(255,204,118,0.95)', 1.4); }
    g.restore();
  }
  /* A soft-edged fill: the shape is drawn far off to the side and only its
     blurred shadow lands in place, so a glow has no hard rim of its own. */
  const OFF = 20000;
  function softFill(b, g, color, blur){
    g.shadowColor = color; g.shadowBlur = blur*b.dpr; g.shadowOffsetX = -OFF*b.dpr; g.shadowOffsetY = 0;
    g.fillStyle = '#000'; g.fill();
  }
  /* behind the band the char still smoulders, a finger's depth back, but
     never past the scrap's own top */
  function smoulder(b, ys, ht){
    const g = b.g, nc = b.nc, wd = b.wd, tc = b.tc;
    g.save(); toDepth(b, g); g.globalCompositeOperation = 'lighter';
    g.beginPath();
    for (let c = 0; c < nc; c++) g.lineTo(OFF + c*2, ys[c]);
    for (let c = nc - 1; c >= 0; c--) g.lineTo(OFF + c*2, Math.min(ys[c], Math.max(tc[c] + 2, ys[c] - (4 + 12*wd[c])*ht[c])));
    g.closePath();
    softFill(b, g, 'rgba(150,30,4,0.55)', 5);
    g.restore();
  }
  /* and ahead of it the washi toasts brown before it catches */
  function toast(b, ys, sc){
    const g = b.g, nc = b.nc, wd = b.wd;
    g.save(); toDepth(b, g);
    g.beginPath();
    for (let c = 0; c < nc; c++) g.lineTo(OFF + c*2, ys[c] - sc[c]);
    for (let c = nc - 1; c >= 0; c--) g.lineTo(OFF + c*2, ys[c] + (2 + 8*wd[c])*sc[c]);
    g.closePath();
    softFill(b, g, 'rgba(70,30,6,0.55)', 4);
    g.restore();
  }

  function spawn(bi, x, y){
    const up = bands[bi].top ? -1 : 1;
    for (let k = 0; k < NP; k++) if (P.band[k] < 0){
      P.band[k] = bi; P.x[k] = x; P.y[k] = y;
      P.vx[k] = (live() - 0.5)*90; P.vy[k] = up*(30 + live()*110);
      P.age[k] = 0; P.life[k] = 0.45 + live()*live()*1.3; P.kind[k] = live() < 0.28 ? 1 : 0;
      return;
    }
  }
  function sparks(b, bi, dt, tt){
    const g = b.g, up = b.top ? -1 : 1;
    let any = false;
    g.save(); toDepth(b, g); g.lineCap = 'round';
    for (let pass = 0; pass < 2; pass++){
      g.globalCompositeOperation = pass ? 'source-over' : 'lighter';
      for (let k = 0; k < NP; k++){
        if (P.band[k] !== bi) continue;
        if (pass === 0){
          P.age[k] += dt;
          if (P.age[k] >= P.life[k]){ P.band[k] = -1; continue; }
          P.vx[k] += (n1(tt*3 + k*7.3, 5) - 0.5)*260*dt; P.vx[k] *= 1 - 1.4*dt;
          P.vy[k] += up*30*dt; P.vy[k] *= 1 - 0.9*dt;
          P.x[k] += P.vx[k]*dt; P.y[k] += P.vy[k]*dt;
        }
        const hot = 1 - P.age[k]/P.life[k];
        any = true;
        if (P.kind[k] === 0 && pass === 0){
          /* a speck that flickers as it cools, with a short tail only while
             it is thrown fast: a field of equal dashes read as rain */
          g.globalAlpha = Math.min(1, hot*1.6)*(0.55 + 0.45*n1(tt*13 + k*3.7, 7));
          const col = hot > 0.72 ? 'rgb(255,222,150)' : (hot > 0.4 ? 'rgb(255,128,34)' : 'rgb(196,48,8)');
          const sp = Math.hypot(P.vx[k], P.vy[k]), rr = 0.45 + hot*(0.5 + 0.9*((k*0.618) % 1));
          g.fillStyle = col; g.beginPath(); g.arc(P.x[k], P.y[k], rr, 0, 6.2832); g.fill();
          if (sp > 70){ const tl = Math.min(0.03, 3.5/sp)*Math.min(1, (sp - 70)/60);
            g.strokeStyle = col; g.lineWidth = rr*1.2;
            g.beginPath(); g.moveTo(P.x[k], P.y[k]); g.lineTo(P.x[k] - P.vx[k]*tl, P.y[k] - P.vy[k]*tl); g.stroke(); }
        } else if (P.kind[k] === 1 && pass === 1){
          /* ash: pale over the sumi, char-dark over the cream */
          g.globalAlpha = Math.min(1, hot*2)*0.8;
          g.fillStyle = b.top ? 'rgb(176,168,154)' : 'rgb(46,34,24)';
          const s = 0.9 + 1.4*(k % 5)/4, r = Math.sin(tt*6 + k)*0.5 + 0.5;
          g.fillRect(P.x[k] - s/2, P.y[k] - s*r/2, s, Math.max(0.5, s*r));
        }
      }
    }
    g.restore();
    return any;
  }

  let lastNow = 0, nextGlint = 0;
  function drawBurn(b, bi, tt, dt){
    const tau = tt - b.t0, {nc, E, B, ta, vd, te, tb, tc, jg, fx, yf, bk, br, ht, y2, h2, sc} = b, n = E.length;
    let burning = 0;
    for (let c = 0; c < nc; c++){
      const i = Math.min(n - 1, c*2), t0 = tc[c], e = E[i] - t0, eb = B[i] - t0;
      const d0 = (tau - ta[c])*vd[c], d = d0 > 0 ? Math.max(0.5, d0 + jg[c]*Math.min(1, d0/12)) : 0;
      if (d <= 0){ bk[c] = br[c] = ht[c] = h2[c] = sc[c] = 0; yf[c] = y2[c] = t0; continue; }
      const fl = (0.68 + 0.32*n1(c*0.09 + tt*5.3, 17))*fx[c];
      /* in from the scrap's own top (or the sheet's edge), to its tear */
      yf[c] = t0 + Math.min(d, e);
      /* the torn fibres stand out of the char only as it cools */
      bk[c] = t0 + (d < e ? d : e + 14*Math.min(1, Math.max(0, (tau - te[c] - 0.15)/0.45)));
      /* a finger of scorch runs ahead of the line; past the sumi's tear the
         scorch runs on into the kraft and stops at the kraft's own */
      br[c] = t0 + Math.min(d + Math.min(d, 7), eb + 16);
      if (d < e){ ht[c] = fl; sc[c] = 1; burning++; }
      else { ht[c] = Math.exp(-(tau - te[c])/0.34)*fl; sc[c] = Math.exp(-(tau - te[c])/0.30); }
      y2[c] = t0 + Math.min(d, eb);
      h2[c] = eb <= e + 1 || d <= e ? 0 : (d < eb ? 1 : Math.exp(-(tau - tb[c])/0.30));
    }
    const g = b.g;
    g.setTransform(1,0,0,1,0,0); g.clearRect(0, 0, b.cv.width, b.cv.height);
    clipDraw(b, br, b.brown);
    clipDraw(b, bk, b.black);
    toast(b, yf, sc); toast(b, y2, h2);
    smoulder(b, yf, ht);
    crackBand(b, 0, 7, 0.40);
    ember(b, yf, ht, 1);
    /* cinders off the line, as many as there is line alight */
    if (dt > 0) for (let k = 0, m = Math.round(burning/nc*dt*170 + live()*0.6); k < m; k++){
      const c = (live()*nc) | 0;
      if (ht[c] > 0.35 && yf[c] < E[Math.min(n - 1, c*2)]) spawn(bi, c*2, yf[c]);
    }
    const any = sparks(b, bi, dt, tt);
    return tau < b.tDone || burning > 0 || any;
  }
  /* once still: now and then an ember catches along a tear and goes out */
  function drawGlint(b, bi, tt, dt){
    const G = b.glint, tau = tt - G.t0, {nc, E, ht, yf} = b, n = E.length;
    const env = Math.min(1, tau/0.28)*Math.max(0, 1 - Math.max(0, tau - 0.35)/1.3);
    for (let c = 0; c < nc; c++){
      const u = (c - G.c)/G.w;
      yf[c] = E[Math.min(n - 1, c*2)];
      ht[c] = Math.abs(u) > 3 ? 0 : env*Math.exp(-u*u)*(0.62 + 0.38*n1(c*0.21 + tt*6.1, 29));
    }
    drawStill(b);
    smoulder(b, yf, ht);
    ember(b, yf, ht, 0.6);
    if (tau > 0.12 && tau < 0.7 && live() < dt*5) spawn(bi, (G.c + (live() - 0.5)*G.w)*2, E[Math.min(n - 1, G.c*2)]);
    const any = sparks(b, bi, dt, tt);
    if (tau > 1.7 && !any){ b.glint = null; drawStill(b); return false; }
    return true;
  }

  function reset(){
    for (const b of bands){ b.state = 0; b.glint = null; if (b.cv.width) b.g.clearRect(0, 0, b.cv.width, b.cv.height); }
    P.band.fill(-1);
  }
  return {
    dirty(){ kW = 0; },
    /* ahead of need, so the sheet never waits on its paper */
    prime(){ if (!built){ markSize(); build(); } },
    /* tt: the page's clock, s (so a frozen page freezes the fire too);
       foot: the sheet's rise, 0 → 1 */
    update(tt, foot, reduced){
      if (foot < 0.04){ if (bands[0].state || bands[1].state) reset(); return; }
      if (!sizedFor()){
        if (!keyAt) keyAt = performance.now();
        if (!built || performance.now() - keyAt > 240){ markSize(); build(); }
      }
      const dt = lastNow ? Math.min(0.05, Math.max(0, tt - lastNow)) : 0; lastNow = tt;
      bands.forEach((b, bi) => {
        /* the foot catches once it is in view: at once on a desk, at the
           end of the sheet on a phone */
        if (b.state === 0 && (b.top ? foot > 0.18 : foot > 0.955 && b.rest < 40)){
          if (reduced){ b.state = 2; drawStill(b); }
          else { b.state = 1; b.t0 = tt; }
        }
        if (b.state === 1 && !drawBurn(b, bi, tt, dt)){ b.state = 2; drawStill(b); nextGlint = tt + 2 + live()*3; }
        else if (b.state === 2 && b.glint && !drawGlint(b, bi, tt, dt)) nextGlint = tt + 3 + live()*5;
      });
      if (!reduced && foot > 0.97 && nextGlint && tt > nextGlint && !bands[0].glint && !bands[1].glint
          && bands[0].state === 2 && bands[1].state === 2){
        const b = bands[live() < 0.62 ? 0 : 1];
        b.glint = {t0: tt, c: 4 + ((live()*(b.nc - 8)) | 0), w: 5 + live()*11};
        nextGlint = 0;
      }
    },
  };
})();
export function refresh(){VW=innerWidth;VH=innerHeight;footTear.dirty();footTear.prime()}export {footTear};
