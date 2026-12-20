"use client";

import { type PointerEvent, useEffect, useRef } from "react";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  tone: "navy" | "teal" | "cyan" | "cobalt";
}

interface ArcConnection {
  from: [number, number];
  to: [number, number];
  gradStart: string;
  gradEnd: string;
  glowColor: string;
  hubColor: string;
  pulseColor: string;
  speed: number;
  offset: number;
}

const ARC_CONNECTIONS: readonly ArcConnection[] = [
  // Electric Cyan -> Vivid Indigo arc
  {
    from: [47.5, 19.0],
    to: [51.5, -0.1],
    gradStart: "#22D3EE",
    gradEnd: "#4F46E5",
    glowColor: "rgba(34, 211, 238, 0.24)",
    hubColor: "#06B6D4",
    pulseColor: "#22D3EE",
    speed: 0.11,
    offset: 0.0,
  },
  // Tech Teal -> subtle Warm Coral/Amber pulse arc (warm-vs-cool focal contrast)
  {
    from: [47.5, 19.0],
    to: [40.7, -74.0],
    gradStart: "#00B3A4",
    gradEnd: "#F59E0B",
    glowColor: "rgba(0, 179, 164, 0.22)",
    hubColor: "#FB7185",
    pulseColor: "#F59E0B",
    speed: 0.088,
    offset: 0.36,
  },
  // Vivid Cobalt -> Electric Cyan arc
  {
    from: [47.5, 19.0],
    to: [59.3, 18.0],
    gradStart: "#2563EB",
    gradEnd: "#06B6D4",
    glowColor: "rgba(37, 99, 235, 0.22)",
    hubColor: "#2563EB",
    pulseColor: "#22D3EE",
    speed: 0.125,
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

    // Base Deep Navy & Tech Teal matrix with subtle Electric Cyan & Vivid Cobalt clusters
    const band = Math.sin(x * 3.1 + y * 2.3) * Math.cos(z * 2.7);
    const routeAccent = Math.sin(x * 5.2 - y * 4.1 + z * 3.6);

    let tone: SpherePoint["tone"] = "navy";
    if (routeAccent > 0.78) {
      tone = "cobalt";
    } else if (band > 0.32) {
      tone = "cyan";
    } else if (band > -0.18) {
      tone = "teal";
    }

    points.push({ x, y, z, tone });
  }

  return points;
}

/**
 * Serene, slow-rotating 980-dot particle globe with Luminous Artwork Spectrum accents
 * (Deep Navy & Tech Teal base, Electric Cyan & Cobalt nodes, gradient integration arcs).
 */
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

      interactionRef.current.dragVelocityY = dx * 0.0055;
      interactionRef.current.dragTiltOffset = Math.max(
        -0.4,
        Math.min(0.4, interactionRef.current.dragTiltOffset + dy * 0.003)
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
    let smoothTilt = 0.26;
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
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.4;

      // Crisp Electric Cyan & Cobalt ambient halo behind the sphere
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.14,
        cx,
        cy,
        radius * 1.35
      );
      halo.addColorStop(0, "rgba(34, 211, 238, 0.22)");
      halo.addColorStop(0.5, "rgba(37, 99, 235, 0.08)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(11, 31, 51, 0.08)";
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
          ? 0.26 + Math.pow(dot.z, 0.82) * 0.72
          : 0.025 + Math.pow(depthNorm * 2, 2.2) * 0.1;
        const dotRadius = isFront
          ? 1.12 + dot.z * 0.92
          : 0.65 + depthNorm * 0.6;

        if (dot.tone === "cyan") {
          ctx.fillStyle = `rgba(6, 182, 212, ${alpha.toFixed(3)})`;
        } else if (dot.tone === "cobalt") {
          ctx.fillStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
        } else if (dot.tone === "teal") {
          ctx.fillStyle = `rgba(0, 109, 119, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(11, 31, 51, ${Math.min(1, alpha).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(dot.sx, dot.sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vibrant gradient integration arcs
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
          const altitude = 1 + Math.sin(u * Math.PI) * 0.26;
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
        const arcVis = Math.max(0.16, Math.min(1, (midZ + 0.52) / 1.04));

        const startNode = curvePts[0];
        const endNode = curvePts[curvePts.length - 1];

        ctx.save();
        ctx.globalAlpha = arcVis;

        // Soft contrast under-glow
        ctx.beginPath();
        ctx.moveTo(startNode.sx, startNode.sy);
        for (let i = 1; i < curvePts.length; i++) {
          ctx.lineTo(curvePts[i].sx, curvePts[i].sy);
        }
        ctx.strokeStyle = arc.glowColor;
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.stroke();

        // Crisp multi-stop gradient stroke
        const arcGrad = ctx.createLinearGradient(
          startNode.sx,
          startNode.sy,
          endNode.sx,
          endNode.sy
        );
        arcGrad.addColorStop(0, arc.gradStart);
        arcGrad.addColorStop(1, arc.gradEnd);
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 1.75;
        ctx.stroke();

        // Endpoint hub dots
        for (const node of [startNode, endNode]) {
          if (node.z > -0.25) {
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 4.4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = arc.hubColor;
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Traveling signal dot with crisp white highlight trail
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
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 4.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = arc.pulseColor;
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 2.5, 0, Math.PI * 2);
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
      const hoverSpinBoost = state.hovering ? state.hoverX * 0.0018 : 0;
      const targetTilt =
        0.26 +
        state.dragTiltOffset +
        (state.hovering ? state.hoverY * 0.1 : 0);

      angle += 0.0011 + hoverSpinBoost + state.dragVelocityY;
      smoothTilt += (targetTilt - smoothTilt) * 0.04;

      state.dragVelocityY *= 0.95;
      if (!state.dragging) {
        state.dragTiltOffset *= 0.975;
      }

      arcTime += 0.014;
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
      aria-label="Interactive rotating API integration sphere"
      role="img"
      className={`${className ?? ""} cursor-grab active:cursor-grabbing touch-none`}
    />
  );
}
