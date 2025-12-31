import path from "path";
import { execSync } from "child_process";
import { Catch2Test } from "../types/test.js";
import { extractSourceFilesFromBuildOutput } from "./parser.js";

export async function getBazelTestTargets(): Promise<string[]> {
  try {
    const output = execSync("bazel query 'kind(.*_test, //...)'", {
      encoding: "utf-8",
      cwd: path.join(process.cwd(), "test/test-workspace"),
    });
    return output.trim().split("\n").filter(Boolean);
  } catch (error) {
    throw new Error(`Failed to query Bazel test targets: ${error}`);
  }
}

export async function getCatch2TestTargets(): Promise<string[]> {
  const allTests = await getBazelTestTargets();

  try {
    const output = execSync(
      `bazel query --output=build ${allTests.map((t) => `"${t}"`).join(" + ")}`,
      {
        encoding: "utf-8",
        cwd: path.join(process.cwd(), "test/test-workspace"),
      },
    );

    const targets = output.split(/# Rule \w+ instantiated at/).filter(Boolean);
    const catch2Targets: string[] = [];

    for (const targetBlock of targets) {
      const targetMatch = targetBlock.match(/cc_test\(\s*\n\s*name = "([^"]+)"/);
      if (!targetMatch) continue;

      const targetName = targetMatch[1];
      const sources = extractSourceFilesFromBuildOutput(targetBlock);

      const hasCppSources = sources.some(
        (source) => source.endsWith(".cc") || source.endsWith(".cpp")
      );

      if (hasCppSources) {
        catch2Targets.push(`//src:${targetName}`);
      }
    }

    return catch2Targets;
  } catch (error) {
    throw new Error(`Failed to filter Catch2 test targets: ${error}`);
  }
}
