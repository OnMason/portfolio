"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

// A 4x4 mesh network-on-chip. The hovered (or focused, or tapped) block becomes
// the destination; every other block streams packets to it with dimension-order
// routing, and each link is colored by how many flows cross it.

type Kind = "core" | "cache" | "accel" | "mem" | "io";
type Order = "XY" | "YX";

const kindColor: Record<Kind, string> = {
  core: "var(--color-signal)",
  cache: "var(--color-lilac)",
  accel: "var(--color-copper)",
  mem: "var(--color-phosphor)",
  io: "var(--color-zinc-300)",
};

const tiles: { name: string; kind: Kind; desc: string }[] = [
  { name: "C0", kind: "core", desc: "RV32I core" },
  { name: "C1", kind: "core", desc: "RV32I core" },
  { name: "L2.0", kind: "cache", desc: "L2 cache slice" },
  { name: "MC0", kind: "mem", desc: "DRAM controller" },
  { name: "C2", kind: "core", desc: "RV32I core" },
  { name: "C3", kind: "core", desc: "RV32I core" },
  { name: "L2.1", kind: "cache", desc: "L2 cache slice" },
  { name: "DMA", kind: "io", desc: "DMA engine" },
  { name: "NPU0", kind: "accel", desc: "INT8 systolic array" },
  { name: "NPU1", kind: "accel", desc: "INT8 systolic array" },
  { name: "L2.2", kind: "cache", desc: "L2 cache slice" },
  { name: "PCIe", kind: "io", desc: "PCIe root complex" },
  { name: "NPU2", kind: "accel", desc: "INT8 systolic array" },
  { name: "NPU3", kind: "accel", desc: "INT8 systolic array" },
  { name: "L2.3", kind: "cache", desc: "L2 cache slice" },
  { name: "MC1", kind: "mem", desc: "DRAM controller" },
];

const N = 4;
const CELL = 100;
const TILE = 60;
const LANE = 5;
const POOL = 96;
const SPEED = 120; // viewBox units per second
const FLOWS = tiles.length - 1;

const center = (i: number) => [(i % N) * CELL + CELL / 2, Math.floor(i / N) * CELL + CELL / 2];

function route(src: number, dst: number, order: Order) {
  let c = src % N;
  let r = Math.floor(src / N);
  const hops = [src];
  const stepX = () => {
    while (c !== dst % N) hops.push(r * N + (c += c < dst % N ? 1 : -1));
  };
  const stepY = () => {
    while (r !== Math.floor(dst / N)) hops.push((r += r < Math.floor(dst / N) ? 1 : -1) * N + c);
  };
  if (order === "XY") {
    stepX();
    stepY();
  } else {
    stepY();
    stepX();
  }
  return hops;
}

// Each direction of a link gets its own lane so opposing traffic stays apart.
function lane(a: number, b: number) {
  const [ax, ay] = center(a);
  const [bx, by] = center(b);
  return ay === by ? [0, bx > ax ? -LANE : LANE] : [ay < by ? LANE : -LANE, 0];
}

type Path = { pts: number[][]; cum: number[]; total: number };

function toPath(hops: number[]): Path {
  const pts = [center(hops[0])];
  for (let k = 0; k < hops.length - 1; k++) {
    const [ox, oy] = lane(hops[k], hops[k + 1]);
    const [ax, ay] = center(hops[k]);
    const [bx, by] = center(hops[k + 1]);
    pts.push([ax + ox, ay + oy], [bx + ox, by + oy]);
  }
  pts.push(center(hops[hops.length - 1]));
  const cum = [0];
  for (let k = 1; k < pts.length; k++) {
    cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  }
  return { pts, cum, total: cum[cum.length - 1] };
}

function pointAt({ pts, cum }: Path, d: number) {
  let k = 1;
  while (k < cum.length - 1 && cum[k] < d) k++;
  const t = (d - cum[k - 1]) / (cum[k] - cum[k - 1] || 1);
  return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * t, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * t];
}

const links: [number, number][] = [];
for (let i = 0; i < tiles.length; i++) {
  if (i % N < N - 1) links.push([i, i + 1], [i + 1, i]);
  if (i + N < tiles.length) links.push([i, i + N], [i + N, i]);
}

type Flit = { path: Path; d: number; color: string };

export default function NocMesh() {
  const [dest, setDest] = useState(3);
  const [order, setOrder] = useState<Order>("XY");
  const [paused, setPaused] = useState(false);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const flits = useRef<(Flit | null)[]>(Array(POOL).fill(null));
  const delivered = useRef(0);
  const counter = useRef<HTMLElement>(null);

  const routes = useMemo(
    () => tiles.map((_, s) => (s === dest ? null : route(s, dest, order))),
    [dest, order],
  );

  const load = useMemo(() => {
    const m = new Map<string, number>();
    for (const hops of routes) {
      if (!hops) continue;
      for (let k = 0; k < hops.length - 1; k++) {
        const key = `${hops[k]}>${hops[k + 1]}`;
        m.set(key, (m.get(key) ?? 0) + 1);
      }
    }
    return m;
  }, [routes]);

  const avgHops = routes.reduce((sum, h) => sum + (h ? h.length - 1 : 0), 0) / FLOWS;
  const [hotKey, hotLoad] = [...load.entries()].reduce((a, b) => (b[1] > a[1] ? b : a));
  const [hotA, hotB] = hotKey.split(">").map(Number);

  // Static view for people who ask for reduced motion; they can press play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  // New destination or routing order: drop packets that are in flight.
  useEffect(() => {
    flits.current.fill(null);
    dots.current.forEach((el) => el?.setAttribute("opacity", "0"));
  }, [routes]);

  useEffect(() => {
    if (paused) return;
    const paths = routes.map((hops) => (hops ? toPath(hops) : null));
    let last = performance.now();
    const next = paths.map(() => last + Math.random() * 1200);
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const pool = flits.current;

      paths.forEach((path, s) => {
        if (!path || now < next[s]) return;
        next[s] = now + 900 + Math.random() * 900;
        const slot = pool.indexOf(null);
        if (slot >= 0) pool[slot] = { path, d: 0, color: kindColor[tiles[s].kind] };
      });

      pool.forEach((flit, i) => {
        const el = dots.current[i];
        if (!el || !flit) return;
        flit.d += SPEED * dt;
        if (flit.d >= flit.path.total) {
          pool[i] = null;
          el.setAttribute("opacity", "0");
          delivered.current += 1;
          if (counter.current) counter.current.textContent = delivered.current.toLocaleString();
          return;
        }
        const [x, y] = pointAt(flit.path, flit.d);
        el.setAttribute("cx", x.toFixed(1));
        el.setAttribute("cy", y.toFixed(1));
        el.style.fill = flit.color;
        el.setAttribute("opacity", "1");
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [routes, paused]);

  const target = tiles[dest];

  return (
    <figure className="min-w-0">
      <svg
        viewBox={`0 0 ${N * CELL} ${N * CELL}`}
        className="w-full touch-manipulation select-none"
        role="group"
        aria-label="Interactive 4 by 4 mesh network-on-chip. Choose a block to route every other block's traffic to it."
      >
        {links.map(([a, b]) => {
          const flows = load.get(`${a}>${b}`) ?? 0;
          const [ax, ay] = center(a);
          const [bx, by] = center(b);
          const [ox, oy] = lane(a, b);
          const heat = Math.round((flows / FLOWS) * 100);
          return (
            <line
              key={`${a}>${b}`}
              x1={ax + ox}
              y1={ay + oy}
              x2={bx + ox}
              y2={by + oy}
              className="noc-link"
              style={{
                stroke: flows
                  ? `color-mix(in oklab, var(--color-flare) ${Math.min(100, heat * 1.6)}%, var(--color-zinc-500))`
                  : "var(--color-zinc-800)",
                strokeWidth: flows ? 1.5 + flows * 0.45 : 1.5,
              }}
            />
          );
        })}

        {/* Packets render under the blocks, so they show only on the wires. */}
        {Array.from({ length: POOL }, (_, i) => (
          <circle
            key={i}
            ref={(el) => {
              dots.current[i] = el;
            }}
            r={3.2}
            opacity={0}
            className="pointer-events-none"
          />
        ))}

        {tiles.map((tile, i) => {
          const [cx, cy] = center(i);
          const active = i === dest;
          return (
            <g
              key={tile.name}
              role="button"
              tabIndex={0}
              aria-pressed={active}
              aria-label={`${tile.name}, ${tile.desc}`}
              className="noc-tile cursor-pointer outline-none"
              style={{ "--accent": kindColor[tile.kind] } as CSSProperties}
              onPointerEnter={() => setDest(i)}
              onFocus={() => setDest(i)}
              onClick={() => setDest(i)}
            >
              <rect
                x={cx - TILE / 2}
                y={cy - TILE / 2}
                width={TILE}
                height={TILE}
                rx={7}
                className="noc-tile-body"
                data-active={active || undefined}
              />
              <text
                x={cx}
                y={cy + 4.5}
                textAnchor="middle"
                className="pointer-events-none text-[13px] font-semibold"
                style={{ fill: kindColor[tile.kind] }}
              >
                {tile.name}
              </text>
            </g>
          );
        })}

      </svg>

      <figcaption className="mt-4 text-sm">
        <p className="text-zinc-400">
          <span className="font-semibold" style={{ color: kindColor[target.kind] }}>
            {target.name}
          </span>{" "}
          {target.desc}, receiving from {FLOWS} blocks
        </p>
        <dl className="mt-3 grid grid-cols-3 gap-3 text-xs">
          <div>
            <dt className="text-zinc-500">Avg hops</dt>
            <dd className="mt-0.5 text-base tabular-nums text-zinc-100">{avgHops.toFixed(2)}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Hottest link</dt>
            <dd className="mt-0.5 text-base tabular-nums text-flare">
              {hotLoad}/{FLOWS}
              <span className="block text-xs text-zinc-400">
                {tiles[hotA].name}→{tiles[hotB].name}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500">Delivered</dt>
            <dd ref={counter} className="mt-0.5 text-base tabular-nums text-zinc-100">
              0
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500">Routing</span>
          {(["XY", "YX"] as const).map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={order === o}
              onClick={() => setOrder(o)}
              className="rounded border border-zinc-700 px-2 py-1 text-zinc-400 transition-colors hover:text-zinc-100 aria-pressed:border-signal aria-pressed:text-signal"
            >
              {o}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="ml-auto rounded border border-zinc-700 px-2 py-1 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            {paused ? "Play traffic" : "Pause traffic"}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
