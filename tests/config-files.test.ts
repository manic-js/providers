import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'bun:test';
import { writeJsonIfMissing, writeTextIfMissing } from '../src/config-files';

describe('provider config files', () => {
  it('creates a JSON config file when missing', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'manic-provider-'));
    const file = join(dir, 'vercel.json');

    try {
      const created = await writeJsonIfMissing(file, {
        buildCommand: 'bun run build',
      });

      expect(created).toBe(true);
      expect(JSON.parse(readFileSync(file, 'utf8'))).toEqual({
        buildCommand: 'bun run build',
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('preserves an existing JSON config file', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'manic-provider-'));
    const file = join(dir, 'vercel.json');
    const existing = '{"buildCommand":"custom","headers":[{"source":"/"}]}';

    try {
      await Bun.write(file, existing);

      const created = await writeJsonIfMissing(file, {
        buildCommand: 'bun run build',
      });

      expect(created).toBe(false);
      expect(readFileSync(file, 'utf8')).toBe(existing);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('preserves an existing text config file', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'manic-provider-'));
    const file = join(dir, 'wrangler.toml');
    const existing = 'name = "custom"\ncompatibility_date = "2026-01-01"\n';

    try {
      await Bun.write(file, existing);

      const created = await writeTextIfMissing(file, 'name = "generated"\n');

      expect(created).toBe(false);
      expect(readFileSync(file, 'utf8')).toBe(existing);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
