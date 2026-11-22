"use client";

import React, { useEffect, useRef } from "react";

interface CloudAtlasProps {
  className?: string;
  speed?: number;
  interactive?: boolean;
}

export const CloudAtlas: React.FC<CloudAtlasProps> = ({
  className = "",
  speed = 1.0,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) return;

    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 6; ++i) {
          v += a * noise(p);
          p = rot * p * 2.02 + vec2(100.0);
          a *= 0.49;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;
        vec2 aspectUv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

        // Wind physics: cursor displaces clouds like physical air
        vec2 mouseNorm = (uMouse - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
        vec2 toMouse = aspectUv - mouseNorm;
        float dist = length(toMouse);
        vec2 windGust = normalize(toMouse + 0.0001) * exp(-dist * 3.0) * 0.4;

        // Vivid realistic sky gradient
        vec3 zenithSky = vec3(0.10, 0.35, 0.82);   // Azure blue
        vec3 midSky    = vec3(0.32, 0.62, 0.95);   // Crisp sky
        vec3 horizonSky= vec3(0.72, 0.86, 0.98);   // Soft horizon
        
        vec3 sky = mix(horizonSky, midSky, smoothstep(0.0, 0.55, uv.y));
        sky = mix(sky, zenithSky, smoothstep(0.5, 1.0, uv.y));

        // Atmospheric sun glow
        vec2 sunPos = vec2(0.38, 0.40);
        float sunDist = length(aspectUv - sunPos);
        float sunGlow = exp(-sunDist * 2.4) * 0.45;
        sky += vec3(1.0, 0.94, 0.80) * sunGlow;

        // Cumulus Cloud Layer 1
        vec2 cloudCoord1 = aspectUv * 1.5 + vec2(uTime * 0.024, uTime * 0.008) + windGust;
        float q1 = fbm(cloudCoord1 * 1.2);
        vec2 r1 = vec2(
          fbm(cloudCoord1 + 1.2 * q1 + vec2(1.7, 9.2) + 0.1 * uTime),
          fbm(cloudCoord1 + 1.2 * q1 + vec2(8.3, 2.8) + 0.08 * uTime)
        );
        float c1 = fbm(cloudCoord1 + r1);

        // Cumulus Cloud Layer 2
        vec2 cloudCoord2 = aspectUv * 2.5 + vec2(uTime * 0.045, uTime * 0.015) + windGust * 0.6;
        float c2 = fbm(cloudCoord2);

        // Defined billowing edges
        float cloudDensity = smoothstep(0.32, 0.72, c1);
        float wispDensity  = smoothstep(0.48, 0.76, c2) * 0.45;
        float totalCloud   = clamp(cloudDensity + wispDensity, 0.0, 1.0);

        // Sunlight vs shaded cloud belly
        vec3 cloudSunlit = vec3(1.0, 1.0, 1.0);
        vec3 cloudBody   = vec3(0.95, 0.97, 1.0);
        vec3 cloudShade  = vec3(0.66, 0.73, 0.86);

        float lightFactor = smoothstep(0.35, 0.75, c1 + dot(aspectUv - sunPos, vec2(-0.4, 0.6)) * 0.3);
        vec3 cloudColor = mix(cloudShade, cloudBody, lightFactor);
        cloudColor = mix(cloudColor, cloudSunlit, smoothstep(0.55, 0.85, c1));

        vec3 finalColor = mix(sky, cloudColor, totalCloud * 0.94);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    const quadVertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);

    const posAttr = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    const uTimeLoc = gl.getUniformLocation(program, "uTime");
    const uResLoc = gl.getUniformLocation(program, "uResolution");
    const uMouseLoc = gl.getUniformLocation(program, "uMouse");

    let targetMouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    let currentMouse = { x: targetMouse.x, y: targetMouse.y };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!interactive) return;
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      targetMouse.x = clientX;
      targetMouse.y = window.innerHeight - clientY;
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });

    let animationId: number;
    let startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(window.innerWidth * dpr);
      const height = Math.floor(window.innerHeight * dpr);
      if (width > 0 && height > 0 && (canvas.width !== width || canvas.height !== height)) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const render = (now: number) => {
      resize();
      gl.useProgram(program);

      const elapsed = (now - startTime) * 0.001 * speed;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.1;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.1;

      gl.uniform1f(uTimeLoc, elapsed);
      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform2f(uMouseLoc, currentMouse.x * (canvas.width / window.innerWidth), currentMouse.y * (canvas.height / window.innerHeight));

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(posBuffer);
    };
  }, [speed, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-screen h-screen -z-50 pointer-events-none ${className}`}
      style={{ touchAction: "none" }}
    />
  );
};
