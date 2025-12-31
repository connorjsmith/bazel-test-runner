import path from "path";
import { Catch2Test } from "../types/test.js";
import { getCatch2TestTargets } from "./query.js";
import { loadCatch2Tests } from "./parser.js";
import { extractSourceFilesFromBuildOutput } from "./parser.js";
import { execSync } from "child_process";

export async function discoverAllCatch2Tests(): Promise<Catch2Test[]> {
  const targets = await getCatch2TestTargets();
  const allTests: Catch2Test[] = [];
  const workspaceDir = path.join(process.cwd(), "test/test-workspace");
  
  for (const target of targets) {
    try {
      const sourceFiles = getSourceFilesForTarget(target);
      
      for (const sourceFile of sourceFiles) {
        const tests = await loadCatch2Tests(target, sourceFile, workspaceDir);
        allTests.push(...tests);
      }
    } catch (error) {
      console.error(`Failed to process target ${target}: ${error}`);
    }
  }
  
  return allTests;
}

function getSourceFilesForTarget(target: string): string[] {
  try {
    const output = execSync(`bazel query --output=build "${target}"`, {
      encoding: "utf-8",
      cwd: path.join(process.cwd(), "test/test-workspace"),
    });

    const sources = extractSourceFilesFromBuildOutput(output);
    return sources.filter((file) =>
      file.endsWith(".cc") || file.endsWith(".cpp")
    );
  } catch (error) {
    throw new Error(`Failed to get source files for ${target}: ${error}`);
  }
}
