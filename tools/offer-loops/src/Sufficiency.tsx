import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Box, Label, Stage, LIGHT, ACCENT, DARK, PAL } from "./iso";

/* Stock on a shelf becomes cash. Boxes leave the left stack one at a time, slide across
   the slab, and land as coins on the right stack; a day counter runs underneath. Loops. */

const N = 6;           // boxes
const BOX = 26;
const COIN_H = 5;

export const Sufficiency: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  // each box has a window of the loop to travel; last 12% is a hold, then it resets
  const travel = 0.78 / N;
  const items = Array.from({ length: N }, (_, i) => {
    const start = 0.06 + i * travel;
    const k = interpolate(t, [start, start + travel * 1.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    return { i, k };
  });

  const shelfX = -112, cashX = 60;
  const slabW = 260, slabD = 120;

  // day counter: 0 → 145 across the loop's travel portion
  const days = Math.round(interpolate(t, [0.06, 0.84], [0, 145], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <Stage width={width} height={height} scale={2.0} oy={20}>
      <Box x={-slabW / 2} y={-slabD / 2} z={-14} w={slabW} d={slabD} h={14} faces={DARK} layers={false} />

      {/* pallet with the stock on it */}
      <Box x={shelfX - 10} y={-40} z={0} w={BOX * 3 + 18} d={BOX * 2 + 14} h={5} faces={{ top: "#8aa3a0", left: "#6f8886", right: "#5b7371" }} layers={false} />

      {/* boxes: on the pallet until their turn, then across, then they are coins */}
      {items.map(({ i, k }) => {
        const col = i % 3, row = Math.floor(i / 3);
        const sx = shelfX - 6 + col * (BOX + 3), homeY = -36 + row * (BOX + 3), homeZ = 5;
        if (k <= 0) {
          return <Box key={i} x={sx} y={homeY} z={homeZ} w={BOX} d={BOX} h={BOX} faces={LIGHT} />;
        }
        if (k >= 1) {
          return <Box key={i} x={cashX} y={-12} z={i * COIN_H} w={30} d={30} h={COIN_H} faces={ACCENT} layers={false} />;
        }
        const x = sx + (cashX - sx) * k;
        const y = homeY + (-12 - homeY) * k;
        const z = homeZ + Math.sin(k * Math.PI) * 46 + (i * COIN_H - homeZ) * k;
        const size = BOX + (30 - BOX) * k;
        const h = BOX + (COIN_H - BOX) * k;
        const faces = k < 0.5 ? LIGHT : ACCENT;
        return <Box key={i} x={x} y={y} z={z} w={size} d={size} h={h} faces={faces} layers={k < 0.5} />;
      })}

      <Label x={shelfX + 34} y={46} z={-14} text="stock" size={10} />
      <Label x={cashX + 15} y={44} z={-14} text="cash" size={10} />
      <Label x={0} y={slabD / 2 + 18} z={-14} text={`${days} days`} color={PAL.accentTop} size={12} />
    </Stage>
  );
};
