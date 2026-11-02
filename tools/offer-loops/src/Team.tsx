import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Box, Label, Stage, LIGHT, ACCENT, DARK, PAL, proj } from "./iso";

/* Who can do what without you.
   Two lanes. Decisions arrive as labelled chips. Ana's go straight through to DONE. Ben's
   stop at his tile and ask YOU; while you are there they get through. Then you walk off the
   slab. Ana's keep landing; Ben's pile up, "waiting for you". You hand the task over (Ben's
   tile turns teal) and the pile drains; from then on both lanes flow with you out. 8s loop. */

const Y = { ana: -62, ben: 18 };
const X = { in: -112, tile: -26, done: 72 };
const TILE = 40;
const YOU = { x: -112, y: 116 };
const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = Easing.inOut(Easing.cubic);

type Chip = { lane: "ana" | "ben"; at: number; label: string };
const CHIPS: Chip[] = [
  { lane: "ana", at: 0.02, label: "payment" },
  { lane: "ben", at: 0.08, label: "discount" },
  { lane: "ana", at: 0.2, label: "refund" },
  { lane: "ana", at: 0.4, label: "payment" },
  { lane: "ben", at: 0.42, label: "discount" },
  { lane: "ben", at: 0.53, label: "discount" },
  { lane: "ana", at: 0.56, label: "payment" },
  { lane: "ana", at: 0.78, label: "refund" },
  { lane: "ben", at: 0.84, label: "discount" },
];
const LEAVE = [0.3, 0.38];
const HAND = [0.66, 0.72];
const DRAIN = 0.74;

export const Team: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  const leave = interpolate(t, LEAVE, [0, 1], { ...cl, easing: ease });
  const hand = interpolate(t, HAND, [0, 1], { ...cl, easing: ease });
  const youHere = leave < 0.5;

  // Each chip: arrive (0.1), then pass (0.14) at a start time that depends on the lane and the story.
  let pile = 0;
  const drawn = CHIPS.map((c) => {
    if (t < c.at) return null;
    const y = Y[c.lane] + 12;
    const arrive = interpolate(t, [c.at, c.at + 0.1], [0, 1], { ...cl, easing: ease });
    let passStart: number;
    if (c.lane === "ana") passStart = c.at + 0.1;
    else if (c.at < LEAVE[0]) passStart = c.at + 0.16;          // you were here: short wait, then through
    else if (c.at < HAND[0]) passStart = DRAIN + pile * 0.05;    // piled up until the handover
    else passStart = c.at + 0.1;                                 // after the handover: straight through
    const pass = interpolate(t, [passStart, passStart + 0.14], [0, 1], { ...cl, easing: ease });
    if (pass >= 1) return null;
    const asking = c.lane === "ben" && c.at < LEAVE[0] && arrive >= 1 && pass === 0;
    if (arrive < 1) return { ...c, x: X.in + (X.tile - X.in) * arrive, y, z: 12, lit: false, wait: false, asking: false, inFlight: true };
    if (pass === 0) {
      const waiting = c.lane === "ben" && !asking && hand < 0.5;
      if (waiting) pile += 1;
      return { ...c, x: X.tile + 4, y, z: 12 + (waiting ? (pile - 1) * 7 : 0), lit: false, wait: waiting, asking, inFlight: false };
    }
    return { ...c, x: X.tile + (X.done - X.tile) * pass, y, z: 12 + Math.sin(pass * Math.PI) * 12, lit: true, wait: false, asking: false, inFlight: false };
  });
  const done = (lane: "ana" | "ben") => CHIPS.filter((c) => c.lane === lane).filter((c) => {
    const ps = c.lane === "ana" ? c.at + 0.1 : c.at < LEAVE[0] ? c.at + 0.16 : c.at < HAND[0] ? DRAIN + 0.1 : c.at + 0.1;
    return t >= ps + 0.14;
  }).length;
  const asking = drawn.some((c) => c && c.asking);
  const waiting = drawn.filter((c) => c && c.wait).length;

  // you: walk off the slab to the front-left, then gone
  const youX = YOU.x - 70 * leave, youY = YOU.y + 46 * leave;
  const youOp = 1 - interpolate(leave, [0.6, 1], [0, 1], cl);

  const shadow = (x: number, y: number, z: number) => {
    const [sx, sy] = proj(x + 7, y + 5, 0);
    return <ellipse cx={sx} cy={sy} rx={9} ry={4.5} fill={PAL.ink} opacity={0.35 * Math.max(0.3, 1 - (z - 12) / 30)} />;
  };

  return (
    <Stage width={width} height={height} scale={1.72} oy={0}>
      <Box x={-140} y={-100} z={-14} w={270} d={240} h={14} faces={DARK} layers={false} />

      {/* Ana */}
      <Box x={X.tile - 10} y={Y.ana - 8} z={0} w={TILE} d={TILE} h={8} faces={ACCENT} />
      <Box x={X.tile + 2} y={Y.ana + 4} z={8} w={16} d={16} h={12} faces={LIGHT} layers={false} />
      <Label x={X.tile - 16} y={Y.ana + 12} z={8} anchor="end" text="ana · payments" color={PAL.accentTop} size={9} />
      <Label x={X.tile + 58} y={Y.ana + 12} z={30} anchor="start" text="decides" color={PAL.accentTop} size={9} />

      {/* Ben */}
      <Box x={X.tile - 10} y={Y.ben - 8} z={0} w={TILE} d={TILE} h={8} faces={hand > 0.5 ? ACCENT : LIGHT} />
      <Box x={X.tile + 2} y={Y.ben + 4} z={8} w={16} d={16} h={12} faces={LIGHT} layers={false} />
      <Label x={X.tile - 16} y={Y.ben + 12} z={8} anchor="end" text="ben · discounts" color={hand > 0.5 ? PAL.accentTop : PAL.label} size={9} />

      {/* done counters */}
      <Label x={X.done + 24} y={Y.ana + 12} z={8} text={`done ${done("ana")}`} size={9} anchor="start" />
      <Label x={X.done + 24} y={Y.ben + 12} z={-6} text={`done ${done("ben")}`} size={9} anchor="start" />

      {/* you */}
      <g opacity={youOp}>
        <Box x={youX - 10} y={youY - 8} z={0} w={TILE} d={TILE} h={14} faces={asking ? ACCENT : DARK} />
        <Box x={youX + 2} y={youY + 4} z={14} w={16} d={16} h={12} faces={asking ? ACCENT : LIGHT} layers={false} />
        <Label x={youX + 46} y={youY + 12} z={8} anchor="start" text={asking ? "you approve" : "you"} color={asking ? PAL.accentTop : PAL.label} size={9} />
      </g>
      {leave >= 1 && <Label x={YOU.x + 46} y={YOU.y + 12} z={8} anchor="start" text="you are out" size={9} />}
      {/* the ask: a line from Ben to you */}
      {youHere && asking && <Box x={YOU.x + 30} y={YOU.y - 2} z={2} w={X.tile - YOU.x - 36} d={4} h={1.5} faces={ACCENT} layers={false} />}
      {youHere && asking && <Box x={X.tile - 8} y={Y.ben + 34} z={2} w={4} d={YOU.y - Y.ben - 36} h={1.5} faces={ACCENT} layers={false} />}

      {/* chips */}
      {drawn.map((c, i) => c && (
        <g key={i}>
          {shadow(c.x, c.y, c.z)}
          <Box x={c.x} y={c.y} z={c.z} w={15} d={11} h={4} faces={c.lit ? ACCENT : c.wait ? DARK : LIGHT} layers={false} />
          
        </g>
      ))}
      {waiting > 0 && <Label x={X.tile + 58} y={Y.ben + 12} z={30} anchor="start" text={`waiting for you · ${waiting}`} color={PAL.accentTop} size={9} />}
      {waiting === 0 && hand < 0.5 && <Label x={X.tile + 58} y={Y.ben + 12} z={30} anchor="start" text="asks you" size={9} />}
      {hand > 0.5 && t < 0.9 && <Label x={X.tile + 58} y={Y.ben + 12} z={30} anchor="start" text="handed over · decides" color={PAL.accentTop} size={9} />}
      {t >= 0.9 && <Label x={X.tile + 58} y={Y.ben + 12} z={30} anchor="start" text="decides" color={PAL.accentTop} size={9} />}
    </Stage>
  );
};
