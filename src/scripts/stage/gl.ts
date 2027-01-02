/**
 * What the 3D pictures of this site share: one cube drawn once per box, a sun that casts soft shadows, the ground under it
 * and a few number helpers. The pictures themselves are stage.ts (the building) and ../company (the living company).
 */
export type Rgb = [number, number, number];
export const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;
export const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * t) as Rgb;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Arrives a little too far and comes back, like something put down by hand. */
export const settle = (t: number) => (t >= 1 ? 1 : 1 - (1 - t) ** 3 * Math.cos(t * 5));

/** Numbers per box: position 3, size 3, colour 4, then kind, turn and glow. */
export const STRIDE = 13;
const ATTRIBUTES = ['a_v', 'a_n', 'i_pos', 'i_size', 'i_col', 'i_misc'];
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

/** GLSL: how much of the sun reaches a point, from nine samples of a shadow map of the given size. */
export const sunlight = (size: number) => `
float lit(vec4 l) {
  vec3 s = l.xyz / l.w * .5 + .5;
  if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return 1.;
  float t = 0.; vec2 px = vec2(1. / ${size}.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) t += texture(u_shadow, vec3(s.xy + vec2(x, y) * px * 1.35, s.z - .0012));
  return t / 9.;
}`;
export const GROUND_VERTEX = `#version 300 es
in vec2 a_q; uniform mat4 u_vp; uniform mat4 u_light; uniform vec2 u_centre; out vec2 v_g; out vec4 v_l;
void main() { v_g = a_q * 46.; vec3 p = vec3(v_g + u_centre, 0.); v_l = u_light * vec4(p + vec3(0., 0., .05), 1.); gl_Position = u_vp * vec4(p, 1.); }`;

export type Program = ReturnType<typeof createProgram>;
/** Throws when the graphics driver refuses the shaders. */
export function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const p = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  if (vertex !== GROUND_VERTEX) ATTRIBUTES.forEach((name, i) => gl.bindAttribLocation(p, i, name));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
  const at = new Map<string, WebGLUniformLocation | null>();
  return { p, u: (name: string) => { if (!at.has(name)) at.set(name, gl.getUniformLocation(p, name)); return at.get(name)!; } };
}

/** The cube and the list of boxes it is drawn for. `draw` starts at box `first`. */
export function createCubes(gl: WebGL2RenderingContext) {
  const vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, CUBE, gl.STATIC_DRAW);
  for (const [i, o] of [[0, 0], [1, 12]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, o); }
  const boxes = gl.createBuffer();
  return {
    vao,
    load(data: Float32Array) { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, boxes); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); },
    draw(first: number, count: number) {
      gl.bindBuffer(gl.ARRAY_BUFFER, boxes);
      let o = first * STRIDE * 4;
      for (const [i, n] of [[2, 3], [3, 3], [4, 4], [5, 3]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, STRIDE * 4, o); gl.vertexAttribDivisor(i, 1); o += n * 4; }
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, count);
    },
  };
}

/** The square under everything. */
export function createGround(gl: WebGL2RenderingContext, ground: Program) {
  const vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
  const q = gl.getAttribLocation(ground.p, 'a_q');
  gl.enableVertexAttribArray(q);
  gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
  return vao;
}

/** The picture the sun sees: what is behind something else in it lies in the shade. */
export function createShadow(gl: WebGL2RenderingContext, size: number) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, texture, 0);
  gl.drawBuffers([gl.NONE]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { texture, target };
}
