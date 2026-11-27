/**
 * Accessibility audit for the built site.
 *
 * Usage:
 *   pnpm preview --port 4321 &
 *   pnpm exec node scripts/a11y-audit.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4321';

const routes = [
  '/',
  '/es/',
  '/writing/',
  '/es/writing/',
  '/writing/nextjs-popup-login/',
  '/es/writing/nextjs-popup-login/',
  '/writing/mayo-yoreme-schema/',
  '/es/writing/mayo-yoreme-schema/',
  '/uses/',
  '/es/uses/',
  '/404.html',
];

const browser = await chromium.launch();
let failures = 0;

for (const route of routes) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('requestfailed', (request) => {
    consoleErrors.push(`request failed: ${request.url()}`);
  });

  await page.goto(base + route, { waitUntil: 'networkidle' });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();

  const violations = results.violations.filter((v) => v.impact !== 'minor');
  const label = `${route} — ${results.violations.length} violations, ${consoleErrors.length} console errors`;

  if (violations.length || consoleErrors.length) {
    failures += 1;
    console.log(`FAIL ${label}`);
    for (const v of violations) {
      console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
      for (const node of v.nodes.slice(0, 3)) {
        console.log(`    ${node.target.join(' ')}`);
      }
    }
    for (const error of consoleErrors.slice(0, 3)) console.log(`  console: ${error}`);
  } else {
    console.log(`ok   ${label}`);
  }

  await context.close();
}

await browser.close();
process.exitCode = failures > 0 ? 1 : 0;
