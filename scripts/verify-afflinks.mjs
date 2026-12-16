import fs from 'node:fs';
import path from 'node:path';

const SOURCE_TXT = 'c:\\Users\\Lenovo\\Desktop\\资料\\反重力指令\\00机场品牌信息31.txt';
const BRANDS_TS = path.join(process.cwd(), 'src', 'data', 'brands.ts');

const tsText = fs.readFileSync(BRANDS_TS, 'utf-8');
const rawTxt = fs.existsSync(SOURCE_TXT) ? fs.readFileSync(SOURCE_TXT, 'utf-8') : '';

const affMatches = [...tsText.matchAll(/affUrl:\s*'([^']+)'/g)].map((m) => m[1]);
console.log(`已提取推广链接数量: ${affMatches.length}`);

let missingInSource = [];
let duplicateUrls = [];
const seen = new Set();

for (const url of affMatches) {
  if (seen.has(url)) duplicateUrls.push(url);
  seen.add(url);
  if (rawTxt && !rawTxt.includes(url)) {
    missingInSource.push(url);
  }
}

console.log(`重复推广链接数: ${duplicateUrls.length}`);
console.log(`与原件逐字符不一致链接数: ${missingInSource.length}`);
if (missingInSource.length > 0) {
  console.log('不一致明细:', missingInSource);
  process.exitCode = 1;
}
