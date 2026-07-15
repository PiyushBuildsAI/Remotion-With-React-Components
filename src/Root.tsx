import "./index.css";
import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { CmsDashboard } from "./CmsDashboard/CmsDashboard";
import { SaaSExplainer } from "./SaaSExplainer/SaaSExplainer";
import { HowItWorks } from "./HowItWorks/HowItWorks";
import { HowItWorksV2 } from "./HowItWorksV2/HowItWorksV2";
import { FusionSyncShort } from "./FusionSyncShort/FusionSyncShort";
import { ChatCloserShort } from "./ChatCloserShort/ChatCloserShort";
import { PropertyLeadScene } from "./PropertyLeadScene/PropertyLeadScene";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CmsDashboard"
        component={CmsDashboard}
        durationInFrames={180}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />
      <Composition
        id="SaaSExplainer"
        component={SaaSExplainer}
        durationInFrames={1080}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        id="HowItWorks"
        component={HowItWorks}
        durationInFrames={1080}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        id="HowItWorksV2"
        component={HowItWorksV2}
        durationInFrames={1080}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        id="FusionSyncShort"
        component={FusionSyncShort}
        durationInFrames={1170}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChatCloserShort"
        component={ChatCloserShort}
        durationInFrames={1800}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="PropertyLeadScene"
        component={PropertyLeadScene}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
