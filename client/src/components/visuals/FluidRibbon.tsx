"use client";

import { useEffect, useRef } from "react";

interface RibbonSpec {
  baseYRatio: number;
  thicknessRatio: number;
  amp1: number;
  amp2: number;
  freq1: number;
  freq2: number;
  phase: number;
  speed: number;
  stops: readonly [number, string][];
  highlightColor: string;
  highlightOpacity: number;
}

const RIBBONS: readonly RibbonSpec[] = [
  // Deep foundational oceanic sweep
  {
    baseYRatio: 0.44,
    thicknessRatio: 0.25,
    amp1: 42,
    amp2: 20,
    freq1: 1.55,
    freq2: 2.9,
    phase: 0.2,
    speed: 0.55,
    stops: [
      [0, "rgba(11, 31, 51, 0.92)"],
      [0.45, "rgba(14, 59, 92, 0.90)"],
      [0.82, "rgba(0, 109, 119, 0.85)"],
      [1, "rgba(0, 179, 164, 0.72)"],
    ],
    highlightColor: "rgba(124, 235, 224, 0.45)",
    highlightOpacity: 0.45,
  },
  // Rich Oceanic Blue to Electric Cobalt fold accent
  {
    baseYRatio: 0.34,
    thicknessRatio: 0.21,
    amp1: 38,
    amp2: 18,
    freq1: 1.85,
    freq2: 3.3,
    phase: 1.15,
    speed: 0.68,
    stops: [
      [0, "rgba(14, 59, 92, 0.88)"],
      [0.4, "rgba(37, 99, 235, 0.52)"],
      [0.75, "rgba(0, 109, 119, 0.82)"],
      [1, "rgba(45, 212, 191, 0.78)"],
    ],
    highlightColor: "rgba(124, 235, 224, 0.58)",
    highlightOpacity: 0.55,
  },
  // Primary Tech Teal -> Bright Teal silk ribbon
  {
    baseYRatio: 0.56,
    thicknessRatio: 0.19,
    amp1: 46,
    amp2: 22,
    freq1: 1.4,
    freq2: 2.6,
    phase: 2.25,
    speed: 0.62,
    stops: [
      [0, "rgba(0, 109, 119, 0.86)"],
      [0.5, "rgba(0, 179, 164, 0.86)"],
      [0.85, "rgba(45, 212, 191, 0.82)"],
      [1, "rgba(124, 235, 224, 0.75)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.65)",
    highlightOpacity: 0.65,
  },
  // Upper sweeping Bright Teal -> Luminous Aqua highlight wave
  {
    baseYRatio: 0.24,
    thicknessRatio: 0.15,
    amp1: 32,
    amp2: 16,
    freq1: 2.05,
    freq2: 3.7,
    phase: 3.4,
    speed: 0.74,
    stops: [
      [0, "rgba(0, 109, 119, 0.72)"],
      [0.52, "rgba(0, 179, 164, 0.80)"],
      [1, "rgba(124, 235, 224, 0.82)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.78)",
    highlightOpacity: 0.75,
  },
  // Lower crisp Navy -> Teal architectural under-ribbon
  {
    baseYRatio: 0.71,
    thicknessRatio: 0.16,
    amp1: 34,
    amp2: 14,
    freq1: 1.7,
    freq2: 3.1,
    phase: 4.5,
    speed: 0.5,
    stops: [
      [0, "rgba(11, 31, 51, 0.85)"],
      [0.55, "rgba(14, 59, 92, 0.78)"],
      [1, "rgba(0, 179, 164, 0.68)"],
    ],
    highlightColor: "rgba(45, 212, 191, 0.55)",
    highlightOpacity: 0.55,
  },
  // Delicate luminous specular silk veil
  {
    baseYRatio: 0.48,
    thicknessRatio: 0.09,
    amp1: 50,
    amp2: 18,
    freq1: 1.65,
    freq2: 3.45,
    phase: 5.3,
    speed: 0.82,
    stops: [
      [0, "rgba(45, 212, 191, 0.42)"],
      [0.5, "rgba(124, 235, 224, 0.68)"],
      [1, "rgba(255, 255, 255, 0.52)"],
    ],
    highlightColor: "rgba(255, 255, 255, 0.85)",
    highlightOpacity: 0.8,
  },
];

export function FluidRibbon({ className }: { className?: string }) {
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
    let time = 1.6; // Composed initial phase for static / first frame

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

      // Subtle atmospheric aqua/teal glow tucked into upper-right corner
      const glow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.22,
        10,
        width * 0.76,
        height * 0.34,
        Math.max(width, height) * 0.72
      );
      glow.addColorStop(0, "rgba(124, 235, 224, 0.22)");
      glow.addColorStop(0.45, "rgba(0, 179, 164, 0.08)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const steps = 48;
      // Diagonal sweep angle: starts higher on the left edge of the ribbon canvas and sweeps across to right
      const startX = -width * 0.08;
      const endX = width * 1.08;
      const spanX = endX - startX;

      for (const ribbon of RIBBONS) {
        const topPoints: Array<[number, number]> = [];
        const bottomPoints: Array<[number, number]> = [];

        const baseCenterY = height * ribbon.baseYRatio;
        const baseThickness = height * ribbon.thicknessRatio;
        const tPhase = t * ribbon.speed + ribbon.phase;

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = startX + u * spanX;

          // Gentle upward-right diagonal sweep with organic dual-harmonic silk waves
          const slopeOffset = (0.5 - u) * height * 0.36;
          const wavePrimary =
            Math.sin(u * Math.PI * ribbon.freq1 + tPhase) * ribbon.amp1;
          const waveSecondary =
            Math.cos(u * Math.PI * ribbon.freq2 - tPhase * 0.7) * ribbon.amp2;

          // Ribbon twists softly in apparent width to evoke 3D curved silk planes
          const twist =
            0.55 +
            0.45 * Math.sin(u * Math.PI * 1.45 + tPhase * 0.85 + ribbon.phase);
          const halfThick = baseThickness * 0.5 * twist;

          const centerY = baseCenterY + slopeOffset + wavePrimary + waveSecondary;
          topPoints.push([x, centerY - halfThick]);
          bottomPoints.push([x, centerY + halfThick]);
        }

        // Fill smooth closed silk ribbon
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

        // Crisp silk specular ridge line along upper crest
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
