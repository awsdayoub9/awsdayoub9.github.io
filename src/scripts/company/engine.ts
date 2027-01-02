/**
 * Draws the living company: boxes in paper colours, one sun with soft shadows and thin ink edges, like the building on the
 * contracting page. It draws only while the picture is on screen, and at half the rate while nothing happens in it. Without
 * WebGL 2, or where the browser would have to draw without a graphics card, it only says where things are on the prepared picture.
 */
import { clamp, createCubes, createGround, createProgram, createShadow, GROUND_VERTEX, STRIDE, sunlight, type Rgb } from '../stage/gl';
import { lookAt, multiply, normalise, orthographic, perspective, transform, type Mat4, type Vec3 } from '../stage/math';

export interface Look { ink: number[]; ambient: Rgb; sun: Rgb; line: Rgb; shade: number[]; plate: number[] }
/** One box of this frame: corner, size, colour. `kind` 0 is solid, 2 glass, 3 a light; `turn` is about its own middle. */
export type Put = (x: number, y: number, z: number, w: number, d: number, h: number, colour: Rgb, kind?: 0 | 2 | 3, more?: { a?: number; turn?: number; glow?: number }) => void;
/** Where a point of the scene is on the picture, in CSS pixels. */
export type Place = (p: Vec3) => { x: number; y: number };
export interface Options {
  centre: [number, number];
  /** Height the camera looks at, and how much around it must stay in the picture. */
  at: number;
  radius: number;
  yaw: number;
  pitch: number;
  /** No movement of its own: the visitor asked for less motion. */
  still: boolean;
  look(): Look;
  /** Puts the boxes of one frame; true while something happens that deserves every frame. */
  scene(put: Put, clock: number, dt: number): boolean;
  after(place: Place): void;
  /** The live picture cannot be drawn, now or any more. */
  lost(): void;
}

const VERTEX = `#version 300 es
in vec3 a_v; in vec3 a_n; in vec3 i_pos; in vec3 i_size; in vec4 i_col; in vec3 i_misc;
uniform mat4 u_vp; uniform mat4 u_light; uniform vec2 u_centre;
out vec2 v_w; out vec3 v_n; out vec2 v_f; flat out vec2 v_fs; flat out vec4 v_col; flat out vec3 v_misc; out vec4 v_l;
void main() {
  vec3 q = a_v * i_size; vec3 p = i_pos + q; vec3 n = a_n;
  if (i_misc.y != 0.) { vec2 m = i_pos.xy + i_size.xy * .5; float c = cos(i_misc.y), s = sin(i_misc.y); mat2 r = mat2(c, s, -s, c); p.xy = m + r * (p.xy - m); n.xy = r * n.xy; }
  if (abs(a_n.x) > .5) { v_f = q.yz; v_fs = i_size.yz; } else if (abs(a_n.y) > .5) { v_f = q.xz; v_fs = i_size.xz; } else { v_f = q.xy; v_fs = i_size.xy; }
  v_w = p.xy - u_centre; v_n = n; v_col = i_col; v_misc = i_misc;
  v_l = u_light * vec4(p + n * .07, 1.);
  gl_Position = u_vp * vec4(p, 1.);
}`;
const SHADOW_SIZE = 2048;
const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec2 v_w; in vec3 v_n; in vec2 v_f; flat in vec2 v_fs; flat in vec4 v_col; flat in vec3 v_misc; in vec4 v_l;
uniform sampler2DShadow u_shadow; uniform vec3 u_sun; uniform vec4 u_ink; uniform float u_lw; uniform vec3 u_ambient; uniform vec3 u_sunCol;
out vec4 o;
${sunlight(SHADOW_SIZE)}
void main() {
  vec2 w = max(fwidth(v_f), vec2(1e-5)); vec2 px = min(v_f, v_fs - v_f) / w; vec2 face = v_fs / w;
  float line = (1. - smoothstep(u_lw - .5, u_lw + .6, min(px.x, px.y))) * smoothstep(3., 10., min(face.x, face.y));
  vec3 n = normalize(v_n); float ndl = max(dot(n, u_sun), 0.); float s = ndl > 0. ? lit(v_l) : 0.;
  vec3 light = u_ambient * (.84 + .16 * n.z) + u_sunCol * ndl * s;
  vec3 c = v_col.rgb * light; float a = v_col.a;
  if (v_misc.x == 2.) c = v_col.rgb * (light * .55 + .45) + smoothstep(0., .5, fract((v_f.x + v_f.y * .7) * .3)) * .1;
  if (v_misc.x == 3.) { c = mix(c, v_col.rgb * (1.02 + .18 * n.z), v_misc.z); line *= 1. - v_misc.z * .8; }
  c = mix(c, u_ink.rgb, line * u_ink.a); a = max(a, line * .5 * step(.05, a));
  o = vec4(c * a, a) * (1. - smoothstep(21., 28., length(v_w))); // the road and what drives on it fade away from the company
}`;
const GROUND_FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec2 v_g; in vec4 v_l; uniform sampler2DShadow u_shadow; uniform vec3 u_line; uniform vec4 u_shade; uniform vec4 u_plate; out vec4 o;
${sunlight(SHADOW_SIZE)}
void main() {
  float r = length(v_g); float fade = 1. - smoothstep(15., 27., r);
  vec2 g = abs(fract(v_g / 2.5 - .5) - .5) / fwidth(v_g / 2.5); float l = (1. - min(min(g.x, g.y), 1.)) * .6 * fade;
  float sh = (1. - lit(v_l)) * u_shade.a * (1. - smoothstep(22., 30., r)); float plate = u_plate.a * (1. - smoothstep(14., 27., r));
  vec4 c = mix(vec4(u_plate.rgb * plate, plate), vec4(u_line, 1.), l * .8);
  o = vec4(mix(c.rgb, u_shade.rgb * max(c.a, sh), sh), max(c.a, sh));
}`;
/** Glass and faint lights throw no shadow. */
const DEPTH_FRAGMENT = `#version 300 es
precision mediump float; flat in vec3 v_misc; flat in vec4 v_col; void main() { if (v_misc.x == 2. || (v_misc.x == 3. && v_col.a < .99)) discard; }`;

const SUN = normalise([0.35, -0.75, 0.95]);
const FOV = 0.36;
const MAX_SOLID = 1200;
const MAX_CLEAR = 200;
/** How far the visitor can turn the scene: never behind it. */
const TURN = [-0.75, 1.3] as const;

function createPainter(gl: WebGL2RenderingContext, [cx, cy]: [number, number]) {
  const solid = createProgram(gl, VERTEX, FRAGMENT);
  const depth = createProgram(gl, VERTEX, DEPTH_FRAGMENT);
  const ground = createProgram(gl, GROUND_VERTEX, GROUND_FRAGMENT);
  const cubes = createCubes(gl);
  const floor = createGround(gl, ground);
  const shadow = createShadow(gl, SHADOW_SIZE);
  const light = multiply(orthographic(27, 1, 110), lookAt([cx + SUN[0] * 55, cy + SUN[1] * 55, 3 + SUN[2] * 55], [cx, cy, 3]));

  return (boxes: Float32Array, solids: number, clears: number, view: Mat4, width: number, height: number, ratio: number, look: Look) => {
    cubes.load(boxes);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.disable(gl.BLEND);

    // what the sun sees
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadow.target);
    gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(depth.p);
    gl.uniformMatrix4fv(depth.u('u_vp'), false, light);
    gl.uniformMatrix4fv(depth.u('u_light'), false, light);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 3);
    cubes.draw(0, solids);
    gl.disable(gl.POLYGON_OFFSET_FILL);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindTexture(gl.TEXTURE_2D, shadow.texture);

    gl.useProgram(ground.p);
    gl.bindVertexArray(floor);
    gl.uniformMatrix4fv(ground.u('u_vp'), false, view);
    gl.uniformMatrix4fv(ground.u('u_light'), false, light);
    gl.uniform2f(ground.u('u_centre'), cx, cy);
    gl.uniform3fv(ground.u('u_line'), look.line);
    gl.uniform4fv(ground.u('u_shade'), look.shade);
    gl.uniform4fv(ground.u('u_plate'), look.plate);
    gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.depthMask(true);

    gl.useProgram(solid.p);
    gl.bindVertexArray(cubes.vao);
    gl.uniformMatrix4fv(solid.u('u_vp'), false, view);
    gl.uniformMatrix4fv(solid.u('u_light'), false, light);
    gl.uniform2f(solid.u('u_centre'), cx, cy);
    gl.uniform3fv(solid.u('u_sun'), SUN);
    gl.uniform4fv(solid.u('u_ink'), look.ink);
    gl.uniform1f(solid.u('u_lw'), 0.4 * ratio);
    gl.uniform3fv(solid.u('u_ambient'), look.ambient);
    gl.uniform3fv(solid.u('u_sunCol'), look.sun);
    cubes.draw(0, solids);
    if (clears) { gl.depthMask(false); cubes.draw(solids, clears); gl.depthMask(true); }
  };
}

export function createEngine(canvas: HTMLCanvasElement, o: Options) {
  const box = canvas.parentElement!;
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  let paint: ReturnType<typeof createPainter> | null = null;
  try { paint = gl && createPainter(gl, o.centre); } catch { /* the driver refuses: the prepared picture stays */ }

  const boxes = new Float32Array((MAX_SOLID + MAX_CLEAR) * STRIDE);
  const clear = new Float32Array(MAX_CLEAR * STRIDE);
  let solids = 0;
  let clears = 0;
  let yaw = o.yaw;
  let goal = o.yaw;
  let pitch = o.pitch;
  let drift = 0;
  let touched = false;
  let resting = false;
  let clock = 0;
  let last = 0;
  let frame = 0;
  let seen = false;
  let busy = true;
  let skip = false;

  const put: Put = (x, y, z, w, d, h, c, kind = 0, more = {}) => {
    const a = more.a ?? 1;
    if (a < 0.02 || w <= 0 || d <= 0 || h <= 0.001) return;
    const glass = a < 0.99;
    if (glass ? clears >= MAX_CLEAR : solids >= MAX_SOLID) return;
    const into = glass ? clear : boxes;
    let i = (glass ? clears++ : solids++) * STRIDE;
    into[i++] = x; into[i++] = y; into[i++] = z; into[i++] = w; into[i++] = d; into[i++] = h;
    into[i++] = c[0]; into[i++] = c[1]; into[i++] = c[2]; into[i++] = a;
    into[i++] = kind; into[i++] = more.turn ?? 0; into[i] = more.glow ?? (kind === 3 ? 1 : 0);
  };

  function camera(width: number, height: number): Mat4 {
    const aspect = width / height;
    const distance = (o.radius / Math.sin(FOV / 2)) * Math.max(1, 1.22 / aspect);
    const a = yaw + drift;
    const at: Vec3 = [o.centre[0], o.centre[1], o.at];
    const eye: Vec3 = [at[0] + distance * Math.cos(pitch) * Math.sin(a), at[1] - distance * Math.cos(pitch) * Math.cos(a), at[2] + distance * Math.sin(pitch)];
    return multiply(perspective(FOV, aspect, 10, distance + 90), lookAt(eye, at));
  }

  function draw(dt: number) {
    const width = box.clientWidth;
    const height = box.clientHeight;
    if (!width || !height) return;
    const view = camera(width, height);
    if (paint) {
      const ratio = Math.min(2, devicePixelRatio || 1);
      const w = Math.round(width * ratio);
      const h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      solids = clears = 0;
      busy = o.scene(put, clock, dt);
      boxes.set(clear.subarray(0, clears * STRIDE), solids * STRIDE);
      paint(boxes.subarray(0, (solids + clears) * STRIDE), solids, clears, view, w, h, ratio, o.look());
    }
    o.after((p) => { const c = transform(view, p); return { x: ((c[0] / c[3]) * 0.5 + 0.5) * width, y: (0.5 - (c[1] / c[3]) * 0.5) * height }; });
  }

  function step(time: number) {
    frame = 0;
    const quiet = o.still || resting;
    const turning = Math.abs(goal - yaw) > 0.0005;
    if (!busy && !turning && !quiet && (skip = !skip)) { wake(); return; }
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    if (!quiet) { clock += dt; drift += ((touched ? 0 : Math.sin(clock * 0.22) * 0.13) - drift) * (1 - Math.exp(-dt * 2)); }
    yaw = o.still ? goal : yaw + (goal - yaw) * (1 - Math.exp(-dt * 9));
    draw(dt);
    if (paint && (busy || turning || !quiet)) wake();
  }
  const wake = () => { if (!frame && seen) frame = requestAnimationFrame(step); };

  new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; last = performance.now(); wake(); }).observe(box);
  new ResizeObserver(wake).observe(box);
  canvas.addEventListener('webglcontextlost', () => { paint = null; yaw = goal = o.yaw; pitch = o.pitch; drift = 0; o.lost(); wake(); });

  // turning it by hand; a vertical swipe still scrolls the page
  let from: { x: number; y: number; yaw: number; pitch: number } | null = null;
  const take = () => { touched = true; yaw += drift; drift = 0; };
  canvas.addEventListener('pointerdown', (e) => { take(); goal = yaw; from = { x: e.clientX, y: e.clientY, yaw, pitch }; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-held'); });
  canvas.addEventListener('pointermove', (e) => {
    if (!from) return;
    goal = clamp(from.yaw - (e.clientX - from.x) * 0.007, ...TURN);
    if (e.pointerType === 'mouse') pitch = clamp(from.pitch + (e.clientY - from.y) * 0.004, 0.22, 1.1);
    wake();
  });
  for (const kind of ['pointerup', 'pointercancel']) canvas.addEventListener(kind, () => { from = null; canvas.classList.remove('is-held'); });
  canvas.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key];
    if (by) { e.preventDefault(); take(); goal = clamp(goal + by, ...TURN); wake(); }
  });

  return {
    /** False when only the prepared picture can be shown. */
    get live() { return !!paint; },
    wake,
    /** Stops the movement that goes on by itself; what the visitor sets off still plays. */
    rest(on: boolean) { resting = on; wake(); },
  };
}
