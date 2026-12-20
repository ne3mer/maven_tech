"use client";

import { useEffect, useRef } from "react";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  tone: "navy" | "teal" | "bright";
}

interface ArcConnection {
  from: [number, number]; // [latDeg, lonDeg]
  to: [number, number];
  color: string;
  dotColor: string;
  speed: number;
  offset: number;
}

const ARC_CONNECTIONS: readonly ArcConnection[] = [
  // Budapest / Central Europe -> Western Europe Hub
  {
    from: [47.5, 19.0],
    to: [51.5, -0.1],
    color: "rgba(0, 179, 164, 0.72)",
    dotColor: "#2DD4BF",
    speed: 0.24,
    offset: 0.0,
  },
  // Central Europe -> North America Cloud Node
  {
    from: [47.5, 19.0],
    to: [40.7, -74.0],
    color: "rgba(0, 109, 119, 0.65)",
    dotColor: "#2563EB",
    speed: 0.19,
    offset: 0.38,
  },
  // Central Europe -> Nordics / API Hub
  {
    from: [47.5, 19.0],
    to: [59.3, 18.0],
    color: "rgba(45, 212, 191, 0.78)",
    dotColor: "#00B3A4",
    speed: 0.28,
    offset: 0.66,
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

    // Subtle organic clustering feel via deterministic harmonic tone selection
    const band = Math.sin(x * 3.2 + y * 2.4) * Math.cos(z * 2.8);
    const tone: SpherePoint["tone"] =
      band > 0.35 ? "bright" : band > -0.15 ? "teal" : "navy";

    points.push({ x, y, z, tone });
  }

  return points;
}

export function ParticleGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const points = generateFibonacciSphere(520);
    const tiltX = 0.28; // ~16 deg axial tilt
    const cosTilt = Math.cos(tiltX);
    const sinTilt = Math.sin(tiltX);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let angle = -0.35;
    let arcTime = 0.25;
    let rafId: number | null = null;
    let isVisible = true;

    function project(
      x: number,
      y: number,
      z: number,
      rotY: number,
      cx: number,
      cy: number,
      radius: number
    ) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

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
      const cy = height * 0.52;
      const radius = Math.min(width, height) * 0.39;

      // Subtle icy-teal halo behind sphere
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.2,
        cx,
        cy,
        radius * 1.28
      );
      halo.addColorStop(0, "rgba(230, 247, 245, 0.7)");
      halo.addColorStop(0.65, "rgba(239, 246, 255, 0.35)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital hairline ring
      ctx.strokeStyle = "rgba(0, 109, 119, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
      ctx.stroke();

      // Project and depth-sort sphere micro-dots
      const projected = points.map((pt) => {
        const p = project(pt.x, pt.y, pt.z, angle, cx, cy, radius);
        return { ...p, tone: pt.tone };
      });
      projected.sort((a, b) => a.z - b.z);

      for (const dot of projected) {
        const depthNorm = (dot.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = 0.08 + Math.pow(depthNorm, 1.65) * 0.84;
        const dotRadius = 0.95 + depthNorm * 1.05;

        if (dot.tone === "bright") {
          ctx.fillStyle = `rgba(0, 179, 164, ${alpha.toFixed(3)})`;
        } else if (dot.tone === "teal") {
          ctx.fillStyle = `rgba(0, 109, 119, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(11, 31, 51, ${(alpha * 0.92).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(dot.sx, dot.sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw animated elevated 3D integration arcs between key nodes
      for (const arc of ARC_CONNECTIONS) {
        const vA = latLonToVec(arc.from[0], arc.from[1]);
        const vB = latLonToVec(arc.to[0], arc.to[1]);

        const arcSteps = 28;
        const curvePts: Array<{ sx: number; sy: number; z: number }> = [];

        for (let i = 0; i <= arcSteps; i++) {
          const u = i / arcSteps;
          // Linear interpolation normalized back to sphere + smooth altitude lift
          const lx = vA[0] * (1 - u) + vB[0] * u;
          const ly = vA[1] * (1 - u) + vB[1] * u;
          const lz = vA[2] * (1 - u) + vB[2] * u;
          const len = Math.hypot(lx, ly, lz) || 1;
          const altitude = 1 + Math.sin(u * Math.PI) * 0.24;
          curvePts.push(
            project(
              (lx / len) * altitude,
              (ly / len) * altitude,
              (lz / len) * altitude,
              angle,
              cx,
              cy,
              radius
            )
          );
        }

        // Only draw arc clearly when its midpoint is on or near front hemisphere
        const midZ = curvePts[Math.floor(arcSteps / 2)].z;
        const arcVis = Math.max(0.12, Math.min(1, (midZ + 0.45) / 1.1));

        ctx.save();
        ctx.globalAlpha = arcVis;
        ctx.beginPath();
        ctx.moveTo(curvePts[0].sx, curvePts[0].sy);
        for (let i = 1; i < curvePts.length; i++) {
          ctx.lineTo(curvePts[i].sx, curvePts[i].sy);
        }
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = 1.35;
        ctx.stroke();

        // Endpoint hub nodes
        const startNode = curvePts[0];
        const endNode = curvePts[curvePts.length - 1];
        for (const node of [startNode, endNode]) {
          if (node.z > -0.25) {
            ctx.fillStyle = "rgba(0, 179, 164, 0.22)";
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = arc.dotColor;
            ctx.beginPath();
            ctx.arc(node.sx, node.sy, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Traveling signal dot along the arc
        const progress = (arcTime * arc.speed + arc.offset) % 1;
        const idx = Math.min(
          curvePts.length - 1,
          Math.floor(progress * (curvePts.length - 1))
        );
        const pulsePt = curvePts[idx];
        if (pulsePt.z > -0.2) {
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 3.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = arc.dotColor;
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 2.1, 0, Math.PI * 2);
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
      angle += 0.0032;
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
      aria-hidden="true"
      className={className}
    />
  );
}
