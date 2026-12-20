"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  tone: "navy" | "teal" | "cyan" | "cobalt";
}

type HubId =
  | "api"
  | "crm"
  | "erp"
  | "payments"
  | "db"
  | "webhooks"
  | "auth";

interface HubNode {
  id: HubId;
  label: string;
  lat: number;
  lon: number;
  color: string;
  isCentral?: boolean;
}

interface IntegrationRoute {
  from: HubId;
  to: HubId;
  startColor: string;
  endColor: string;
  packetColor: string;
  speed: number;
  initialProgress: number;
}

interface ArrivalRipple {
  hubId: HubId;
  age: number;
  maxAge: number;
  color: string;
}

// 7 meaningfully distributed hubs across equator & both hemispheres (no polar bunching)
const HUB_NODES: readonly HubNode[] = [
  {
    id: "api",
    label: "Maven API",
    lat: 6,
    lon: 0,
    color: "#0B1F33",
    isCentral: true,
  },
  { id: "crm", label: "CRM", lat: 24, lon: -64, color: "#2563EB" },
  { id: "erp", label: "ERP", lat: -22, lon: 60, color: "#006D77" },
  { id: "payments", label: "Payments", lat: -26, lon: -44, color: "#F59E0B" },
  { id: "db", label: "Cloud DB", lat: 18, lon: 84, color: "#06B6D4" },
  { id: "webhooks", label: "Webhooks", lat: -10, lon: 146, color: "#00B3A4" },
  { id: "auth", label: "Auth", lat: 26, lon: -146, color: "#4F46E5" },
] as const;

// 7 choreographed multi-route integration paths with staggered calm packet speeds
const INTEGRATION_ROUTES: readonly IntegrationRoute[] = [
  {
    from: "crm",
    to: "api",
    startColor: "#2563EB",
    endColor: "#00B3A4",
    packetColor: "#22D3EE",
    speed: 0.135,
    initialProgress: 0.15,
  },
  {
    from: "api",
    to: "db",
    startColor: "#00B3A4",
    endColor: "#06B6D4",
    packetColor: "#22D3EE",
    speed: 0.12,
    initialProgress: 0.58,
  },
  {
    from: "payments",
    to: "api",
    startColor: "#F59E0B",
    endColor: "#00B3A4",
    packetColor: "#F59E0B",
    speed: 0.11,
    initialProgress: 0.35,
  },
  {
    from: "payments",
    to: "webhooks",
    startColor: "#F59E0B",
    endColor: "#00B3A4",
    packetColor: "#FB7185",
    speed: 0.095,
    initialProgress: 0.78,
  },
  {
    from: "webhooks",
    to: "erp",
    startColor: "#00B3A4",
    endColor: "#006D77",
    packetColor: "#00B3A4",
    speed: 0.125,
    initialProgress: 0.42,
  },
  {
    from: "erp",
    to: "db",
    startColor: "#006D77",
    endColor: "#22D3EE",
    packetColor: "#06B6D4",
    speed: 0.145,
    initialProgress: 0.06,
  },
  {
    from: "auth",
    to: "api",
    startColor: "#4F46E5",
    endColor: "#06B6D4",
    packetColor: "#4F46E5",
    speed: 0.105,
    initialProgress: 0.64,
  },
] as const;

const STATUS_EVENTS = [
  { text: "CRM → API · synced", dot: "#2563EB" },
  { text: "Webhook · 200 OK", dot: "#00B3A4" },
  { text: "ERP ⇄ Cloud DB", dot: "#06B6D4" },
  { text: "Payments → Webhooks · ack", dot: "#F59E0B" },
  { text: "Auth → API · verified", dot: "#4F46E5" },
] as const;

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

function drawRoundedPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Living API Integration Hub — high-density rotating 3D dot-matrix globe with
 * 7 distributed business-system hubs, choreographed multi-route data packets,
 * arrival sync ripples, depth-faded front labels, and hover inspection physics.
 */
export function ParticleGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotionHook = useReducedMotion();
  const [statusIndex, setStatusIndex] = useState(0);

  const interactionRef = useRef({
    pointerPxX: 0,
    pointerPxY: 0,
    hoverY: 0,
    hovering: false,
    dragging: false,
    lastClientX: 0,
    lastClientY: 0,
    dragVelocityY: 0,
    dragTiltOffset: 0,
  });

  // Calmly cycle bottom integration status caption every 3.8s
  useEffect(() => {
    if (prefersReducedMotionHook) return;
    const id = window.setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_EVENTS.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [prefersReducedMotionHook]);

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    interactionRef.current.dragging = true;
    interactionRef.current.lastClientX = event.clientX;
    interactionRef.current.lastClientY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      interactionRef.current.pointerPxX = event.clientX - rect.left;
      interactionRef.current.pointerPxY = event.clientY - rect.top;
      interactionRef.current.hoverY =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      interactionRef.current.hovering = true;
    }

    if (interactionRef.current.dragging) {
      const dx = event.clientX - interactionRef.current.lastClientX;
      const dy = event.clientY - interactionRef.current.lastClientY;
      interactionRef.current.lastClientX = event.clientX;
      interactionRef.current.lastClientY = event.clientY;

      interactionRef.current.dragVelocityY = dx * 0.005;
      interactionRef.current.dragTiltOffset = Math.max(
        -0.38,
        Math.min(0.38, interactionRef.current.dragTiltOffset + dy * 0.0028)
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

    const points = generateFibonacciSphere(960);

    // Precompute unit 3D vectors for each hub
    const hubVectors = new Map<HubId, [number, number, number]>();
    const hubById = new Map<HubId, HubNode>();
    for (const hub of HUB_NODES) {
      hubVectors.set(hub.id, latLonToVec(hub.lat, hub.lon));
      hubById.set(hub.id, hub);
    }

    // Live mutable packet progress & arrival ripples (zero React re-renders)
    const routeProgress = INTEGRATION_ROUTES.map((r) => r.initialProgress);
    const ripples: ArrivalRipple[] = [
      { hubId: "api", age: 0.25, maxAge: 1.4, color: "#00B3A4" },
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let angle = 0.22; // Composed initial angle showing Central API + CRM + Payments + ERP
    let smoothTilt = 0.16;
    let smoothHover = 0;
    let time = 0;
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

      const perspective = 3.25 / (3.25 - z2 * 0.42);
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

      // Generous padding so elevated arcs never clip top/sides and status sits cleanly below
      const cx = width * 0.5;
      const cy = height * 0.455;
      const radius = Math.min(width, height) * 0.345;

      const hoverState = interactionRef.current;

      // Subtle Luminous Artwork Spectrum ambient halo behind sphere
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.16,
        cx,
        cy,
        radius * 1.42
      );
      halo.addColorStop(0, "rgba(34, 211, 238, 0.20)");
      halo.addColorStop(0.52, "rgba(37, 99, 235, 0.07)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.42, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital framing ring
      ctx.strokeStyle = "rgba(11, 31, 51, 0.075)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
      ctx.stroke();

      // 1. Project & draw 960 high-density dot-matrix sphere points
      const projectedDots = points.map((pt) => {
        const p = project(pt.x, pt.y, pt.z, angle, smoothTilt, cx, cy, radius);
        return { ...p, tone: pt.tone };
      });
      projectedDots.sort((a, b) => a.z - b.z);

      for (const dot of projectedDots) {
        const depthNorm = (dot.z + 1) * 0.5;
        const isFront = dot.z >= 0;
        const alpha = isFront
          ? 0.24 + Math.pow(dot.z, 0.85) * 0.7
          : 0.025 + Math.pow(depthNorm * 2, 2.2) * 0.095;
        const dotRadius = isFront
          ? 1.05 + dot.z * 0.85
          : 0.62 + depthNorm * 0.55;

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

      // Project all 7 hub nodes once per frame
      const projectedHubs = new Map<
        HubId,
        { hub: HubNode; sx: number; sy: number; z: number }
      >();
      for (const hub of HUB_NODES) {
        const vec = hubVectors.get(hub.id)!;
        const p = project(
          vec[0],
          vec[1],
          vec[2],
          angle,
          smoothTilt,
          cx,
          cy,
          radius
        );
        projectedHubs.set(hub.id, { hub, ...p });
      }

      // 2. Draw choreographed great-circle arcs + fading comet-tail packets
      for (let rIdx = 0; rIdx < INTEGRATION_ROUTES.length; rIdx++) {
        const route = INTEGRATION_ROUTES[rIdx];
        const vA = hubVectors.get(route.from)!;
        const vB = hubVectors.get(route.to)!;

        // Compute angular span so longer routes get proportional, non-clipping elevation
        const dotProduct = Math.max(
          -1,
          Math.min(1, vA[0] * vB[0] + vA[1] * vB[1] + vA[2] * vB[2])
        );
        const omega = Math.acos(dotProduct);
        const sinOmega = Math.sin(omega);
        const arcLift = Math.min(0.21, 0.11 + (omega / Math.PI) * 0.14);

        const steps = 34;
        const curvePts: Array<{ sx: number; sy: number; z: number }> = [];

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          let bx: number;
          let by: number;
          let bz: number;

          if (sinOmega > 0.001) {
            const wA = Math.sin((1 - u) * omega) / sinOmega;
            const wB = Math.sin(u * omega) / sinOmega;
            bx = vA[0] * wA + vB[0] * wB;
            by = vA[1] * wA + vB[1] * wB;
            bz = vA[2] * wA + vB[2] * wB;
          } else {
            bx = vA[0] * (1 - u) + vB[0] * u;
            by = vA[1] * (1 - u) + vB[1] * u;
            bz = vA[2] * (1 - u) + vB[2] * u;
          }

          const len = Math.hypot(bx, by, bz) || 1;
          const altitude = 1 + Math.sin(u * Math.PI) * arcLift;

          curvePts.push(
            project(
              (bx / len) * altitude,
              (by / len) * altitude,
              (bz / len) * altitude,
              angle,
              smoothTilt,
              cx,
              cy,
              radius
            )
          );
        }

        const midPt = curvePts[Math.floor(steps / 2)];
        const startPt = curvePts[0];
        const endPt = curvePts[steps];

        // Hover proximity boost: smoothly brighten arcs near user's pointer
        const distToCursor =
          smoothHover > 0.01
            ? Math.hypot(
                midPt.sx - hoverState.pointerPxX,
                midPt.sy - hoverState.pointerPxY
              )
            : 999;
        const hoverProximity =
          smoothHover * Math.exp(-(distToCursor * distToCursor) / 5600);

        const avgZ = (startPt.z + midPt.z + endPt.z) / 3;
        const baseVis = Math.max(0.1, Math.min(0.92, (avgZ + 0.55) / 1.08));
        const arcAlpha = Math.min(1, baseVis + hoverProximity * 0.35);

        ctx.save();
        ctx.globalAlpha = arcAlpha;

        // Soft contrast halo
        ctx.beginPath();
        ctx.moveTo(startPt.sx, startPt.sy);
        for (let i = 1; i <= steps; i++) {
          ctx.lineTo(curvePts[i].sx, curvePts[i].sy);
        }
        ctx.strokeStyle =
          hoverProximity > 0.25
            ? "rgba(34, 211, 238, 0.26)"
            : "rgba(0, 179, 164, 0.14)";
        ctx.lineWidth = 3.4 + hoverProximity * 1.4;
        ctx.lineCap = "round";
        ctx.stroke();

        // Crisp gradient arc stroke
        const arcGrad = ctx.createLinearGradient(
          startPt.sx,
          startPt.sy,
          endPt.sx,
          endPt.sy
        );
        arcGrad.addColorStop(0, route.startColor);
        arcGrad.addColorStop(1, route.endColor);
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 1.35 + hoverProximity * 0.65;
        ctx.stroke();

        // Smooth traveling data packet with progressive fading comet tail
        const prog = routeProgress[rIdx];
        const headFloat = prog * steps;
        const headIdx = Math.min(steps, Math.floor(headFloat));
        const headPt = curvePts[headIdx];

        if (headPt.z > -0.25) {
          const tailSegments = 9;
          for (let s = 0; s < tailSegments; s++) {
            const idxA = headIdx - s;
            const idxB = idxA - 1;
            if (idxB < 0) break;

            const tRatio = 1 - s / tailSegments;
            ctx.save();
            ctx.globalAlpha = arcAlpha * tRatio * 0.85;
            ctx.strokeStyle = s < 2 ? "#FFFFFF" : route.packetColor;
            ctx.lineWidth = 1.1 + tRatio * 1.45;
            ctx.beginPath();
            ctx.moveTo(curvePts[idxB].sx, curvePts[idxB].sy);
            ctx.lineTo(curvePts[idxA].sx, curvePts[idxA].sy);
            ctx.stroke();
            ctx.restore();
          }

          // Packet luminous core
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(headPt.sx, headPt.sy, 3.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = route.packetColor;
          ctx.beginPath();
          ctx.arc(headPt.sx, headPt.sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 3. Draw arrival handshake ripples on front-hemisphere hub nodes
      for (const ripple of ripples) {
        const target = projectedHubs.get(ripple.hubId);
        if (!target || target.z <= 0) continue;

        const u = Math.min(1, ripple.age / ripple.maxAge);
        const eased = 1 - Math.pow(1 - u, 3);
        const rRadius = 4 + eased * 14;
        const rAlpha = (1 - u) * 0.65 * Math.min(1, target.z * 1.6);

        if (rAlpha <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = rAlpha;
        ctx.strokeStyle = ripple.color;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(target.sx, target.sy, rRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw all 7 hub nodes (depth-sorted so front hubs layer cleanly)
      const sortedHubs = Array.from(projectedHubs.values()).sort(
        (a, b) => a.z - b.z
      );

      for (const item of sortedHubs) {
        const isFront = item.z > -0.1;
        const nodeAlpha = isFront
          ? Math.min(1, 0.45 + item.z * 0.7)
          : 0.16;

        const distNode =
          smoothHover > 0.01
            ? Math.hypot(
                item.sx - hoverState.pointerPxX,
                item.sy - hoverState.pointerPxY
              )
            : 999;
        const nodeBoost =
          smoothHover * Math.exp(-(distNode * distNode) / 3600);

        ctx.save();
        ctx.globalAlpha = nodeAlpha;

        if (item.hub.isCentral) {
          // Central Maven API Core: crisp Deep Navy node + slow breathing Bright Teal ring
          const breath = 0.5 + 0.5 * Math.sin(time * 1.8);
          const ringR = 8.5 + breath * 3.5 + nodeBoost * 2.5;

          ctx.strokeStyle = "rgba(0, 179, 164, 0.45)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "rgba(0, 179, 164, 0.16)";
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 7.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 5.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#0B1F33";
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 3.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#00B3A4";
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Surrounding system hub
          ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 4.4 + nodeBoost * 1.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = item.hub.color;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 2.75 + nodeBoost * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 5. Render ultra-clean floating pills ONLY for top 3 front-facing hub nodes
      const frontLabelCandidates = sortedHubs
        .filter((item) => item.z > 0.34)
        .sort((a, b) => b.z - a.z);

      const placedBoxes: Array<{ x: number; y: number; w: number; h: number }> =
        [];

      ctx.font =
        '500 10px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

      for (const item of frontLabelCandidates) {
        if (placedBoxes.length >= 3) break;

        const labelAlpha = Math.max(
          0,
          Math.min(0.95, (item.z - 0.34) / 0.34)
        );
        if (labelAlpha <= 0.05) continue;

        const textW = ctx.measureText(item.hub.label).width;
        const pillW = textW + 22;
        const pillH = 20;

        // Place pill slightly right/left away from center so it clears hub dot cleanly
        const preferRight = item.sx <= cx + 30;
        let px = preferRight ? item.sx + 9 : item.sx - pillW - 9;
        let py = item.sy - pillH / 2 - (item.hub.isCentral ? 11 : 2);

        // Clamp strictly inside safe visual margins (above bottom status caption)
        px = Math.max(8, Math.min(width - pillW - 8, px));
        py = Math.max(8, Math.min(height - 46 - pillH, py));

        // Skip if colliding with an already placed higher-priority front label
        const collides = placedBoxes.some(
          (b) =>
            px < b.x + b.w + 6 &&
            px + pillW + 6 > b.x &&
            py < b.y + b.h + 4 &&
            py + pillH + 4 > b.y
        );
        if (collides) continue;

        placedBoxes.push({ x: px, y: py, w: pillW, h: pillH });

        ctx.save();
        ctx.globalAlpha = labelAlpha;

        // Soft translucent white pill with delicate hairline border
        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
        ctx.strokeStyle = item.hub.isCentral
          ? "rgba(0, 109, 119, 0.24)"
          : "rgba(11, 31, 51, 0.10)";
        ctx.lineWidth = 1;
        drawRoundedPill(ctx, px, py, pillW, pillH, 6);
        ctx.fill();
        ctx.stroke();

        // Colored system dot
        ctx.fillStyle = item.hub.isCentral ? "#00B3A4" : item.hub.color;
        ctx.beginPath();
        ctx.arc(px + 8.5, py + pillH / 2, 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Crisp Inter label
        ctx.fillStyle = "#0B1F33";
        ctx.textBaseline = "middle";
        ctx.fillText(item.hub.label, px + 14.5, py + pillH / 2 + 0.5);
        ctx.restore();
      }
    }

    function tick() {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const dt = 0.016;
      time += dt;

      const state = interactionRef.current;
      const targetHover = state.hovering ? 1 : 0;
      smoothHover += (targetHover - smoothHover) * 0.06;

      // Gently slow base rotation on hover for calm tactile inspection
      const baseSpin = 0.00145 * (1 - smoothHover * 0.68);
      const targetTilt =
        0.16 +
        state.dragTiltOffset +
        (state.hovering ? state.hoverY * 0.09 : 0);

      angle += baseSpin + state.dragVelocityY;
      smoothTilt += (targetTilt - smoothTilt) * 0.045;

      state.dragVelocityY *= 0.94;
      if (!state.dragging) {
        state.dragTiltOffset *= 0.97;
      }

      // Advance data packets & spawn arrival handshake ripples on delivery
      for (let i = 0; i < INTEGRATION_ROUTES.length; i++) {
        const route = INTEGRATION_ROUTES[i];
        routeProgress[i] += route.speed * dt;
        if (routeProgress[i] >= 1) {
          routeProgress[i] -= 1;
          const destHub = hubById.get(route.to);
          if (destHub) {
            ripples.push({
              hubId: destHub.id,
              age: 0,
              maxAge: 1.35,
              color: destHub.isCentral ? "#00B3A4" : route.endColor,
            });
          }
        }
      }

      // Age & prune expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age >= ripples[i].maxAge) {
          ripples.splice(i, 1);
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

  const currentEvent = STATUS_EVENTS[statusIndex];

  return (
    <div className={cn("relative h-full w-full select-none", className)}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        aria-label="Living API Integration Hub globe showing distributed systems syncing through Maven API"
        role="img"
        className="h-full w-full block cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Minimal Floating Integration Event Caption */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-3.5 flex justify-center px-4"
        aria-hidden="true"
      >
        <div className="inline-flex h-6 items-center gap-2 rounded-full bg-white/88 backdrop-blur-sm px-3 shadow-card-subtle border border-border-subtle/70">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentEvent.text}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 text-[10.5px] font-medium tabular-nums text-deep-navy/90"
            >
              <span
                className="h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: currentEvent.dot }}
              />
              <span>{currentEvent.text}</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
