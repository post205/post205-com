import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Box, Label, Stage, LIGHT, ACCENT, DARK, PAL, proj } from "./iso";

/* The customer journey as a row of printed tiles. A puck (the customer) hops tile to
   tile; on "Quote" it waits, and the tile lifts to show the wait. Loops in 8s. */

const STAGES = ["First message", "Quote", "Deposit", "Delivery", "Follow-up", "Second order"];
const TILE = 54, GAP = 18, PITCH = TILE + GAP;
const WAIT_AT = 1;

export const Crm: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames; // 0..1 loop

  // timeline: 6 hops. Hop k happens at segment k. The wait on tile 1 takes 2 segments.
  // segments: [0 arrive tile0] [1 hop→1] [2,3 wait on 1] [4 hop→2] [5 →3] [6 →4] [7 →5] [8 hold] = 9 segments
  const SEG = 9;
  const s = t * SEG;
  const hop = (from: number, to: number, a: number, b: number) => {
    const k = interpolate(s, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    const x = from + (to - from) * k;
    const lift = Math.sin(k * Math.PI) * 26;
    return { x, lift };
  };
  let pos = { x: 0, lift: 0 };
  if (s < 1) pos = { x: 0, lift: 0 };
  else if (s < 2) pos = hop(0, 1, 1, 2);
  else if (s < 4) pos = { x: 1, lift: 0 };
  else if (s < 5) pos = hop(1, 2, 4, 5);
  else if (s < 6) pos = hop(2, 3, 5, 6);
  else if (s < 7) pos = hop(3, 4, 6, 7);
  else if (s < 8) pos = hop(4, 5, 7, 8);
  else pos = { x: 5, lift: 0 };

  // wait meter grows on the Quote tile during segments 2..4
  const wait = interpolate(s, [2, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const waitLift = interpolate(s, [2, 2.4, 4, 4.4], [0, 10, 10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // the "Second order" tile lights when reached
  const done = interpolate(s, [7.8, 8.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const x0 = -(PITCH * (STAGES.length - 1)) / 2 - TILE / 2;
  const puckWorld = { x: x0 + pos.x * PITCH + TILE / 2 - 9, y: -9 };

  return (
    <Stage width={width} height={height} scale={1.7} oy={10}>
      {/* base slab */}
      <Box x={x0 - 28} y={-60} z={-14} w={PITCH * STAGES.length + 40} d={120} h={14} faces={DARK} layers={false} />
      {STAGES.map((name, i) => {
        const x = x0 + i * PITCH;
        const isWait = i === WAIT_AT;
        const lit = i === 5 ? done : 0;
        const faces = isWait && wait > 0 && wait < 1 ? ACCENT : lit > 0.5 ? ACCENT : LIGHT;
        const z = isWait ? waitLift : 0;
        return (
          <g key={name}>
            <Box x={x} y={-TILE / 2} z={z} w={TILE} d={TILE} h={10} faces={faces} />
            <Label x={x + TILE / 2} y={TILE / 2 + 42} z={-14} text={name} size={9} opacity={0.9} />
          </g>
        );
      })}
            {wait > 0 && wait < 1 && (
        <Label x={x0 + WAIT_AT * PITCH + TILE / 2} y={-TILE / 2 - 10} z={waitLift + 36} text={`waiting ${Math.max(1, Math.round(wait * 6))} days`} color={PAL.accentTop} size={10} />
      )}
      {/* the customer: a small printed puck with a shadow */}
      <ellipse cx={proj(puckWorld.x + 9, puckWorld.y + 9, 10 + (pos.x === WAIT_AT ? waitLift : 0))[0]}
               cy={proj(puckWorld.x + 9, puckWorld.y + 9, 10 + (pos.x === WAIT_AT ? waitLift : 0))[1]}
               rx={14} ry={7} fill={PAL.ink} opacity={0.28 * (1 - pos.lift / 40)} />
      <Box x={puckWorld.x} y={puckWorld.y} z={10 + pos.lift + (Math.abs(pos.x - WAIT_AT) < 0.01 ? waitLift : 0)} w={18} d={18} h={14} faces={DARK} />
      <Box x={puckWorld.x + 4} y={puckWorld.y + 4} z={24 + pos.lift + (Math.abs(pos.x - WAIT_AT) < 0.01 ? waitLift : 0)} w={10} d={10} h={4} faces={ACCENT} layers={false} />
    </Stage>
  );
};
