import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'globe-tests-'));
const testFiles = ['tests/core.test.ts', 'tests/performance.test.ts'];
const builtFiles = [];

try {
  const esbuildBin = path.join(root, 'node_modules', '.bin', 'esbuild');
  for (const relFile of testFiles) {
    const outFile = path.join(tmpDir, `${path.basename(relFile, '.ts')}.mjs`);
    execFileSync(
      esbuildBin,
      [
        path.join(root, relFile),
        '--bundle',
        '--platform=node',
        '--format=esm',
        '--target=node22',
        `--outfile=${outFile}`,
      ],
      { stdio: 'inherit' },
    );
    builtFiles.push(outFile);
  }

  execFileSync(process.execPath, ['--test', ...builtFiles], {
    stdio: 'inherit',
    cwd: root,
  });
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
