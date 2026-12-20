"use client";

import { type RefObject, useEffect, useRef } from "react";

export interface RadialBurstPointer {
  x: number; // Normalized 0..1 within section
  y: number; // Normalized 0..1 within section
  active: boolean;
  velocity: number; // Smoothed cursor speed impulse
}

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

const PHOTON_COLORS = ["#00B3A4", "#5EEAD4", "#7CEBE0", "#FFFFFF"] as const;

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
    const rayCount = 72;
    const rays: RaySpec[] = [];

    for (let i = 0; i < rayCount; i++) {
      const u = i / (rayCount - 1);
      const baseAngle = -Math.PI * (0.04 + u * 0.92);
      const jitter = (rand() - 0.5) * 0.022;
      const centerWeight = Math.sin(u * Math.PI);

      rays.push({
        angle: baseAngle + jitter,
        lengthScale: 0.74 + rand() * 0.44,
        baseAlpha: 0.07 + centerWeight * 0.16 + rand() * 0.08,
        width: 0.65 + rand() * 0.75,
        color: RAY_COLORS[Math.floor(rand() * RAY_COLORS.length)],
        phase: rand() * Math.PI * 2,
      });
    }

    const photonCount = 34;
    const photons: PhotonSpec[] = [];
    for (let i = 0; i < photonCount; i++) {
      photons.push({
        rayIndex: Math.floor(rand() * rayCount),
        progress: rand(),
        speed: 0.0022 + rand() * 0.0038,
        size: 1.2 + rand() * 1.4,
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

    // Smoothly interpolated pointer state (zero React re-renders)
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

      // Origin smoothly shifts horizontally & subtly vertically with cursor
      const originX = width * 0.5 + (smoothX - 0.5) * width * 0.3 * smoothHover;
      const originY =
        height * 1.15 + (smoothY - 0.5) * height * 0.14 * smoothHover;
      const maxRayLen = Math.hypot(width * 0.72, height * 1.32);

      const cursorPxX = smoothX * width;
      const cursorPxY = smoothY * height;
      const cursorAngle = Math.atan2(cursorPxY - originY, cursorPxX - originX);

      // Soft luminous horizon core glow tracking the shifted focal point
      const horizonGlow = ctx.createRadialGradient(
        originX,
        originY,
        8,
        originX,
        originY,
        Math.max(width * 0.56, height * 1.1)
      );
      horizonGlow.addColorStop(
        0,
        `rgba(124, 235, 224, ${(0.34 + smoothHover * 0.1).toFixed(3)})`
      );
      horizonGlow.addColorStop(
        0.24,
        `rgba(0, 179, 164, ${(0.2 + smoothHover * 0.06).toFixed(3)})`
      );
      horizonGlow.addColorStop(0.55, "rgba(0, 109, 119, 0.10)");
      horizonGlow.addColorStop(1, "rgba(11, 31, 51, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);

      // Subtle interactive cursor spotlight glow in Aqua/Teal
      if (smoothHover > 0.01) {
        const cursorRadius = Math.max(180, Math.min(width, height) * 0.55);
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
          `rgba(124, 235, 224, ${(0.15 * smoothHover).toFixed(3)})`
        );
        cursorGlow.addColorStop(
          0.45,
          `rgba(0, 179, 164, ${(0.07 * smoothHover).toFixed(3)})`
        );
        cursorGlow.addColorStop(1, "rgba(11, 31, 51, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Compute dynamic per-ray angles & cursor proximity illumination
      const dynamicAngles: number[] = new Array(rayCount);
      const dynamicBoosts: number[] = new Array(rayCount);

      for (let i = 0; i < rayCount; i++) {
        const ray = rays[i];
        const delta = angleDelta(cursorAngle, ray.angle);
        const absDelta = Math.abs(delta);

        // Smooth Gaussian spotlight around cursor angle (~22 deg half-width)
        const proximity =
          smoothHover * Math.exp(-(absDelta * absDelta) / 0.12);

        // Gentle magnetic attraction toward cursor direction
        const bend = delta * proximity * 0.14;
        const finalAngle = ray.angle + bend;

        dynamicAngles[i] = finalAngle;
        dynamicBoosts[i] = proximity;

        const len = maxRayLen * (ray.lengthScale + proximity * 0.14);
        const endX = originX + Math.cos(finalAngle) * len;
        const endY = originY + Math.sin(finalAngle) * len;

        const breathe = 0.8 + 0.2 * Math.sin(time * 0.9 + ray.phase);
        const alpha = Math.min(
          0.82,
          ray.baseAlpha * breathe + proximity * 0.42
        );

        const rayGrad = ctx.createLinearGradient(originX, originY, endX, endY);
        rayGrad.addColorStop(0, "rgba(124, 235, 224, 0)");
        rayGrad.addColorStop(
          0.18,
          proximity > 0.35 ? "rgba(124, 235, 224, 1)" : ray.color
        );
        rayGrad.addColorStop(
          0.72,
          proximity > 0.5 ? "rgba(255, 255, 255, 0.92)" : ray.color
        );
        rayGrad.addColorStop(1, "rgba(11, 31, 51, 0)");

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = ray.width + proximity * 0.95;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();
      }

      // Draw traveling photon dots along the live bent rays
      for (const photon of photons) {
        const ray = rays[photon.rayIndex];
        const finalAngle = dynamicAngles[photon.rayIndex];
        const boost = dynamicBoosts[photon.rayIndex];

        const len = maxRayLen * (ray.lengthScale + boost * 0.14);
        const dist = photon.progress * len;
        const tailLen = 22 + boost * 18 + smoothVelocity * 16;
        const tailDist = Math.max(0, dist - tailLen);

        const px = originX + Math.cos(finalAngle) * dist;
        const py = originY + Math.sin(finalAngle) * dist;
        const tx = originX + Math.cos(finalAngle) * tailDist;
        const ty = originY + Math.sin(finalAngle) * tailDist;

        const edgeFade = Math.sin(
          Math.min(1, Math.max(0, photon.progress)) * Math.PI
        );
        const alpha = Math.min(1, (photon.alpha + boost * 0.35) * edgeFade);
        if (alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = alpha;

        const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
        tailGrad.addColorStop(0, "rgba(94, 234, 212, 0)");
        tailGrad.addColorStop(1, boost > 0.45 ? "#FFFFFF" : photon.color);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = photon.size * (0.9 + boost * 0.35);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = boost > 0.5 ? "#FFFFFF" : photon.color;
        ctx.beginPath();
        ctx.arc(px, py, photon.size * (1 + boost * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      // Smooth spring-like lerp toward live pointer coordinates
      const pointer = pointerRef?.current;
      const targetX = pointer?.active ? pointer.x : 0.5;
      const targetY = pointer?.active ? pointer.y : 0.5;
      const targetHover = pointer?.active ? 1 : 0;
      const targetVel = pointer?.active ? pointer.velocity : 0;

      smoothX += (targetX - smoothX) * 0.09;
      smoothY += (targetY - smoothY) * 0.09;
      smoothHover += (targetHover - smoothHover) * 0.08;
      smoothVelocity += (targetVel - smoothVelocity) * 0.12;

      if (pointer) {
        pointer.velocity *= 0.88;
      }

      time += 0.016;

      // Advance photons with subtle speed boost near active cursor rays
      const originX = width * 0.5 + (smoothX - 0.5) * width * 0.3 * smoothHover;
      const originY =
        height * 1.15 + (smoothY - 0.5) * height * 0.14 * smoothHover;
      const cursorAngle = Math.atan2(
        smoothY * height - originY,
        smoothX * width - originX
      );

      for (const photon of photons) {
        const ray = rays[photon.rayIndex];
        const delta = Math.abs(angleDelta(cursorAngle, ray.angle));
        const proximity = smoothHover * Math.exp(-(delta * delta) / 0.12);
        const speedMultiplier = 1 + proximity * 1.45 + smoothVelocity * 0.9;

        photon.progress += photon.speed * speedMultiplier;
        if (photon.progress >= 1) {
          photon.progress = 0.03;
          // Slightly bias respawned photons toward active cursor quadrant when hovering
          if (smoothHover > 0.45 && Math.random() < 0.45) {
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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
