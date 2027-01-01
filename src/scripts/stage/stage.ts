/**
 * The building in three dimensions, drawn by hand with WebGL 2: no library, about the size of a photograph's thumbnail.
 * Flat paper colours, one sun with soft shadows and thin ink edges, so it looks like an architect's model and not like a game.
 * It draws only while something moves and the picture is on screen.
 */
import { buildCrane, buildModel, CENTRE, MAST, PARTS, ROOF, SIZE, type Box, type Part, type Tone } from './model';
import { lookAt, multiply, normalise, orthographic, perspective, transform, type Mat4, type Vec3 } from './math';

const VERTEX = `#version 300 es
in vec3 a_v; in vec3 a_n; in vec3 i_pos; in vec3 i_size; in vec4 i_col; in vec3 i_misc;
uniform mat4 u_vp; uniform mat4 u_light; uniform vec2 u_pivot;
out vec3 v_n; out vec2 v_f; flat out vec2 v_fs; flat out vec4 v_col; flat out vec3 v_misc; out vec4 v_l; out vec3 v_p;
void main() {
  vec3 p = i_pos + a_v * i_size; vec3 n = a_n;
  if (i_misc.y != 0.) { float c = cos(i_misc.y), s = sin(i_misc.y); mat2 r = mat2(c, s, -s, c); p.xy = u_pivot + r * (p.xy - u_pivot); n.xy = r * n.xy; }
  vec3 q = a_v * i_size;
  if (abs(a_n.x) > .5) { v_f = q.yz; v_fs = i_size.yz; } else if (abs(a_n.y) > .5) { v_f = q.xz; v_fs = i_size.xz; } else { v_f = q.xy; v_fs = i_size.xy; }
  v_n = n; v_col = i_col; v_misc = i_misc; v_p = p;
  v_l = u_light * vec4(p + n * .09, 1.);
  gl_Position = u_vp * vec4(p, 1.);
}`;
const SHADOW = `
float lit(vec4 l) {
  vec3 s = l.xyz / l.w * .5 + .5;
  if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return 1.;
  float t = 0.; vec2 px = vec2(1. / 1536.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) t += texture(u_shadow, vec3(s.xy + vec2(x, y) * px * 1.35, s.z - .0012));
  return t / 9.;
}`;
const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 v_n; in vec2 v_f; flat in vec2 v_fs; flat in vec4 v_col; flat in vec3 v_misc; in vec4 v_l; in vec3 v_p;
uniform sampler2DShadow u_shadow; uniform vec3 u_sun; uniform vec4 u_ink; uniform float u_lw; uniform vec3 u_ambient; uniform vec3 u_sunCol; uniform float u_night;
out vec4 o;
${SHADOW}
void main() {
  vec2 w = max(fwidth(v_f), vec2(1e-5));
  vec2 px = min(v_f, v_fs - v_f) / w; vec2 face = v_fs / w;
  float d = min(px.x, px.y);
  float line = 1. - smoothstep(u_lw - .5, u_lw + .6, d);
  if (v_misc.x == 1.) {
    float along = px.x < px.y ? v_f.y : v_f.x;
    float a = line * step(.45, fract(along / .9)) * v_col.a;
    if (a < .03) discard;
    o = vec4(v_col.rgb * a, a); return;
  }
  line *= smoothstep(2.5, 9., min(face.x, face.y));
  vec3 n = normalize(v_n);
  float ndl = max(dot(n, u_sun), 0.);
  float s = ndl > 0. ? lit(v_l) : 0.;
  vec3 light = u_ambient * (.86 + .14 * n.z) + u_sunCol * ndl * s;
  vec3 c = v_col.rgb * light;
  float a = v_col.a;
  if (v_misc.x == 2.) {
    float streak = smoothstep(.0, .5, fract((v_f.x + v_f.y * .7) * .22)) * .16;
    c = v_col.rgb * (light * .55 + .42) + streak * (1. - u_night * .6);
    c = mix(c, vec3(1., .80, .48), v_misc.z * .62); a = mix(a, .9, v_misc.z * .55);
  }
  if (v_misc.x == 3.) c = mix(c, v_col.rgb * 1.25, v_misc.z);
  c = mix(c, u_ink.rgb, line * u_ink.a);
  a = max(a, line * .55);
  o = vec4(c * a, a);
}`;
const GROUND_V = `#version 300 es
in vec2 a_q; uniform mat4 u_vp; uniform mat4 u_light; uniform vec2 u_centre; out vec2 v_g; out vec4 v_l;
void main() { v_g = a_q * 46.; vec3 p = vec3(v_g + u_centre, 0.); v_l = u_light * vec4(p + vec3(0., 0., .05), 1.); gl_Position = u_vp * vec4(p, 1.); }`;
const GROUND_F = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec2 v_g; in vec4 v_l; uniform sampler2DShadow u_shadow; uniform vec3 u_line; uniform vec4 u_shade; uniform vec4 u_plate; out vec4 o;
${SHADOW}
void main() {
  float r = length(v_g); float fade = 1. - smoothstep(20., 40., r);
  vec2 g = abs(fract(v_g / 2.5 - .5) - .5) / fwidth(v_g / 2.5); vec2 G = abs(fract(v_g / 12.5 - .5) - .5) / fwidth(v_g / 12.5);
  float fine = (1. - min(min(g.x, g.y), 1.)) * .55; float bold = 1. - min(min(G.x, G.y), 1.);
  float l = max(fine, bold) * fade;
  float sh = (1. - lit(v_l)) * u_shade.a * (1. - smoothstep(26., 42., r));
  float plate = u_plate.a * (1. - smoothstep(22., 38., r));
  vec4 c = vec4(u_plate.rgb * plate, plate);
  c = mix(c, vec4(u_line, 1.), l * .8);
  c = vec4(mix(c.rgb, u_shade.rgb * max(c.a, sh), sh), max(c.a, sh));
  o = c;
}`;
const DEPTH_F = `#version 300 es
precision mediump float; flat in vec3 v_misc; void main() { if (v_misc.x == 1. || v_misc.x == 2.) discard; }`;

type Rgb = [number, number, number];
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * t) as Rgb;

interface Palette { tones: Record<Tone, Rgb>; alarm: Rgb; ghost: Rgb; wait: Rgb; ink: [number, number, number, number]; ambient: Rgb; sun: Rgb; line: Rgb; shade: [number, number, number, number]; plate: [number, number, number, number]; night: number }
const tones = (t: Record<Tone, string>) => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, rgb(v)])) as Record<Tone, Rgb>;
const LIGHT: Palette = {
  tones: tones({ footing: '#B9B2A3', slab: '#F1EEE6', concrete: '#DAD5C9', block: '#DDBE97', duct: '#C8963C', pipe: '#2F8A84', glass: '#8FC7C4', metal: '#6E7F86', finish: '#FBF9F4', leaf: '#6FA287', trunk: '#8C7654', lamp: '#FFE2A6', paving: '#E4DFD3', crane: '#D39A2B', load: '#8C7654', accent: '#0E5C58' }),
  alarm: rgb('#C2451F'), ghost: rgb('#0E5C58'), wait: rgb('#A8761A'), ink: [...rgb('#1A1F26'), 0.62], ambient: [0.66, 0.68, 0.72], sun: [0.52, 0.48, 0.4],
  line: rgb('#CFCBC0'), shade: [...rgb('#3A3F4A'), 0.3], plate: [...rgb('#FFFFFF'), 0.55], night: 0,
};
const DARK: Palette = {
  tones: tones({ footing: '#4B535C', slab: '#8A949E', concrete: '#6B757F', block: '#9A7A56', duct: '#D9A94E', pipe: '#57B3A9', glass: '#3F7F86', metal: '#7C8B93', finish: '#A9B0B6', leaf: '#3F7360', trunk: '#6B5A42', lamp: '#FFD68C', paving: '#56606A', crane: '#D9B04E', load: '#8C7654', accent: '#79CDC3' }),
  alarm: rgb('#E4643A'), ghost: rgb('#79CDC3'), wait: rgb('#D9B76A'), ink: [...rgb('#07090B'), 0.72], ambient: [0.46, 0.5, 0.58], sun: [0.5, 0.5, 0.5],
  line: rgb('#2F3740'), shade: [...rgb('#000000'), 0.5], plate: [...rgb('#1B2026'), 0.75], night: 1,
};

const CUBE = (() => {
  const v: number[] = [];
  const face = (n: number[], a: number[], b: number[], c: number[], d: number[]) => { for (const p of [a, b, c, a, c, d]) v.push(...p, ...n); };
  face([0, 0, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]);
  face([0, 0, -1], [0, 1, 0], [1, 1, 0], [1, 0, 0], [0, 0, 0]);
  face([0, -1, 0], [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]);
  face([0, 1, 0], [1, 1, 0], [0, 1, 0], [0, 1, 1], [1, 1, 1]);
  face([-1, 0, 0], [0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]);
  face([1, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]);
  return new Float32Array(v);
})();

const SUN = normalise([-0.5, -0.72, 0.82]);
const STRIDE = 13;
const SHADOW_SIZE = 1536;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - (1 - t) ** 3;
const settle = (t: number) => (t >= 1 ? 1 : 1 - (1 - t) ** 3 * Math.cos(t * 5));

export interface StageOptions {
  /** Called after every drawn frame; `place` gives the position of a point of the building on the picture, in CSS pixels. */
  onFrame?: (place: (p: Vec3) => { x: number; y: number }) => void;
  /** Stands still: no crane movement, no camera drift (the visitor asked for less motion). */
  still?: boolean;
  crane?: boolean;
}
export interface Stage {
  set(part: Part, progress: number, jump?: boolean): void;
  alarm(part: Part, on: boolean): void;
  /** The part is waiting: only its outline is drawn. */
  hold(part: Part, on: boolean): void;
  /** Lamps on, crane away. */
  complete(on: boolean): void;
  turn(by: number): void;
  /** Where the label of a part should point. */
  anchor(part: Part): Vec3;
  redraw(): void;
}

export function createStage(canvas: HTMLCanvasElement, options: StageOptions = {}): Stage | null {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!context) return null;
  const gl = context;
  const model = buildModel();
  const crane = buildCrane();

  const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = (v: string, f: string) => {
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, v));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, f));
    ['a_v', 'a_n', 'i_pos', 'i_size', 'i_col', 'i_misc'].forEach((n, i) => v === VERTEX && gl.bindAttribLocation(p, i, n));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    const at = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n)!; } };
  };
  let solid: ReturnType<typeof program>, depth: typeof solid, ground: typeof solid;
  try { solid = program(VERTEX, FRAGMENT); depth = program(VERTEX, DEPTH_F); ground = program(GROUND_V, GROUND_F); } catch { return null; }

  // geometry: one cube, drawn once per box
  const vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, CUBE, gl.STATIC_DRAW);
  for (const [i, o] of [[0, 0], [1, 12]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, o); }
  const boxes = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, boxes);
  const pointAt = (first: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, boxes);
    let o = first * STRIDE * 4;
    for (const [i, n] of [[2, 3], [3, 3], [4, 4], [5, 3]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, STRIDE * 4, o); gl.vertexAttribDivisor(i, 1); o += n * 4; }
  };
  const floor = gl.createVertexArray()!;
  gl.bindVertexArray(floor);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
  const q = gl.getAttribLocation(ground.p, 'a_q');
  gl.enableVertexAttribArray(q);
  gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);

  const shadow = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, shadow);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadow, 0);
  gl.drawBuffers([gl.NONE]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  // state
  const n = PARTS.length;
  const now = new Float32Array(n);
  const goal = new Float32Array(n);
  const heat = new Float32Array(n);
  const hot = new Uint8Array(n);
  const held = new Uint8Array(n);
  let done = 0;
  let doneGoal = 0;
  let yaw = 0.62;
  let yawGoal = 0.62;
  let pitch = 0.36;
  let drift = 0;
  let touched = false;
  let clock = 0;
  let palette = LIGHT;
  let solids = 0;
  let ghosts = 0;
  let glass = 0;
  let visible = false;
  let frame = 0;
  let last = 0;
  let dirty = true;
  const data = new Float32Array((model.length + crane.length + 24) * STRIDE);
  const light = multiply(orthographic(33, 1, 130), lookAt([CENTRE[0] + SUN[0] * 64, CENTRE[1] + SUN[1] * 64, 6 + SUN[2] * 64], [CENTRE[0], CENTRE[1], 6]));
  const panes: { b: Box; t: number; far: number }[] = [];

  function write(at: number, x: number, y: number, z: number, w: number, d: number, h: number, c: Rgb, a: number, kind: number, turn = 0, glow = 0) {
    data.set([x, y, z, w, d, h, c[0], c[1], c[2], a, kind, turn, glow], at * STRIDE);
  }

  function fill(eye: Vec3) {
    let k = 0;
    panes.length = 0;
    for (const b of model) {
      const t = clamp((now[b.part]! - b.a) / (b.b - b.a));
      if (t <= 0 || held[b.part]) continue;
      if (b.tone === 'glass') { panes.push({ b, t, far: (b.x + b.w / 2 - eye[0]) ** 2 + (b.y + b.d / 2 - eye[1]) ** 2 + (b.z - eye[2]) ** 2 }); continue; }
      k = put(k, b, t);
    }
    // the crane leaves when the work is done
    const up = options.crane === false ? 0 : 1 - ease(done);
    if (up > 0.01) {
      const sway = options.still ? 0.35 : 0.35 + Math.sin(clock * 0.32) * 0.55;
      const lift = (1 - up) * 34;
      const tone = palette.tones;
      for (const c of crane) write(k++, c.x, c.y, c.z + (c.turns ? lift : 0), c.w, c.d, Math.max(0.01, c.turns ? c.h : c.h * up), tone[c.tone], 1, 0, c.turns ? -sway : 0);
      const reach = options.still ? 13 : 13 + Math.sin(clock * 0.21) * 4;
      const drop = options.still ? 7 : 6 + Math.sin(clock * 0.5) * 2.4;
      const z = MAST.h + lift;
      write(k++, MAST.x + reach - 0.35, MAST.y - 0.5, z - 0.25, 0.7, 1, 0.25, tone.metal, 1, 0, -sway);
      write(k++, MAST.x + reach - 0.03, MAST.y - 0.03, z - drop, 0.06, 0.06, drop, tone.metal, 1, 0, -sway);
      write(k++, MAST.x + reach - 1.2, MAST.y - 0.5, z - drop - 0.9, 2.4, 1, 0.5, tone.slab, 1, 0, -sway);
    }
    solids = k;
    // the drawing of what is not built yet: one dashed box per floor
    const level = now[1]! * SIZE.floors;
    for (let f = 0; f < SIZE.floors; f++) {
      const a = held[1] ? 0 : 1 - clamp(level - f);
      if (a > 0.02) write(k++, -0.5, -0.5, SIZE.base + f * SIZE.floor, SIZE.w + 1, SIZE.d + 1, SIZE.floor, palette.ghost, a * 0.75, 1);
    }
    if (now[0]! < 0.98) write(k++, -0.9, -0.9, 0, SIZE.w + 1.8, SIZE.d + 1.8, SIZE.base, palette.ghost, (1 - now[0]!) * 0.9, 1);
    for (const b of model) if (held[b.part]) write(k++, b.x, b.y, b.z, b.w, b.d, b.h, palette.wait, 0.8, 1);
    ghosts = k - solids;
    panes.sort((p, r) => r.far - p.far);
    for (const p of panes) k = put(k, p.b, p.t);
    glass = k - solids - ghosts;
  }
  function put(k: number, b: Box, t: number): number {
    let { x, y, z, w, d, h } = b;
    const e = ease(t);
    if (b.entry === 'up') h *= e;
    else if (b.entry === 'x') w *= e;
    else if (b.entry === 'y') { y += d * (1 - e); d *= e; }
    else if (b.entry === 'lower') z += (1 - settle(t)) * 3.2;
    else { const s = Math.max(0.01, settle(t)); x += (w * (1 - s)) / 2; y += (d * (1 - s)) / 2; w *= s; d *= s; h *= s; }
    const burn = b.tone === 'leaf' || b.tone === 'trunk' ? 0 : heat[b.part]!;
    const pulse = options.still ? 0.85 : 0.78 + 0.16 * Math.sin(clock * 3.2);
    const c = burn > 0.01 ? mix(palette.tones[b.tone], palette.alarm, burn * pulse) : palette.tones[b.tone];
    const kind = b.tone === 'glass' ? 2 : b.tone === 'lamp' ? 3 : 0;
    const a = kind === 2 ? 0.46 * clamp(t * 1.6) : 1;
    // windows come on one by one
    const wake = clamp(done * 2.2 - ((b.x * 7.3 + b.z * 3.1 + b.y * 1.7) % 1.2));
    write(k, x, y, z, w, d, h, c, a, kind, 0, kind ? wake * (palette.night ? 1 : 0.6) * (0.3 + 0.7 * ((b.x * 3.7 + b.z * 5.3 + b.y * 2.9) % 1)) : 0);
    return k + 1;
  }

  let vp: Mat4 = new Float32Array(16);
  let width = 0;
  let height = 0;
  function camera(): Vec3 {
    const aspect = width / Math.max(1, height);
    const fov = 0.42;
    // the whole crane fits at first; the camera comes closer once it has gone
    const radius = 21 - 1.8 * ease(done);
    const distance = (radius / Math.sin(fov / 2)) * Math.max(1, 1.08 / aspect) * 0.94;
    const at: Vec3 = [CENTRE[0] - 1.2 * (1 - done), CENTRE[1], 11.4 - ease(done) * 3.6];
    const a = yaw + drift;
    const eye: Vec3 = [at[0] + distance * Math.cos(pitch) * Math.sin(a), at[1] - distance * Math.cos(pitch) * Math.cos(a), at[2] + distance * Math.sin(pitch)];
    vp = multiply(perspective(fov, aspect, 10, distance + 90), lookAt(eye, at));
    return eye;
  }

  function draw() {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    fill(camera());
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, boxes);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    // what the sun sees
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(depth.p);
    gl.uniformMatrix4fv(depth.u('u_vp'), false, light);
    gl.uniformMatrix4fv(depth.u('u_light'), false, light);
    gl.uniform2f(depth.u('u_pivot'), MAST.x, MAST.y);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 3);
    pointAt(0);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, solids);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindTexture(gl.TEXTURE_2D, shadow);

    gl.useProgram(ground.p);
    gl.bindVertexArray(floor);
    gl.uniformMatrix4fv(ground.u('u_vp'), false, vp);
    gl.uniformMatrix4fv(ground.u('u_light'), false, light);
    gl.uniform2f(ground.u('u_centre'), CENTRE[0], CENTRE[1]);
    gl.uniform3fv(ground.u('u_line'), palette.line);
    gl.uniform4fv(ground.u('u_shade'), palette.shade);
    gl.uniform4fv(ground.u('u_plate'), palette.plate);
    gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.depthMask(true);

    gl.useProgram(solid.p);
    gl.bindVertexArray(vao);
    gl.uniformMatrix4fv(solid.u('u_vp'), false, vp);
    gl.uniformMatrix4fv(solid.u('u_light'), false, light);
    gl.uniform2f(solid.u('u_pivot'), MAST.x, MAST.y);
    gl.uniform3fv(solid.u('u_sun'), SUN);
    gl.uniform4fv(solid.u('u_ink'), palette.ink);
    gl.uniform1f(solid.u('u_lw'), 0.42 * ratio);
    gl.uniform3fv(solid.u('u_ambient'), palette.ambient);
    gl.uniform3fv(solid.u('u_sunCol'), palette.sun);
    gl.uniform1f(solid.u('u_night'), palette.night);
    pointAt(0);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, solids);
    gl.depthMask(false);
    if (ghosts) { gl.disable(gl.CULL_FACE); pointAt(solids); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, ghosts); gl.enable(gl.CULL_FACE); }
    if (glass) { pointAt(solids + ghosts); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, glass); }
    gl.depthMask(true);
    options.onFrame?.((p) => { const c = transform(vp, p); return { x: ((c[0] / c[3]) * 0.5 + 0.5) * width, y: (0.5 - (c[1] / c[3]) * 0.5) * height }; });
  }

  function step(time: number) {
    frame = 0;
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    clock += dt;
    let moving = false;
    for (let i = 0; i < n; i++) {
      const gap = goal[i]! - now[i]!;
      if (Math.abs(gap) > 0.0005) {
        moving = true;
        const most = dt * 0.62;
        now[i] = options.still ? goal[i]! : now[i]! + clamp(gap * (1 - Math.exp(-dt * 7)), -most * 2, most);
        if (Math.abs(goal[i]! - now[i]!) < 0.001) now[i] = goal[i]!;
      }
      const burn = hot[i]! - heat[i]!;
      if (Math.abs(burn) > 0.004) { moving = true; heat[i] = heat[i]! + burn * (options.still ? 1 : 1 - Math.exp(-dt * 4)); }
      if (heat[i]! > 0.02 && !options.still) moving = true;
    }
    if (Math.abs(doneGoal - done) > 0.001) { moving = true; done = options.still ? doneGoal : done + clamp(doneGoal - done, -dt * 0.55, dt * 0.55); }
    if (Math.abs(yawGoal - yaw) > 0.0005) { moving = true; yaw += (yawGoal - yaw) * (options.still ? 1 : 1 - Math.exp(-dt * 9)); }
    if (!options.still) {
      const want = touched ? 0 : Math.sin(clock * 0.16) * 0.16;
      drift += (want - drift) * (1 - Math.exp(-dt * 2));
      moving = true;
    }
    if (moving || dirty) { dirty = false; draw(); }
    if (visible && moving && !document.hidden) wake();
  }
  const wake = () => { if (!frame && visible) frame = requestAnimationFrame(step); };
  const redraw = () => { dirty = true; wake(); };

  const readTheme = () => {
    const [r = 255, g = 255, b = 255] = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [];
    palette = r + g + b < 380 ? DARK : LIGHT;
    redraw();
  };
  readTheme();
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readTheme);
  new ResizeObserver(redraw).observe(canvas);
  new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) { last = performance.now(); redraw(); } }).observe(canvas);
  document.addEventListener('visibilitychange', () => { last = performance.now(); redraw(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); canvas.dispatchEvent(new CustomEvent('stage-lost')); });

  // turning it by hand; a vertical swipe still scrolls the page
  let from: { x: number; y: number; yaw: number; pitch: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => { touched = true; yaw += drift; yawGoal = yaw; drift = 0; from = { x: e.clientX, y: e.clientY, yaw, pitch }; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-held'); });
  canvas.addEventListener('pointermove', (e) => {
    if (!from) return;
    yawGoal = from.yaw - (e.clientX - from.x) * 0.0085;
    if (e.pointerType === 'mouse') pitch = clamp(from.pitch + (e.clientY - from.y) * 0.004, 0.1, 1.1);
    redraw();
  });
  const release = () => { from = null; canvas.classList.remove('is-held'); };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  const turn = (by: number) => { touched = true; yaw += drift; drift = 0; yawGoal += by; redraw(); };
  canvas.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -0.26, ArrowRight: 0.26 }[e.key];
    if (by) { e.preventDefault(); turn(by); }
  });

  const anchors: Record<Part, Vec3> = {
    foundations: [SIZE.w + 0.9, 2, 0.9], frame: [SIZE.w + 0.5, SIZE.d / 2, SIZE.base + SIZE.floor * 2.9], walls: [0, SIZE.d, SIZE.base + SIZE.floor * 1.4],
    mep: [6, 8, ROOF + 1.7], facade: [5, -0.6, SIZE.base + SIZE.floor * 3.5], finishes: [7.5, -3.1, SIZE.base + 2.9],
  };
  return {
    set(part, progress, jump) { const i = PARTS.indexOf(part); goal[i] = clamp(progress); if (jump || options.still) now[i] = goal[i]!; redraw(); },
    alarm(part, on) { hot[PARTS.indexOf(part)] = on ? 1 : 0; redraw(); },
    hold(part, on) { held[PARTS.indexOf(part)] = on ? 1 : 0; redraw(); },
    complete(on) { doneGoal = on ? 1 : 0; redraw(); },
    turn, redraw,
    anchor: (part) => anchors[part],
  };
}
