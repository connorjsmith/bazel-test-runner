import { readFileSync } from "fs";
import { Catch2Test } from "../types/test.js";

const TEST_CASE_REGEX = /TEST_CASE\s*\(\s*["']([^"']+)["']\s*,?\s*(?:\[([^\]]+)\])?\s*(?:,\s*["']([^"']+)["'])?/g;
const TAGS_REGEX = /\[([^\]]+)\]/;

export function parseCatch2TestsFromSource(
  source: string,
  bazelTarget: string,
  sourceFile: string
): Catch2Test[] {
  const tests: Catch2Test[] = [];
  const lines = source.split("\n");
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = TEST_CASE_REGEX.exec(line);
    
    if (match) {
      const testName = match[1];
      const tagsStr = match[2] || "";
      const description = match[3] || "";
      
      const tags = extractTags(tagsStr);
      
      tests.push({
        name: testName,
        tags,
        sourceFile,
        sourceLine: i + 1,
        bazelTarget,
      });
    }
  }
  
  return tests;
}

export function extractTags(tagsStr: string): string[] {
  if (!tagsStr.trim()) {
    return [];
  }
  
  const match = TAGS_REGEX.exec(tagsStr);
  if (!match) {
    return [];
  }
  
  const tags = match[1];
  return tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export async function loadCatch2Tests(
  bazelTarget: string,
  sourceFile: string
): Promise<Catch2Test[]> {
  try {
    const source = readFileSync(sourceFile, "utf-8");
    return parseCatch2TestsFromSource(source, bazelTarget, sourceFile);
  } catch (error) {
    throw new Error(`Failed to load Catch2 tests from ${sourceFile}: ${error}`);
  }
}
