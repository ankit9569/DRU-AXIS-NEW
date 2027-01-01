import { useEffect, useRef } from "react";

/**
 * Animated 3D ribbons of flowing lines, drawn with plain WebGL (no library).
 * Each ribbon is a twisting surface: a translucent lit sheet with fine strands on top.
 * If WebGL is unavailable the canvas stays transparent and the CSS gradient behind it shows.
 */

const STRANDS = 60;
const STRAND_STEPS = 170;
const SHEET_U = 150;
const SHEET_V = 20;
const MAX_PIXEL_RATIO = 1.75;

const vertexSource = `
precision highp float;
attribute vec3 a_point; // u along the ribbon, v across it, side of the line
uniform vec2 u_size;
uniform vec2 u_pointer;
uniform float u_time;
uniform float u_seed;
uniform float u_line;
uniform float u_wide;
varying float v_u;
varying float v_v;
varying float v_side;
varying float v_diffuse;
varying float v_spec;
varying float v_depth;
varying vec2 v_screen;

vec3 surface(float u, float v) {
  float t = u_time + u_seed * 11.0;
  float twist = u * 2.3 + sin(u * 1.6 - t * 0.32) * 0.75 + t * 0.16 + u_seed * 1.9;
  float width = 1.75 + 0.55 * sin(u * 2.2 + t * 0.24);
  float ripple = 0.1 * sin(v * 4.5 + u * 6.0 + t * 0.7);
  vec3 p = vec3(
    u * 8.5,
    sin(u * 2.0 + t * 0.3) * 1.15 + v * width * cos(twist) + ripple,
    sin(u * 1.5 + t * 0.22) * 1.8 + v * width * sin(twist)
  );
  float tilt = mix(0.16, 0.42, u_wide) + u_pointer.y * 0.04;
  p.xy = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * p.xy;
  float yaw = -0.28 + u_pointer.x * 0.07;
  p.xz = mat2(cos(yaw), sin(yaw), -sin(yaw), cos(yaw)) * p.xz;
  p += mix(vec3(0.6, -4.7, -10.5), vec3(3.0, -0.3 - u_seed * 0.9, -9.0 - u_seed * 1.8), u_wide);
  return p;
}

vec4 project(vec3 p) {
  float f = 1.75;
  float aspect = u_size.x / u_size.y;
  float scale = aspect < 1.0 ? 1.0 : 1.0 / aspect;
  return vec4(p.x * f * scale, p.y * f * scale * aspect, 0.0, -p.z);
}

void main() {
  float u = a_point.x;
  float v = a_point.y;
  vec3 p = surface(u, v);
  vec3 alongU = surface(u + 0.01, v) - p;
  vec3 alongV = surface(u, v + 0.02) - p;
  vec3 n = normalize(cross(alongU, alongV));
  if (n.z < 0.0) n = -n;

  vec3 light = normalize(vec3(-0.35, 0.8, 0.55));
  vec3 halfway = normalize(light + normalize(-p));
  v_diffuse = max(dot(n, light), 0.0);
  v_spec = pow(max(dot(n, halfway), 0.0), 26.0);
  v_depth = clamp((-p.z - 5.5) / 9.0, 0.0, 1.0);
  v_u = u;
  v_v = v;
  v_side = a_point.z;

  vec4 clip = project(p);
  vec4 ahead = project(p + alongU);
  vec2 dir = (ahead.xy / ahead.w - clip.xy / clip.w) * u_size;
  dir = dir / max(length(dir), 0.0001);
  float thickness = u_line * (1.0 + v_spec * 0.9) * 8.0 / clip.w;
  clip.xy += vec2(-dir.y, dir.x) * a_point.z * thickness / u_size * clip.w;
  v_screen = clip.xy / clip.w;
  gl_Position = clip;
}`;

const fragmentSource = `
precision highp float;
uniform float u_line;
uniform float u_wide;
varying float v_u;
varying float v_v;
varying float v_side;
varying float v_diffuse;
varying float v_spec;
varying float v_depth;
varying vec2 v_screen;

void main() {
  vec3 deep = vec3(0.02, 0.22, 0.72);
  vec3 sky = vec3(0.36, 0.74, 1.0);
  vec3 gold = vec3(1.0, 0.77, 0.08);
  vec3 tint = mix(deep, sky, smoothstep(-0.9, 0.8, v_u + v_v * 0.35));
  float goldEdge = smoothstep(0.62, 0.74, v_v);

  // Keep the ribbons quiet behind the copy, and fade their ends.
  float ends = smoothstep(1.0, 0.72, abs(v_u));
  float clear = mix(smoothstep(-0.05, -0.5, v_screen.y), smoothstep(-0.35, 0.3, v_screen.x), u_wide);
  float fade = ends * mix(0.1, 1.0, clear) * mix(1.0, 0.5, v_depth);

  vec3 color;
  float alpha;
  if (u_line > 0.0) {
    color = mix(mix(tint, vec3(1.0), 0.45), gold, goldEdge);
    color = mix(color, vec3(1.0), v_spec * 0.65);
    alpha = (0.42 + 0.5 * v_diffuse + 0.5 * v_spec + 0.45 * goldEdge) * smoothstep(1.0, 0.35, abs(v_side));
  } else {
    color = mix(tint * (0.45 + 0.8 * v_diffuse), vec3(1.0), v_spec * 0.5);
    alpha = (0.34 + 0.3 * v_diffuse) * smoothstep(1.0, 0.86, abs(v_v));
  }
  alpha = clamp(alpha * fade, 0.0, 1.0);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

function buildGrid(columns: number, rows: number, point: (column: number, row: number) => [number, number, number], joinRow: (row: number) => boolean) {
  const points: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column <= columns; column++) {
      points.push(...point(column, row));
      if (column < columns && row + 1 < rows && joinRow(row)) {
        const a = row * (columns + 1) + column;
        const b = a + columns + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  return { points: new Float32Array(points), indices: new Uint16Array(indices) };
}

function createScene(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const toU = (column: number, columns: number) => (column / columns) * 2 - 1;
  const grids = [
    buildGrid(SHEET_U, SHEET_V + 1, (c, r) => [toU(c, SHEET_U), toU(r, SHEET_V), 0], () => true),
    // Two rows of points per strand: one for each side of the line.
    buildGrid(STRAND_STEPS, STRANDS * 2, (c, r) => [toU(c, STRAND_STEPS), toU(Math.floor(r / 2), STRANDS - 1), r % 2 ? 1 : -1], (r) => r % 2 === 0),
  ];
  const [sheet, strands] = grids.map(({ points, indices }) => {
    const vertices = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    const elements = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    return { vertices, elements, count: indices.length };
  });

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = { size: uniform("u_size"), pointer: uniform("u_pointer"), time: uniform("u_time"), seed: uniform("u_seed"), line: uniform("u_line"), wide: uniform("u_wide") };
  const position = gl.getAttribLocation(program, "a_point");

  gl.useProgram(program);
  gl.enableVertexAttribArray(position);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return {
    draw(time: number, pointer: { x: number; y: number }, pixelRatio: number) {
      const { width, height } = gl.canvas;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.size, width, height);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.wide, width / height > 1.15 ? 1 : 0);
      for (const seed of [1, 0]) {
        gl.uniform1f(uniforms.seed, seed);
        for (const mesh of [sheet, strands]) {
          gl.uniform1f(uniforms.line, mesh === strands ? 1.5 * pixelRatio : 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vertices);
          gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.elements);
          gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
        }
      }
    },
    dispose() {
      for (const mesh of [sheet, strands]) {
        gl.deleteBuffer(mesh.vertices);
        gl.deleteBuffer(mesh.elements);
      }
      gl.deleteProgram(program);
    },
  };
}

export function FlowCanvas({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!canvas || !gl) return;

    let scene = createScene(gl);
    let frame = 0;
    let previous = 0;
    let time = 4;
    let onScreen = true;
    let pixelRatio = 1;
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const draw = () => scene?.draw(time, pointer, pixelRatio);
    const tick = (now: number) => {
      // Cap the step so the ribbons never jump after a slow frame.
      time += Math.min((now - previous) / 1000, 0.05);
      previous = now;
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const shouldRun = !pausedRef.current && onScreen && !document.hidden && scene !== null;
      if (shouldRun && !frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    syncRef.current = sync;

    const resize = new ResizeObserver(() => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * pixelRatio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * pixelRatio));
      draw();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      scene = null;
      sync();
    };
    const onContextRestored = () => {
      scene = createScene(gl);
      draw();
      sync();
    };

    resize.observe(canvas);
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      syncRef.current = () => {};
      scene?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="flow-canvas" aria-hidden="true" />;
}
