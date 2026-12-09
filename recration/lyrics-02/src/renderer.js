// WebGL2 Split-Tone / Outline / Star-Iris Lyric Renderer (1280x720 16:9 logical, 2x supersampled)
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

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec4 c = texture(u_tex, v_uv);
  float grain = (hash(floor(v_uv * vec2(640.0, 360.0)) + floor(u_time * 12.0)) - 0.5) * 0.032;
  outColor = vec4(clamp(c.rgb + grain, 0.0, 1.0), 1.0);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const invLerp = (a, b, v) => clamp01((v - a) / Math.max(1e-5, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class Lyrics02Renderer {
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

    this.bufCanvas = document.createElement('canvas');
    this.bufCanvas.width = LOGICAL_W * 2;
    this.bufCanvas.height = LOGICAL_H * 2;
    this.ctx = this.bufCanvas.getContext('2d');
  }

  font(size, cfg) {
    const fn = cfg.fontFamily || 'Lyrics02Font';
    return `900 ${size}px '${fn}', 'Google Sans', 'Lyrics02Font', sans-serif`;
  }

  drawButterfly(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.globalAlpha *= 0.42;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(6, -14, 22, -16, 18, -2);
      ctx.bezierCurveTo(16, 4, 8, 4, 2, 2);
      ctx.bezierCurveTo(12, 6, 14, 16, 4, 14);
      ctx.bezierCurveTo(1, 12, 0, 6, 0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  drawStar5(ctx, cx, cy, rOuter, rInner) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rOuter : rInner;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  drawWords(ctx, line, x, y, size, color, cfg, startT, step, t, outline = false) {
    const words = (line || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    ctx.save();
    ctx.font = this.font(size, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.02em';
    ctx.textBaseline = 'middle';
    const sp = size * 0.28;
    const widths = words.map((w) => ctx.measureText(w).width);
    const total = widths.reduce((a, b) => a + b, 0) + sp * Math.max(0, words.length - 1);
    let cx = x - total * 0.5;
    ctx.textAlign = 'left';

    for (let i = 0; i < words.length; i++) {
      const wt = startT + i * step;
      const p = easeOutCubic(invLerp(wt, wt + 0.26, t));
      if (p > 0.005) {
        ctx.save();
        ctx.globalAlpha *= p;
        const dy = (1 - p) * 12;
        if (outline) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.6;
          ctx.strokeText(words[i], cx, y + dy);
        } else {
          ctx.fillStyle = color;
          ctx.fillText(words[i], cx, y + dy);
        }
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

    const teal = cfg.tealBg || '#0B3538';
    const sage = cfg.sageBg || '#4D6B65';
    const lightSage = cfg.lightSageBg || '#8EA889';
    const cream = cfg.creamInk || '#C5D5CE';
    const muted = cfg.mutedInk || '#5B7A72';

    const cx = LOGICAL_W * 0.5;
    const cy = LOGICAL_H * 0.5;
    let markColor = cream;

    if (t < 0.35) {
      // Opening flash: stacked title card
      ctx.fillStyle = teal;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const lines = [cfg.v1L1, cfg.v1L2, cfg.v1L3, cfg.v1L4];
      ctx.fillStyle = cream;
      ctx.font = this.font(72, cfg);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      lines.forEach((ln, i) => ctx.fillText(ln, cx, cy + (i - 1.5) * 74));
    } else if (t < 1.15) {
      // 5-point Star Iris Wipe opening from black into deep teal
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const p = easeInOutCubic(invLerp(0.35, 1.05, t));
      ctx.save();
      ctx.fillStyle = teal;
      this.drawStar5(ctx, cx, cy, lerp(160, 1400, p), lerp(75, 720, p));
      ctx.fill();
      ctx.restore();
    } else if (t < 3.45) {
      // Verse 1: I SLEEP / SO I / CAN SEE / YOU
      ctx.fillStyle = teal;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const rows = [
        [cfg.v1L1, 1.35, 0.24],
        [cfg.v1L2, 1.95, 0.22],
        [cfg.v1L3, 2.55, 0.24],
      ];
      rows.forEach(([ln, st, step], i) => {
        if (t >= st) this.drawWords(ctx, ln, cx, cy + (i - 1) * 78, 72, cream, cfg, st, step, t);
      });
    } else if (t < 4.55) {
      // CAUSE -> HATE on sage background
      ctx.fillStyle = sage;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      markColor = teal;
      const word = t < 4.00 ? cfg.v2W1 : cfg.v2W2;
      const st = t < 4.00 ? 3.45 : 4.00;
      this.drawWords(ctx, word, cx, cy, 80, teal, cfg, st, 0.2, t);
    } else if (t < 6.55) {
      // Horizontal Split Screen: top sage, bottom teal + "TO WAIT / SO LONG"
      ctx.fillStyle = sage;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H * 0.45);
      ctx.fillStyle = teal;
      ctx.fillRect(0, LOGICAL_H * 0.45, LOGICAL_W, LOGICAL_H * 0.55);
      const out = 1 - easeInOutCubic(invLerp(6.15, 6.55, t));
      ctx.save();
      ctx.globalAlpha = out;
      if (t >= 4.60) this.drawWords(ctx, cfg.v3L1, cx, LOGICAL_H * 0.64, 68, muted, cfg, 4.60, 0.28, t);
      if (t >= 5.25) this.drawWords(ctx, cfg.v3L2, cx, LOGICAL_H * 0.74, 68, muted, cfg, 5.25, 0.28, t);
      ctx.restore();
    } else if (t < 9.15) {
      // Verse 2: I SLEEP / SO I / CAN SEE
      ctx.fillStyle = teal;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const rows = [
        [cfg.v1L1, 7.25, 0.24],
        [cfg.v1L2, 7.75, 0.22],
        [cfg.v1L3, 8.30, 0.24],
      ];
      rows.forEach(([ln, st, step], i) => {
        if (t >= st) this.drawWords(ctx, ln, cx, cy + (i - 1) * 78, 72, cream, cfg, st, step, t);
      });
    } else if (t < 10.25) {
      // AND -> HATE on light sage background
      ctx.fillStyle = lightSage;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      markColor = teal;
      const word = t < 9.70 ? cfg.v4W1 : cfg.v4W2;
      const st = t < 9.70 ? 9.15 : 9.70;
      this.drawWords(ctx, word, cx, cy, 80, teal, cfg, st, 0.2, t);
    } else {
      // Closing Hollow Outline: "TO WAIT / SO LONG"
      ctx.fillStyle = teal;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      const out = 1 - easeInOutCubic(invLerp(13.15, 13.75, t));
      if (out > 0.01) {
        ctx.save();
        ctx.globalAlpha = out;
        if (t >= 10.30) this.drawWords(ctx, cfg.v3L1, cx, cy - 42, 76, muted, cfg, 10.30, 0.28, t, true);
        if (t >= 10.95) this.drawWords(ctx, cfg.v3L2, cx, cy + 42, 76, muted, cfg, 10.95, 0.28, t, true);
        ctx.restore();
      }
    }

    this.drawButterfly(ctx, cx, LOGICAL_H * 0.90, 0.9, markColor);
    ctx.restore();

    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);
    gl.uniform1f(this.uTime, t);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufCanvas);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
