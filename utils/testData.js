import { readFileSync } from 'node:fs';
import path from 'node:path';

export function readCsvData(fileName) {
  const filePath = path.join(process.cwd(), 'test-data', fileName);
  const [headerLine, ...dataLines] = readFileSync(filePath, 'utf8')
    .trim()
    .split(/\r?\n/);

  if (!headerLine) {
    throw new Error(`CSV file is empty: ${filePath}`);
  }

  const headers = headerLine.split(',').map(value => value.trim());
  return dataLines
    .filter(line => line.trim() && !line.trim().startsWith('#'))
    .map(line => {
      const values = line.split(',').map(value => value.trim());
      return Object.fromEntries(headers.map((header, index) => [header, values[index]]));
    });
}
