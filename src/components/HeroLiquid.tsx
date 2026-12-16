'use client';

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "../app/page.module.css";

type HeroSlide = {
  src: string;
  alt: string;
  tag: string;
  location: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/petronas-delegation-real.jpg",
    alt: "Delegasi siswa NEXPLORA di depan Menara Kembar Petronas, Kuala Lumpur",
    tag: "01 / KUALA LUMPUR",
    location: "Petronas Twin Towers · Leadership & Global Exposure",
  },
  {
    src: "/batu-caves-real.jpg",
    alt: "Delegasi program internasional NEXPLORA di Batu Caves, Malaysia",
    tag: "02 / HERITAGE TRIP",
    location: "Batu Caves · Cultural & Institutional Exchange",
  },
  {
    src: "/merlion-real.jpg",
    alt: "Peserta perjalanan edukatif NEXPLORA di Merlion Park, Singapura",
    tag: "03 / SINGAPORE",
    location: "Merlion Park · Academic & Innovation Journey",
  },
];

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform vec2 uRes;
  uniform vec2 uTex1Size;
  uniform vec2 uTex2Size;
  uniform float uProgress;
  uniform float uDirection;
  uniform float uMouseX;
  uniform float uMouseY;
  uniform float uVelX;
  uniform float uTime;

  vec2 coverUv(vec2 uv, vec2 res, vec2 texSize) {
    vec2 s = res;
    vec2 i = texSize;
    float rs = s.x / max(s.y, 1.0);
    float ri = i.x / max(i.y, 1.0);
    vec2 newUv = uv;
    if (rs > ri) {
      float scale = ri / rs;
      newUv.y = (uv.y - 0.5) * scale + 0.44;
    } else {
      float scale = rs / ri;
      newUv.x = (uv.x - 0.5) * scale + 0.5;
    }
    return clamp(newUv, 0.001, 0.999);
  }

  void main() {
    vec2 uv = vUv;

    // Horizontal ripple driven by lateral cursor velocity & slide progress
    float distToCursor = length(vec2((uv.x - uMouseX) * 1.2, uv.y - uMouseY));
    float cursorMask = exp(-distToCursor * 3.2);
    float lateralWave =
      sin(uv.y * 16.0 - uTime * 3.8) * 0.55 +
      sin(uv.y * 31.0 + uv.x * 8.0 + uTime * 2.3) * 0.45;

    float slidePulse = sin(uProgress * 3.14159265);
    float hoverDistort = uVelX * 0.045 * cursorMask * lateralWave;
    float wipeEdge = smoothstep(0.0, 1.0, uProgress);

    // Horizontal liquid displacement sweep across X
    float liquidShift = slidePulse * (0.14 * lateralWave + 0.06 * sin(uv.x * 12.0)) * uDirection;
    float totalShiftX = hoverDistort + liquidShift;
    float verticalRipple = (uVelX * 0.012 * cursorMask + slidePulse * 0.025) * cos(uv.x * 14.0 + uTime * 3.0);

    vec2 uv1 = coverUv(
      vec2(uv.x - wipeEdge * 0.28 * uDirection + totalShiftX, uv.y + verticalRipple),
      uRes,
      uTex1Size
    );
    vec2 uv2 = coverUv(
      vec2(uv.x + (1.0 - wipeEdge) * 0.28 * uDirection - totalShiftX * 0.85, uv.y - verticalRipple * 0.7),
      uRes,
      uTex2Size
    );

    // Subtle RGB lateral split during rapid liquid movement
    float chroma = (abs(uVelX) * 0.008 * cursorMask + slidePulse * 0.012);
    vec4 c1 = vec4(
      texture2D(uTex1, clamp(uv1 + vec2(chroma, 0.0), 0.001, 0.999)).r,
      texture2D(uTex1, uv1).g,
      texture2D(uTex1, clamp(uv1 - vec2(chroma, 0.0), 0.001, 0.999)).b,
      1.0
    );
    vec4 c2 = vec4(
      texture2D(uTex2, clamp(uv2 + vec2(chroma, 0.0), 0.001, 0.999)).r,
      texture2D(uTex2, uv2).g,
      texture2D(uTex2, clamp(uv2 - vec2(chroma, 0.0), 0.001, 0.999)).b,
      1.0
    );

    float mask = smoothstep(
      wipeEdge * 1.35 - 0.35,
      wipeEdge * 1.35,
      (uDirection > 0.0 ? uv.x : 1.0 - uv.x) + lateralWave * 0.14 * slidePulse
    );

    vec4 color = mix(c2, c1, mask);
    gl_FragColor = color;
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function HeroLiquid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglReady, setWebglReady] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleFlowRef = useRef<HTMLHeadingElement | null>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);

  const animRef = useRef({
    currentIdx: 0,
    targetIdx: 0,
    progress: 0,
    direction: 1,
    transitioning: false,
    mouseX: 0.5,
    mouseY: 0.5,
    lastPointerX: 0,
    velX: 0,
    dragStartX: null as number | null,
    glReady: false,
  });

  const texturesRef = useRef<
    Array<{ tex: WebGLTexture; width: number; height: number } | null>
  >([null, null, null]);

  const triggerSlide = useCallback((nextIdx: number, dir: number) => {
    const state = animRef.current;
    const total = HERO_SLIDES.length;
    const normalized = ((nextIdx % total) + total) % total;
    if (normalized === state.targetIdx && state.transitioning) return;

    if (state.transitioning) {
      state.currentIdx = state.targetIdx;
    }
    state.targetIdx = normalized;
    state.direction = dir >= 0 ? 1 : -1;
    state.progress = 0;
    state.transitioning = true;
    state.velX = state.direction * 0.9;
    setActiveIndex(normalized);
  }, []);

  const goNext = useCallback(() => {
    triggerSlide(animRef.current.targetIdx + 1, 1);
  }, [triggerSlide]);

  const goPrev = useCallback(() => {
    triggerSlide(animRef.current.targetIdx - 1, -1);
  }, [triggerSlide]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      uTex1: gl.getUniformLocation(program, "uTex1"),
      uTex2: gl.getUniformLocation(program, "uTex2"),
      uRes: gl.getUniformLocation(program, "uRes"),
      uTex1Size: gl.getUniformLocation(program, "uTex1Size"),
      uTex2Size: gl.getUniformLocation(program, "uTex2Size"),
      uProgress: gl.getUniformLocation(program, "uProgress"),
      uDirection: gl.getUniformLocation(program, "uDirection"),
      uMouseX: gl.getUniformLocation(program, "uMouseX"),
      uMouseY: gl.getUniformLocation(program, "uMouseY"),
      uVelX: gl.getUniformLocation(program, "uVelX"),
      uTime: gl.getUniformLocation(program, "uTime"),
    };

    let disposed = false;

    const loadTextures = () => {
      HERO_SLIDES.forEach((slide, idx) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (disposed) return;
          const tex = gl.createTexture();
          if (!tex) return;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            img
          );
          texturesRef.current[idx] = {
            tex,
            width: img.naturalWidth || 1200,
            height: img.naturalHeight || 900,
          };
          if (idx === 0 && !animRef.current.glReady) {
            animRef.current.glReady = true;
            setWebglReady(true);
          }
        };
        img.src = slide.src;
      });
    };

    loadTextures();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const state = animRef.current;

      // Advance horizontal slide transition
      if (state.transitioning) {
        state.progress = Math.min(1, state.progress + 0.036);
        if (state.progress >= 1) {
          state.currentIdx = state.targetIdx;
          state.progress = 0;
          state.transitioning = false;
        }
      }

      // Decay horizontal liquid velocity smoothly
      state.velX *= 0.91;
      if (Math.abs(state.velX) < 0.002) state.velX = 0;

      // Sync SVG horizontal liquid displacement on the headline
      const textDistort =
        Math.abs(state.velX) * 18 +
        (state.transitioning ? Math.sin(state.progress * Math.PI) * 14 : 0);

      if (displacementRef.current) {
        displacementRef.current.setAttribute(
          "scale",
          textDistort.toFixed(2)
        );
      }
      if (turbulenceRef.current && textDistort > 0.25) {
        const freqX = (0.006 + Math.abs(state.velX) * 0.008).toFixed(4);
        turbulenceRef.current.setAttribute("baseFrequency", `${freqX} 0.026`);
      }
      if (titleFlowRef.current) {
        const shiftX = state.velX * 10;
        const skewX = state.velX * -3.5;
        titleFlowRef.current.style.filter =
          textDistort > 0.35 ? "url(#nexplora-liquid-x)" : "none";
        titleFlowRef.current.style.transform = `translate3d(${shiftX.toFixed(
          2
        )}px, 0, 0) skewX(${skewX.toFixed(2)}deg)`;
      }

      const tex1 = texturesRef.current[state.currentIdx];
      const tex2 = texturesRef.current[state.targetIdx] || tex1;

      if (tex1 && tex2) {
        resize();
        gl.useProgram(program);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex1.tex);
        gl.uniform1i(uniforms.uTex1, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, tex2.tex);
        gl.uniform1i(uniforms.uTex2, 1);

        gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uTex1Size, tex1.width, tex1.height);
        gl.uniform2f(uniforms.uTex2Size, tex2.width, tex2.height);
        gl.uniform1f(uniforms.uProgress, state.progress);
        gl.uniform1f(uniforms.uDirection, state.direction);
        gl.uniform1f(uniforms.uMouseX, state.mouseX);
        gl.uniform1f(uniforms.uMouseY, state.mouseY);
        gl.uniform1f(uniforms.uVelX, state.velX);
        gl.uniform1f(uniforms.uTime, t);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
    const state = animRef.current;

    if (state.lastPointerX !== 0) {
      const delta = (e.clientX - state.lastPointerX) / Math.max(rect.width, 1);
      state.velX = Math.max(-1.4, Math.min(1.4, state.velX + delta * 12));
    }
    state.lastPointerX = e.clientX;
    state.mouseX = Math.max(0, Math.min(1, nx));
    state.mouseY = Math.max(0, Math.min(1, ny));
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    animRef.current.dragStartX = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const startX = animRef.current.dragStartX;
    animRef.current.dragStartX = null;
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff < -36) {
      goNext();
    } else if (diff > 36) {
      goPrev();
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={() => {
        animRef.current.lastPointerX = 0;
      }}
    >
      {/* Hidden SVG filter driving horizontal liquid ripple on headline */}
      <svg className={styles.srSvg} aria-hidden="true">
        <defs>
          <filter id="nexplora-liquid-x" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.008 0.026"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className={styles.heroGlow} aria-hidden="true" />

      <div className={`${styles.container} ${styles.heroSplit}`}>
        <div className={styles.heroContent}>
          <span className={styles.heroKicker}>
            Experiential Learning Partner · Sejak 2015
          </span>
          <h1
            ref={titleFlowRef}
            className={styles.heroLiquidTitle}
          >
            Learning goes
            <br />
            <span>beyond</span> the
            <br />
            classroom.
          </h1>
          <p>
            Kami mengubah perjalanan menjadi pengalaman belajar nyata — lintas
            budaya, sekolah, dan komunitas.
          </p>
          <div className={styles.heroActions}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href="#program">
              EXPLORE PROGRAMS ↗
            </a>
            <a
              className={`${styles.btn} ${styles.btnOutline}`}
              href="https://wa.me/6281113057890"
              target="_blank"
              rel="noopener noreferrer"
            >
              KONSULTASI
            </a>
          </div>
          <div className={styles.heroNote}>
            <div>
              <strong>2015</strong> Perjalanan edukatif
            </div>
            <div>
              <strong>3</strong> Negara yang dijelajahi
            </div>
            <div>
              <strong>Asia</strong> &amp; beyond
            </div>
          </div>
        </div>

        <div
          className={styles.heroVisualStage}
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          role="region"
          aria-label="Galeri perjalanan NEXPLORA dengan efek liquid horizontal"
        >
          <div className={styles.heroVisualFrame}>
            <Image
              src={currentSlide.src}
              alt={currentSlide.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 48vw"
              className={`${styles.cover} ${styles.heroFallbackImg}`}
            />
            <canvas
              ref={canvasRef}
              className={`${styles.heroLiquidCanvas} ${
                webglReady ? styles.heroLiquidCanvasActive : ""
              }`}
            />
            <div className={styles.heroStageOverlay} aria-hidden="true" />
            <span className={styles.heroStageTag}>{currentSlide.tag}</span>
          </div>

          <div className={styles.heroStageBar}>
            <div className={styles.heroStageMeta}>
              <strong>{currentSlide.location}</strong>
              <span>Arahkan kursor / geser ke samping untuk efek liquid</span>
            </div>
            <div className={styles.heroStageControls}>
              <button
                type="button"
                className={styles.heroSlideBtn}
                onClick={goPrev}
                aria-label="Foto sebelumnya"
              >
                ←
              </button>
              <div className={styles.heroSlideDots}>
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    className={`${styles.heroSlideDot} ${
                      activeIndex === idx ? styles.heroSlideDotActive : ""
                    }`}
                    onClick={() =>
                      triggerSlide(idx, idx >= activeIndex ? 1 : -1)
                    }
                    aria-label={`Lihat ${slide.tag}`}
                    aria-pressed={activeIndex === idx}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.heroSlideBtn}
                onClick={goNext}
                aria-label="Foto berikutnya"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
