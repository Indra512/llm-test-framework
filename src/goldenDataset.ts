import fs from 'fs';
import path from 'path';

export interface GoldenCase {
  id: string;
  question: string;
  mustContain: string[];
  mustNotContain: string[];
  tags: string[];
}

export function loadGolden(file: string): GoldenCase[] {
  const fullPath = path.resolve(__dirname, '..', 'golden', file);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as GoldenCase[];
}