"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StarBody, StarDefinitions } from "@/components/StarArtwork";
import { LINKS, type SkillNode } from "@/data/nodes";

type Point = { x: number; y: number; z: number };
type Projected = { x: number; y: number; scale: number; depth: number };

const DEPTH: Record<string, number> = {
  "phantom-trace": -70,
  "ai-security-agent": 65,
  attendance: 75,
  "rolesense-ai": -55,
  ghostwriter: 30,
};

function project(p: Point, yaw: number, pitch: number, drift: number): Projected {
  const x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
  const z = -p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
  const y = p.y * Math.cos(pitch) - z * Math.sin(pitch);
  const depth = p.y * Math.sin(pitch) + z * Math.cos(pitch);
  const scale = 620 / (620 - depth);
  return { x: 240 + x * scale, y: 210 + y * scale + drift, scale, depth };
}

function labelPositions(nodes: SkillNode[], projected: Projected[]) {
  const occupied: { left: number; right: number; top: number; bottom: number }[] = [];
  return nodes.map((node, i) => {
    const p = projected[i];
    const half = Math.min(110, node.label.length * 4.3 + 3);
    const x = Math.max(half + 4, Math.min(476 - half, p.x));
    const offsets = node.id === "ghostwriter" ? [36, -29, 49, -43] : [-29, 36, -43, 49];
    let baseline = p.y + offsets[0];
    for (const offset of offsets) {
      const y = p.y + offset;
      const box = { left: x - half, right: x + half, top: y - 16, bottom: y + 3 };
      const overlaps = occupied.some((b) => box.left < b.right && box.right > b.left && box.top < b.bottom && box.bottom > b.top);
      const coversNode = projected.slice(0, nodes.length).some((q, j) =>
        j !== i && q.x + 18 > box.left && q.x - 18 < box.right && q.y + 18 > box.top && q.y - 18 < box.bottom
      );
      if (!overlaps && !coversNode && box.top >= 2 && box.bottom <= 418) { baseline = y; break; }
    }
    occupied.push({ left: x - half, right: x + half, top: baseline - 16, bottom: baseline + 3 });
    return { x: x - p.x, y: baseline - p.y };
  });
}

export default function NeuralNetwork({ nodes }: { nodes: SkillNode[] }) {
  const svg = useRef<SVGSVGElement>(null);
  const rotation = useRef({ yaw: 0.2, pitch: -0.12 });
  const drag = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const redraw = useRef<() => void>(() => {});
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const current = nodes.find((node) => node.id === selected);

  const core: Point[] = nodes.map((node) => ({
    x: (node.x - 240) * 0.86,
    y: (node.y - 260) * 0.86,
    z: DEPTH[node.id] ?? 0,
  }));
  const points = core;
  const index = new Map(nodes.map((node, i) => [node.id, i]));
  const edges: [number, number][] = LINKS.flatMap(([a, b]) => {
    const from = index.get(a), to = index.get(b);
    return from === undefined || to === undefined ? [] : [[from, to] as [number, number]];
  });
  const initial = points.map((point) => project(point, 0.2, -0.12, 0));
  const initialLabels = labelPositions(nodes, initial);

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const groups = Array.from(root.querySelectorAll<SVGGElement>("[data-point]"));
    const lines = Array.from(root.querySelectorAll<SVGLineElement>("[data-edge]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, start = 0, elapsed = 0;
    const draw = () => {
      const motion = preference.matches || drag.current ? 0 : elapsed;
      const yaw = rotation.current.yaw + Math.sin(motion * 0.00035) * 0.27;
      const pitch = rotation.current.pitch + Math.sin(motion * 0.00027) * 0.13;
      const drift = Math.sin(motion * 0.0008) * 4;
      const projected = points.map((p) => project(p, yaw, pitch, drift));
      const labels = labelPositions(nodes, projected);
      groups.forEach((group) => {
        const p = projected[Number(group.getAttribute("data-point"))];
        if (!p) return;
        group.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
        const pointIndex = Number(group.getAttribute("data-point"));
        group.setAttribute("opacity", String(Math.min(1, Math.max(pointIndex < core.length ? 0.85 : 0.48, 0.8 + p.depth / 420))));
        const orb = group.querySelector("[data-orb]");
        orb?.setAttribute("transform", `scale(${p.scale.toFixed(3)})`);
        const label = group.querySelector("[data-label]");
        if (label) {
          label.setAttribute("x", String(labels[pointIndex].x));
          label.setAttribute("y", String(labels[pointIndex].y));
          label.setAttribute("text-anchor", "middle");
        }
      });
      lines.forEach((line, i) => {
        const [a, b] = edges[i];
        const from = projected[a], to = projected[b];
        line.setAttribute("x1", String(from.x)); line.setAttribute("y1", String(from.y));
        line.setAttribute("x2", String(to.x)); line.setAttribute("y2", String(to.y));
      });
    };
    redraw.current = draw;
    const tick = (time: number) => {
      if (!start) start = time;
      elapsed = time - start;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      start = 0;
      elapsed = 0;
      draw();
      if (!preference.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };
    update();
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      redraw.current = () => {};
    };
    // Geometry is fixed for the lifetime of this hero.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes]);

  return (
    <div className="network-wrap neural-network">
      <div className={`neural-stage${dragging ? " is-dragging" : ""}`}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerMove={(event) => {
          const d = drag.current;
          if (!d || d.id !== event.pointerId) return;
          const dx = event.clientX - d.x, dy = event.clientY - d.y;
          d.moved ||= Math.abs(dx) + Math.abs(dy) > 1;
          rotation.current.yaw += dx * 0.009;
          rotation.current.pitch = Math.max(-1.1, Math.min(1.1, rotation.current.pitch + dy * 0.007));
          d.x = event.clientX; d.y = event.clientY;
          redraw.current();
        }}
        onPointerUp={() => { drag.current = null; setDragging(false); }}
        onPointerCancel={() => { drag.current = null; setDragging(false); }}
        onLostPointerCapture={() => { drag.current = null; setDragging(false); }}>
        <svg ref={svg} className="neural-svg" viewBox="0 0 480 420" aria-label="Interactive 3D project network">
          <defs>
            <StarDefinitions ids={nodes.map((node) => node.id)} />
            <radialGradient id="nebula-blue">
              <stop offset="0" stopColor="#437ab9" stopOpacity=".23" />
              <stop offset=".5" stopColor="#354b92" stopOpacity=".12" />
              <stop offset="1" stopColor="#354b92" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="nebula-violet">
              <stop offset="0" stopColor="#7753a8" stopOpacity=".18" />
              <stop offset="1" stopColor="#7753a8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g aria-hidden="true"><ellipse cx="240" cy="210" rx="225" ry="135" transform="rotate(-24 240 210)" fill="url(#nebula-blue)" /><ellipse cx="295" cy="155" rx="155" ry="105" fill="url(#nebula-violet)" /></g>
          <g aria-hidden="true">
            {edges.map(([a, b], i) => <line key={i} data-edge={i} x1={initial[a].x} y1={initial[a].y} x2={initial[b].x} y2={initial[b].y} className="neural-edge" />)}
          </g>
          {nodes.map((node, i) => {
            const p = project(core[i], 0.2, -0.12, 0);
            return (
              <g key={node.id} data-point={i} transform={`translate(${p.x} ${p.y})`}
                className={`neural-node${selected === node.id ? " is-selected" : ""}`}
                role="button" tabIndex={0} aria-label={`Explore ${node.label}`} aria-pressed={selected === node.id}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => setSelected(selected === node.id ? null : node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault(); setSelected(selected === node.id ? null : node.id);
                  }
                }}>
                <g data-orb="true" transform={`scale(${p.scale})`}>
                  <circle r="26" fill="transparent" />
                  <StarBody id={node.id} />
                  <circle r="18" className="star-focus" />
                </g>
                <text data-label="true" x={initialLabels[i].x} y={initialLabels[i].y} textAnchor="middle">{node.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      {current && (
        <div className="neural-detail" aria-live="polite">
          <button type="button" className="neural-close" aria-label="Close project detail" onClick={() => setSelected(null)}>×</button>
          <span>NODE / {current.id.toUpperCase()}</span>
          <strong>{current.label}</strong>
          <p>{current.desc}</p>
          <Link href={current.href}>VIEW CASE STUDY →</Link>
        </div>
      )}
      <details className="neural-mobile-links">
        <summary>PROJECT LINKS</summary>
        {nodes.map((node) => <Link key={node.id} href={node.href}>{node.label}</Link>)}
      </details>
    </div>
  );
}
