"use client";

import { type PointerEvent, useEffect, useRef } from "react";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  tone: "navy" | "teal" | "bright";
}

interface ArcConnection {
  from: [number, number]; // [latDeg, lonDeg]
  to: [number, number];
  strokeColor: string;
  glowColor: string;
  dotColor: string;
  speed: number;
  offset: number;
}

const ARC_CONNECTIONS: readonly ArcConnection[] = [
  // Central Europe -> Western Europe Hub
  {
    from: [47.5, 19.0],
    to: [51.5, -0.1],
    strokeColor: "rgba(0, 179, 164, 0.92)",
    glowColor: "rgba(0, 179, 164, 0.22)",
    dotColor: "#00B3A4",
    speed: 0.24,
    offset: 0.0,
  },
  // Central Europe -> North America Cloud Node
  {
    from: [47.5, 19.0],
    to: [40.7, -74.0],
    strokeColor: "rgba(37, 99, 235, 0.82)",
    glowColor: "rgba(37, 99, 235, 0.18)",
    dotColor: "#2563EB",
    speed: 0.19,
    offset: 0.36,
  },
  // Central Europe -> Nordics / API Hub
  {
    from: [47.5, 19.0],
    to: [59.3, 18.0],
    strokeColor: "rgba(0, 109, 119, 0.90)",
    glowColor: "rgba(0, 109, 119, 0.20)",
    dotColor: "#2DD4BF",
    speed: 0.27,
    offset: 0.68,
  },
];

function latLonToVec(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return [cosLat * Math.sin(lon), -Math.sin(lat), cosLat * Math.cos(lon)];
}

function generateFibonacciSphere(count: number): SpherePoint[] {
  const points: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const band = Math.sin(x * 3.1 + y * 2.3) * Math.cos(z * 2.7);
    const tone: SpherePoint["tone"] =
      band > 0.3 ? "bright" : band > -0.18 ? "teal" : "navy";

    points.push({ x, y, z, tone });
  }

  return points;
}

export function ParticleGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const interactionRef = useRef({
    hoverX: 0,
    hoverY: 0,
    hovering: false,
    dragging: false,
    lastClientX: 0,
    lastClientY: 0,
    dragVelocityY: 0,
    dragTiltOffset: 0,
  });

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    interactionRef.current.dragging = true;
    interactionRef.current.lastClientX = event.clientX;
    interactionRef.current.lastClientY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      interactionRef.current.hoverX =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      interactionRef.current.hoverY =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      interactionRef.current.hovering = true;
    }

    if (interactionRef.current.dragging) {
      const dx = event.clientX - interactionRef.current.lastClientX;
      const dy = event.clientY - interactionRef.current.lastClientY;
      interactionRef.current.lastClientX = event.clientX;
      interactionRef.current.lastClientY = event.clientY;

      interactionRef.current.dragVelocityY = dx * 0.0085;
      interactionRef.current.dragTiltOffset = Math.max(
        -0.45,
        Math.min(0.45, interactionRef.current.dragTiltOffset + dy * 0.004)
      );
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLCanvasElement>) {
    interactionRef.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handlePointerLeave() {
    interactionRef.current.hovering = false;
    interactionRef.current.dragging = false;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const points = generateFibonacciSphere(980);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let angle = -0.35;
    let smoothTilt = 0.28;
    let arcTime = 0.25;
    let rafId: number | null = null;
    let isVisible = true;

    function project(
      x: number,
      y: number,
      z: number,
      rotY: number,
      tiltX: number,
      cx: number,
      cy: number,
      radius: number
    ) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosTilt = Math.cos(tiltX);
      const sinTilt = Math.sin(tiltX);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const y2 = y * cosTilt - z1 * sinTilt;
      const z2 = y * sinTilt + z1 * cosTilt;

      const perspective = 3.2 / (3.2 - z2 * 0.45);
      return {
        sx: cx + x1 * radius * perspective,
        sy: cy + y2 * radius * perspective,
        z: z2,
      };
    }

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

      const cx = width * 0.5;
      const cy = height * 0.48;
      const radius = Math.min(width, height) * 0.4;

      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.15,
        cx,
        cy,
        radius * 1.32
      );
      halo.addColorStop(0, "rgba(230, 247, 245, 0.85)");
      halo.addColorStop(0.55, "rgba(239, 246, 255, 0.42)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(11, 31, 51, 0.11)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
      ctx.stroke();

      const projected = points.map((pt) => {
        const p = project(pt.x, pt.y, pt.z, angle, smoothTilt, cx, cy, radius);
        return { ...p, tone: pt.tone };
      });
      projected.sort((a, b) => a.z - b.z);

      for (const dot of projected) {
        const depthNorm = (dot.z + 1) * 0.5;
        const isFront = dot.z >= 0;
        const alpha = isFront
          ? 0.28 + Math.pow(dot.z, 0.82) * 0.7
          : 0.03 + Math.pow(depthNorm * 2, 2.2) * 0.12;
        const dotRadius = isFront
          ? 1.15 + dot.z * 0.95
          : 0.65 + depthNorm * 0.65;

        if (dot.tone === "bright") {
          ctx.fillStyle = `rgba(0, 179, 164, ${alpha.toFixed(3)})`;
        } else if (dot.tone === "teal") {
          ctx.fillStyle = `rgba(0, 109, 119, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(11, 31, 51, ${Math.min(1, alpha * 1.02).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(dot.sx, dot.sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const arc of ARC_CONNECTIONS) {
        const vA = latLonToVec(arc.from[0], arc.from[1]);
        const vB = latLonToVec(arc.to[0], arc.to[1]);

        const arcSteps = 32;
        const curvePts: Array<{ sx: number; sy: number; z: number }> = [];

        for (let i = 0; i <= arcSteps; i++) {
          const u = i / arcSteps;
          const lx = vA[0] * (1 - u) + vB[0] * u;
          const ly = vA[1] * (1 - u) + vB[1] * u;
          const lz = vA[2] * (1 - u) + vB[2] * u;
          const len = Math.hypot(lx, ly, lz) || 1;
          const altitude = 1 + Math.sin(u * Math.PI) * 0.27;
          curvePts.push(
            project(
              (lx / len) * altitude,
              (ly / len) * altitude,
              (lz / len) * altitude,
              angle,
              smoothTilt,
              cx,
              cy,
              radius
            )
          );
        }

        const midZ = curvePts[Math.floor(arcSteps / 2)].z;
        const arcVis = Math.max(0.16, Math.min(1, (midZ + 0.52) / 1.05));

        ctx.save();
        ctx.globalAlpha = arcVis;

        ctx.beginPath();
        ctx.moveTo(curvePts[0].sx, curvePts[0].sy);
        for (let i = 1; i < curvePts.length; i++) {
          ctx.lineTo(curvePts[i].sx, curvePts[i].sy);
        }
        ctx.strokeStyle = arc.glowColor;
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.strokeStyle = arc.strokeColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        const startNode = curvePts[0];
        const endNode = curvePts[curvePts.length - 1];
        for (const node of [startNode, endNode]) {
          if (node.z > -0.25) {
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 4.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = arc.dotColor;
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 2.75, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        const progress = (arcTime * arc.speed + arc.offset) % 1;
        const idx = Math.min(
          curvePts.length - 1,
          Math.floor(progress * (curvePts.length - 1))
        );
        const trailStart = Math.max(0, idx - 5);
        const pulsePt = curvePts[idx];

        if (pulsePt.z > -0.2) {
          ctx.beginPath();
          ctx.moveTo(curvePts[trailStart].sx, curvePts[trailStart].sy);
          for (let i = trailStart + 1; i <= idx; i++) {
            ctx.lineTo(curvePts[i].sx, curvePts[i].sy);
          }
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2.4;
          ctx.stroke();

          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = arc.dotColor;
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const state = interactionRef.current;
      const hoverSpinBoost = state.hovering ? state.hoverX * 0.0045 : 0;
      const targetTilt =
        0.28 +
        state.dragTiltOffset +
        (state.hovering ? state.hoverY * 0.14 : 0);

      angle += 0.003 + hoverSpinBoost + state.dragVelocityY;
      smoothTilt += (targetTilt - smoothTilt) * 0.08;

      // Natural inertia decay after dragging
      state.dragVelocityY *= 0.92;
      if (!state.dragging) {
        state.dragTiltOffset *= 0.96;
      }

      arcTime += 0.016;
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
      { threshold: 0.05 }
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
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive rotating global API integration network"
      role="img"
      className={`${className ?? ""} cursor-grab active:cursor-grabbing touch-none`}
    />
  );
}
