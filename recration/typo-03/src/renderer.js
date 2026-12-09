// WebGL2 Aurora Mesh-Gradient Shader + 2x Supersampled Kinetic Typography Compositor (1280x720)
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

uniform sampler2D u_textTex;
uniform float u_time;
uniform float u_lightMix; // 0.0 = dark aurora, 1.0 = bright mint flash
uniform vec3 u_darkBase;
uniform vec3 u_emerald;
uniform vec3 u_lime;

float blob(vec2 uv, vec2 center, vec2 scale, float rot) {
  vec2 d = uv - center;
  float c = cos(rot), s = sin(rot);
  d = mat2(c, -s, s, c) * d;
  d /= scale;
  return exp(-dot(d, d) * 2.2);
}

void main() {
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  float t = u_time * 0.42;

  float b1 = blob(uv, vec2(0.22 + 0.18 * sin(t), 0.25 + 0.16 * cos(t * 0.8)), vec2(0.55, 0.42), t * 0.3);
  float b2 = blob(uv, vec2(0.78 + 0.16 * cos(t * 1.1), 0.72 + 0.18 * sin(t * 0.7)), vec2(0.52, 0.48), -t * 0.25);
  float b3 = blob(uv, vec2(0.55 + 0.22 * sin(t * 0.6 + 1.4), 0.45 + 0.20 * cos(t * 0.9)), vec2(0.42, 0.36), t * 0.4);

  vec3 darkCol = u_darkBase;
  darkCol = mix(darkCol, u_emerald, clamp(b1 * 0.78 + b2 * 0.45, 0.0, 0.85));
  darkCol = mix(darkCol, u_lime, clamp(b3 * 0.48, 0.0, 0.6));

  float vig = smoothstep(1.15, 0.2, length(uv - vec2(0.5)));
  darkCol *= mix(0.72, 1.04, vig);

  float lb1 = blob(uv, vec2(0.38 + 0.15 * sin(t), 0.55 + 0.12 * cos(t)), vec2(0.65, 0.58), 0.2);
  float lb2 = blob(uv, vec2(0.82, 0.35 + 0.15 * sin(t * 0.7)), vec2(0.52, 0.52), -0.3);
  vec3 lightCol = vec3(0.82, 0.96, 0.91);
  lightCol = mix(lightCol, vec3(0.98, 1.0, 0.99), clamp(lb1 * 0.85, 0.0, 1.0));
  lightCol = mix(lightCol, vec3(0.85, 0.97, 0.58), clamp(lb2 * 0.55, 0.0, 0.65));

  vec3 bg = mix(darkCol, lightCol, u_lightMix);
  vec4 fg = texture(u_textTex, v_uv);
  outColor = vec4(mix(bg, fg.rgb, fg.a), 1.0);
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

export class Typo03Renderer {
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
    this.uLightMix = gl.getUniformLocation(prog, 'u_lightMix');
    this.uDarkBase = gl.getUniformLocation(prog, 'u_darkBase');
    this.uEmerald = gl.getUniformLocation(prog, 'u_emerald');
    this.uLime = gl.getUniformLocation(prog, 'u_lime');

    this.bufCanvas = document.createElement('canvas');
    this.bufCanvas.width = LOGICAL_W * 2;
    this.bufCanvas.height = LOGICAL_H * 2;
    this.ctx = this.bufCanvas.getContext('2d');
  }

  font(weight, size, cfg) {
    const fn = cfg.fontFamily || 'Typo03Font';
    return `${weight} ${size}px '${fn}', 'Google Sans', 'Typo03Font', sans-serif`;
  }

  drawMetallic(ctx, text, x, y, size, cfg, { weight = 600, alpha = 1, blur = 0, scale = 1, c1 = '#FFFFFF', c2 = '#8A9A95' } = {}) {
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (blur > 0.25) ctx.filter = `blur(${blur.toFixed(1)}px)`;
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.font = this.font(weight, size, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.04em';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const g = ctx.createLinearGradient(0, -size * 0.55, 0, size * 0.55);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  // Draws an array of word/token segments horizontally centered with independent per-word alpha/blur/color
  drawTokens(ctx, tokens, x, y, size, cfg, { weight = 500, globalAlpha = 1, scale = 1, caretAtEnd = false } = {}) {
    if (globalAlpha <= 0.005) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.font = this.font(weight, size, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.035em';
    ctx.textBaseline = 'middle';
    const sp = size * 0.26;

    const widths = tokens.map((tk) => (tk.isSparkle ? size * 0.72 : ctx.measureText(tk.text).width));
    const total = widths.reduce((a, b) => a + b, 0) + sp * Math.max(0, tokens.length - 1);
    let cx = -total * 0.5;
    ctx.textAlign = 'left';

    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      const w = widths[i];
      const a = (tk.alpha ?? 1) * globalAlpha;
      if (a > 0.005) {
        ctx.save();
        ctx.globalAlpha = a;
        if ((tk.blur || 0) > 0.25) ctx.filter = `blur(${tk.blur.toFixed(1)}px)`;
        if (tk.isSparkle) {
          const sx = cx + w * 0.5;
          const r = (tk.sparkleR ?? size * 0.34);
          ctx.fillStyle = tk.color || '#34D399';
          ctx.beginPath();
          ctx.moveTo(sx, -r);
          ctx.quadraticCurveTo(sx + r * 0.16, -r * 0.16, sx + r, 0);
          ctx.quadraticCurveTo(sx + r * 0.16, r * 0.16, sx, r);
          ctx.quadraticCurveTo(sx - r * 0.16, r * 0.16, sx - r, 0);
          ctx.quadraticCurveTo(sx - r * 0.16, -r * 0.16, sx, -r);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = tk.color || '#FFFFFF';
          ctx.fillText(tk.text, cx, 0);
        }
        ctx.restore();
      }
      cx += w + sp;
    }

    if (caretAtEnd) {
      ctx.globalAlpha = globalAlpha;
      ctx.fillStyle = cfg.accentColor || '#34D399';
      ctx.fillRect(cx - sp + 4, -size * 0.48, 3.5, size * 0.96);
    }
    ctx.restore();
  }

  computeLightMix(t) {
    const windows = [
      [3.92, 4.10, 4.95, 5.15],
      [5.90, 6.12, 7.35, 7.55],
      [18.00, 18.20, 19.05, 19.25],
      [27.38, 27.58, 28.65, 28.85],
    ];
    let m = 0;
    for (const [a, b, c, d] of windows) {
      if (t >= a && t <= d) {
        m = Math.max(m, Math.min(invLerp(a, b, t), 1 - invLerp(c, d, t)));
      }
    }
    return easeInOutCubic(m);
  }

  renderAtTime(t, cfg) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    const cx = LOGICAL_W * 0.5;
    const cy = LOGICAL_H * 0.5;
    const accent = cfg.accentColor || '#34D399';

    if (t < 0.95) {
      // 0.00-0.95s: Giant "Busy" sweeps in from left with motion blur & settles
      const p = easeOutCubic(invLerp(0.15, 0.72, t));
      const out = 1 - easeInOutCubic(invLerp(0.75, 0.95, t));
      this.drawMetallic(ctx, cfg.b1Left, cx + lerp(-340, 0, p), cy, 190, cfg, {
        alpha: p * out,
        blur: lerp(14, 0, p),
        scale: lerp(2.8, 1.0, p),
      });
    } else if (t < 2.05) {
      // 0.95-2.05s: "Busy isn't|" -> types "productive"
      const isnP = easeOutCubic(invLerp(0.95, 1.15, t));
      const prodP = invLerp(1.22, 1.72, t);
      const out = 1 - easeInOutCubic(invLerp(1.88, 2.05, t));
      const nProd = Math.round(prodP * cfg.b1Right.length);
      const shownProd = cfg.b1Right.slice(0, nProd);
      const tokens = [
        { text: cfg.b1Left, color: '#FFFFFF', alpha: 1 },
        { text: cfg.b1Mid, color: '#A7F3D0', alpha: isnP },
      ];
      if (shownProd) tokens.push({ text: shownProd, color: '#FFFFFF', alpha: 1 });
      this.drawTokens(ctx, tokens, cx, cy, 68, cfg, { globalAlpha: out, caretAtEnd: t < 1.76 });
    } else if (t < 2.88) {
      // 2.05-2.88s: Giant "Chaos" sweeps in from right
      const p = easeOutCubic(invLerp(2.05, 2.65, t));
      const out = 1 - easeInOutCubic(invLerp(2.70, 2.88, t));
      this.drawMetallic(ctx, cfg.b2Left, cx + lerp(360, 0, p), cy, 185, cfg, {
        alpha: p * out,
        blur: lerp(14, 0, p),
        scale: lerp(2.4, 1.0, p),
      });
    } else if (t < 3.95) {
      // 2.88-3.95s: "Chaos creates ✦ friction"
      const cP = easeOutCubic(invLerp(2.88, 3.12, t));
      const crP = easeOutCubic(invLerp(3.12, 3.38, t));
      const spP = easeOutCubic(invLerp(3.25, 3.50, t));
      const frP = easeOutCubic(invLerp(3.32, 3.60, t));
      const out = 1 - easeInOutCubic(invLerp(3.78, 3.95, t));
      const sparkleSize = lerp(18, 6, easeInOutCubic(invLerp(3.45, 3.76, t)));
      this.drawTokens(
        ctx,
        [
          { text: cfg.b2Left, color: '#FFFFFF', alpha: cP },
          { text: cfg.b2Right, color: '#74A99D', alpha: crP, blur: lerp(6, 0, crP) },
          { isSparkle: true, color: accent, alpha: spP, sparkleR: sparkleSize },
          { text: cfg.b2Extra, color: '#FFFFFF', alpha: frP, blur: lerp(6, 0, frP) },
        ],
        cx,
        cy,
        70,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 5.05) {
      // 3.95-5.05s (Light): "You need"
      const p = easeOutCubic(invLerp(3.98, 4.22, t));
      const needP = easeOutCubic(invLerp(4.12, 4.48, t));
      const zoomOut = invLerp(4.68, 5.05, t);
      this.drawTokens(
        ctx,
        [
          { text: cfg.b3Left, color: '#111827', alpha: p },
          { text: cfg.b3Right, color: '#2E5B50', alpha: needP, blur: lerp(8, 0, needP) + zoomOut * 5 },
        ],
        cx,
        cy,
        64,
        cfg,
        { globalAlpha: p * (1 - zoomOut), scale: lerp(1.0, 0.85, zoomOut) }
      );
    } else if (t < 5.95) {
      // 5.05-5.95s: "Clarity." metallic hero
      const p = easeOutCubic(invLerp(5.05, 5.32, t));
      const out = 1 - easeInOutCubic(invLerp(5.72, 5.95, t));
      this.drawMetallic(ctx, cfg.b4Hero, cx, cy, 185, cfg, {
        alpha: p * out,
        blur: lerp(10, 0, p),
        scale: lerp(1.12, 1.0, p),
        c1: '#F9FAFB',
        c2: '#6B7C78',
      });
    } else if (t < 7.45) {
      // 5.95-7.45s (Light): "Bring everything into" -> "one seamless system"
      const p = easeOutCubic(invLerp(5.98, 6.25, t));
      const oneP = easeOutCubic(invLerp(6.38, 6.62, t));
      const sysP = easeOutCubic(invLerp(6.58, 6.85, t));
      const out = 1 - easeInOutCubic(invLerp(7.22, 7.45, t));
      ctx.save();
      ctx.globalAlpha = p * out;
      ctx.fillStyle = '#111827';
      ctx.font = this.font(500, 48, cfg);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.b5Line1, cx, cy - oneP * 26);
      ctx.restore();
      if (oneP > 0.01) {
        const parts = cfg.b5Line2.split(' ');
        this.drawTokens(
          ctx,
          [
            { text: parts[0] || '', color: '#111827', alpha: oneP, blur: lerp(6, 0, oneP) },
            { text: parts.slice(1).join(' '), color: '#111827', alpha: sysP, blur: lerp(6, 0, sysP) },
          ],
          cx,
          cy + 28,
          48,
          cfg,
          { globalAlpha: out }
        );
      }
    } else if (t < 8.35) {
      // 7.45-8.35s: "Faster" zoom-in & blur-out
      const p = easeOutCubic(invLerp(7.45, 7.78, t));
      const out = easeInOutCubic(invLerp(8.05, 8.35, t));
      this.drawMetallic(ctx, cfg.b6aHero, cx, cy, 185, cfg, {
        alpha: p * (1 - out),
        blur: lerp(10, 0, p) + out * 10,
        scale: lerp(1.22, 1.0, p),
        c1: '#FFFFFF',
        c2: '#A7F3D0',
      });
    } else if (t < 9.15) {
      // 8.35-9.15s: "Decisions"
      const p = easeOutCubic(invLerp(8.35, 8.62, t));
      const out = 1 - easeInOutCubic(invLerp(8.92, 9.15, t));
      this.drawMetallic(ctx, cfg.b6Hero, cx, cy, 62, cfg, {
        alpha: p * out,
        blur: lerp(8, 0, p),
        c1: '#D1FAE5',
        c2: '#6EE7B7',
      });
    } else if (t < 9.98) {
      // 9.15-9.98s: "Smarter execution"
      const p = easeOutCubic(invLerp(9.15, 9.35, t));
      const exP = easeOutCubic(invLerp(9.30, 9.65, t));
      const out = 1 - easeInOutCubic(invLerp(9.78, 9.98, t));
      this.drawTokens(
        ctx,
        [
          { text: cfg.b7Left, color: '#FFFFFF', alpha: p },
          { text: cfg.b7Right, color: '#D1D5DB', alpha: exP, blur: lerp(8, 0, exP) },
        ],
        cx,
        cy,
        54,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 10.78) {
      // 9.98-10.78s: Giant "Scale" sweeping up from bottom-left
      const p = easeOutCubic(invLerp(9.98, 10.42, t));
      const out = 1 - easeInOutCubic(invLerp(10.60, 10.78, t));
      this.drawMetallic(ctx, cfg.b8Hero, cx + lerp(-180, 0, p), cy + lerp(110, 0, p), 310, cfg, {
        alpha: p * out,
        blur: lerp(12, 0, p),
        scale: lerp(1.3, 1.0, p),
        c1: '#FFFFFF',
        c2: '#6B7280',
      });
    } else if (t < 11.90) {
      // 10.78-11.90s: "Scale without limits"
      const p = easeOutCubic(invLerp(10.78, 10.95, t));
      const wl = cfg.b9Right.split(' ');
      const w1P = easeOutCubic(invLerp(10.88, 11.12, t));
      const w2P = easeOutCubic(invLerp(11.12, 11.35, t));
      const out = 1 - easeInOutCubic(invLerp(11.70, 11.90, t));
      this.drawTokens(
        ctx,
        [
          { text: cfg.b9Left, color: '#FFFFFF', alpha: p },
          { text: wl[0] || '', color: accent, alpha: w1P, blur: lerp(5, 0, w1P) },
          { text: wl.slice(1).join(' '), color: accent, alpha: w2P, blur: lerp(5, 0, w2P) },
        ],
        cx,
        cy,
        54,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 13.05) {
      // 11.90-13.05s: "Everything aligned"
      const p = easeOutCubic(invLerp(11.90, 12.22, t));
      const aP = easeOutCubic(invLerp(12.20, 12.52, t));
      const out = 1 - easeInOutCubic(invLerp(12.85, 13.05, t));
      const pts = cfg.b10Line.split(' ');
      this.drawTokens(
        ctx,
        [
          { text: pts[0] || '', color: '#FFFFFF', alpha: p, blur: lerp(8, 0, p) },
          { text: pts.slice(1).join(' '), color: '#D1D5DB', alpha: aP, blur: lerp(8, 0, aP) },
        ],
        cx,
        cy,
        54,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 14.22) {
      // 13.05-14.22s: "Nothing missed"
      const p = easeOutCubic(invLerp(13.05, 13.35, t));
      const mP = easeOutCubic(invLerp(13.35, 13.68, t));
      const out = 1 - easeInOutCubic(invLerp(14.02, 14.22, t));
      this.drawTokens(
        ctx,
        [
          { text: cfg.b11Left, color: accent, alpha: p },
          { text: cfg.b11Right, color: '#9CA3AF', alpha: mP, blur: lerp(6, 0, mP) },
        ],
        cx,
        cy,
        54,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 15.32) {
      // 14.22-15.32s: "Move forward with"
      const pts = cfg.b12Line.split(' ');
      const p1 = easeOutCubic(invLerp(14.22, 14.48, t));
      const p2 = easeOutCubic(invLerp(14.45, 14.72, t));
      const p3 = easeOutCubic(invLerp(14.65, 14.92, t));
      const out = 1 - easeInOutCubic(invLerp(15.12, 15.32, t));
      this.drawTokens(
        ctx,
        [
          { text: pts[0] || '', color: '#FFFFFF', alpha: p1, blur: lerp(6, 0, p1) },
          { text: pts[1] || '', color: '#FFFFFF', alpha: p2, blur: lerp(6, 0, p2) },
          { text: pts.slice(2).join(' '), color: '#FFFFFF', alpha: p3, blur: lerp(6, 0, p3) },
        ],
        cx,
        cy,
        54,
        cfg,
        { globalAlpha: out }
      );
    } else if (t < 16.08) {
      // 15.32-16.08s: "Confidence"
      const p = easeOutCubic(invLerp(15.32, 15.55, t));
      const out = 1 - easeInOutCubic(invLerp(15.88, 16.08, t));
      this.drawMetallic(ctx, cfg.b13Hero, cx, cy, 134, cfg, { alpha: p * out, c1: '#FFFFFF', c2: '#6EE7B7' });
    } else if (t < 17.95) {
      // 16.08-17.95s: "Focus" -> "Focus on what really"
      if (t < 16.82) {
        const p = easeOutCubic(invLerp(16.08, 16.45, t));
        this.drawMetallic(ctx, cfg.b14Hero, cx, cy, 148, cfg, {
          alpha: p,
          blur: lerp(10, 0, p),
          scale: lerp(1.5, 1.0, p),
          c1: '#FFFFFF',
          c2: '#D1D5DB',
        });
      } else {
        const subPts = cfg.b14Sub.split(' ');
        const p1 = easeOutCubic(invLerp(16.82, 17.05, t));
        const p2 = easeOutCubic(invLerp(16.95, 17.22, t));
        const p3 = easeOutCubic(invLerp(17.10, 17.38, t));
        const out = 1 - easeInOutCubic(invLerp(17.75, 17.95, t));
        this.drawTokens(
          ctx,
          [
            { text: cfg.b14Hero, color: '#FFFFFF', alpha: 1 },
            { text: subPts[0] || '', color: '#D1D5DB', alpha: p1, blur: lerp(5, 0, p1) },
            { text: subPts[1] || '', color: '#D1D5DB', alpha: p2, blur: lerp(5, 0, p2) },
            { text: subPts.slice(2).join(' '), color: '#FFFFFF', alpha: p3, blur: lerp(5, 0, p3) },
          ],
          cx,
          cy,
          52,
          cfg,
          { globalAlpha: out }
        );
      }
    } else if (t < 19.15) {
      // 17.95-19.15s (Light): "Matters"
      const p = easeOutCubic(invLerp(18.02, 18.42, t));
      const out = 1 - easeInOutCubic(invLerp(18.92, 19.15, t));
      ctx.save();
      ctx.globalAlpha = p * out;
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 24;
      this.drawMetallic(ctx, cfg.b15Hero, cx, cy, 128, cfg, {
        alpha: 1,
        blur: lerp(10, 0, p),
        c1: '#111827',
        c2: '#000000',
      });
      ctx.restore();
    } else if (t < 21.45) {
      // 19.15-21.45s: "Less busywork more" -> "Progress"
      if (t < 20.62) {
        const pts = cfg.b16Line.split(' ');
        const p1 = easeOutCubic(invLerp(19.35, 19.65, t));
        const p2 = easeOutCubic(invLerp(19.65, 20.02, t));
        const outBlur = invLerp(20.30, 20.62, t);
        this.drawTokens(
          ctx,
          [
            { text: pts.slice(0, 2).join(' '), color: '#FFFFFF', alpha: p1, blur: outBlur * 8 },
            { text: pts.slice(2).join(' '), color: '#D1D5DB', alpha: p2, blur: lerp(6, 0, p2) + outBlur * 8 },
          ],
          cx,
          cy,
          52,
          cfg,
          { globalAlpha: 1 - outBlur }
        );
      } else {
        const p = easeOutCubic(invLerp(20.62, 20.90, t));
        const out = 1 - easeInOutCubic(invLerp(21.25, 21.45, t));
        this.drawMetallic(ctx, cfg.b16Hero, cx, cy, 102, cfg, { alpha: p * out, c1: '#FFFFFF', c2: '#9CA3AF' });
      }
    } else if (t < 23.22) {
      // 21.45-23.22s: "All tools" -> "in sync"
      if (t < 22.25) {
        const pts = cfg.b17Line.split(' ');
        const p1 = easeOutCubic(invLerp(21.45, 21.70, t));
        const p2 = easeOutCubic(invLerp(21.65, 21.95, t));
        const out = 1 - easeInOutCubic(invLerp(22.08, 22.25, t));
        this.drawTokens(
          ctx,
          [
            { text: pts[0] || '', color: '#FFFFFF', alpha: p1, blur: lerp(6, 0, p1) },
            { text: pts.slice(1).join(' '), color: '#D1D5DB', alpha: p2, blur: lerp(6, 0, p2) },
          ],
          cx,
          cy,
          52,
          cfg,
          { globalAlpha: out }
        );
      } else {
        const p = easeOutCubic(invLerp(22.25, 22.58, t));
        const out = 1 - easeInOutCubic(invLerp(23.02, 23.22, t));
        this.drawMetallic(ctx, cfg.b17Hero, cx, cy, 92, cfg, {
          alpha: p * out,
          blur: lerp(8, 0, p),
          c1: '#FFFFFF',
          c2: '#9CA3AF',
        });
      }
    } else if (t < 25.10) {
      // 23.22-25.10s: Giant "Build" zoom-through -> "Build better workflows"
      if (t < 23.95) {
        const p = easeOutCubic(invLerp(23.22, 23.85, t));
        const firstWord = cfg.b18Line.split(' ')[0] || 'Build';
        this.drawMetallic(ctx, firstWord, cx, cy, 320, cfg, {
          alpha: p,
          blur: lerp(12, 0, p),
          scale: lerp(2.2, 1.0, p),
          c1: '#FFFFFF',
          c2: '#D1FAE5',
        });
      } else {
        const pts = cfg.b18Line.split(' ');
        const p2 = easeOutCubic(invLerp(23.95, 24.20, t));
        const p3 = easeOutCubic(invLerp(24.20, 24.52, t));
        const out = 1 - easeInOutCubic(invLerp(24.90, 25.10, t));
        this.drawTokens(
          ctx,
          [
            { text: pts[0] || '', color: '#FFFFFF', alpha: 1 },
            { text: pts[1] || '', color: '#D1FAE5', alpha: p2, blur: lerp(6, 0, p2) },
            { text: pts.slice(2).join(' '), color: '#FFFFFF', alpha: p3, blur: lerp(8, 0, p3) },
          ],
          cx,
          cy,
          54,
          cfg,
          { globalAlpha: out }
        );
      }
    } else if (t < 27.38) {
      // 25.10-27.38s: "Create real" -> "Results"
      if (t < 26.52) {
        const pts = cfg.b19Line.split(' ');
        const p1 = easeOutCubic(invLerp(25.10, 25.38, t));
        const p2 = easeOutCubic(invLerp(25.38, 25.65, t));
        const outBlur = invLerp(26.25, 26.52, t);
        this.drawTokens(
          ctx,
          [
            { text: pts[0] || '', color: '#FFFFFF', alpha: p1, blur: lerp(6, 0, p1) + outBlur * 8 },
            { text: pts.slice(1).join(' '), color: '#FFFFFF', alpha: p2, blur: lerp(6, 0, p2) + outBlur * 8 },
          ],
          cx,
          cy,
          54,
          cfg,
          { globalAlpha: 1 - outBlur }
        );
      } else {
        const p = easeOutCubic(invLerp(26.52, 26.82, t));
        const out = 1 - easeInOutCubic(invLerp(27.18, 27.38, t));
        this.drawMetallic(ctx, cfg.b19Hero, cx, cy, 146, cfg, {
          alpha: p * out,
          blur: lerp(8, 0, p),
          c1: '#FFFFFF',
          c2: '#6B7280',
        });
      }
    } else if (t < 28.80) {
      // 27.38-28.80s (Light): "Start today"
      const pts = cfg.b20Line.split(' ');
      const p1 = easeOutCubic(invLerp(27.42, 27.72, t));
      const p2 = easeOutCubic(invLerp(27.65, 27.95, t));
      const shrink = invLerp(28.25, 28.80, t);
      this.drawTokens(
        ctx,
        [
          { text: pts[0] || '', color: '#064E3B', alpha: p1, blur: lerp(8, 0, p1) },
          { text: pts.slice(1).join(' '), color: '#10B981', alpha: p2, blur: lerp(8, 0, p2) },
        ],
        cx,
        cy,
        62,
        cfg,
        { globalAlpha: 1 - shrink * 0.85, scale: lerp(1.0, 0.72, shrink) }
      );
    } else {
      // 28.80-30.23s: Closing brand "Gioraphics"
      const p = easeOutCubic(invLerp(28.80, 29.15, t));
      this.drawMetallic(ctx, cfg.brandName, cx, cy, 86, cfg, {
        alpha: p,
        blur: lerp(6, 0, p),
        c1: '#FFFFFF',
        c2: '#9CA3AF',
      });
    }

    ctx.restore();

    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);

    gl.uniform1f(this.uTime, t);
    gl.uniform1f(this.uLightMix, this.computeLightMix(t));
    gl.uniform3fv(this.uDarkBase, hexToRgb(cfg.darkBase || '#091015'));
    gl.uniform3fv(this.uEmerald, hexToRgb(cfg.emeraldColor || '#0E6B4E'));
    gl.uniform3fv(this.uLime, hexToRgb(cfg.limeColor || '#70A832'));

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufCanvas);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
