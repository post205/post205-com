import React from "react";
import { Composition } from "remotion";
import { Crm } from "./Crm";
import { Sufficiency } from "./Sufficiency";
import { Ecommerce } from "./Ecommerce";
import { Team } from "./Team";

const FPS = 30;
const DUR = 8 * FPS;
const W = 960, H = 720;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="crm" component={Crm} durationInFrames={DUR} fps={FPS} width={W} height={H} />
    <Composition id="sufficiency" component={Sufficiency} durationInFrames={DUR} fps={FPS} width={W} height={H} />
    <Composition id="ecommerce" component={Ecommerce} durationInFrames={DUR} fps={FPS} width={W} height={H} />
    <Composition id="team" component={Team} durationInFrames={DUR} fps={FPS} width={W} height={H} />
  </>
);
