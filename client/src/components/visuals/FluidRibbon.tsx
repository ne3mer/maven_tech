"use client";

import { type RefObject, useEffect, useRef } from "react";

export interface FluidRibbonPointer {
  x: number;
  y: number;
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
  depth: number;
  stops: readonly [number, string][];
  highlightColor: string;
  highlightWidth: number;
}

const RIBBONS: readonly RibbonSpec[] = [
  // Deep foundational Navy -> Vivid Cobalt -> Tech Teal -> Electric Cyan sweep
  {
    baseYRatio: 0.46,
    thicknessRatio: 0.28,
    amp1: 36,
    amp2: 16,
    freq1: 1.35,
    freq2: 2.4,
    phase: 0.3,
    speed: 0.36,
    depth: 0.32,
    stops: [
      [0, "rgba(11, 31, 51, 0.90)"],
      [0.36, "rgba(37, 99, 235, 0.82)"],
      [0.72, "rgba(0, 109, 119, 0.84)"],
      [1, "rgba(6, 182, 212, 0.78)"],
    ],
    highlightColor: "rgba(34, 211, 238, 0.55)",
    highlightWidth: 1.25,
  },
  // Vivid Indigo -> Cobalt -> Bright Teal -> Luminous Aqua fold
  {
    baseYRatio: 0.34,
    thicknessRatio: 0.22,
    amp1: 32,
    amp2: 14,
    freq1: 1.65,
    freq2: 2.8,
    phase: 1.35,
    speed: 0.44,
    depth: 0.55,
    stops: [
      [0, "rgba(79, 70, 229, 0.78)"],
      [0.34, "rgba(37, 99, 235, 0.82)"],
      [0.7, "rgba(0, 179, 164, 0.84)"],
      [1, "rgba(34, 211, 238, 0.82)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.72)",
    highlightWidth: 1.35,
  },
  // Primary Tech Teal -> Bright Teal -> Electric Cyan silk core
  {
    baseYRatio: 0.58,
    thicknessRatio: 0.2,
    amp1: 38,
    amp2: 16,
    freq1: 1.25,
    freq2: 2.25,
    phase: 2.4,
    speed: 0.4,
    depth: 0.72,
    stops: [
      [0, "rgba(0, 109, 119, 0.84)"],
      [0.44, "rgba(0, 179, 164, 0.86)"],
      [0.78, "rgba(6, 182, 212, 0.86)"],
      [1, "rgba(34, 211, 238, 0.84)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.84)",
    highlightWidth: 1.4,
  },
  // Upper Electric Cyan -> Aqua -> Indigo specular crest
  {
    baseYRatio: 0.22,
    thicknessRatio: 0.15,
    amp1: 28,
    amp2: 12,
    freq1: 1.8,
    freq2: 3.1,
    phase: 3.55,
    speed: 0.48,
    depth: 0.86,
    stops: [
      [0, "rgba(37, 99, 235, 0.62)"],
      [0.48, "rgba(6, 182, 212, 0.78)"],
      [1, "rgba(34, 211, 238, 0.86)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.88)",
    highlightWidth: 1.35,
  },
  // Delicate outer warm Amber/Coral edge strand (restrained ~8-10% warm-vs-cool contrast)
  {
    baseYRatio: 0.66,
    thicknessRatio: 0.085,
    amp1: 40,
    amp2: 14,
    freq1: 1.48,
    freq2: 2.95,
    phase: 4.9,
    speed: 0.52,
    depth: 1.0,
    stops: [
      [0, "rgba(0, 179, 164, 0.22)"],
      [0.46, "rgba(34, 211, 238, 0.48)"],
      [0.78, "rgba(245, 158, 11, 0.54)"],
      [1, "rgba(251, 113, 133, 0.52)"],
    ],
    highlightColor: "rgba(255, 245, 235, 0.90)",
    highlightWidth: 1.45,
  },
];

/**
 * Meditative oceanic silk ribbon canvas enriched with the Luminous Artwork Spectrum
 * (Deep Navy -> Vivid Cobalt/Indigo -> Bright Teal -> Electric Cyan + subtle warm Amber/Coral crest).
 */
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
    let time = 1.9;

    let smoothX = 0.68;
    let smoothY = 0.44;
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

      // Luminous Cyan + Cobalt atmospheric backdrop glow in upper-right corner
      const glowX = width * (0.76 + (smoothX - 0.5) * 0.1 * smoothHover);
      const glowY = height * (0.24 + (smoothY - 0.5) * 0.1 * smoothHover);

      const glow = ctx.createRadialGradient(
        glowX,
        glowY,
        12,
        glowX,
        glowY,
        Math.max(width, height) * 0.78
      );
      glow.addColorStop(0, "rgba(34, 211, 238, 0.24)");
      glow.addColorStop(0.42, "rgba(37, 99, 235, 0.09)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const steps = 56;
      const startX = -width * 0.08;
      const endX = width * 1.08;
      const spanX = endX - startX;

      const offsetNormX = (smoothX - 0.5) * smoothHover;
      const offsetNormY = (smoothY - 0.5) * smoothHover;

      for (const ribbon of RIBBONS) {
        const topPoints: Array<[number, number]> = [];
        const bottomPoints: Array<[number, number]> = [];

        const parallaxY = offsetNormY * 32 * ribbon.depth;
        const parallaxPhase = offsetNormX * 0.42 * ribbon.depth;

        const baseCenterY = height * ribbon.baseYRatio + parallaxY;
        const baseThickness = height * ribbon.thicknessRatio;
        const tPhase = t * ribbon.speed + ribbon.phase + parallaxPhase;

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = startX + u * spanX;

          const slopeOffset = (0.5 - u) * height * 0.32;
          const wavePrimary =
            Math.sin(u * Math.PI * ribbon.freq1 + tPhase) * ribbon.amp1;
          const waveSecondary =
            Math.cos(u * Math.PI * ribbon.freq2 - tPhase * 0.65) * ribbon.amp2;

          const dxCursor = u - smoothX;
          const ripple =
            smoothHover *
            Math.exp(-(dxCursor * dxCursor) / 0.11) *
            offsetNormY *
            16 *
            ribbon.depth;

          const twist =
            0.58 +
            0.42 * Math.sin(u * Math.PI * 1.35 + tPhase * 0.75 + ribbon.phase);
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

        // Crisp luminous silk specular ridge highlight
        ctx.beginPath();
        ctx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length - 1; i++) {
          const xc = (topPoints[i][0] + topPoints[i + 1][0]) * 0.5;
          const yc = (topPoints[i][1] + topPoints[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(topPoints[i][0], topPoints[i][1], xc, yc);
        }
        ctx.strokeStyle = ribbon.highlightColor;
        ctx.lineWidth = ribbon.highlightWidth;
        ctx.stroke();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const pointer = pointerRef?.current;
      const targetX = pointer?.active ? pointer.x : 0.68;
      const targetY = pointer?.active ? pointer.y : 0.44;
      const targetHover = pointer?.active ? 1 : 0;

      smoothX += (targetX - smoothX) * 0.024;
      smoothY += (targetY - smoothY) * 0.024;
      smoothHover += (targetHover - smoothHover) * 0.022;

      time += 0.002;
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
