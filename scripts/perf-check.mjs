/**
 * Performance budget check (NFR-002).
 *
 * Emulates Slow 4G, loads the home page cold, and reports LCP, CLS and the
 * transferred bytes per asset type.
 *
 * Usage:
 *   pnpm preview --port 4321 &
 *   pnpm exec node scripts/perf-check.mjs [baseUrl]
 */
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4321';
const routes = ['/', '/es/', '/writing/nextjs-popup-login/'];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });

for (const route of routes) {
  const page = await context.newPage();
  const client = await context.newCDPSession(page);

  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: true });
  await client.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });

  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__lcp = entry.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__cls += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });

  await page.goto(base + route, { waitUntil: 'load' });
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(() => {
    const resources = performance.getEntriesByType('resource');
    const byType = {};
    for (const entry of resources) {
      const ext = entry.name.split('.').pop()?.split('?')[0] ?? 'other';
      byType[ext] = (byType[ext] ?? 0) + entry.transferSize;
    }
    const nav = performance.getEntriesByType('navigation')[0];
    return {
      lcp: Math.round(window.__lcp),
      cls: Number(window.__cls.toFixed(4)),
      transferKB: Math.round(resources.reduce((sum, r) => sum + r.transferSize, 0) / 1024),
      byType: Object.fromEntries(
        Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024) + 'KB']),
      ),
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
      load: Math.round(nav.loadEventEnd),
      jsFiles: resources.filter((r) => r.name.endsWith('.js')).length,
    };
  });

  console.log(route, JSON.stringify(metrics, null, 2));
  await page.close();
}

await browser.close();
