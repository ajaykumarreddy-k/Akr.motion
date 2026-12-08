import { drawWorkspaceIcon, drawGeminiSparkle, drawSelectionBox, drawCursorTag } from './icons.js';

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

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const invLerp = (a, b, v) => clamp01((v - a) / Math.max(1e-5, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(clamp01(t) - 1, 3) + c1 * Math.pow(clamp01(t) - 1, 2);
};

// Orbiting icon layout for Phase 1
const ORBIT_ICONS = [
  { kind: 'docs', angle: -2.45, r0: 95, r1: 580, size: 76, rot: -0.08 },
  { kind: 'vids', angle: -1.85, r0: 110, r1: 490, size: 70, rot: 0.06 },
  { kind: 'meet', angle: -1.35, r0: 120, r1: 420, size: 72, rot: -0.04 },
  { kind: 'calendar', angle: -0.78, r0: 115, r1: 440, size: 76, rot: 0.05 },
  { kind: 'chat', angle: -0.25, r0: 130, r1: 540, size: 72, rot: -0.05 },
  { kind: 'drive', angle: 2.75, r0: 120, r1: 520, size: 84, rot: 0.04 },
  { kind: 'sheets', angle: 2.15, r0: 115, r1: 440, size: 78, rot: -0.06 },
  { kind: 'gemini', angle: 1.55, r0: 110, r1: 355, size: 88, rot: 0.0 },
  { kind: 'gmail', angle: 0.92, r0: 115, r1: 420, size: 76, rot: 0.05 },
  { kind: 'notebook', angle: 0.35, r0: 105, r1: 460, size: 80, rot: 0.0 },
  { kind: 'slides', angle: -0.52, r0: 105, r1: 590, size: 70, rot: 0.07 },
];

export class GoogleBoardRenderer {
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
    this.bufCanvas.width = LOGICAL_W * 2;
    this.bufCanvas.height = LOGICAL_H * 2;
    this.ctx = this.bufCanvas.getContext('2d');

    // Offscreen canvas for iridescent Google AI text fill
    this.inkCanvas = document.createElement('canvas');
    this.inkCanvas.width = 960;
    this.inkCanvas.height = 280;
    this.inkCtx = this.inkCanvas.getContext('2d');
  }

  font(weight, size, cfg) {
    const fn = cfg.fontFamily || 'GoogleBoardFont';
    return `${weight} ${size}px '${fn}', 'Google Sans', 'GoogleBoardFont', sans-serif`;
  }

  drawPhase1(ctx, t, cfg) {
    ctx.fillStyle = cfg.lightBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Icons burst outward smoothly from 0.15s
    const iconVis = easeOutCubic(invLerp(0.15, 0.75, t));
    const spread = easeOutCubic(invLerp(0.20, 2.55, t));
    if (iconVis > 0.01) {
      for (let i = 0; i < ORBIT_ICONS.length; i++) {
        const ic = ORBIT_ICONS[i];
        const stagger = easeOutCubic(invLerp(0.15 + i * 0.025, 0.85 + i * 0.025, t));
        const r = lerp(ic.r0 * 0.7, ic.r1 * 1.05, spread);
        const x = LOGICAL_W * 0.5 + Math.cos(ic.angle) * r * 1.25;
        const y = LOGICAL_H * 0.5 + Math.sin(ic.angle) * r * 0.85;
        ctx.save();
        ctx.globalAlpha = iconVis * stagger;
        drawWorkspaceIcon(ctx, ic.kind, x, y, ic.size * 1.42 * lerp(0.35, 1.05, stagger), ic.rot * (1 - spread * 0.4));
        ctx.restore();
      }
    }

    // Center headline morph: "Google Workspace" -> "just got more helpful"
    const p1In = easeOutCubic(invLerp(0.45, 0.85, t));
    const swapOut = easeInOutCubic(invLerp(1.42, 1.68, t));
    const swapIn = easeOutCubic(invLerp(1.55, 1.95, t));
    ctx.save();
    ctx.fillStyle = cfg.darkText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = this.font(500, 82, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';

    if (swapOut < 1) {
      ctx.globalAlpha = p1In * (1 - swapOut);
      const s = lerp(0.86, 1.0, p1In);
      ctx.save();
      ctx.translate(LOGICAL_W * 0.5, LOGICAL_H * 0.5 - swapOut * 28);
      ctx.scale(s, s);
      ctx.fillText(cfg.introLine1, 0, 0);
      ctx.restore();
    }
    if (swapIn > 0) {
      ctx.globalAlpha = swapIn;
      const s = lerp(0.92, 1.0, swapIn);
      ctx.save();
      ctx.translate(LOGICAL_W * 0.5, LOGICAL_H * 0.5 + (1 - swapIn) * 28);
      ctx.scale(s, s);
      ctx.fillText(cfg.introLine2, 0, 0);
      ctx.restore();
    }
    ctx.restore();

    // Smooth dark wipe/fade into Phase 2 (2.52s - 2.68s)
    const toDark = easeInOutCubic(invLerp(2.52, 2.68, t));
    if (toDark > 0) {
      ctx.save();
      ctx.globalAlpha = toDark;
      ctx.fillStyle = cfg.darkBg;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.restore();
    }
  }

  drawPhase2(ctx, t, cfg) {
    // At 5.80s-6.08s, dark card shrinks into center over white background
    const shrinkOut = easeInOutCubic(invLerp(5.82, 6.08, t));
    if (shrinkOut > 0) {
      ctx.fillStyle = cfg.lightBg;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.save();
      const s = lerp(1, 0.14, shrinkOut);
      ctx.translate(LOGICAL_W * 0.5, LOGICAL_H * 0.5);
      ctx.scale(s, s);
      ctx.translate(-LOGICAL_W * 0.5, -LOGICAL_H * 0.5);
    }
    ctx.fillStyle = cfg.darkBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    const w1 = easeOutCubic(invLerp(2.68, 2.95, t));
    const w2 = easeOutCubic(invLerp(3.08, 3.38, t));
    const w3 = easeOutCubic(invLerp(3.38, 3.68, t));
    const shiftOut = easeInOutCubic(invLerp(4.05, 4.50, t));
    const aiIn = easeOutCubic(invLerp(4.42, 4.88, t));

    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.font = this.font(700, 128, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';

    // Part A: "with the best" sliding left as "of Google AI" arrives
    const leftOffset = -shiftOut * 980;
    if (leftOffset > -950) {
      ctx.save();
      ctx.translate(LOGICAL_W * 0.5 + leftOffset, LOGICAL_H * 0.5);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';

      const str =
        t < 3.08 ? cfg.darkWord1 :
        t < 3.38 ? `${cfg.darkWord1} ${cfg.darkWord2}` :
        `${cfg.darkWord1} ${cfg.darkWord2} ${cfg.darkWord3}`;
      ctx.globalAlpha = w1;
      const pop = t < 3.08 ? lerp(0.85, 1, w1) : t < 3.38 ? lerp(0.95, 1, w2) : lerp(0.95, 1, w3);
      ctx.scale(pop, pop);
      ctx.fillText(str, 0, 0);
      ctx.restore();
    }

    // Part B: "of Google AI" with live iridescent fluid fill inside "Google AI"
    if (aiIn > 0.01) {
      const ofText = `${cfg.darkWord4} `;
      const aiText = cfg.darkWord5;
      const ofW = ctx.measureText(ofText).width;
      const aiW = ctx.measureText(aiText).width;
      const totalW = ofW + aiW;
      const startX = LOGICAL_W * 0.5 - totalW * 0.5 + (1 - aiIn) * 260;

      ctx.globalAlpha = aiIn;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(ofText, startX, LOGICAL_H * 0.5);

      // Render iridescent liquid ink into inkCanvas
      const ic = this.inkCtx;
      const iw = this.inkCanvas.width;
      const ih = this.inkCanvas.height;
      ic.clearRect(0, 0, iw, ih);
      ic.save();
      ic.font = this.font(700, 128, cfg);
      if ('letterSpacing' in ic) ic.letterSpacing = '-0.03em';
      ic.textAlign = 'left';
      ic.textBaseline = 'middle';
      ic.fillStyle = '#FFFFFF';
      ic.fillText(aiText, 12, ih * 0.5);
      ic.globalCompositeOperation = 'source-in';

      const phase = (t - 4.4) * 1.5;
      const bgGrad = ic.createLinearGradient(0, 0, iw, ih);
      bgGrad.addColorStop(0, '#669DF6');
      bgGrad.addColorStop(0.42 + 0.14 * Math.sin(phase), '#C58AF9');
      bgGrad.addColorStop(0.75 + 0.12 * Math.cos(phase * 1.3), '#F28B82');
      bgGrad.addColorStop(1, '#8AB4F8');
      ic.fillStyle = bgGrad;
      ic.fillRect(0, 0, iw, ih);

      // Swirling fluid highlights inside text using source-atop
      ic.globalCompositeOperation = 'source-atop';
      for (let k = 0; k < 3; k++) {
        const cx = iw * (0.3 + 0.25 * Math.sin(phase + k * 2.1));
        const cy = ih * (0.5 + 0.28 * Math.cos(phase * 1.2 + k * 1.7));
        const rg = ic.createRadialGradient(cx, cy, 12, cx, cy, 240);
        rg.addColorStop(0, k === 1 ? 'rgba(255,140,180,0.85)' : 'rgba(130,190,255,0.8)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ic.fillStyle = rg;
        ic.fillRect(0, 0, iw, ih);
      }
      ic.restore();

      ctx.drawImage(this.inkCanvas, startX + ofW - 12, LOGICAL_H * 0.5 - ih * 0.5);
    }

    ctx.restore();
    if (shrinkOut > 0) ctx.restore();
  }

  drawPhase3(ctx, t, cfg) {
    ctx.fillStyle = cfg.lightBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Malik types "Workspace" from 6.00 to 6.80
    const typeP = invLerp(6.02, 6.75, t);
    const fullTop = cfg.collabTop;
    const typedCount = Math.max(2, Math.round(typeP * fullTop.length));
    const shownTop = t < 6.80 ? fullTop.slice(0, typedCount) : fullTop;

    // Top word moves slightly left when selection box appears, then centers cleanly
    const box1P = invLerp(6.95, 7.25, t);
    const boxFade = 1 - easeInOutCubic(invLerp(8.55, 8.95, t));
    const marchP = easeOutCubic(invLerp(7.85, 8.35, t));

    ctx.save();
    ctx.font = this.font(700, 148, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';
    ctx.textBaseline = 'middle';

    // Draw top line: "Workspace"
    const topY = LOGICAL_H * 0.38;
    const topW = ctx.measureText(shownTop).width;
    ctx.fillStyle = cfg.darkText;
    ctx.textAlign = 'center';
    ctx.fillText(shownTop, LOGICAL_W * 0.5, topY);

    // Malik red caret while typing & before box fade
    if (t < 7.05) {
      drawCursorTag(ctx, LOGICAL_W * 0.5 + topW * 0.5 + 8, topY, cfg.cursor1, '#EA4335', {
        isTextCaret: true,
        caretH: 132,
      });
    } else if (boxFade > 0.02) {
      drawSelectionBox(ctx, LOGICAL_W * 0.5, topY, topW + 32, 152, 0);
      ctx.save();
      ctx.globalAlpha = boxFade;
      drawCursorTag(ctx, LOGICAL_W * 0.5 + topW * 0.5 + 22, topY - 58, cfg.cursor1, '#EA4335', {
        isTextCaret: false,
      });
      ctx.restore();
    }

    // Bottom line: "Drops" zooms in huge from bottom (scale 1.45 -> 1.0) -> "March Drops"
    const dropsIn = easeOutCubic(invLerp(6.25, 6.75, t));
    if (dropsIn > 0.01) {
      const botY = LOGICAL_H * 0.62;
      const tilt = lerp(-0.14, 0, easeInOutCubic(invLerp(7.15, 7.65, t)));
      const dropScale = lerp(1.42, 1.0, dropsIn);
      const marchStr = `${cfg.collabMid} `;
      const dropsStr = cfg.collabBot;
      const fullBot = marchP > 0.02 ? `${marchStr}${dropsStr}` : dropsStr;
      const fullBotW = ctx.measureText(fullBot).width;
      const dropsW = ctx.measureText(dropsStr).width;

      ctx.save();
      ctx.translate(LOGICAL_W * 0.5, botY + (1 - dropsIn) * 85);
      ctx.scale(dropScale, dropScale);
      ctx.rotate(tilt);
      ctx.fillStyle = cfg.darkText;
      ctx.textAlign = 'center';
      if (marchP > 0.02) {
        const curMarchLen = Math.max(1, Math.round(marchP * marchStr.length));
        const shownBot = marchStr.slice(0, curMarchLen) + dropsStr;
        ctx.fillText(shownBot, 0, 0);
      } else {
        ctx.fillText(dropsStr, 0, 0);
      }

      if (boxFade > 0.02) {
        const bx = marchP > 0.02 ? (fullBotW - dropsW) * 0.5 : 0;
        const bw = dropsW + 34;
        ctx.save();
        ctx.globalAlpha = boxFade;
        drawSelectionBox(ctx, bx, 0, bw, 152, 0);
        // Amanda (green) & Shirley (yellow) cursors
        drawCursorTag(ctx, bx - 26, -82, cfg.cursor2, '#34A853');
        drawCursorTag(ctx, bx + bw * 0.35, 58, cfg.cursor3, '#FBBC04');
        ctx.restore();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  drawPhase4(ctx, t, cfg) {
    ctx.fillStyle = cfg.lightBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    const alignP = easeInOutCubic(invLerp(9.45, 10.05, t));
    const aiAlpha = easeOutCubic(invLerp(10.00, 10.25, t));
    const morphP = easeInOutCubic(invLerp(10.40, 10.80, t));

    ctx.save();
    ctx.font = this.font(500, 98, cfg);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = cfg.darkText;

    // "Fresh" from top-left to center-left, "features" from bottom-right to center-right
    const freshX = lerp(240, 355, alignP);
    const freshY = lerp(195, LOGICAL_H * 0.5, alignP);
    const featX = lerp(1030, 910, alignP);
    const featY = lerp(525, LOGICAL_H * 0.5, alignP);

    ctx.textAlign = 'center';
    ctx.fillText(cfg.freshLeft, freshX, freshY);
    ctx.fillText(cfg.freshRight, featX, featY);

    // "AI" -> Gemini sparkle in the middle
    const midX = LOGICAL_W * 0.5 - 32;
    const midY = LOGICAL_H * 0.5;
    if (aiAlpha > 0.01 && morphP < 1) {
      ctx.save();
      ctx.globalAlpha = aiAlpha * (1 - morphP);
      const g = ctx.createLinearGradient(midX - 50, midY - 40, midX + 50, midY + 40);
      g.addColorStop(0, '#4285F4');
      g.addColorStop(1, '#A142F4');
      ctx.fillStyle = g;
      ctx.fillText(cfg.freshMid, midX, midY);
      ctx.restore();
    }
    if (morphP > 0.01) {
      ctx.save();
      ctx.globalAlpha = morphP;
      const r = lerp(24, 62, easeOutBack(morphP));
      drawGeminiSparkle(ctx, midX, midY, r, (1 - morphP) * 0.8);
      ctx.restore();
    }

    ctx.restore();

    // Expanding 4-point Gemini Sparkle Iris Portal (11.20s - 11.45s) transitioning into Phase 5
    const portalP = easeInOutCubic(invLerp(11.18, 11.45, t));
    if (portalP > 0) {
      const pr = lerp(62, 1650, portalP);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(midX, midY - pr);
      ctx.quadraticCurveTo(midX + pr * 0.14, midY - pr * 0.14, midX + pr, midY);
      ctx.quadraticCurveTo(midX + pr * 0.14, midY + pr * 0.14, midX, midY + pr);
      ctx.quadraticCurveTo(midX - pr * 0.14, midY + pr * 0.14, midX - pr, midY);
      ctx.quadraticCurveTo(midX - pr * 0.14, midY - pr * 0.14, midX, midY - pr);
      ctx.closePath();
      ctx.clip();
      this.drawPhase5(ctx, t, cfg);
      ctx.restore();
    }
  }

  drawPhase5(ctx, t, cfg) {
    // Soft cool-tinted collaborative workspace board pan & zoom
    const bgGrad = ctx.createRadialGradient(LOGICAL_W * 0.5, LOGICAL_H * 0.5, 100, LOGICAL_W * 0.5, LOGICAL_H * 0.5, 760);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, '#EDF2FF');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    const p = easeInOutCubic(invLerp(11.45, 13.05, t));
    const zoom = lerp(0.95, 1.48, p);
    const panX = lerp(-60, 140, p);
    const panY = lerp(25, -45, p);

    ctx.save();
    ctx.translate(LOGICAL_W * 0.5 + panX, LOGICAL_H * 0.5 + panY);
    ctx.scale(zoom, zoom);

    const cards = [
      { x: -120, y: -150, w: 300, h: 52, text: "Let's soften the tone a little", bg: '#E8F0FE', fg: '#1967D2' },
      { x: 185, y: -95, w: 220, h: 46, text: 'Create a document', bg: '#E6F4EA', fg: '#137333' },
      { x: 60, y: 15, w: 320, h: 86, text: 'Hello, Tina.\nHow can I help you today?', bg: '#FFFFFF', fg: '#202124', border: '#D2E3FC' },
      { x: -240, y: 95, w: 210, h: 48, text: 'Take notes for me', bg: '#F1F3F4', fg: '#3C4043' },
      { x: 245, y: 130, w: 230, h: 48, text: 'Summarize what was discussed', bg: '#FEF7E0', fg: '#B06000' },
    ];

    for (const c of cards) {
      ctx.save();
      ctx.shadowColor = 'rgba(26, 115, 232, 0.12)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = c.bg;
      ctx.beginPath();
      ctx.roundRect(c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 14);
      ctx.fill();
      if (c.border) {
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = c.fg;
      ctx.font = this.font(500, 15, cfg);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lines = c.text.split('\n');
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, c.x, c.y + (idx - (lines.length - 1) / 2) * 20);
      });
      ctx.restore();
    }

    drawCursorTag(ctx, -290 + p * 85, -40 + p * 18, 'Madison Wells', '#E8710A');
    drawCursorTag(ctx, 210 - p * 40, -10 - p * 25, 'Tina', '#1A73E8');
    ctx.restore();
  }

  drawPhase6(ctx, t, cfg) {
    ctx.fillStyle = cfg.lightBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    if (t < 14.32) {
      const p = easeOutCubic(invLerp(13.05, 13.45, t));
      const out = 1 - easeInOutCubic(invLerp(14.08, 14.32, t));
      ctx.save();
      ctx.globalAlpha = p * out;
      ctx.fillStyle = cfg.darkText;
      ctx.font = this.font(500, 74, cfg);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.025em';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.bestWorkLine, LOGICAL_W * 0.5, LOGICAL_H * 0.5);
      ctx.restore();
    } else if (t < 15.08) {
      const row1 = ['sheets', 'drive', 'gemini', 'notebook'];
      row1.forEach((k, i) => {
        const p = easeOutBack(invLerp(14.32 + i * 0.05, 14.58 + i * 0.05, t));
        const x = LOGICAL_W * 0.5 + (i - 1.5) * 190;
        drawWorkspaceIcon(ctx, k, x, LOGICAL_H * 0.5 - (1 - p) * 24, 128 * p, 0);
      });
    } else {
      const row2 = ['docs', 'chat', 'calendar', 'vids'];
      row2.forEach((k, i) => {
        const p = easeOutBack(invLerp(15.08 + i * 0.05, 15.34 + i * 0.05, t));
        const x = LOGICAL_W * 0.5 + (i - 1.5) * 190;
        drawWorkspaceIcon(ctx, k, x, LOGICAL_H * 0.5 - (1 - p) * 24, 128 * p, 0);
      });
    }
  }

  drawPhase7(ctx, t, cfg) {
    ctx.fillStyle = cfg.lightBg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.03em';

    if (t < 17.08) {
      const p = easeOutCubic(invLerp(15.80, 16.12, t));
      ctx.globalAlpha = p;
      ctx.fillStyle = cfg.darkText;
      ctx.font = this.font(600, 118, cfg);
      ctx.fillText(cfg.alwaysLine1, LOGICAL_W * 0.5, LOGICAL_H * 0.5 - 64);
      ctx.fillText(cfg.alwaysLine2, LOGICAL_W * 0.5, LOGICAL_H * 0.5 + 64);
    } else if (t < 17.85) {
      const p = easeOutCubic(invLerp(17.08, 17.32, t));
      ctx.globalAlpha = p;
      ctx.fillStyle = cfg.darkText;
      ctx.font = this.font(600, 108, cfg);
      ctx.fillText(cfg.bestWorkStacked1, LOGICAL_W * 0.5, LOGICAL_H * 0.5 - 60);
      ctx.fillText(cfg.bestWorkStacked2, LOGICAL_W * 0.5, LOGICAL_H * 0.5 + 60);
    } else if (t < 18.55) {
      const p = easeOutCubic(invLerp(17.85, 18.12, t));
      ctx.globalAlpha = p;
      ctx.font = this.font(500, 80, cfg);
      const letters = [
        { ch: 'G', col: '#4285F4' },
        { ch: 'o', col: '#EA4335' },
        { ch: 'o', col: '#FBBC04' },
        { ch: 'g', col: '#4285F4' },
        { ch: 'l', col: '#34A853' },
        { ch: 'e', col: '#EA4335' },
        { ch: ' Workspace', col: '#5F6368' },
      ];
      const totalW = letters.reduce((acc, l) => acc + ctx.measureText(l.ch).width, 0);
      let x = LOGICAL_W * 0.5 - totalW * 0.5;
      ctx.textAlign = 'left';
      for (const l of letters) {
        ctx.fillStyle = l.col;
        ctx.fillText(l.ch, x, LOGICAL_H * 0.5);
        x += ctx.measureText(l.ch).width;
      }
    } else {
      const p = easeOutCubic(invLerp(18.55, 18.95, t));
      ctx.globalAlpha = p;
      ctx.fillStyle = '#5F6368';
      ctx.font = this.font(400, 26, cfg);
      ctx.fillText(cfg.learnMoreText, LOGICAL_W * 0.5, LOGICAL_H * 0.5);
    }

    ctx.restore();
  }

  renderAtTime(t, cfg) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(2, 0, 0, 2, 0, 0);

    if (t < 2.68) this.drawPhase1(ctx, t, cfg);
    else if (t < 6.08) this.drawPhase2(ctx, t, cfg);
    else if (t < 9.45) this.drawPhase3(ctx, t, cfg);
    else if (t < 11.45) this.drawPhase4(ctx, t, cfg);
    else if (t < 13.05) this.drawPhase5(ctx, t, cfg);
    else if (t < 15.80) this.drawPhase6(ctx, t, cfg);
    else this.drawPhase7(ctx, t, cfg);

    ctx.restore();

    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufCanvas);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
