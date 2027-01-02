import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { VIEWPORTS, selectScenarios } from './screenshots/scenarios.mjs';
import { startDistServer } from './screenshots/server.mjs';

const CHROMIUM_WEBGL_ARGS = [
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--enable-webgl',
  '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist',
  '--no-sandbox',
  '--disable-dev-shm-usage',
];

function parseArgs(argv) {
  const opts = {
    dist: 'dist',
    outDir: '.screenshots',
    label: 'after',
    scenarios: '',
    softFail: false,
    timeoutMs: 25000,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dist' && argv[i + 1]) {
      opts.dist = argv[++i];
    } else if (arg === '--out-dir' && argv[i + 1]) {
      opts.outDir = argv[++i];
    } else if (arg === '--label' && argv[i + 1]) {
      opts.label = argv[++i];
    } else if (arg === '--scenarios' && argv[i + 1]) {
      opts.scenarios = argv[++i];
    } else if (arg === '--timeout' && argv[i + 1]) {
      opts.timeoutMs = Number(argv[++i]) || 25000;
    } else if (arg === '--soft-fail') {
      opts.softFail = true;
    }
  }
  return opts;
}

async function waitForGlobeReady(page, timeoutMs) {
  // Wait for the Three.js WebGL canvas to mount with non-zero dimensions
  const canvas = page.locator('canvas').first();
  await canvas.waitFor({ state: 'attached', timeout: timeoutMs });
  await page.waitForFunction(
    () => {
      const el = document.querySelector('canvas');
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && el.width > 0 && el.height > 0;
    },
    { timeout: timeoutMs },
  );
}

async function settleVisuals(page) {
  // Wait for web fonts (bounded so slow/blocked external font CDNs never hang CI)
  await page.evaluate(async () => {
    const timeout = new Promise((resolve) => setTimeout(resolve, 2500));
    await Promise.race([document.fonts?.ready ?? Promise.resolve(), timeout]);
  });

  // Allow any lazy resources (flags, atlas data) a brief window to settle
  await page.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {});

  // Let Three.js render several frames and let CSS entrance transitions settle
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        let frames = 0;
        const step = () => {
          frames += 1;
          if (frames >= 8) {
            setTimeout(resolve, 550);
          } else {
            requestAnimationFrame(step);
          }
        };
        requestAnimationFrame(step);
      }),
  );
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  const scenarios = selectScenarios(opts.scenarios);
  const outDir = path.resolve(opts.outDir);
  fs.mkdirSync(outDir, { recursive: true });

  const server = await startDistServer(opts.dist);
  let browser;

  try {
    try {
      browser = await chromium.launch({
        headless: true,
        args: CHROMIUM_WEBGL_ARGS,
      });
    } catch (err) {
      console.error(
        'Failed to launch Playwright Chromium.\n' +
          'Install Chromium locally with `npx playwright install --with-deps chromium`, ' +
          'or push your PR to let the GitHub Actions "PR Screenshots" workflow capture screenshots automatically.\n',
      );
      throw err;
    }

    const shots = [];

    for (const scenario of scenarios) {
      for (const viewportId of scenario.viewports) {
        const viewport = VIEWPORTS[viewportId];
        if (!viewport) {
          throw new Error(`Unknown viewport "${viewportId}" in scenario "${scenario.id}"`);
        }

        const filename = `${opts.label}-${viewport.id}-${scenario.id}.png`;
        const filePath = path.join(outDir, filename);
        const startedAt = Date.now();
        const consoleErrors = [];

        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          isMobile: viewport.isMobile,
          hasTouch: viewport.hasTouch,
          deviceScaleFactor: viewport.deviceScaleFactor,
        });
        const page = await context.newPage();
        page.setDefaultTimeout(opts.timeoutMs);

        page.on('pageerror', (err) => {
          consoleErrors.push(`pageerror: ${err.message}`);
        });
        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push(`console.error: ${msg.text()}`);
          }
        });

        try {
          const targetUrl = `${server.url}${scenario.path}`;
          await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: opts.timeoutMs });
          await waitForGlobeReady(page, opts.timeoutMs);
          if (typeof scenario.prepare === 'function') {
            await scenario.prepare(page, viewport);
          }
          await settleVisuals(page);

          const canvasInfo = await page.evaluate(() => {
            const el = document.querySelector('canvas');
            return el
              ? { width: el.width, height: el.height }
              : { width: 0, height: 0 };
          });

          await page.screenshot({
            path: filePath,
            type: 'png',
            fullPage: false,
            animations: 'allow',
          });

          const stat = fs.statSync(filePath);
          const durationMs = Date.now() - startedAt;

          shots.push({
            scenarioId: scenario.id,
            title: scenario.title,
            viewport: viewport.id,
            viewportLabel: viewport.label,
            filename,
            status: 'ok',
            bytes: stat.size,
            canvasWidth: canvasInfo.width,
            canvasHeight: canvasInfo.height,
            durationMs,
            consoleErrors,
          });
          console.log(
            `[ok] ${filename} (${Math.round(stat.size / 1024)} KB, canvas ${canvasInfo.width}x${canvasInfo.height}, ${durationMs}ms, ${consoleErrors.length} console errors)`,
          );
        } catch (err) {
          const durationMs = Date.now() - startedAt;
          const message = err instanceof Error ? err.message : String(err);
          const status = opts.softFail ? 'skipped' : 'error';
          shots.push({
            scenarioId: scenario.id,
            title: scenario.title,
            viewport: viewport.id,
            viewportLabel: viewport.label,
            filename: null,
            status,
            durationMs,
            error: message,
            consoleErrors,
          });
          console.error(`[${status}] ${filename}: ${message}`);
        } finally {
          await context.close();
        }
      }
    }

    const manifest = {
      label: opts.label,
      capturedAt: new Date().toISOString(),
      shots,
    };
    const manifestPath = path.join(outDir, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

    const failed = shots.filter((s) => s.status === 'error');
    if (failed.length > 0 && !opts.softFail) {
      process.exitCode = 1;
    }
  } finally {
    await browser?.close();
    await server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
