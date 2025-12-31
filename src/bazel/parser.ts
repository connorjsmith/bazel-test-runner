import { readFileSync } from "fs";
import path from "path";
import { Catch2Test } from "../types/test.js";

const TEST_CASE_REGEX = /TEST_CASE\s*\(\s*["']([^"']+)["']\s*,?\s*(?:\[([^\]]+)\])?\s*(?:,\s*["']([^"']+)["'])?/g;
const SRCS_REGEX = /srcs\s*=\s*\[([^\]]+)\]/;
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
  sourceFile: string,
  baseDir?: string
): Promise<Catch2Test[]> {
  try {
    const filePath = baseDir ? path.join(baseDir, sourceFile) : sourceFile;
    const source = readFileSync(filePath, "utf-8");
    return parseCatch2TestsFromSource(source, bazelTarget, sourceFile);
  } catch (error) {
    throw new Error(`Failed to load Catch2 tests from ${sourceFile}: ${error}`);
  }
}

export function extractSourceFilesFromBuildOutput(
  buildOutput: string
): string[] {
  const match = buildOutput.match(SRCS_REGEX);
  if (!match) {
    return [];
  }

  const srcsContent = match[1];
  const files: string[] = [];

  const quotedStrings = srcsContent.match(/"([^"]+)"/g);
  if (quotedStrings) {
    for (const quotedStr of quotedStrings) {
      const bazelLabel = quotedStr.slice(1, -1);

      if (bazelLabel.startsWith("//")) {
        const parts = bazelLabel.split(":");
        if (parts.length === 2) {
          const packagePath = parts[0].substring(2);
          const fileName = parts[1];
          files.push(path.join(packagePath, fileName));
        } else if (parts.length === 1) {
          files.push(parts[0].substring(2));
        }
      } else {
        files.push(bazelLabel);
      }
    }
  }

  return files;
}
