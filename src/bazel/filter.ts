import { Catch2Test, TestFilter } from "../types/test.js";

export function filterTests(tests: Catch2Test[], filter: TestFilter): Catch2Test[] {
  let filtered = tests;
  
  if (filter.nameQuery) {
    filtered = filterByName(filtered, filter.nameQuery);
  }
  
  if (filter.tags.length > 0) {
    filtered = filterByTags(filtered, filter.tags);
  }
  
  return filtered;
}

export function filterByName(tests: Catch2Test[], query: string): Catch2Test[] {
  const lowerQuery = query.toLowerCase();
  return tests.filter((test) => 
    test.name.toLowerCase().includes(lowerQuery)
  );
}

export function filterByTags(tests: Catch2Test[], tags: string[]): Catch2Test[] {
  return tests.filter((test) => 
    tags.every((tag) => test.tags.includes(tag))
  );
}

export function getAllUniqueTags(tests: Catch2Test[]): string[] {
  const tagSet = new Set<string>();
  
  for (const test of tests) {
    for (const tag of test.tags) {
      tagSet.add(tag);
    }
  }
  
  return Array.from(tagSet).sort();
}
