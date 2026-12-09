// WebGL2 Distressed Vintage Serif Lyric Renderer (1280x720 16:9 logical, 2x supersampled)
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
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_tex;
uniform float u_time;
uniform float u_grunge;
uniform vec3 u_bgColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  float n = hash21(p);
  return vec2(n, hash21(p + n + 17.3));
}

// Returns vec3(dx, dy, mask) for organic rounded water droplets on glass
vec3 dropLayer(vec2 uv, float scale, float t) {
  vec2 st = uv * scale;
  st.y -= t;
  vec2 id = floor(st);
  vec2 gv = fract(st) - 0.5;
  vec2 rnd = hash22(id);
  float exists = step(0.32, rnd.x);
  vec2 center = (rnd - 0.5) * 0.48;
  // Slightly teardrop-elongated droplet shape
  vec2 d = gv - center;
  d.y *= 0.82;
  float dist = length(d);
  float rad = 0.22 + 0.16 * rnd.y;
  float mask = smoothstep(rad, rad * 0.35, dist) * exists;
  vec2 normal = dist > 0.001 ? (d / rad) * mask : vec2(0.0);
  return vec3(normal, mask);
}

void main() {
  float t = u_time * 0.55;
  vec2 aspectUv = vec2(v_uv.x * 1.7778, v_uv.y);

  // Two organic droplet scales (medium beads + fine mist droplets)
  vec3 d1 = dropLayer(aspectUv, 18.0, t * 0.65);
  vec3 d2 = dropLayer(aspectUv + vec2(3.7, 1.9), 34.0, t * 0.95);
  vec2 disp = (d1.xy * 0.016 + d2.xy * 0.009) * u_grunge;
  float wetMask = clamp(d1.z * 0.75 + d2.z * 0.55, 0.0, 1.0);

  // Smooth circular frosted-glass blur (5-tap cross)
  float blurR = (0.0010 + 0.0045 * wetMask) * u_grunge;
  vec2 baseUv = clamp(v_uv - disp, 0.0, 1.0);
  vec4 c = texture(u_tex, baseUv) * 0.36;
  c += texture(u_tex, clamp(baseUv + vec2( blurR, 0.0), 0.0, 1.0)) * 0.16;
  c += texture(u_tex, clamp(baseUv + vec2(-blurR, 0.0), 0.0, 1.0)) * 0.16;
  c += texture(u_tex, clamp(baseUv + vec2(0.0,  blurR * 1.7778), 0.0, 1.0)) * 0.16;
  c += texture(u_tex, clamp(baseUv + vec2(0.0, -blurR * 1.7778), 0.0, 1.0)) * 0.16;

  // Subtle film grain + soft droplet rim highlight
  float grain = (hash21(floor(v_uv * vec2(640.0, 360.0)) + floor(u_time * 12.0)) - 0.5) * 0.03 * u_grunge;
  vec3 col = c.rgb + grain;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function hexToRgb(hex) {
  const n = parseInt((hex || '#000000').replace('#', ''), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const invLerp = (a, b, v) => clamp01((v - a) / Math.max(1e-5, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class Lyrics01Renderer {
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

    this.uTime = gl.getUniformLocation(prog, 'u_time');
    this.uGrunge = gl.getUniformLocation(prog, 'u_grunge');
    this.uBgColor = gl.getUniformLocation(prog, 'u_bgColor');

    this.bufCanvas = document.createElement('canvas');
    this.bufCanvas.width = LOGICAL_W * 2;
    this.bufCanvas.height = LOGICAL_H * 2;
    this.ctx = this.bufCanvas.getContext('2d');
  }

  font(size, cfg) {
    const fn = cfg.fontFamily || 'PlayfairDisplayBlack';
    return `900 ${size}px '${fn}', 'PlayfairDisplayBlack', 'Georgia', serif`;
  }

  drawStarburst(ctx, x, y, r, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const len = i % 2 === 0 ? r : r * 0.65;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawWordLine(ctx, words, x, y, size, color, cfg, startT, wordStep, t) {
    ctx.save();
    ctx.font = this.font(size, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';
    ctx.textBaseline = 'middle';
    const sp = size * 0.28;
    const widths = words.map((w) => ctx.measureText(w).width);
    const total = widths.reduce((a, b) => a + b, 0) + sp * Math.max(0, words.length - 1);
    let cx = x - total * 0.5;
    ctx.textAlign = 'left';

    for (let i = 0; i < words.length; i++) {
      const wt = startT + i * wordStep;
      const p = easeOutCubic(invLerp(wt, wt + 0.32, t));
      if (p > 0.005) {
        ctx.save();
        ctx.globalAlpha = p;
        ctx.fillStyle = color;
        ctx.fillText(words[i], cx, y + (1 - p) * 10);
        ctx.restore();
      }
      cx += widths[i] + sp;
    }
    ctx.restore();
  }

  renderAtTime(t, cfg) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(2, 0, 0, 2, 0, 0);

    const oxblood = cfg.darkBg || '#4C0600';
    const cream = cfg.lightBg || '#F2D29B';
    const beats = cfg.beats || [];

    // Find active beat
    let active = beats[0];
    for (const b of beats) {
      if (t >= b.start && t < b.end) {
        active = b;
        break;
      }
    }
    if (t >= beats[beats.length - 1].end) active = beats[beats.length - 1];

    const isDark = active ? active.dark : true;
    let bgHex = t < 0.35 ? '#000000' : (isDark ? oxblood : cream);
    const fgHex = isDark ? cream : oxblood;

    // 0.00-0.95s: Black -> 4-point star iris wipe into Oxblood
    if (t < 0.95) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const p = easeInOutCubic(invLerp(0.18, 0.86, t));
      if (p > 0) {
        const r = lerp(0, 1450, p);
        const cx = LOGICAL_W * 0.5;
        const cy = LOGICAL_H * 0.5;
        ctx.save();
        ctx.fillStyle = oxblood;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.quadraticCurveTo(cx + r * 0.16, cy - r * 0.16, cx + r, cy);
        ctx.quadraticCurveTo(cx + r * 0.16, cy + r * 0.16, cx, cy + r);
        ctx.quadraticCurveTo(cx - r * 0.16, cy + r * 0.16, cx - r, cy);
        ctx.quadraticCurveTo(cx - r * 0.16, cy - r * 0.16, cx, cy - r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      bgHex = oxblood;
    } else {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // Bottom starburst asterisk (spins gently from 1.05s onward)
    const starIn = easeOutCubic(invLerp(1.00, 1.35, t));
    if (starIn > 0.01) {
      this.drawStarburst(ctx, LOGICAL_W * 0.5, LOGICAL_H * 0.89, 18 * starIn, t * 0.85, fgHex);
    }

    // Active lyric beat (word-by-word reveal + smooth line-1 upward shift when line-2 arrives)
    if (active && t >= active.start) {
      const w1 = (active.line1 || '').trim().split(/\s+/).filter(Boolean);
      const w2 = (active.line2 || '').trim().split(/\s+/).filter(Boolean);
      const step = active.wordStep || 0.34;
      const line2Start = active.line2Start ?? (active.start + w1.length * step + 0.10);
      const shiftP = w2.length > 0 ? easeInOutCubic(invLerp(line2Start - 0.12, line2Start + 0.22, t)) : 0;

      const fontSize = 128;
      const y1 = LOGICAL_H * 0.5 - shiftP * 60;
      const y2 = LOGICAL_H * 0.5 + 64;

      if (w1.length > 0) {
        this.drawWordLine(ctx, w1, LOGICAL_W * 0.5, y1, fontSize, fgHex, cfg, active.start, step, t);
      }
      if (w2.length > 0 && t >= line2Start - 0.05) {
        this.drawWordLine(ctx, w2, LOGICAL_W * 0.5, y2, fontSize, fgHex, cfg, line2Start, step, t);
      }
    }

    ctx.restore();

    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);

    gl.uniform1f(this.uTime, t);
    gl.uniform1f(this.uGrunge, Number(cfg.grunge ?? 0.65));
    gl.uniform3fv(this.uBgColor, hexToRgb(bgHex));

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufCanvas);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
