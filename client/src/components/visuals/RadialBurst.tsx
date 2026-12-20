"use client";

import { type RefObject, useEffect, useRef } from "react";

export interface RadialBurstPointer {
  x: number;
  y: number;
  active: boolean;
  velocity: number;
}

interface RaySpec {
  angle: number;
  lengthScale: number;
  baseAlpha: number;
  width: number;
  color: string;
  phase: number;
}

interface PhotonSpec {
  rayIndex: number;
  progress: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

// Luminous Artwork Spectrum: Bright Teal, Electric Cyan, Soft Cobalt-Blue, Crisp White
const RAY_COLORS = [
  "rgba(0, 179, 164, 1)", // Bright Teal
  "rgba(34, 211, 238, 1)", // Electric Cyan
  "rgba(6, 182, 212, 1)", // Cyan
  "rgba(59, 130, 246, 0.92)", // Soft Cobalt-Blue
  "rgba(99, 102, 241, 0.78)", // Crisp Indigo ray
  "rgba(255, 255, 255, 0.85)", // Crisp White core ray
] as const;

const PHOTON_COLORS = [
  "#00B3A4",
  "#22D3EE",
  "#38BDF8",
  "#60A5FA",
  "#FFFFFF",
] as const;

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function angleDelta(a: number, b: number) {
  let diff = a - b;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

/**
 * Meditative, water-like mouse-reactive radial light horizon enriched with
 * Bright Teal, Electric Cyan, soft Cobalt-Blue, crisp white, and a subtle warm horizon core.
 */
export function RadialBurst({
  className,
  pointerRef,
}: {
  className?: string;
  pointerRef?: RefObject<RadialBurstPointer>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const rand = createSeededRandom(202604);
    const rayCount = 70;
    const rays: RaySpec[] = [];

    for (let i = 0; i < rayCount; i++) {
      const u = i / (rayCount - 1);
      const baseAngle = -Math.PI * (0.04 + u * 0.92);
      const jitter = (rand() - 0.5) * 0.022;
      const centerWeight = Math.sin(u * Math.PI);

      rays.push({
        angle: baseAngle + jitter,
        lengthScale: 0.74 + rand() * 0.44,
        baseAlpha: 0.07 + centerWeight * 0.16 + rand() * 0.07,
        width: 0.62 + rand() * 0.68,
        color: RAY_COLORS[Math.floor(rand() * RAY_COLORS.length)],
        phase: rand() * Math.PI * 2,
      });
    }

    const photonCount = 26;
    const photons: PhotonSpec[] = [];
    for (let i = 0; i < photonCount; i++) {
      // Reserve ~10% of photons for subtle warm Amber/Coral focal sparkles
      const isWarmAccent = i % 10 === 3;
      photons.push({
        rayIndex: Math.floor(rand() * rayCount),
        progress: rand(),
        speed: 0.00085 + rand() * 0.0014,
        size: 1.2 + rand() * 1.2,
        color: isWarmAccent
          ? i % 2 === 0
            ? "#F59E0B"
            : "#FB7185"
          : PHOTON_COLORS[Math.floor(rand() * PHOTON_COLORS.length)],
        alpha: 0.5 + rand() * 0.4,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let rafId: number | null = null;
    let isVisible = true;

    let smoothX = 0.5;
    let smoothY = 0.5;
    let smoothHover = 0;
    let smoothVelocity = 0;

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

      const originX = width * 0.5 + (smoothX - 0.5) * width * 0.24 * smoothHover;
      const originY =
        height * 1.16 + (smoothY - 0.5) * height * 0.12 * smoothHover;
      const maxRayLen = Math.hypot(width * 0.72, height * 1.32);

      const cursorPxX = smoothX * width;
      const cursorPxY = smoothY * height;
      const cursorAngle = Math.atan2(cursorPxY - originY, cursorPxX - originX);

      // Luminous outer Cyan + Cobalt + Teal horizon bloom
      const horizonGlow = ctx.createRadialGradient(
        originX,
        originY,
        8,
        originX,
        originY,
        Math.max(width * 0.58, height * 1.15)
      );
      horizonGlow.addColorStop(
        0,
        `rgba(34, 211, 238, ${(0.34 + smoothHover * 0.08).toFixed(3)})`
      );
      horizonGlow.addColorStop(
        0.24,
        `rgba(0, 179, 164, ${(0.22 + smoothHover * 0.06).toFixed(3)})`
      );
      horizonGlow.addColorStop(0.52, "rgba(37, 99, 235, 0.12)");
      horizonGlow.addColorStop(1, "rgba(11, 31, 51, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);

      // Very faint warm Amber/Coral glow tucked strictly at the bottom-center origin
      const warmCore = ctx.createRadialGradient(
        originX,
        originY,
        4,
        originX,
        originY,
        Math.min(width * 0.24, height * 0.52)
      );
      warmCore.addColorStop(0, "rgba(245, 158, 11, 0.16)");
      warmCore.addColorStop(0.45, "rgba(251, 113, 133, 0.07)");
      warmCore.addColorStop(1, "rgba(11, 31, 51, 0)");
      ctx.fillStyle = warmCore;
      ctx.fillRect(0, 0, width, height);

      // Interactive cursor spotlight glow in Electric Cyan / Cobalt
      if (smoothHover > 0.01) {
        const cursorRadius = Math.max(200, Math.min(width, height) * 0.58);
        const cursorGlow = ctx.createRadialGradient(
          cursorPxX,
          cursorPxY,
          4,
          cursorPxX,
          cursorPxY,
          cursorRadius
        );
        cursorGlow.addColorStop(
          0,
          `rgba(34, 211, 238, ${(0.14 * smoothHover).toFixed(3)})`
        );
        cursorGlow.addColorStop(
          0.48,
          `rgba(59, 130, 246, ${(0.06 * smoothHover).toFixed(3)})`
        );
        cursorGlow.addColorStop(1, "rgba(11, 31, 51, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      const dynamicAngles: number[] = new Array(rayCount);
      const dynamicBoosts: number[] = new Array(rayCount);

      for (let i = 0; i < rayCount; i++) {
        const ray = rays[i];
        const delta = angleDelta(cursorAngle, ray.angle);
        const absDelta = Math.abs(delta);

        const proximity =
          smoothHover * Math.exp(-(absDelta * absDelta) / 0.16);
        const bend = delta * proximity * 0.1;
        const finalAngle = ray.angle + bend;

        dynamicAngles[i] = finalAngle;
        dynamicBoosts[i] = proximity;

        const len = maxRayLen * (ray.lengthScale + proximity * 0.1);
        const endX = originX + Math.cos(finalAngle) * len;
        const endY = originY + Math.sin(finalAngle) * len;

        const breathe = 0.84 + 0.16 * Math.sin(time * 0.36 + ray.phase);
        const alpha = Math.min(
          0.78,
          ray.baseAlpha * breathe + proximity * 0.36
        );

        const rayGrad = ctx.createLinearGradient(originX, originY, endX, endY);
        rayGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
        rayGrad.addColorStop(
          0.2,
          proximity > 0.38 ? "rgba(34, 211, 238, 0.96)" : ray.color
        );
        rayGrad.addColorStop(
          0.74,
          proximity > 0.55 ? "rgba(255, 255, 255, 0.90)" : ray.color
        );
        rayGrad.addColorStop(1, "rgba(11, 31, 51, 0)");

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = ray.width + proximity * 0.75;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();
      }

      for (const photon of photons) {
        const ray = rays[photon.rayIndex];
        const finalAngle = dynamicAngles[photon.rayIndex];
        const boost = dynamicBoosts[photon.rayIndex];

        const len = maxRayLen * (ray.lengthScale + boost * 0.1);
        const dist = photon.progress * len;
        const tailLen = 20 + boost * 15 + smoothVelocity * 10;
        const tailDist = Math.max(0, dist - tailLen);

        const px = originX + Math.cos(finalAngle) * dist;
        const py = originY + Math.sin(finalAngle) * dist;
        const tx = originX + Math.cos(finalAngle) * tailDist;
        const ty = originY + Math.sin(finalAngle) * tailDist;

        const edgeFade = Math.sin(
          Math.min(1, Math.max(0, photon.progress)) * Math.PI
        );
        const alpha = Math.min(0.98, (photon.alpha + boost * 0.32) * edgeFade);
        if (alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = alpha;

        const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
        tailGrad.addColorStop(0, "rgba(34, 211, 238, 0)");
        tailGrad.addColorStop(1, boost > 0.52 ? "#FFFFFF" : photon.color);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = photon.size * (0.88 + boost * 0.28);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = boost > 0.58 ? "#FFFFFF" : photon.color;
        ctx.beginPath();
        ctx.arc(px, py, photon.size * (1 + boost * 0.28), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const pointer = pointerRef?.current;
      const targetX = pointer?.active ? pointer.x : 0.5;
      const targetY = pointer?.active ? pointer.y : 0.5;
      const targetHover = pointer?.active ? 1 : 0;
      const targetVel = pointer?.active ? pointer.velocity : 0;

      smoothX += (targetX - smoothX) * 0.032;
      smoothY += (targetY - smoothY) * 0.032;
      smoothHover += (targetHover - smoothHover) * 0.028;
      smoothVelocity += (targetVel - smoothVelocity) * 0.05;

      if (pointer) {
        pointer.velocity *= 0.92;
      }

      time += 0.014;

      const originX = width * 0.5 + (smoothX - 0.5) * width * 0.24 * smoothHover;
      const originY =
        height * 1.16 + (smoothY - 0.5) * height * 0.12 * smoothHover;
      const cursorAngle = Math.atan2(
        smoothY * height - originY,
        smoothX * width - originX
      );

      for (const photon of photons) {
        const ray = rays[photon.rayIndex];
        const delta = Math.abs(angleDelta(cursorAngle, ray.angle));
        const proximity = smoothHover * Math.exp(-(delta * delta) / 0.16);
        const speedMultiplier = 1 + proximity * 0.85 + smoothVelocity * 0.45;

        photon.progress += photon.speed * speedMultiplier;
        if (photon.progress >= 1) {
          photon.progress = 0.03;
          if (smoothHover > 0.45 && Math.random() < 0.38) {
            const norm = (-cursorAngle / Math.PI - 0.04) / 0.92;
            const targetIdx = Math.round(
              Math.min(1, Math.max(0, norm)) * (rayCount - 1)
            );
            const spread = Math.round((Math.random() - 0.5) * 14);
            photon.rayIndex = Math.min(
              rayCount - 1,
              Math.max(0, targetIdx + spread)
            );
          } else {
            photon.rayIndex = (photon.rayIndex + 7) % rayCount;
          }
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
  }, [pointerRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
