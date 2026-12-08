// 3-Pass Over/Under Weaving Ribbon + Giant Numerals WebGL2 Renderer (1280x720 16:9 logical)
const LOGICAL_W = 1280;
const LOGICAL_H = 720;
const VS = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 1.0 - (a_pos.y * 0.5 + 0.5));
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FS = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_tex;
void main() {
  outColor = texture(u_tex, v_uv);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

// Centripetal Catmull-Rom spline sampler (alpha=0.5) for smooth, non-pinching curves
function sampleSpline(ctrlPts, samplesPerSeg = 36) {
  const pts = [];
  const n = ctrlPts.length;
  const dist = (a, b) => Math.max(1e-4, Math.hypot(b[0] - a[0], b[1] - a[1]));
  for (let i = 0; i < n - 1; i++) {
    const p0 = ctrlPts[Math.max(0, i - 1)];
    const p1 = ctrlPts[i];
    const p2 = ctrlPts[i + 1];
    const p3 = ctrlPts[Math.min(n - 1, i + 2)];
    const t0 = 0;
    const t1 = t0 + Math.sqrt(dist(p0, p1));
    const t2 = t1 + Math.sqrt(dist(p1, p2));
    const t3 = t2 + Math.sqrt(dist(p2, p3));
    const lerpPt = (a, b, ta, tb, t) => {
      const f = (t - ta) / Math.max(1e-5, tb - ta);
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    };
    for (let j = 0; j < samplesPerSeg; j++) {
      const t = t1 + (t2 - t1) * (j / samplesPerSeg);
      const A1 = lerpPt(p0, p1, t0, t1, t);
      const A2 = lerpPt(p1, p2, t1, t2, t);
      const A3 = lerpPt(p2, p3, t2, t3, t);
      const B1 = lerpPt(A1, A2, t0, t2, t);
      const B2 = lerpPt(A2, A3, t1, t3, t);
      const C = lerpPt(B1, B2, t1, t2, t);
      pts.push({ x: C[0], y: C[1], over: p1[2] });
    }
  }
  const last = ctrlPts[n - 1];
  pts.push({ x: last[0], y: last[1], over: last[2] });

  // Compute cumulative arc length & tangents
  let len = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    pts[i].s = len;
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    pts[i].ang = Math.atan2(next.y - prev.y, next.x - prev.x);
  }
  return { pts, totalLen: len };
}

// Spread 16:9 (1280x720) control points [x, y, isOverNumeral].
// Transitions occur at the top peaks / bottom troughs in open background so numerals mask every behind-crossing cleanly.
const RIBBON_CTRL = [
  [-90, 155, true],
  [85, 102, true],
  [255, 58, false],   // peak above 1st 2 -> switch to under in open background
  [355, 165, false],
  [290, 315, false],  // behind 1st 2
  [165, 465, false],
  [105, 595, true],   // trough below 1st 2 -> switch to over in open background
  [235, 655, true],   // wide bottom loop
  [415, 515, true],   // diagonal sweep over 1st/2nd gap
  [565, 290, true],
  [685, 62, false],   // peak above 2nd 2 -> switch to under in open background
  [785, 170, false],
  [720, 320, false],  // behind 2nd 2
  [595, 470, false],
  [535, 600, true],   // trough below 2nd 2 -> switch to over in open background
  [665, 658, true],   // wide bottom loop
  [845, 518, true],   // diagonal sweep over 2nd/3rd gap
  [995, 292, true],
  [1110, 72, false],  // peak above 3rd 2 -> switch to under in open background
  [1205, 180, false],
  [1135, 330, false], // behind 3rd 2
  [1010, 480, false],
  [950, 605, true],   // trough below 3rd 2 -> switch to over in open background
  [1085, 658, true],  // wide bottom loop
  [1245, 535, true],
  [1370, 420, true],
];

export class RibbonNumRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true });
    if (!gl) throw new Error('WebGL2 unavailable');
    this.gl = gl;

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    this.prog = prog;

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.vao = vao;

    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    this.bufCanvas = document.createElement('canvas');
    this.bufCanvas.width = LOGICAL_W * 2; // 2x supersampled 1280x720
    this.bufCanvas.height = LOGICAL_H * 2;
    this.ctx = this.bufCanvas.getContext('2d');
    this.spline = sampleSpline(RIBBON_CTRL, 36);
  }

  sampleAtS(sTarget) {
    const { pts, totalLen } = this.spline;
    const s = Math.max(0, Math.min(totalLen, sTarget));
    let lo = 0, hi = pts.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].s <= s) lo = mid;
      else hi = mid;
    }
    const a = pts[lo], b = pts[hi];
    const span = Math.max(0.0001, b.s - a.s);
    const f = (s - a.s) / span;
    return {
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      ang: a.ang,
      over: a.over,
    };
  }

  drawRibbonPass(ctx, { overPass, ribbonColor, textColor, ribbonText, ribbonWidth, scrollPx, fontName }) {
    const { pts, totalLen } = this.spline;
    ctx.save();
    ctx.lineCap = overPass === 'all' ? 'round' : 'butt';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = ribbonColor;
    ctx.lineWidth = ribbonWidth;

    let drawing = false;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (overPass === 'all' || p.over === overPass) {
        if (!drawing) {
          ctx.moveTo(p.x, p.y);
          drawing = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      } else if (drawing) {
        ctx.stroke();
        ctx.beginPath();
        drawing = false;
      }
    }
    if (drawing) ctx.stroke();

    // Draw scrolling white text along the matching pass
    ctx.font = `600 21px '${fontName}', 'RibbonNumFont', sans-serif`;
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const phrase = (ribbonText + '   ').repeat(1);
    const charWidths = Array.from(phrase).map((c) => ctx.measureText(c).width + 0.4);
    const phraseLen = charWidths.reduce((a, b) => a + b, 0);
    if (phraseLen > 10) {
      const offset = ((scrollPx % phraseLen) + phraseLen) % phraseLen;
      let s = -offset;
      let charIdx = 0;
      while (s < totalLen) {
        const ch = phrase[charIdx % phrase.length];
        const cw = charWidths[charIdx % phrase.length];
        const centerS = s + cw * 0.5;
        if (centerS >= 0 && centerS <= totalLen) {
          const sample = this.sampleAtS(centerS);
          const margin = cw * 0.65 + 4;
          const insidePass = overPass === 'all' || (
            sample.over === overPass &&
            this.sampleAtS(centerS - margin).over === overPass &&
            this.sampleAtS(centerS + margin).over === overPass
          );
          if (insidePass) {
            ctx.save();
            ctx.translate(sample.x, sample.y);
            ctx.rotate(sample.ang);
            ctx.fillText(ch, 0, 0.5);
            ctx.restore();
          }
        }
        s += cw;
        charIdx++;
      }
    }
    ctx.restore();
  }

  render({
    scrollPx = 0,
    numText = '222',
    numSize = 540,
    ribbonText = 'strano / zvláštní / čuden / udda / witir / garip / rhyfedd / eyinqaba / i çuditshëm / qeribe / vreemd / mayxtasiña / bakoitia / няцотны / estrany / katingad-an / stranu / mærkelig / ',
    bgColor = '#EEECEA',
    numColor = '#FC7CDE',
    ribbonColor = '#2F13AE',
    textColor = '#FFFFFF',
    ribbonWidth = 58,
    fontName = 'RibbonNumFont',
  }) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(2, 0, 0, 2, 0, 0); // 2x supersampling on 1280x720
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Pass 1: Full continuous ribbon UNDER numerals (zero breaks/wedge gaps)
    this.drawRibbonPass(ctx, { overPass: 'all', ribbonColor, textColor, ribbonText, ribbonWidth, scrollPx, fontName });

    // Pass 2: Giant overlapping tilted rounded numerals, auto-fitted to 16:9 screen width
    if (numText) {
      ctx.save();
      ctx.translate(LOGICAL_W * 0.5, LOGICAL_H * 0.52);
      ctx.rotate(-0.22);
      ctx.fillStyle = numColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.11em';
      ctx.font = `900 ${numSize}px '${fontName}', 'RibbonNumFont', sans-serif`;
      const maxW = LOGICAL_W * 0.86;
      const measuredW = ctx.measureText(numText).width;
      const fitSize = measuredW > maxW ? Math.max(80, Math.floor(numSize * (maxW / measuredW))) : numSize;
      if (fitSize !== numSize) {
        ctx.font = `900 ${fitSize}px '${fontName}', 'RibbonNumFont', sans-serif`;
      }
      ctx.fillText(numText, 0, 0);
      ctx.restore();
    }

    // Pass 3: Ribbon segments OVER numerals
    this.drawRibbonPass(ctx, { overPass: true, ribbonColor, textColor, ribbonText, ribbonWidth, scrollPx, fontName });
    ctx.restore();

    // Upload to WebGL2 & draw
    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufCanvas);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
