import type { InstrumentationConfig } from "../orchestrion-js";

/**
 * `filePath` matching is exact, and CommonJS applications load different build
 * files than ESM ones. Adds the CommonJS twin of each ESM entry that does not have one yet.
 */
export function withCommonJsBuilds(
  configs: InstrumentationConfig[],
  toCommonJsPath: (esmPath: string) => string,
): InstrumentationConfig[] {
  const listed = new Set(configs.map((config) => JSON.stringify(config)));
  return configs.flatMap((config) => {
    const commonJs: InstrumentationConfig = {
      ...config,
      module: {
        ...config.module,
        filePath: toCommonJsPath(config.module.filePath),
      },
    };
    return listed.has(JSON.stringify(commonJs)) ? [config] : [config, commonJs];
  });
}
