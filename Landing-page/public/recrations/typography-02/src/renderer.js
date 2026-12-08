// WebGL2 Procedural Background & Fluid/Architectural Shader Renderer
const VS = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FS = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform int u_mode; // 0=solid, 1=fluidRedBlue, 2=fluidDarkGold, 3=fluidBluePurple, 4=fluidOrange, 5=archDark, 6=archBW
uniform vec3 u_solid;
uniform float u_time;

float wave(vec2 p, float t) {
  for (int i = 1; i < 4; i++) {
    float fi = float(i);
    p.x += 0.35 / fi * sin(fi * 3.0 * p.y + t * 0.9 + fi);
    p.y += 0.35 / fi * cos(fi * 3.0 * p.x + t * 0.7 + fi);
  }
  return sin(p.x + p.y) * 0.5 + 0.5;
}

void main() {
  if (u_mode == 0) {
    outColor = vec4(u_solid, 1.0);
    return;
  }
  vec2 p = v_uv * 2.2 - 1.1;
  float w = wave(p, u_time);
  float w2 = wave(p * 1.4 + 0.5, u_time * 1.2);
  if (u_mode == 1) {
    vec3 c1 = vec3(0.05, 0.08, 0.22);
    vec3 c2 = vec3(0.88, 0.08, 0.28);
    vec3 c3 = vec3(0.95, 0.97, 1.0);
    vec3 col = mix(c1, c2, smoothstep(0.15, 0.75, w));
    col = mix(col, c3, smoothstep(0.72, 0.95, w2) * 0.75);
    outColor = vec4(col, 1.0);
  } else if (u_mode == 2) {
    vec3 c1 = vec3(0.04, 0.03, 0.08);
    vec3 c2 = vec3(0.28, 0.10, 0.38);
    vec3 c3 = vec3(0.92, 0.28, 0.12);
    vec3 col = mix(c1, c2, smoothstep(0.25, 0.8, w));
    col = mix(col, c3, smoothstep(0.75, 0.96, w2) * 0.7);
    outColor = vec4(col, 1.0);
  } else if (u_mode == 3) {
    vec3 c1 = vec3(0.16, 0.24, 0.78);
    vec3 c2 = vec3(0.45, 0.32, 0.92);
    vec3 c3 = vec3(0.72, 0.82, 1.0);
    vec3 col = mix(c1, c2, w);
    col = mix(col, c3, smoothstep(0.55, 0.95, w2) * 0.65);
    outColor = vec4(col, 1.0);
  } else if (u_mode == 4) {
    vec3 c1 = vec3(0.18, 0.05, 0.30);
    vec3 c2 = vec3(0.90, 0.26, 0.10);
    vec3 c3 = vec3(0.98, 0.62, 0.16);
    vec3 col = mix(c1, c2, smoothstep(0.15, 0.7, w));
    col = mix(col, c3, smoothstep(0.55, 0.92, w2) * 0.85);
    outColor = vec4(col, 1.0);
  } else if (u_mode == 5) {
    // Dark architectural perspective grid
    vec2 g = abs(fract(vec2(v_uv.x * 12.0, v_uv.y * 8.0 + v_uv.x * 2.0)) - 0.5);
    float line = smoothstep(0.03, 0.07, min(g.x, g.y));
    vec3 col = mix(vec3(0.04), vec3(0.18), line) * (0.6 + 0.4 * v_uv.y);
    outColor = vec4(col, 1.0);
  } else {
    // High-contrast monochrome architectural lines
    vec2 g = abs(fract(vec2(v_uv.x * 7.0 + v_uv.y * 3.0, v_uv.y * 6.0 - v_uv.x * 2.0)) - 0.5);
    float line = smoothstep(0.04, 0.09, min(g.x, g.y));
    vec3 col = mix(vec3(0.22), vec3(0.86), line);
    outColor = vec4(col, 1.0);
  }
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

export class StompGLRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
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

    this.uMode = gl.getUniformLocation(prog, 'u_mode');
    this.uSolid = gl.getUniformLocation(prog, 'u_solid');
    this.uTime = gl.getUniformLocation(prog, 'u_time');
  }

  render({ mode = 0, solid = [0.91, 0.91, 0.91], time = 0 }) {
    const { gl, canvas } = this;
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (mode < 0) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    gl.useProgram(this.prog);
    gl.bindVertexArray(this.vao);
    gl.uniform1i(this.uMode, mode);
    gl.uniform3fv(this.uSolid, solid);
    gl.uniform1f(this.uTime, time);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
