import type { InstrumentationConfig } from "../orchestrion-js";
import { langChainChannels } from "../../instrumentation/providers/langchain-interceptors";

const langChainCoreVersionRange = ">=0.3.42";
// `.js` is the ESM build and `.cjs` is the CommonJS build.
const langChainCallbackManagerFilePaths = [
  "dist/callbacks/manager.js",
  "dist/callbacks/manager.cjs",
];

export const langchainConfigs: InstrumentationConfig[] =
  langChainCallbackManagerFilePaths.flatMap((filePath) => [
    {
      channelName: langChainChannels.configure.channelName,
      module: {
        name: "@langchain/core",
        versionRange: langChainCoreVersionRange,
        filePath,
      },
      functionQuery: {
        className: "CallbackManager",
        methodName: "configure",
      },
    },
    {
      channelName: langChainChannels.configureSync.channelName,
      module: {
        name: "@langchain/core",
        versionRange: langChainCoreVersionRange,
        filePath,
      },
      functionQuery: {
        className: "CallbackManager",
        methodName: "_configureSync",
      },
    },
  ]);
