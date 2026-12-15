import { Composition } from "remotion";
import { Scene, calculateMetadata, SceneProps } from "./Composition";

export const Root: React.FC = () => (
  <Composition
    id="InsideTheMachine"
    component={Scene}
    durationInFrames={1800}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{
      title: "Inside the Machine",
      durationInFrames: 1800,
      fps: 30,
      visualOnly: true,
      captions: true,
    } as SceneProps}
    calculateMetadata={calculateMetadata}
  />
);
