import fs from 'node:fs';
import path from 'node:path';

const KEY = '5163241a172e35ec6f8549481f0bcdc7';
const HOST = 'jichangzhu.mom';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(process.cwd(), 'dist-prod', 'sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('请先运行 npm run build:prod 生成 dist-prod/sitemap-0.xml');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

console.log(`准备提交 ${urls.length} 个 URL 至 Bing / IndexNow...`);
const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow 响应状态: ${resp.status} ${resp.statusText}`);
if (!resp.ok) {
  console.log(await resp.text());
  process.exitCode = 1;
}
