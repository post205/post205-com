import React from "react";

/* Isometric helpers. World units → screen px. z is up. */
export const S = 1; // world scale multiplier (set per scene via <g transform>)
const C30 = Math.cos(Math.PI / 6);
const S30 = Math.sin(Math.PI / 6);

export const proj = (x: number, y: number, z: number): [number, number] => [
  (x - y) * C30,
  (x + y) * S30 - z,
];

const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

/* the "3D printed" palette: light PLA faces over the dark hero field */
export const PAL = {
  top: "#e7efee",
  left: "#c7d9d7",
  right: "#a9c2bf",
  accentTop: "#3BD1D3",
  accentLeft: "#22a9ab",
  accentRight: "#178688",
  darkTop: "#2a3638",
  darkLeft: "#1c2628",
  darkRight: "#141c1e",
  ink: "#0b1b1b",
  label: "#7aacac",
  bg: "#0f1416",
};

type Faces = { top: string; left: string; right: string };
export const LIGHT: Faces = { top: PAL.top, left: PAL.left, right: PAL.right };
export const ACCENT: Faces = { top: PAL.accentTop, left: PAL.accentLeft, right: PAL.accentRight };
export const DARK: Faces = { top: PAL.darkTop, left: PAL.darkLeft, right: PAL.darkRight };

/** A box with its base corner at (x,y,z0), size w (along x), d (along y), height h. */
export const Box: React.FC<{
  x: number; y: number; z?: number; w: number; d: number; h: number;
  faces?: Faces; opacity?: number; layers?: boolean;
}> = ({ x, y, z = 0, w, d, h, faces = LIGHT, opacity = 1, layers = true }) => {
  const z1 = z + h;
  const top: [number, number][] = [proj(x, y, z1), proj(x + w, y, z1), proj(x + w, y + d, z1), proj(x, y + d, z1)];
  // left face: along x at y + d (front-left in this projection)
  const left: [number, number][] = [proj(x, y + d, z), proj(x + w, y + d, z), proj(x + w, y + d, z1), proj(x, y + d, z1)];
  // right face: along y at x + w (front-right)
  const right: [number, number][] = [proj(x + w, y, z), proj(x + w, y + d, z), proj(x + w, y + d, z1), proj(x + w, y, z1)];
  const lines: React.ReactNode[] = [];
  if (layers && h > 6) {
    for (let zz = z + 4; zz < z1 - 2; zz += 4) {
      const a = proj(x, y + d, zz), b = proj(x + w, y + d, zz), c = proj(x + w, y, zz);
      lines.push(<polyline key={`l${zz}`} points={pts([a, b, c])} fill="none" stroke={PAL.ink} strokeOpacity={0.12} strokeWidth={0.8} />);
    }
  }
  return (
    <g opacity={opacity}>
      <polygon points={pts(left)} fill={faces.left} />
      <polygon points={pts(right)} fill={faces.right} />
      <polygon points={pts(top)} fill={faces.top} />
      {lines}
    </g>
  );
};

/** Flat label floating above a world point, drawn in screen space. */
export const Label: React.FC<{ x: number; y: number; z: number; text: string; color?: string; size?: number; anchor?: "start" | "middle" | "end"; opacity?: number }>
  = ({ x, y, z, text, color = PAL.label, size = 14, anchor = "middle", opacity = 1 }) => {
  const [sx, sy] = proj(x, y, z);
  return (
    <text x={sx} y={sy} fill={color} fontSize={size} fontFamily="ui-monospace, Menlo, monospace" letterSpacing={1.5} textAnchor={anchor} opacity={opacity}>
      {text.toUpperCase()}
    </text>
  );
};

/** Stage: centers the iso world in the frame. */
export const Stage: React.FC<{ width: number; height: number; scale: number; ox?: number; oy?: number; children: React.ReactNode }>
  = ({ width, height, scale, ox = 0, oy = 0, children }) => (
  <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", background: PAL.bg }}>
    <g transform={`translate(${width / 2 + ox} ${height / 2 + oy}) scale(${scale})`}>{children}</g>
  </svg>
);
