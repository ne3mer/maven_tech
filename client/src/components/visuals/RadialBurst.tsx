"use client";

import { useEffect, useRef } from "react";

interface RaySpec {
  angle: number; // Radians fanning upward (-PI to 0)
  lengthScale: number;
  baseAlpha: number;
  width: number;
  color: string;
  phase: number;
}

interface PhotonSpec {
  rayIndex: number;
  progress: number; // 0 (horizon) -> 1 (outer edge)
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

const RAY_COLORS = [
  "rgba(0, 179, 164, 1)", // Bright Teal
  "rgba(45, 212, 191, 1)", // Luminous Cyan
  "rgba(0, 109, 119, 1)", // Tech Teal
  "rgba(124, 235, 224, 1)", // Aqua
  "rgba(255, 255, 255, 0.85)", // Soft White core ray
] as const;

const PHOTON_COLORS = [
  "#00B3A4",
  "#5EEAD4",
  "#7CEBE0",
  "#FFFFFF",
] as const;

// Deterministic PRNG so visual distribution is consistent and balanced across renders
function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function RadialBurst({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const rand = createSeededRandom(202604);
    const rayCount = 68;
    const rays: RaySpec[] = [];

    for (let i = 0; i < rayCount; i++) {
      const u = i / (rayCount - 1);
      // Fan upward from -172 deg to -8 deg
      const baseAngle = -Math.PI * (0.04 + u * 0.92);
      const jitter = (rand() - 0.5) * 0.025;
      const centerWeight = Math.sin(u * Math.PI); // Brighter toward center fan

      rays.push({
        angle: baseAngle + jitter,
        lengthScale: 0.72 + rand() * 0.45,
        baseAlpha: 0.07 + centerWeight * 0.16 + rand() * 0.08,
        width: 0.65 + rand() * 0.75,
        color: RAY_COLORS[Math.floor(rand() * RAY_COLORS.length)],
        phase: rand() * Math.PI * 2,
      });
    }

    const photonCount = 30;
    const photons: PhotonSpec[] = [];
    for (let i = 0; i < photonCount; i++) {
      photons.push({
        rayIndex: Math.floor(rand() * rayCount),
        progress: rand(),
        speed: 0.0022 + rand() * 0.0038,
        size: 1.2 + rand() * 1.35,
        color: PHOTON_COLORS[Math.floor(rand() * PHOTON_COLORS.length)],
        alpha: 0.55 + rand() * 0.42,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let rafId: number | null = null;
    let isVisible = true;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function drawFrame() {
      if (!ctx || width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const originX = width * 0.5;
      const originY = height * 1.16;
      const maxRayLen = Math.hypot(width * 0.62, height * 1.22);

      // Soft luminous horizon core glow at bottom center
      const horizonGlow = ctx.createRadialGradient(
        originX,
        originY,
        8,
        originX,
        originY,
        Math.max(width * 0.52, height * 1.05)
      );
      horizonGlow.addColorStop(0, "rgba(124, 235, 224, 0.34)");
      horizonGlow.addColorStop(0.24, "rgba(0, 179, 164, 0.20)");
      horizonGlow.addColorStop(0.55, "rgba(0, 109, 119, 0.10)");
      horizonGlow.addColorStop(1, "rgba(11, 31, 51, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw razor-thin radial rays
      for (const ray of rays) {
        const len = maxRayLen * ray.lengthScale;
        const endX = originX + Math.cos(ray.angle) * len;
        const endY = originY + Math.sin(ray.angle) * len;

        const breathe = 0.8 + 0.2 * Math.sin(time * 0.9 + ray.phase);
        const alpha = ray.baseAlpha * breathe;

        const rayGrad = ctx.createLinearGradient(originX, originY, endX, endY);
        rayGrad.addColorStop(0, "rgba(124, 235, 224, 0)");
        rayGrad.addColorStop(0.18, ray.color);
        rayGrad.addColorStop(0.75, ray.color);
        rayGrad.addColorStop(1, "rgba(11, 31, 51, 0)");

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = ray.width;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();
      }

      // Draw traveling photon dots with tiny luminous tails along rays
      for (const photon of photons) {
        const ray = rays[photon.rayIndex];
        const len = maxRayLen * ray.lengthScale;
        const dist = photon.progress * len;
        const tailDist = Math.max(0, dist - 22);

        const px = originX + Math.cos(ray.angle) * dist;
        const py = originY + Math.sin(ray.angle) * dist;
        const tx = originX + Math.cos(ray.angle) * tailDist;
        const ty = originY + Math.sin(ray.angle) * tailDist;

        // Smooth fade-in near horizon and fade-out near edge
        const edgeFade =
          Math.sin(Math.min(1, Math.max(0, photon.progress)) * Math.PI);
        const alpha = photon.alpha * edgeFade;
        if (alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Delicate luminous tail
        const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
        tailGrad.addColorStop(0, "rgba(94, 234, 212, 0)");
        tailGrad.addColorStop(1, photon.color);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = photon.size * 0.9;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Crisp photon core
        ctx.fillStyle = photon.color;
        ctx.beginPath();
        ctx.arc(px, py, photon.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }
      time += 0.016;
      for (const photon of photons) {
        photon.progress += photon.speed;
        if (photon.progress >= 1) {
          photon.progress = 0.04;
          photon.rayIndex = (photon.rayIndex + 7) % rayCount;
        }
      }
      drawFrame();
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
        drawFrame();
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
