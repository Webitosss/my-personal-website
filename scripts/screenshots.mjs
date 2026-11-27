/**
 * Visual QA helper.
 *
 * Usage:
 *   pnpm preview --port 4321 &
 *   pnpm exec node scripts/screenshots.mjs [baseUrl] [outDir]
 *
 * Captures the key pages at desktop and mobile widths with reduced motion on,
 * so the screenshots match what motion-sensitive visitors see.
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://127.0.0.1:4321';
const out = process.argv[3] ?? './.qa';

const pages = [
  { name: 'home-en', path: '/', width: 1440, full: true },
  { name: 'home-en-375', path: '/', width: 375, full: true },
  { name: 'home-en-768', path: '/', width: 768, full: false },
  { name: 'home-es', path: '/es/', width: 1440, full: false },
  { name: 'writing-en', path: '/writing/', width: 1440, full: false },
  { name: 'article-en', path: '/writing/nextjs-popup-login/', width: 1440, full: false },
  { name: 'uses-en', path: '/uses/', width: 1440, full: false },
  { name: 'not-found', path: '/nope/', width: 1440, full: false },
];

await mkdir(out, { recursive: true });

const browser = await chromium.launch();
for (const item of pages) {
  const context = await browser.newContext({
    viewport: { width: item.width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(base + item.path, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${out}/${item.name}.png`, fullPage: item.full });
  console.log(`${item.name} → ${out}/${item.name}.png`);
  await context.close();
}
await browser.close();
