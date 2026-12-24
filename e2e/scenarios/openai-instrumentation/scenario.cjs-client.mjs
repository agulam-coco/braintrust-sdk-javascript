import { createRequire } from "node:module";
import {
  getInstalledPackageVersion,
  runMain,
} from "../../helpers/provider-runtime.mjs";
import { runAutoOpenAIInstrumentation } from "./scenario.impl.mjs";

const require = createRequire(import.meta.url);
const openaiPackageName = process.env.OPENAI_PACKAGE_NAME ?? "openai-v6-latest";

runMain(async () => {
  const { OpenAI } = require(openaiPackageName);
  const openaiSdkVersion = await getInstalledPackageVersion(
    import.meta.url,
    openaiPackageName,
  );
  await runAutoOpenAIInstrumentation(OpenAI, {
    chatHelperNamespace: openaiSdkVersion.startsWith("4.") ? "beta" : "ga",
    openaiSdkVersion,
  });
});
