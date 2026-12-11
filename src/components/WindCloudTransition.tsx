import { useEffect, useRef } from 'react';

interface WindCloudTransitionProps {
  /** Scroll progress from 0 (full cloud coverage) to 1 (fully blown away) */
  progress: number;
  /** RGB color normalized 0..1, defaults to rich emerald */
  color?: [number, number, number];
  /** Optional second RGB color to mix into as progress goes 0 -> 1 */
  nextColor?: [number, number, number];
  /** Blow clouds vertically upward instead of horizontally */
  vertical?: boolean;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform float u_progress;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_color;
  uniform vec3 u_nextColor;
  uniform float u_vertical;
  uniform float u_mixMode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 uv = v_uv * aspect;

    // Wind direction: horizontal (right+up) or vertical (straight up)
    vec2 windDir = u_vertical > 0.5 ? normalize(vec2(0.12, 1.0)) : normalize(vec2(1.0, 0.25));

    // Multi-speed fluid turbulence driven by scroll progress
    float slowDrift = u_time * 0.04;
    vec2 q = vec2(
      fbm(uv * 2.2 + vec2(slowDrift, 0.0) - windDir * u_progress * 1.4),
      fbm(uv * 2.2 + vec2(5.2, 1.3) - windDir * u_progress * 2.1)
    );

    // Elongated smoky trails & directional shear
    vec2 windStretch = u_vertical > 0.5
      ? vec2(uv.x * (1.0 + u_progress * 0.3), uv.y * (1.0 - u_progress * 0.4))
      : vec2(uv.x * (1.0 - u_progress * 0.45), uv.y * (1.0 + u_progress * 0.35));
    vec2 warpedUv = windStretch * 2.6 + q * (0.45 + u_progress * 1.8) - windDir * u_progress * 2.8;
    float cloud = fbm(warpedUv);

    if (u_mixMode > 0.5) {
      // Real dark billowing smoke/clouds mixing between u_color and u_nextColor
      float smokeDensity = smoothstep(0.22, 0.85, cloud);
      vec3 mixed = mix(u_color, u_nextColor, clamp(u_progress + (cloud - 0.5) * 0.6, 0.0, 1.0));
      vec3 shaded = mixed * (0.35 + 1.15 * smokeDensity);
      gl_FragColor = vec4(shaded, 0.25 + 0.7 * smokeDensity);
    } else {
      float threshold = mix(-0.15, 1.05, u_progress);
      float edgeSoftness = 0.22 + u_progress * 0.25;
      float alpha = smoothstep(threshold, threshold + edgeSoftness, cloud);
      vec3 shadedColor = u_color * (0.75 + 0.45 * cloud);
      gl_FragColor = vec4(shadedColor, alpha * 0.65 * (1.0 - smoothstep(0.88, 1.0, u_progress)));
    }
  }
`;

export function WindCloudTransition({
  progress,
  color = [0.06, 0.42, 0.32],
  nextColor,
  vertical = false,
  className = 'pointer-events-none absolute inset-0 z-10 h-full w-full',
}: WindCloudTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);
  const colorRef = useRef(color);
  const nextColorRef = useRef(nextColor ?? color);
  const verticalRef = useRef(vertical);
  const mixModeRef = useRef(Boolean(nextColor));

  progressRef.current = progress;
  colorRef.current = color;
  nextColorRef.current = nextColor ?? color;
  verticalRef.current = vertical;
  mixModeRef.current = Boolean(nextColor);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uProgress = gl.getUniformLocation(program, 'u_progress');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uColor = gl.getUniformLocation(program, 'u_color');
    const uNextColor = gl.getUniformLocation(program, 'u_nextColor');
    const uVertical = gl.getUniformLocation(program, 'u_vertical');
    const uMixMode = gl.getUniformLocation(program, 'u_mixMode');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    const start = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uResolution, width, height);
      gl.uniform3fv(uColor, colorRef.current);
      gl.uniform3fv(uNextColor, nextColorRef.current);
      gl.uniform1f(uVertical, verticalRef.current ? 1.0 : 0.0);
      gl.uniform1f(uMixMode, mixModeRef.current ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className={className} />;
}
