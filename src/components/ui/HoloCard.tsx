'use client';

import React, { useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import './HoloCard.css';

export type HoloPreset = 'bursts' | 'stars' | 'shards' | 'cosmos' | 'rainbow' | 'swirl' | 'glitter' | 'gold';

export interface HoloCardProps {
  children?: ReactNode;
  image?: string;
  backImage?: string;
  alt?: string;
  preset?: HoloPreset;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  foilColor?: string;
  width?: number | string;
  height?: number | string;
  radius?: number;
  tiltMax?: number;
  hoverScale?: number;
  idle?: boolean;
  shadow?: boolean;
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

interface Settings {
  preset: number;
  intensity: number;
  scale: number;
  edgeSparkle: number;
  frame: number;
  glare: number;
  foil: number[];
  radius: number;
  tiltMax: number;
  hoverScale: number;
  idle: boolean;
}

const PRESETS: HoloPreset[] = ['bursts', 'stars', 'shards', 'cosmos', 'rainbow', 'swirl', 'glitter', 'gold'];
const PERSPECTIVE = 1100;

const VERTEX = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D uArt;
uniform vec2 uSize;
uniform float uAspect;
uniform vec2 uTilt;
uniform vec2 uLight;
uniform float uDistance;
uniform int uPreset;
uniform float uIntensity;
uniform float uScale;
uniform float uEdge;
uniform float uFrame;
uniform float uRadius;
uniform float uGlare;
uniform vec3 uFoil;
uniform float uReady;

out vec4 outColor;

const float TAU = 6.28318530718;

struct Foil {
  float mask;
  float angle;
  float jitter;
  vec2 facet;
};

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + 17.31));
}

vec3 hue(float t) {
  t = abs(fract(t * 0.5) * 2.0 - 1.0);
  vec3 c = mix(vec3(0.1, 0.25, 1.0), vec3(0.0, 0.85, 1.0), smoothstep(0.0, 0.25, t));
  c = mix(c, vec3(0.25, 1.0, 0.2), smoothstep(0.25, 0.45, t));
  c = mix(c, vec3(1.0, 0.92, 0.05), smoothstep(0.45, 0.65, t));
  c = mix(c, vec3(1.0, 0.28, 0.1), smoothstep(0.65, 0.85, t));
  return mix(c, vec3(0.85, 0.1, 0.9), smoothstep(0.85, 1.0, t));
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

vec2 voronoi(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float md = 8.0;
  vec2 mv = vec2(0.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash2(i + g);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md = d;
        mv = r;
      }
    }
  }
  return vec2(sqrt(md), hash(i + mv));
}

Foil presetBursts(vec2 uv, vec2 light) {
  vec2 p = uv * 32.0;
  vec2 i = floor(p);
  vec2 f = fract(p) - 0.5;
  vec2 h = hash2(i);
  float rotAngle = h.x * TAU;
  vec2 pRot = rot(rotAngle) * f;
  float spokes = abs(sin(atan(pRot.y, pRot.x) * 6.0 + h.y * 3.0));
  float r = length(f);
  float burst = smoothstep(0.48, 0.05, r) * spokes;
  float angle = dot(uv - light, vec2(1.0, 0.7)) * 4.0 + h.x * 2.0;
  return Foil(burst, angle, h.y, f);
}

Foil presetStars(vec2 uv, vec2 light) {
  vec2 p = uv * 24.0;
  vec2 i = floor(p);
  vec2 f = fract(p) - 0.5;
  vec2 h = hash2(i);
  vec2 pRot = rot(h.x * TAU) * f;
  float arm = min(abs(pRot.x), abs(pRot.y));
  float star = smoothstep(0.08, 0.0, arm) * smoothstep(0.5, 0.0, length(f));
  star += smoothstep(0.12, 0.0, length(f)) * 0.6;
  float angle = length(uv - light) * 8.0 + h.y * TAU;
  return Foil(star, angle, h.x, f);
}

Foil presetShards(vec2 uv, vec2 light) {
  vec2 v = voronoi(uv * 18.0);
  float cell = v.x;
  float id = v.y;
  float shard = smoothstep(0.0, 0.08, cell) * smoothstep(0.6, 0.1, cell);
  float angle = id * TAU + dot(uv - light, vec2(2.0, 3.0));
  return Foil(shard, angle, id, vec2(cell));
}

Foil presetCosmos(vec2 uv, vec2 light) {
  vec2 p = uv * 8.0;
  float a = atan(p.y - 4.0, p.x - 4.0);
  float r = length(p - 4.0);
  float swirl = sin(a * 3.0 + r * 2.0 - length(light) * 4.0);
  float stars = hash(floor(uv * 64.0));
  stars = step(0.92, stars) * (stars - 0.92) / 0.08;
  float mask = clamp(swirl * 0.5 + 0.5 + stars * 1.5, 0.0, 2.0);
  return Foil(mask, r * 3.0 + a, stars, uv);
}

Foil presetRainbow(vec2 uv, vec2 light) {
  float band = dot(uv - light, vec2(1.0, 1.2)) * 6.0;
  float mask = 0.5 + 0.5 * sin(band * 3.0);
  return Foil(mask, band, 0.0, uv);
}

Foil presetSwirl(vec2 uv, vec2 light) {
  vec2 d = uv - light;
  float r = length(d);
  float a = atan(d.y, d.x);
  float spiral = sin(a * 5.0 - r * 14.0);
  float mask = smoothstep(-0.2, 0.8, spiral);
  return Foil(mask, a + r * 4.0, 0.0, d);
}

Foil presetGlitter(vec2 uv, vec2 light) {
  vec2 g1 = hash2(floor(uv * 96.0));
  vec2 g2 = hash2(floor(uv * 48.0 + 0.5));
  float sparkle = step(0.75, g1.x) * (g1.x - 0.75) / 0.25;
  sparkle += step(0.82, g2.x) * (g2.x - 0.82) / 0.18;
  float angle = (g1.y + g2.y) * TAU + dot(uv - light, vec2(3.0, -2.0));
  return Foil(sparkle, angle, g1.y, g1);
}

Foil presetGold(vec2 uv, vec2 light) {
  vec2 v = voronoi(uv * 12.0);
  float grain = hash(floor(uv * 128.0));
  float mask = smoothstep(0.05, 0.5, v.x) + grain * 0.25;
  float angle = v.y * 3.14 + dot(uv - light, vec2(1.5, 1.5));
  return Foil(mask, angle, v.y, vec2(v.x));
}

Foil samplePreset(int preset, vec2 uv, vec2 light) {
  if (preset == 1) return presetStars(uv, light);
  if (preset == 2) return presetShards(uv, light);
  if (preset == 3) return presetCosmos(uv, light);
  if (preset == 4) return presetRainbow(uv, light);
  if (preset == 5) return presetSwirl(uv, light);
  if (preset == 6) return presetGlitter(uv, light);
  if (preset == 7) return presetGold(uv, light);
  return presetBursts(uv, light);
}

void main() {
  vec2 pixel = gl_FragCoord.xy;
  vec2 uv = pixel / uSize;
  uv.y = 1.0 - uv.y;

  vec2 center = uv - 0.5;
  center.y *= uAspect;
  float distToEdge = -roundedBox(center, vec2(0.5, 0.5 * uAspect), uRadius);
  if (distToEdge < 0.0) {
    discard;
  }

  vec2 tiltUV = uv + uTilt * 0.08 * (1.0 - length(uv - 0.5));
  vec4 art = texture(uArt, tiltUV);

  Foil foil = samplePreset(uPreset, (uv - 0.5) * uScale + 0.5, uLight);

  float lightDist = length(uv - uLight);
  float spot = smoothstep(0.85, 0.0, lightDist);
  float glare = pow(spot, 2.5) * uGlare;

  float spectralAngle = foil.angle + dot(uTilt, vec2(4.0, -3.0)) + foil.jitter * 1.5;
  vec3 spectrum = hue(spectralAngle / TAU);
  if (uPreset == 7) {
    spectrum = mix(vec3(1.0, 0.78, 0.28), vec3(1.0, 0.95, 0.65), sin(spectralAngle) * 0.5 + 0.5);
  }

  vec3 shine = spectrum * foil.mask * uIntensity;
  shine *= (0.35 + 0.65 * spot);

  float edge = smoothstep(uFrame, 0.0, distToEdge);
  float edgeSparkle = hash(floor(uv * 180.0) + vec2(dot(uTilt, vec2(12.0)))) * uEdge * edge;
  shine += edgeSparkle * spectrum;

  vec3 base = art.rgb;
  if (uReady < 0.5) {
    base = vec3(0.0);
  }
  vec3 color = base + shine * uFoil + vec3(glare * 0.5);

  float alpha = clamp(length(shine) * 0.75 + glare * 0.4 + (uReady > 0.5 ? art.a : 0.0), 0.0, 1.0);
  outColor = vec4(color, alpha * (uReady > 0.5 ? 1.0 : 0.55));
}
`;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function parseColor(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    return [r, g, b];
  }
  return [0.88, 0.9, 0.94];
}

function createShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export const HoloCard: React.FC<HoloCardProps> = ({
  children,
  image,
  backImage,
  alt = '',
  preset = 'shards',
  intensity = 0.65,
  scale = 1,
  edgeSparkle = 0.6,
  frame = 3,
  glare = 0.4,
  foilColor = '#b8d5ff',
  width = '100%',
  height,
  radius = 16,
  tiltMax = 9,
  hoverScale = 1.02,
  idle = true,
  shadow = true,
  className = '',
  contentClassName = '',
  style,
  onClick,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settingsRef = useRef<Settings | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const wakeRef = useRef<(() => void) | null>(null);
  const loadRef = useRef<((src?: string) => void) | null>(null);
  const flipRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const flippable = Boolean(backImage);

  settingsRef.current = {
    preset: Math.max(0, PRESETS.indexOf(preset)),
    intensity: clamp(intensity, 0, 1),
    scale: clamp(scale, 0.25, 4),
    edgeSparkle: clamp(edgeSparkle, 0, 1),
    frame: clamp(frame, 0, 20) / 100,
    glare: clamp(glare, 0, 1),
    foil: parseColor(foilColor),
    radius: Math.max(0, radius),
    tiltMax: clamp(tiltMax, 0, 30),
    hoverScale: clamp(hoverScale, 0.9, 1.2),
    idle,
  };
  flipRef.current = flippable && flipped;

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    loadRef.current?.(image);
  }, [image]);

  useEffect(() => {
    const root = rootRef.current;
    const rotor = rotorRef.current;
    const canvas = canvasRef.current;
    if (!root || !rotor || !canvas) return undefined;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    let program: WebGLProgram | null = null;
    let texture: WebGLTexture | null = null;
    let buffer: WebGLBuffer | null = null;

    if (gl) {
      const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX);
      const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
        }
      }

      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      // Default transparent texture if no image is provided so holographic shader still runs
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );
    }

    const uniforms = program && gl
      ? {
          uArt: gl.getUniformLocation(program, 'uArt'),
          uSize: gl.getUniformLocation(program, 'uSize'),
          uAspect: gl.getUniformLocation(program, 'uAspect'),
          uTilt: gl.getUniformLocation(program, 'uTilt'),
          uLight: gl.getUniformLocation(program, 'uLight'),
          uDistance: gl.getUniformLocation(program, 'uDistance'),
          uPreset: gl.getUniformLocation(program, 'uPreset'),
          uIntensity: gl.getUniformLocation(program, 'uIntensity'),
          uScale: gl.getUniformLocation(program, 'uScale'),
          uEdge: gl.getUniformLocation(program, 'uEdge'),
          uFrame: gl.getUniformLocation(program, 'uFrame'),
          uRadius: gl.getUniformLocation(program, 'uRadius'),
          uGlare: gl.getUniformLocation(program, 'uGlare'),
          uFoil: gl.getUniformLocation(program, 'uFoil'),
          uReady: gl.getUniformLocation(program, 'uReady'),
        }
      : null;

    let alive = true;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let calm = 0;
    let textureReady = !image; // If no image, ready immediately for children cards

    if (!image) {
      setReady(true);
    }

    const state = {
      tiltX: 0,
      tiltY: 0,
      tiltVX: 0,
      tiltVY: 0,
      lightX: 0.5,
      lightY: 0.35,
      lightVX: 0,
      lightVY: 0,
      lift: 1,
      liftV: 0,
      turn: 0,
      turnV: 0,
      clock: 0,
    };

    const draw = () => {
      if (!gl || !program || !uniforms) return;
      const s = settingsRef.current;
      if (!s) return;
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uniforms.uArt, 0);
      gl.uniform2f(uniforms.uSize, w, h);
      gl.uniform1f(uniforms.uAspect, h / w);
      gl.uniform2f(
        uniforms.uTilt,
        (state.tiltX * Math.PI) / 180,
        ((state.tiltY + state.turn) * Math.PI) / 180
      );
      gl.uniform2f(uniforms.uLight, state.lightX, state.lightY);
      gl.uniform1f(uniforms.uDistance, PERSPECTIVE / Math.max(1, canvas.clientWidth));
      gl.uniform1i(uniforms.uPreset, s.preset);
      gl.uniform1f(uniforms.uIntensity, s.intensity);
      gl.uniform1f(uniforms.uScale, s.scale);
      gl.uniform1f(uniforms.uEdge, s.edgeSparkle);
      gl.uniform1f(uniforms.uFrame, s.frame);
      gl.uniform1f(uniforms.uRadius, s.radius / Math.max(1, canvas.clientWidth));
      gl.uniform1f(uniforms.uGlare, s.glare);
      gl.uniform3f(uniforms.uFoil, s.foil[0], s.foil[1], s.foil[2]);
      gl.uniform1f(uniforms.uReady, textureReady ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const spring = (
      val: number,
      vel: number,
      target: number,
      stiffness: number,
      damping: number,
      dt: number
    ): [number, number] => {
      const next = vel + ((target - val) * stiffness - vel * damping) * dt;
      return [val + next * dt, next];
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      const s = settingsRef.current;
      if (!s) return;
      const pointer = pointerRef.current;
      let targetX = 0;
      let targetY = 0;
      let lightX = 0.5;
      let lightY = 0.35;
      let lift = 1;
      const drifting = s.idle && !reduce && !pointer.inside;

      if (pointer.inside && !reduce) {
        targetX = (0.5 - pointer.y) * 2 * s.tiltMax;
        targetY = (pointer.x - 0.5) * 2 * s.tiltMax;
        lightX = pointer.x;
        lightY = pointer.y;
        lift = s.hoverScale;
      } else if (drifting) {
        state.clock += dt;
        const t = state.clock;
        targetX = Math.sin(t * 0.7) * s.tiltMax * 0.25;
        targetY = Math.sin(t * 0.53 + 1.2) * s.tiltMax * 0.35;
        lightX = 0.5 + Math.sin(t * 0.41) * 0.35;
        lightY = 0.38 + Math.sin(t * 0.33 + 0.6) * 0.25;
      }

      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        [state.tiltX, state.tiltVX] = spring(state.tiltX, state.tiltVX, targetX, 150, 16, h);
        [state.tiltY, state.tiltVY] = spring(state.tiltY, state.tiltVY, targetY, 150, 16, h);
        [state.lightX, state.lightVX] = spring(state.lightX, state.lightVX, lightX, 220, 30, h);
        [state.lightY, state.lightVY] = spring(state.lightY, state.lightVY, lightY, 220, 30, h);
        [state.lift, state.liftV] = spring(state.lift, state.liftV, lift, 320, 30, h);
        [state.turn, state.turnV] = reduce
          ? [flipRef.current ? 180 : 0, 0]
          : spring(state.turn, state.turnV, flipRef.current ? 180 : 0, 170, 20, h);
      }

      rotor.style.transform = `perspective(${PERSPECTIVE}px) scale(${state.lift}) rotateX(${state.tiltX}deg) rotateY(${state.tiltY + state.turn}deg)`;
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate(${-state.tiltY * 0.6}px, ${state.tiltX * 0.6}px) scale(${0.92 + (state.lift - 1) * 1.2})`;
      }

      if (Math.cos(((state.tiltY + state.turn) * Math.PI) / 180) > -0.05) draw();
      const motion =
        Math.abs(state.tiltVX) +
        Math.abs(state.tiltVY) +
        Math.abs(state.liftV) * 40 +
        Math.abs(state.turnV) +
        (Math.abs(state.lightVX) + Math.abs(state.lightVY)) * 60 +
        Math.abs(state.tiltX - targetX) +
        Math.abs(state.tiltY - targetY);
      calm = motion > 0.02 ? 0 : calm + dt;
      if (!visible || (!drifting && !pointer.inside && calm > 0.3)) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf || !alive) return;
      calm = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
      wake();
    };

    loadRef.current = (src?: string) => {
      if (!src) {
        textureReady = true;
        setReady(true);
        draw();
        wake();
        return;
      }
      textureReady = false;
      setReady(false);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        if (!alive) return;
        if (!gl || !program) return;
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          textureReady = true;
          setReady(true);
          draw();
          wake();
        } catch {
          textureReady = false;
        }
      };
      img.src = src;
    };

    if (image) {
      loadRef.current(image);
    } else {
      setReady(true);
      wake();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    visibility.observe(root);
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      loadRef.current = null;
      resizeObserver.disconnect();
      visibility.disconnect();
      if (gl) {
        if (texture) gl.deleteTexture(texture);
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [image]);

  const track = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && e.type === 'pointermove' && !e.buttons) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: clamp((e.clientX - rect.left) / rect.width, 0, 1),
      y: clamp((e.clientY - rect.top) / rect.height, 0, 1),
      inside: true,
    };
    wakeRef.current?.();
  };

  const leave = () => {
    pointerRef.current = { ...pointerRef.current, inside: false };
    wakeRef.current?.();
  };

  const toggle = () => {
    if (flippable) setFlipped((value) => !value);
    if (onClick) onClick();
  };

  return (
    <div
      ref={rootRef}
      className={`holo-card ${className}`}
      role={flippable || onClick ? 'button' : undefined}
      tabIndex={flippable || onClick ? 0 : undefined}
      aria-label={alt || undefined}
      aria-pressed={flippable ? flipped : undefined}
      data-ready={ready ? '' : undefined}
      data-flippable={flippable ? '' : undefined}
      onPointerEnter={track}
      onPointerMove={track}
      onPointerDown={track}
      onPointerLeave={leave}
      onPointerCancel={leave}
      onClick={toggle}
      onKeyDown={(e) => {
        if ((!flippable && !onClick) || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        if (!e.repeat) toggle();
      }}
      style={{
        '--hc-w': typeof width === 'number' ? `${width}px` : width,
        '--hc-radius': `${radius}px`,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      } as CSSProperties}
    >
      {shadow ? <span ref={shadowRef} className="holo-card__shadow" aria-hidden="true" /> : null}
      <div ref={rotorRef} className="holo-card__rotor">
        <div className="holo-card__face holo-card__face--front">
          {image ? <img src={image} alt="" draggable={false} /> : null}
          {children && <div className={`holo-card__content ${contentClassName}`}>{children}</div>}
          <canvas ref={canvasRef} />
        </div>
        {flippable ? (
          <div className="holo-card__face holo-card__face--back">
            <img src={backImage} alt="" draggable={false} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default HoloCard;
