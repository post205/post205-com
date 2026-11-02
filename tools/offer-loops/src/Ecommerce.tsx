import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Box, Label, Stage, LIGHT, ACCENT, DARK, PAL, proj } from "./iso";

/* A phone pays. The reference chip flies to the one screen, the screen confirms, and a box
   leaves the stock stack. Loops. */

export const Ecommerce: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;

  const ease = Easing.inOut(Easing.cubic);
  const press = interpolate(t, [0.08, 0.14, 0.2], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fly = interpolate(t, [0.2, 0.46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const confirm = interpolate(t, [0.48, 0.56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ship = interpolate(t, [0.6, 0.86], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

  const phone = { x: -118, y: 10 };
  const screen = { x: -20, y: -46 };
  const stock = { x: 70, y: 20 };

  // chip path from phone top to screen top
  const cx = phone.x + 8 + (screen.x + 8 - (phone.x + 8)) * fly;
  const cy = phone.y + 8 + (screen.y + 8 - (phone.y + 8)) * fly;
  const cz = 22 + Math.sin(fly * Math.PI) * 50 + (14 - 22) * fly;

  // shipped box slides off the stack and out the front
  const bx = stock.x + 0 * ship;
  const by = stock.y + 70 * ship;
  const bz = 24 + (0 - 24) * ship;

  return (
    <Stage width={width} height={height} scale={1.9} oy={20}>
      <Box x={-150} y={-70} z={-14} w={300} d={140} h={14} faces={DARK} layers={false} />

      {/* phone */}
      <Box x={phone.x} y={phone.y} z={0} w={28} d={50} h={6} faces={DARK} layers={false} />
      <Box x={phone.x + 3} y={phone.y + 3} z={6} w={22} d={44} h={1.5} faces={{ top: press > 0.5 ? PAL.accentTop : "#dbe7e6", left: "#9fb7b4", right: "#9fb7b4" }} layers={false} />
      <Box x={phone.x + 7} y={phone.y + 32} z={7.5} w={14} d={8} h={2 + press * 2} faces={ACCENT} layers={false} />
      <Label x={phone.x + 14} y={phone.y + 68} z={-14} text="pays by gcash" size={9} />

      {/* the one screen */}
      <Box x={screen.x} y={screen.y} z={0} w={70} d={6} h={48} faces={LIGHT} />
      <Box x={screen.x + 4} y={screen.y - 0.5} z={6} w={62} d={1} h={36} faces={{ top: "#9fb7b4", left: confirm > 0.5 ? PAL.accentTop : "#1c2628", right: "#9fb7b4" }} layers={false} />
      {confirm > 0.5 && (
        <text x={proj(screen.x + 35, screen.y - 1, 24)[0]} y={proj(screen.x + 35, screen.y - 1, 24)[1] + 8} fill={PAL.ink} fontSize={22} textAnchor="middle" fontFamily="system-ui" fontWeight={800}>✓</text>
      )}
      <Label x={screen.x + 12} y={screen.y + 40} z={-14} anchor="middle" text={confirm > 0.5 ? "confirmed" : "one screen"} color={confirm > 0.5 ? PAL.accentTop : PAL.label} size={9} />

      {/* the reference chip in flight */}
      {fly > 0 && fly < 1 && <Box x={cx} y={cy} z={cz} w={14} d={10} h={3} faces={ACCENT} layers={false} />}

      {/* stock stack */}
      <Box x={stock.x} y={stock.y} z={0} w={24} d={24} h={24} faces={LIGHT} />
      <Box x={stock.x + 28} y={stock.y} z={0} w={24} d={24} h={24} faces={LIGHT} />
      <Box x={bx + 14} y={by} z={bz} w={24} d={24} h={24} faces={ship > 0.05 ? ACCENT : LIGHT} opacity={1 - Math.max(0, ship - 0.8) * 5} />
      <Label x={stock.x + 26} y={stock.y + 50} z={-14} text={ship > 0.3 ? "stock −1" : "stock"} color={ship > 0.3 ? PAL.accentTop : PAL.label} size={9} />
    </Stage>
  );
};
