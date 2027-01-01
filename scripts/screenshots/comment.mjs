import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const STICKY_MARKER = '<!-- globe-pr-screenshots -->';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildAssetRawUrl(repo, assetsRef, assetDir, filename) {
  const cleanDir = assetDir.replace(/^\/+|\/+$/g, '');
  const cleanFile = filename.replace(/^\/+/, '');
  return `https://github.com/${repo}/blob/${assetsRef}/${cleanDir}/${cleanFile}?raw=true`;
}

function renderImageCell(shot, { repo, assetsRef, assetDir, mobile }) {
  if (!shot) {
    return '_Not captured_';
  }
  if (shot.status === 'skipped') {
    return '_N/A (not on base)_';
  }
  if (shot.status !== 'ok' || !shot.filename) {
    const reason = shot.error ? ` (${escapeHtml(shot.error.slice(0, 80))})` : '';
    return `⚠️ Capture failed${reason}`;
  }
  const url = buildAssetRawUrl(repo, assetsRef, assetDir, shot.filename);
  const alt = escapeHtml(`${shot.title} (${shot.viewportLabel || shot.viewport})`);
  if (mobile) {
    return `<a href="${url}"><img src="${url}" alt="${alt}" width="260" /></a>`;
  }
  return `<a href="${url}"><img src="${url}" alt="${alt}" width="520" /></a>`;
}

function renderViewportSection(viewportId, heading, afterShots, beforeByKey, options) {
  if (afterShots.length === 0) return '';

  const mobile = viewportId === 'mobile';
  const hasBefore = Boolean(options.hasBefore);

  const lines = [`### ${heading}`, ''];
  if (hasBefore) {
    lines.push('| View | Before (`main`) | After (PR) |');
    lines.push('| --- | :---: | :---: |');
    for (const afterShot of afterShots) {
      const key = `${afterShot.viewport}:${afterShot.scenarioId}`;
      const beforeShot = beforeByKey.get(key) ?? null;
      const beforeCell = renderImageCell(beforeShot, { ...options, mobile });
      const afterCell = renderImageCell(afterShot, { ...options, mobile });
      lines.push(`| **${escapeHtml(afterShot.title)}** | ${beforeCell} | ${afterCell} |`);
    }
  } else {
    lines.push('| View | Screenshot |');
    lines.push('| --- | :---: |');
    for (const afterShot of afterShots) {
      const afterCell = renderImageCell(afterShot, { ...options, mobile });
      lines.push(`| **${escapeHtml(afterShot.title)}** | ${afterCell} |`);
    }
  }

  return lines.join('\n');
}

export function buildScreenshotComment({
  repo,
  assetsRef,
  assetDir,
  headSha,
  baseSha,
  runUrl,
  afterManifest,
  beforeManifest = null,
}) {
  const afterShots = afterManifest?.shots ?? [];
  const beforeShots = beforeManifest?.shots ?? [];
  const beforeByKey = new Map(beforeShots.map((s) => [`${s.viewport}:${s.scenarioId}`, s]));

  const okCount = afterShots.filter((s) => s.status === 'ok').length;
  const totalCount = afterShots.length;
  const failedCount = afterShots.filter((s) => s.status === 'error').length;

  const consoleIssues = [];
  for (const shot of afterShots) {
    for (const msg of shot.consoleErrors ?? []) {
      consoleIssues.push(`[${shot.viewport}/${shot.scenarioId}] ${msg}`);
    }
  }

  const shortHead = headSha ? headSha.slice(0, 7) : 'HEAD';
  const shortBase = baseSha ? baseSha.slice(0, 7) : null;
  const hasBefore = Boolean(beforeManifest && beforeShots.length > 0);

  const statusBadge =
    failedCount > 0
      ? `⚠️ ${okCount}/${totalCount} views captured (${failedCount} failed)`
      : `✅ ${okCount}/${totalCount} views captured`;
  const consoleBadge =
    consoleIssues.length === 0
      ? '✅ 0 console errors'
      : `⚠️ ${consoleIssues.length} console/page error${consoleIssues.length === 1 ? '' : 's'}`;

  const metaParts = [
    statusBadge,
    consoleBadge,
    `Commit \`${shortHead}\`${shortBase && hasBefore ? ` vs \`${shortBase}\`` : ''}`,
  ];
  if (runUrl) {
    metaParts.push(`[Workflow run](${runUrl})`);
  }

  const desktopShots = afterShots.filter((s) => s.viewport === 'desktop');
  const mobileShots = afterShots.filter((s) => s.viewport === 'mobile');

  const sections = [
    STICKY_MARKER,
    '## Automated PR Screenshots',
    '',
    metaParts.join(' · '),
    '',
  ];

  const desktopMd = renderViewportSection('desktop', 'Desktop (`1440×900`)', desktopShots, beforeByKey, {
    repo,
    assetsRef,
    assetDir,
    hasBefore,
  });
  if (desktopMd) {
    sections.push(desktopMd, '');
  }

  const mobileMd = renderViewportSection('mobile', 'Mobile (`390×844`)', mobileShots, beforeByKey, {
    repo,
    assetsRef,
    assetDir,
    hasBefore,
  });
  if (mobileMd) {
    sections.push(mobileMd, '');
  }

  if (consoleIssues.length > 0) {
    sections.push('<details>');
    sections.push(`<summary>Console / page errors (${consoleIssues.length})</summary>`);
    sections.push('');
    sections.push('```text');
    sections.push(...consoleIssues.slice(0, 30));
    if (consoleIssues.length > 30) {
      sections.push(`... and ${consoleIssues.length - 30} more`);
    }
    sections.push('```');
    sections.push('</details>', '');
  }

  sections.push(
    `<sub>Rendered via headless Chromium (SwiftShader WebGL) and stored on <code>pr-assets/${assetDir}</code>. Click any image for full resolution. Customize scenarios in <code>scripts/screenshots/scenarios.mjs</code>.</sub>`,
  );

  return sections.join('\n').trimEnd() + '\n';
}

function parseCliArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      args[key] = next;
      i++;
    } else {
      args[key] = 'true';
    }
  }
  return args;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseCliArgs(process.argv.slice(2));
  const afterManifest = JSON.parse(fs.readFileSync(args.after, 'utf8'));
  const beforeManifest =
    args.before && fs.existsSync(args.before)
      ? JSON.parse(fs.readFileSync(args.before, 'utf8'))
      : null;

  const markdown = buildScreenshotComment({
    repo: args.repo || 'alexboden/globe',
    assetsRef: args['assets-ref'] || 'pr-assets',
    assetDir: args['asset-dir'] || 'pr-0',
    headSha: args['head-sha'] || '',
    baseSha: args['base-sha'] || '',
    runUrl: args['run-url'] || '',
    afterManifest,
    beforeManifest,
  });

  if (args.out) {
    fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
    fs.writeFileSync(args.out, markdown, 'utf8');
  } else {
    process.stdout.write(markdown);
  }
}
