import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist-prod');
const OUT_DIR = process.env.SCREENSHOT_DIR || path.join(process.cwd(), 'reports', 'screenshots-v3');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_meta': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST_DIR, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    const html404 = path.join(DIST_DIR, '404', 'index.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.existsSync(html404) ? fs.readFileSync(html404) : '404 Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(4499, '127.0.0.1', resolve));
const BASE = 'http://127.0.0.1:4499';
console.log(`本地验收服务器已启动: ${BASE}`);

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(String(err)));

  // 01. Homepage desktop hero & 3D crown
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(OUT_DIR, '01-home-desktop-hero.png') });

  const is3dReady = await page.locator('[data-crown-stage].is-3d-ready').count();
  console.log(`首页 3D 王冠 WebGL 状态: ${is3dReady > 0 ? '已启用' : '回退静态图'}`);

  // 02. Crown 3D front closeup + save real 3D rendered poster for static fallback
  const crownStage = page.locator('[data-crown-stage]');
  await crownStage.screenshot({ path: path.join(OUT_DIR, '02-crown-3d-front.png') });
  if (is3dReady > 0) {
    await crownStage.screenshot({ path: path.join(process.cwd(), 'public', 'images', 'crown-poster.png'), omitBackground: true });
    await crownStage.screenshot({ path: path.join(DIST_DIR, 'images', 'crown-poster.png'), omitBackground: true });
  }

  // 03. Crown 3D side closeup (drag rotate)
  const box = await crownStage.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 130, box.y + box.height / 2 + 20, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(250);
  }
  await crownStage.screenshot({ path: path.join(OUT_DIR, '03-crown-3d-side.png') });

  // Test V3.0 Query Center quick chip
  await page.locator('[data-qchip="under20"]').click();
  const qHits = await page.locator('#home-brand-results .quick-hit').count();
  console.log(`首页黑金查询中心 "月付20元以内" 筛选结果数: ${qHits}`);

  // 04. KuaiLi showcase
  await page.locator('#kuaili-flagship').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#kuaili-flagship').screenshot({ path: path.join(OUT_DIR, '04-kuaili-showcase.png') });

  // 05. Rankings
  await page.locator('#rankings').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#rankings').screenshot({ path: path.join(OUT_DIR, '05-rankings.png') });

  // 06. Brand horizontal comparison article
  await page.goto(`${BASE}/articles/kuaili-vs-jilianyun-monthly-cost/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '06-brand-comparison-article.png') });

  // 07. Core 10k article
  await page.goto(`${BASE}/articles/how-to-choose-airport-2026/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '07-core-10k-article.png') });

  // 08. Brands database
  await page.goto(`${BASE}/brands/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '08-brands-database.png') });

  // 09. Tools hub
  await page.goto(`${BASE}/tools/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(OUT_DIR, '09-tools-hub.png') });

  // Pagefind search check
  await page.goto(`${BASE}/search/`, { waitUntil: 'networkidle' });
  await page.locator('.pagefind-ui__search-input').fill('快狸');
  await page.waitForTimeout(700);
  const searchHits = await page.locator('.pagefind-ui__result').count();
  console.log(`Pagefind 搜索 "快狸" 结果数: ${searchHits}`);

  // 404 HTTP status check
  const res404 = await page.goto(`${BASE}/non-existent-v3-check/`);
  console.log(`不存在路径 HTTP 状态码: ${res404?.status()}`);

  // 10. Viewport & overflow matrix
  const viewports = [
    [320, 568],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1440, 900],
    [1920, 1080],
  ];
  for (const [vw, vh] of viewports) {
    await page.setViewportSize({ width: vw, height: vh });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log(`视口 ${vw}x${vh} 横向溢出: ${overflow ? '失败(有溢出)' : '通过(无溢出)'}`);
    if (vw === 390) {
      await page.screenshot({ path: path.join(OUT_DIR, '10-home-mobile-390.png') });
    }
  }

  console.log(`控制台错误数: ${consoleErrors.length}`);
} finally {
  await browser.close();
  server.close();
}
