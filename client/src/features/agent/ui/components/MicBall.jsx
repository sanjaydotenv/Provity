import React, { useEffect, useRef } from "react";
import { Mic } from "lucide-react";

const MicBall = ({ isListening = true, onClick }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", {
      alpha: true,
      antialias: true,
    });

    if (!gl) {
      console.error("WebGL is not supported.");
      return;
    }

    const vertexShaderSource = `
      attribute vec2 aPosition;

      void main() {
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      precision highp float;

      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uActive;

      #define PI 3.14159265359

      float hash(vec2 p) {
        return fract(
          sin(dot(p, vec2(127.1, 311.7))) * 43758.5453
        );
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);

        f = f * f * (3.0 - 2.0 * f);

        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));

        return mix(
          mix(a, b, f.x),
          mix(c, d, f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;

        for (int i = 0; i < 5; i++) {
          value += noise(p) * amplitude;
          p = p * 2.0 + 0.13;
          amplitude *= 0.5;
        }

        return value;
      }

      vec2 rotate2D(vec2 p, float angle) {
        float c = cos(angle);
        float s = sin(angle);

        return vec2(
          c * p.x - s * p.y,
          s * p.x + c * p.y
        );
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;

        vec2 p = uv - 0.5;
        p.x *= uResolution.x / uResolution.y;

        float time = uTime;

        // Organic breathing
        float breathing =
          sin(time * 1.2) * 0.018 * uActive;

        float radius = 0.335 + breathing;

        float dist = length(p);

        // Soft spherical volume
        float sphere = 1.0 - smoothstep(
          radius - 0.025,
          radius + 0.025,
          dist
        );

        // Rotate flowing coordinates
        vec2 q = rotate2D(
          p,
          time * 0.12
        );

        // Fluid distortion
        float n1 = fbm(
          q * 4.2 +
          vec2(time * 0.18, -time * 0.12)
        );

        float n2 = fbm(
          q * 7.0 -
          vec2(time * 0.13, time * 0.2)
        );

        vec2 flow = q;

        flow += vec2(
          n1 * 0.12,
          n2 * 0.12
        );

        // Smooth flowing color fields
        float field1 = fbm(
          flow * 3.5 +
          vec2(time * 0.18, time * 0.1)
        );

        float field2 = fbm(
          rotate2D(flow, 1.7) * 4.0 -
          vec2(time * 0.12, time * 0.16)
        );

        float field3 = fbm(
          flow * 6.0 +
          vec2(-time * 0.1, time * 0.14)
        );

        // Color palette
        vec3 deepBlue = vec3(0.015, 0.035, 0.22);
        vec3 blue = vec3(0.04, 0.22, 0.95);
        vec3 cyan = vec3(0.02, 0.85, 1.0);
        vec3 violet = vec3(0.48, 0.12, 1.0);
        vec3 orange = vec3(1.0, 0.30, 0.08);
        vec3 white = vec3(0.85, 0.95, 1.0);

        // Deep volumetric base
        vec3 color = mix(
          deepBlue,
          blue,
          smoothstep(0.1, 0.8, field1)
        );

        // Cyan liquid
        color = mix(
          color,
          cyan,
          smoothstep(0.35, 0.85, field2) * 0.8
        );

        // Violet energy
        color = mix(
          color,
          violet,
          smoothstep(0.3, 0.85, field3) * 0.65
        );

        // Warm subtle accent
        float warmField = fbm(
          flow * 3.0 +
          vec2(time * 0.08, -time * 0.15)
        );

        color = mix(
          color,
          orange,
          smoothstep(0.68, 0.95, warmField) * 0.45
        );

        // Smooth luminous center
        float centerLight = exp(
          -dist * 3.8
        );

        color += cyan * centerLight * 0.16;

        // Soft light from upper left
        vec2 lightPosition = vec2(-0.15, 0.18);

        float highlight = exp(
          -length(p - lightPosition) * 11.0
        );

        color += white * highlight * 0.38;

        // Subtle liquid ribbons
        float ribbon = sin(
          flow.x * 13.0 +
          flow.y * 8.0 +
          n1 * 8.0 +
          time * 0.8
        );

        ribbon = smoothstep(
          0.35,
          0.95,
          ribbon
        );

        color += cyan * ribbon * 0.08;

        // Darker glass-like edges
        float edgeShade = smoothstep(
          0.05,
          radius,
          dist
        );

        color *= 1.0 - edgeShade * 0.28;

        // Soft spherical rim
        float rim = exp(
          -abs(dist - radius) * 18.0
        );

        color += cyan * rim * 0.18;

        // Outer glow
        float outerGlow = exp(
          -max(dist - radius, 0.0) * 9.0
        );

        outerGlow *= 1.0 - smoothstep(
          radius,
          radius + 0.28,
          dist
        );

        vec3 glowColor = mix(
          blue,
          cyan,
          0.5 + 0.5 * sin(time * 0.4)
        );

        color += glowColor * outerGlow * 0.22;

        // Gentle active energy
        color *= 1.0 + uActive * 0.08;

        // Final soft alpha
        float alpha = sphere * 0.96;

        alpha += outerGlow * 0.18;

        alpha = clamp(alpha, 0.0, 1.0);

        gl_FragColor = vec4(
          color,
          alpha
        );
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);

    const fragmentShader = createShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource,
    );

    if (!vertexShader || !fragmentShader) {
      return;
    }

    const program = gl.createProgram();

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);

    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);

    const buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "aPosition");

    gl.enableVertexAttribArray(positionLocation);

    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, "uResolution");

    const timeLocation = gl.getUniformLocation(program, "uTime");

    const activeLocation = gl.getUniformLocation(program, "uActive");

    let animationFrame;
    let startTime = performance.now();

    const resizeCanvas = () => {
      const size = canvas.clientWidth;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = size * pixelRatio;
      canvas.height = size * pixelRatio;

      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
    };

    resizeCanvas();

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(timeLocation, elapsed);

      gl.uniform1f(activeLocation, isListening ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [isListening]);

  return (
    <div
      onClick={onClick}
      className="relative flex items-center justify-center"
      style={{
        width: "320px",
        height: "320px",
        cursor: onClick ? "pointer" : "default",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Floating microphone */}
      <div
        className="relative z-10 flex items-center justify-center"
        style={{
          width: "68px",
          height: "68px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.035)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow:
            "0 0 45px rgba(40,160,255,0.12), inset 0 0 25px rgba(255,255,255,0.025)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Mic
          size={28}
          strokeWidth={1.5}
          style={{
            color: "rgba(255,255,255,0.92)",
            filter: "drop-shadow(0 0 12px rgba(60,190,255,0.65))",
          }}
        />
      </div>
    </div>
  );
};

export default MicBall;
