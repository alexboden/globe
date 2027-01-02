import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  STICKY_MARKER,
  buildAssetRawUrl,
  buildScreenshotComment,
} from './comment.mjs';
import { SCENARIOS, VIEWPORTS, selectScenarios } from './scenarios.mjs';
import { startDistServer } from './server.mjs';

describe('PR screenshot scenarios', () => {
  it('defines desktop and mobile viewports and valid scenario references', () => {
    expect(VIEWPORTS.desktop.width).toBe(1440);
    expect(VIEWPORTS.mobile.width).toBe(390);
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(5);

    for (const scenario of SCENARIOS) {
      expect(scenario.id).toMatch(/^[a-z0-9-]+$/);
      expect(scenario.viewports.length).toBeGreaterThan(0);
      for (const vp of scenario.viewports) {
        expect(VIEWPORTS[vp as keyof typeof VIEWPORTS]).toBeDefined();
      }
    }
  });

  it('filters scenarios by comma-separated IDs and rejects unknown IDs', () => {
    expect(selectScenarios('')).toEqual(SCENARIOS);
    expect(selectScenarios('learn-hub, settings-modal').map((s) => s.id)).toEqual([
      'learn-hub',
      'settings-modal',
    ]);
    expect(() => selectScenarios('learn-hub,does-not-exist')).toThrow(/Unknown scenario/);
  });
});

describe('PR screenshot static dist server', () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      if (dir) fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('serves built files, falls back to index.html for SPA routes, and blocks path traversal', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'globe-dist-test-'));
    tempDirs.push(tmpDir);
    fs.writeFileSync(path.join(tmpDir, 'index.html'), '<!doctype html><title>Globe</title>');
    fs.mkdirSync(path.join(tmpDir, 'assets'));
    fs.writeFileSync(path.join(tmpDir, 'assets', 'app.js'), 'console.log("ok");');

    const server = await startDistServer(tmpDir);
    try {
      const indexRes = await fetch(`${server.url}/`);
      expect(indexRes.status).toBe(200);
      expect(indexRes.headers.get('content-type')).toContain('text/html');
      expect(await indexRes.text()).toContain('Globe');

      const spaRes = await fetch(`${server.url}/daily?daily=2027-01-01`);
      expect(spaRes.status).toBe(200);
      expect(await spaRes.text()).toContain('Globe');

      const assetRes = await fetch(`${server.url}/assets/app.js`);
      expect(assetRes.status).toBe(200);
      expect(assetRes.headers.get('content-type')).toContain('application/javascript');

      const missingRes = await fetch(`${server.url}/assets/missing.js`);
      expect(missingRes.status).toBe(404);

      const traversalRes = await fetch(`${server.url}/..%2f..%2fetc/passwd`);
      expect(traversalRes.status).toBe(403);
    } finally {
      await server.close();
    }
  });
});

describe('PR screenshot comment builder', () => {
  it('builds a cache-busted before/after comment with desktop and mobile tables', () => {
    const url = buildAssetRawUrl('alexboden/globe', 'abc1234', 'pr-9', 'after-desktop-learn-hub.png');
    expect(url).toBe(
      'https://github.com/alexboden/globe/blob/abc1234/pr-9/after-desktop-learn-hub.png?raw=true',
    );

    const md = buildScreenshotComment({
      repo: 'alexboden/globe',
      assetsRef: 'deadbeef123456',
      assetDir: 'pr-9',
      headSha: '1111111aaaaaaaa',
      baseSha: '2222222bbbbbbbb',
      runUrl: 'https://github.com/alexboden/globe/actions/runs/999',
      afterManifest: {
        shots: [
          {
            scenarioId: 'learn-hub',
            title: 'Learn Hub',
            viewport: 'desktop',
            viewportLabel: 'Desktop (1440×900)',
            filename: 'after-desktop-learn-hub.png',
            status: 'ok',
            consoleErrors: [],
          },
          {
            scenarioId: 'learn-hub',
            title: 'Learn Hub',
            viewport: 'mobile',
            viewportLabel: 'Mobile (390×844)',
            filename: 'after-mobile-learn-hub.png',
            status: 'ok',
            consoleErrors: ['console.error: test warning'],
          },
        ],
      },
      beforeManifest: {
        shots: [
          {
            scenarioId: 'learn-hub',
            title: 'Learn Hub',
            viewport: 'desktop',
            viewportLabel: 'Desktop (1440×900)',
            filename: 'before-desktop-learn-hub.png',
            status: 'ok',
            consoleErrors: [],
          },
          {
            scenarioId: 'learn-hub',
            title: 'Learn Hub',
            viewport: 'mobile',
            viewportLabel: 'Mobile (390×844)',
            filename: null,
            status: 'skipped',
            consoleErrors: [],
          },
        ],
      },
    });

    expect(md).toContain(STICKY_MARKER);
    expect(md).toContain('✅ 2/2 views captured');
    expect(md).toContain('⚠️ 1 console/page error');
    expect(md).toContain('Commit `1111111` vs `2222222`');
    expect(md).toContain('| View | Before (`main`) | After (PR) |');
    expect(md).toContain('width="520"');
    expect(md).toContain('width="260"');
    expect(md).toContain('_N/A (not on base)_');
    expect(md).toContain('[mobile/learn-hub] console.error: test warning');
    expect(md).toContain(
      'https://github.com/alexboden/globe/blob/deadbeef123456/pr-9/after-desktop-learn-hub.png?raw=true',
    );
  });

  it('falls back to a single-column table when no base manifest is present', () => {
    const md = buildScreenshotComment({
      repo: 'alexboden/globe',
      assetsRef: 'cafebabe',
      assetDir: 'pr-10',
      headSha: 'abcdef1234567',
      baseSha: '',
      runUrl: '',
      afterManifest: {
        shots: [
          {
            scenarioId: 'daily-challenge',
            title: 'Daily Challenge',
            viewport: 'desktop',
            viewportLabel: 'Desktop (1440×900)',
            filename: 'after-desktop-daily-challenge.png',
            status: 'ok',
            consoleErrors: [],
          },
        ],
      },
      beforeManifest: null,
    });

    expect(md).toContain('✅ 1/1 views captured');
    expect(md).toContain('✅ 0 console errors');
    expect(md).toContain('| View | Screenshot |');
    expect(md).not.toContain('Before (`main`)');
  });
});
