import { createRequire } from "node:module";
import { runMain } from "../../helpers/provider-runtime.mjs";
import { runAutoGoogleGenAIInstrumentation } from "./scenario.impl.mjs";

const require = createRequire(import.meta.url);
const googleGenAIPackageName =
  process.env.GOOGLE_GENAI_PACKAGE_NAME ?? "google-genai-sdk-v1-latest";

runMain(async () => {
  const googleGenAI = require(googleGenAIPackageName);
  await runAutoGoogleGenAIInstrumentation(googleGenAI, {
    // Matches the ESM entries: only the v2 scenarios run Interactions.
    includeInteractions: googleGenAIPackageName.includes("-v2"),
  });
});
