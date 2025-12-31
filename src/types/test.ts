export interface Catch2Test {
  name: string;
  tags: string[];
  sourceFile: string;
  sourceLine: number;
  bazelTarget: string;
}

export interface TestFilter {
  nameQuery?: string;
  tags: string[];
}
