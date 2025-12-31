import { execSync } from "child_process";
import { Catch2Test } from "../types/test.js";

export async function getBazelTestTargets(): Promise<string[]> {
  try {
    const output = execSync("bazel query 'kind(.*_test, //...)'", {
      encoding: "utf-8",
      cwd: process.cwd(),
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
      `bazel query --output=attr(srcs, '', ${allTests.map((t) => `"${t}"`).join(" + ")})`,
      { encoding: "utf-8", cwd: process.cwd() }
    );
    
    const targetsWithSources = output.trim().split("\n").filter(Boolean);
    
    return targetsWithSources.filter((line) => {
      const sources = line.split(" ");
      return sources.some((source) => source.endsWith(".cc") || source.endsWith(".cpp"));
    });
  } catch (error) {
    throw new Error(`Failed to filter Catch2 test targets: ${error}`);
  }
}
