export const VIEWPORTS = {
  desktop: {
    id: 'desktop',
    label: 'Desktop (1440×900)',
    width: 1440,
    height: 900,
    isMobile: false,
    hasTouch: false,
    deviceScaleFactor: 1,
  },
  mobile: {
    id: 'mobile',
    label: 'Mobile (390×844)',
    width: 390,
    height: 844,
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  },
};

async function switchMode(page, modeLabel) {
  const trigger = page.locator('button.mode-switcher-trigger');
  await trigger.waitFor({ state: 'visible' });
  await trigger.click();

  const menu = page.locator('.mode-switcher-menu[role="menu"]');
  await menu.waitFor({ state: 'visible' });

  const item = menu
    .locator('[role="menuitemradio"]')
    .filter({ has: page.locator('.mode-menu-label', { hasText: new RegExp(`^${modeLabel}`) }) })
    .first();
  await item.waitFor({ state: 'visible' });
  await item.click();
  await menu.waitFor({ state: 'hidden' });
}

/**
 * Curated PR screenshot scenarios covering the main modes, HUDs, menus, and modals.
 * Add new scenarios here when introducing major UI flows that should be visually verified on PRs.
 */
export const SCENARIOS = [
  {
    id: 'learn-hub',
    title: 'Learn Hub',
    viewports: ['desktop', 'mobile'],
    path: '/',
    async prepare(page) {
      await page.locator('.learn-hub-header').waitFor({ state: 'visible' });
    },
  },
  {
    id: 'daily-challenge',
    title: 'Daily Challenge',
    viewports: ['desktop', 'mobile'],
    path: '/?daily=2027-01-01',
    async prepare(page) {
      await page.locator('.daily-kind-pill').waitFor({ state: 'visible' });
    },
  },
  {
    id: 'identify-quiz',
    title: 'Identify Quiz',
    viewports: ['desktop', 'mobile'],
    path: '/',
    async prepare(page) {
      await switchMode(page, 'Identify');
      await page.locator('.geo-input').first().waitFor({ state: 'visible' });
    },
  },
  {
    id: 'mode-menu',
    title: 'TopBar Mode Menu',
    viewports: ['desktop'],
    path: '/',
    async prepare(page) {
      const trigger = page.locator('button.mode-switcher-trigger');
      await trigger.waitFor({ state: 'visible' });
      await trigger.click();
      await page.locator('.mode-switcher-menu[role="menu"]').waitFor({ state: 'visible' });
    },
  },
  {
    id: 'explore-atlas',
    title: 'Explore Atlas',
    viewports: ['desktop'],
    path: '/',
    async prepare(page) {
      await switchMode(page, 'Explore');
      await page.locator('.explore-search-input').waitFor({ state: 'visible' });
    },
  },
  {
    id: 'settings-modal',
    title: 'Settings & Themes',
    viewports: ['desktop', 'mobile'],
    path: '/',
    async prepare(page) {
      const btn = page.locator('button[aria-label="Open settings"]');
      await btn.waitFor({ state: 'visible' });
      await btn.click();
      await page.locator('[role="dialog"][aria-label="Settings"]').waitFor({ state: 'visible' });
    },
  },
];

export function selectScenarios(filterCsv) {
  if (!filterCsv || !filterCsv.trim()) {
    return SCENARIOS;
  }
  const requested = filterCsv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (requested.length === 0) {
    return SCENARIOS;
  }

  const byId = new Map(SCENARIOS.map((s) => [s.id, s]));
  const unknown = requested.filter((id) => !byId.has(id));
  if (unknown.length > 0) {
    const valid = SCENARIOS.map((s) => s.id).join(', ');
    throw new Error(`Unknown scenario(s): ${unknown.join(', ')}. Valid IDs: ${valid}`);
  }
  return requested.map((id) => byId.get(id));
}
