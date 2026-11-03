import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Box, Label, Stage, LIGHT, ACCENT, DARK, PAL, proj } from "./iso";

/* The board. Three people by three tasks, each tile as tall as the stage that task has been
   handed over to. Decisions drop onto tiles. A tall tile keeps its decision. A short tile
   bounces it to the dark "you" tile in the corner, where they pile up with a count. Then one
   tile grows a layer and its decisions stay. 8s loop. */

const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = Easing.inOut(Easing.cubic);
const ROWS = ["ana", "ben", "pia"] as const;
const COLS = ["payments", "discounts", "closing"] as const;
const TILE = 30, GAP = 14, LAYER = 5;
const X0 = -78, Y0 = -66;
const tx = (c: number) => X0 + c * (TILE + GAP);
const ty = (r: number) => Y0 + r * (TILE + GAP);
const STAGE0: number[][] = [[5, 3, 4], [3, 2, 2], [2, 1, 3]];
const YOU = { x: 78, y: 52, w: 40, d: 40, h: 10 };
const HAND = [0.6, 0.68];           // ben · discounts grows 2 → 3
const KEEP = 3;                     // stage 3 and up keeps the decision

type Drop = { r: number; c: number; at: number };
const DROPS: Drop[] = [
  { r: 0, c: 0, at: 0.02 },
  { r: 1, c: 1, at: 0.1 },
  { r: 2, c: 2, at: 0.2 },
  { r: 1, c: 1, at: 0.28 },
  { r: 2, c: 1, at: 0.38 },
  { r: 0, c: 2, at: 0.46 },
  { r: 1, c: 1, at: 0.52 },
  { r: 1, c: 1, at: 0.74 },
  { r: 0, c: 0, at: 0.82 },
  { r: 1, c: 1, at: 0.88 },
];
const FALL = 0.06, HOLD = 0.04, FADE = 0.06, HOP = 0.12;

export const Team: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;
  const hand = interpolate(t, HAND, [0, 1], { ...cl, easing: ease });
  const stage = (r: number, c: number) => STAGE0[r][c] + (r === 1 && c === 1 ? hand : 0);
  const keeps = (d: Drop) => STAGE0[d.r][d.c] + (d.r === 1 && d.c === 1 && d.at > HAND[0] ? 1 : 0) >= KEEP;

  let pile = 0;
  const chips = DROPS.map((d) => {
    if (t < d.at) return null;
    const cx = tx(d.c) + TILE / 2 - 6, cy = ty(d.r) + TILE / 2 - 5;
    const top = Math.round(stage(d.r, d.c)) * LAYER;
    const fall = interpolate(t, [d.at, d.at + FALL], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
    if (fall < 1) return { x: cx, y: cy, z: 70 - (70 - top) * fall, op: 1, lit: true, landed: false };
    if (keeps(d)) {
      const fade = interpolate(t, [d.at + FALL + HOLD, d.at + FALL + HOLD + FADE], [0, 1], cl);
      if (fade >= 1) return null;
      return { x: cx, y: cy, z: top, op: 1 - fade, lit: true, landed: true };
    }
    const idx = pile++;
    const hop = interpolate(t, [d.at + FALL + HOLD * 0.6, d.at + FALL + HOLD * 0.6 + HOP], [0, 1], { ...cl, easing: ease });
    const ex = YOU.x + 8 + (idx % 2) * 14, ey = YOU.y + 8 + Math.floor(idx / 2) * 12, ez = YOU.h + Math.floor(idx / 4) * 4;
    const x = cx + (ex - cx) * hop, y = cy + (ey - cy) * hop;
    const z = top + (ez - top) * hop + Math.sin(hop * Math.PI) * 34;
    return { x, y, z, op: 1, lit: hop < 1, landed: hop >= 1 };
  });
  const came = chips.filter((c) => c && c.landed && !c.lit).length;
  const youAsked = chips.some((c) => c && !c.landed && c.lit && c.z < 40 && (c.x > YOU.x - 30));

  const shadow = (x: number, y: number, z: number, op: number) => {
    const [sx, sy] = proj(x + 6, y + 5, 0);
    return <ellipse cx={sx} cy={sy} rx={7} ry={3.5} fill={PAL.ink} opacity={op * 0.35 * Math.max(0.25, 1 - z / 70)} />;
  };

  return (
    <Stage width={width} height={height} scale={2.15} ox={-10} oy={26}>
      <Box x={-120} y={-100} z={-14} w={250} d={210} h={14} faces={DARK} layers={false} />

      {/* the tiles */}
      {ROWS.map((_, r) => COLS.map((_, c) => {
        const s = stage(r, c);
        const grown = r === 1 && c === 1 && hand > 0;
        return <Box key={`${r}${c}`} x={tx(c)} y={ty(r)} z={0} w={TILE} d={TILE} h={s * LAYER} faces={grown ? ACCENT : LIGHT} layers={true} />;
      }))}
      

      {/* column labels, front edge; row labels, left edge; drawn after the tiles so nothing hides them */}
      {COLS.map((c, i) => <Label key={c} x={tx(i) + TILE / 2 + 10} y={ty(2) + TILE + 22} z={0} text={c} size={7.5} />)}
      {ROWS.map((r, i) => <Label key={r} x={X0 - 14} y={ty(i) + TILE / 2 + 2} z={0} text={r} size={8} anchor="end" />)}
      {/* you */}
      <Box x={YOU.x} y={YOU.y} z={0} w={YOU.w} d={YOU.d} h={YOU.h} faces={DARK} />
      <Label x={YOU.x + YOU.w + 6} y={YOU.y + YOU.d / 2 + 2} z={YOU.h} text={`you · ${came}`} color={came > 0 ? PAL.accentTop : PAL.label} size={9} anchor="start" />

      {/* chips */}
      {chips.map((c, i) => c && (
        <g key={i} opacity={c.op}>
          {shadow(c.x, c.y, c.z, c.op)}
          <Box x={c.x} y={c.y} z={c.z} w={12} d={10} h={3.5} faces={c.lit ? ACCENT : LIGHT} layers={false} />
        </g>
      ))}
      <Label x={124} y={20} z={0} text="tall means trusted" size={8} opacity={0.8} anchor="start" />
    </Stage>
  );
};
