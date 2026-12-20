"use client";

import { type RefObject, useEffect, useRef } from "react";

export interface FluidRibbonPointer {
  x: number; // Normalized 0..1
  y: number; // Normalized 0..1
  active: boolean;
}

interface RibbonSpec {
  baseYRatio: number;
  thicknessRatio: number;
  amp1: number;
  amp2: number;
  freq1: number;
  freq2: number;
  phase: number;
  speed: number;
  depth: number; // 0.3 (far back) -> 1.0 (foreground z-space parallax)
  stops: readonly [number, string][];
  highlightColor: string;
}

const RIBBONS: readonly RibbonSpec[] = [
  // Far back deep oceanic sweep
  {
    baseYRatio: 0.44,
    thicknessRatio: 0.27,
    amp1: 42,
    amp2: 20,
    freq1: 1.5,
    freq2: 2.8,
    phase: 0.2,
    speed: 0.52,
    depth: 0.35,
    stops: [
      [0, "rgba(11, 31, 51, 0.90)"],
      [0.45, "rgba(14, 59, 92, 0.88)"],
      [0.82, "rgba(0, 109, 119, 0.84)"],
      [1, "rgba(0, 179, 164, 0.72)"],
    ],
    highlightColor: "rgba(124, 235, 224, 0.42)",
  },
  // Mid-back Oceanic Blue -> Electric Cobalt silk fold
  {
    baseYRatio: 0.33,
    thicknessRatio: 0.22,
    amp1: 38,
    amp2: 18,
    freq1: 1.85,
    freq2: 3.3,
    phase: 1.15,
    speed: 0.65,
    depth: 0.55,
    stops: [
      [0, "rgba(14, 59, 92, 0.86)"],
      [0.42, "rgba(37, 99, 235, 0.48)"],
      [0.74, "rgba(0, 109, 119, 0.82)"],
      [1, "rgba(45, 212, 191, 0.78)"],
    ],
    highlightColor: "rgba(124, 235, 224, 0.58)",
  },
  // Midground primary Tech Teal -> Bright Teal silk ribbon
  {
    baseYRatio: 0.56,
    thicknessRatio: 0.2,
    amp1: 46,
    amp2: 22,
    freq1: 1.4,
    freq2: 2.6,
    phase: 2.25,
    speed: 0.62,
    depth: 0.72,
    stops: [
      [0, "rgba(0, 109, 119, 0.86)"],
      [0.48, "rgba(0, 179, 164, 0.86)"],
      [0.84, "rgba(45, 212, 191, 0.84)"],
      [1, "rgba(124, 235, 224, 0.78)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.68)",
  },
  // Upper sweeping Bright Teal -> Luminous Aqua optical ridge
  {
    baseYRatio: 0.22,
    thicknessRatio: 0.16,
    amp1: 32,
    amp2: 16,
    freq1: 2.05,
    freq2: 3.7,
    phase: 3.4,
    speed: 0.74,
    depth: 0.84,
    stops: [
      [0, "rgba(0, 109, 119, 0.74)"],
      [0.52, "rgba(0, 179, 164, 0.82)"],
      [1, "rgba(124, 235, 224, 0.85)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.80)",
  },
  // Lower crisp Navy -> Teal architectural under-ribbon
  {
    baseYRatio: 0.73,
    thicknessRatio: 0.16,
    amp1: 34,
    amp2: 14,
    freq1: 1.7,
    freq2: 3.1,
    phase: 4.5,
    speed: 0.5,
    depth: 0.62,
    stops: [
      [0, "rgba(11, 31, 51, 0.85)"],
      [0.55, "rgba(14, 59, 92, 0.78)"],
      [1, "rgba(0, 179, 164, 0.68)"],
    ],
    highlightColor: "rgba(45, 212, 191, 0.55)",
  },
  // Foreground luminous specular silk veil with strongest z-space parallax
  {
    baseYRatio: 0.47,
    thicknessRatio: 0.1,
    amp1: 50,
    amp2: 18,
    freq1: 1.65,
    freq2: 3.45,
    phase: 5.3,
    speed: 0.82,
    depth: 1.0,
    stops: [
      [0, "rgba(45, 212, 191, 0.42)"],
      [0.5, "rgba(124, 235, 224, 0.72)"],
      [1, "rgba(255, 255, 255, 0.55)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.88)",
  },
];

export function FluidRibbon({
  className,
  pointerRef,
}: {
  className?: string;
  pointerRef?: RefObject<FluidRibbonPointer>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let isVisible = true;
    let time = 1.6;

    // Smoothly lerped pointer for serene z-space silk parallax
    let smoothX = 0.65;
    let smoothY = 0.45;
    let smoothHover = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(time);
    }

    function drawFrame(t: number) {
      if (!ctx || width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      // Luminous atmospheric aqua glow that gently drifts with pointer
      const glowX = width * (0.76 + (smoothX - 0.5) * 0.16 * smoothHover);
      const glowY = height * (0.24 + (smoothY - 0.5) * 0.16 * smoothHover);

      const glow = ctx.createRadialGradient(
        glowX,
        glowY,
        10,
        glowX,
        glowY,
        Math.max(width, height) * 0.74
      );
      glow.addColorStop(
        0,
        `rgba(124, 235, 224, ${(0.24 + smoothHover * 0.08).toFixed(3)})`
      );
      glow.addColorStop(0.45, "rgba(0, 179, 164, 0.09)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const steps = 52;
      const startX = -width * 0.08;
      const endX = width * 1.08;
      const spanX = endX - startX;

      const offsetNormX = (smoothX - 0.5) * smoothHover;
      const offsetNormY = (smoothY - 0.5) * smoothHover;

      for (const ribbon of RIBBONS) {
        const topPoints: Array<[number, number]> = [];
        const bottomPoints: Array<[number, number]> = [];

        // Z-space vertical & phase parallax driven smoothly by pointer
        const parallaxY = offsetNormY * 44 * ribbon.depth;
        const parallaxPhase = offsetNormX * 0.65 * ribbon.depth;

        const baseCenterY = height * ribbon.baseYRatio + parallaxY;
        const baseThickness = height * ribbon.thicknessRatio;
        const tPhase = t * ribbon.speed + ribbon.phase + parallaxPhase;

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = startX + u * spanX;

          const slopeOffset = (0.5 - u) * height * 0.36;
          const wavePrimary =
            Math.sin(u * Math.PI * ribbon.freq1 + tPhase) * ribbon.amp1;
          const waveSecondary =
            Math.cos(u * Math.PI * ribbon.freq2 - tPhase * 0.7) * ribbon.amp2;

          // Subtle local ripple attraction near cursor X
          const dxCursor = u - smoothX;
          const ripple =
            smoothHover *
            Math.exp(-(dxCursor * dxCursor) / 0.08) *
            offsetNormY *
            22 *
            ribbon.depth;

          const twist =
            0.55 +
            0.45 * Math.sin(u * Math.PI * 1.45 + tPhase * 0.85 + ribbon.phase);
          const halfThick = baseThickness * 0.5 * twist;

          const centerY =
            baseCenterY + slopeOffset + wavePrimary + waveSecondary + ripple;
          topPoints.push([x, centerY - halfThick]);
          bottomPoints.push([x, centerY + halfThick]);
        }

        ctx.beginPath();
        ctx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length - 1; i++) {
          const xc = (topPoints[i][0] + topPoints[i + 1][0]) * 0.5;
          const yc = (topPoints[i][1] + topPoints[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(topPoints[i][0], topPoints[i][1], xc, yc);
        }
        const lastTop = topPoints[topPoints.length - 1];
        ctx.lineTo(lastTop[0], lastTop[1]);

        const lastBottom = bottomPoints[bottomPoints.length - 1];
        ctx.lineTo(lastBottom[0], lastBottom[1]);

        for (let i = bottomPoints.length - 2; i > 0; i--) {
          const xc = (bottomPoints[i][0] + bottomPoints[i - 1][0]) * 0.5;
          const yc = (bottomPoints[i][1] + bottomPoints[i - 1][1]) * 0.5;
          ctx.quadraticCurveTo(bottomPoints[i][0], bottomPoints[i][1], xc, yc);
        }
        ctx.lineTo(bottomPoints[0][0], bottomPoints[0][1]);
        ctx.closePath();

        const grad = ctx.createLinearGradient(
          0,
          baseCenterY + height * 0.25,
          width,
          baseCenterY - height * 0.25
        );
        for (const [offset, color] of ribbon.stops) {
          grad.addColorStop(offset, color);
        }
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp silk specular ridge highlight along upper edge
        ctx.beginPath();
        ctx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length - 1; i++) {
          const xc = (topPoints[i][0] + topPoints[i + 1][0]) * 0.5;
          const yc = (topPoints[i][1] + topPoints[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(topPoints[i][0], topPoints[i][1], xc, yc);
        }
        ctx.strokeStyle = ribbon.highlightColor;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const pointer = pointerRef?.current;
      const targetX = pointer?.active ? pointer.x : 0.65;
      const targetY = pointer?.active ? pointer.y : 0.45;
      const targetHover = pointer?.active ? 1 : 0;

      smoothX += (targetX - smoothX) * 0.06;
      smoothY += (targetY - smoothY) * 0.06;
      smoothHover += (targetHover - smoothHover) * 0.05;

      time += 0.0055;
      drawFrame(time);
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (prefersReducedMotion || !isVisible || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    function handleMotionChange(event: MediaQueryListEvent) {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(time);
      } else {
        startLoop();
      }
    }
    motionQuery.addEventListener("change", handleMotionChange);

    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [pointerRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
