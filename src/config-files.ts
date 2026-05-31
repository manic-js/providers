import { existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

function ensureParentDirectory(path: string): void {
  const parent = dirname(path);
  if (parent && parent !== '.') {
    mkdirSync(parent, { recursive: true });
  }
}

export async function writeTextIfMissing(
  path: string,
  content: string
): Promise<boolean> {
  if (existsSync(path)) return false;

  ensureParentDirectory(path);
  await Bun.write(path, content);
  return true;
}

export function writeJsonIfMissing(
  path: string,
  value: unknown
): Promise<boolean> {
  return writeTextIfMissing(path, `${JSON.stringify(value, null, 2)}\n`);
}
