import { createRequire } from "node:module";
import { runMain } from "../../helpers/provider-runtime.mjs";
import { runAutoGroqInstrumentation } from "./scenario.impl.mjs";

const require = createRequire(import.meta.url);
const groqPackageName = process.env.GROQ_PACKAGE_NAME ?? "groq-sdk-v1-latest";

runMain(async () => {
  const { Groq } = require(groqPackageName);
  await runAutoGroqInstrumentation({ Groq });
});
