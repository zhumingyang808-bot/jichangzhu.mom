import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const DIST_PROD = path.join(ROOT, 'dist-prod');
const REPORTS_DIR = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const FORBIDDEN_AI_CLICHES = [
  '在当今数字化时代',
  '随着互联网不断发展',
  '众所周知',
  '毋庸置疑',
  '值得一提的是',
  '本文将为您详细介绍',
  '综上所述',
  '希望本文能够帮助到你',
  '作为一名AI',
  '在这个信息爆炸的时代',
  '无论你是新手还是资深用户',
];

const FORBIDDEN_INTERNAL_TERMS = [
  '原始资料',
  '原始品牌资料',
  '统一数据源',
  '统一读取',
  '原始数据库',
  '站长确认',
  '站长提供',
  '当前项目',
  '当前版本',
  '本轮优化',
  '编辑核查角度',
  '为了保证数据客观',
  '根据用户提供',
  '按照要求',
  '未核实字段',
  '内部规则',
  '项目文件',
  '待后续完善',
  '开发说明',
  '演示数据',
  '占位图片',
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  '榜单顺序为商业合作排序',
  '终身使用',
  '全量目录',
  '重点前六',
  '口径统一',
  '按原件顺序',
  '实际收录品牌',
  '规范与治理',
  '编辑核查角度',
  '不自行推算',
  '永不跑路',
  '永久稳定',
  '全网最低',
  '百分百可用',
  '绝对安全',
  '所有平台完全解锁',
  '保证晚高峰不限速',
];

function stripMarkdownForHanCount(md) {
  let text = md.replace(/^---[\s\S]*?---\s*/, '');
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`[^`]+`/g, '');
  text = text.replace(/https?:\/\/[^\s)]+/g, '');
  text = text.replace(/<[^>]+>/g, '');
  const hans = text.match(/\p{Script=Han}/gu) || [];
  return { count: hans.length, hanStr: hans.join('') };
}

function getNgrams(str, n = 8) {
  const set = new Set();
  for (let i = 0; i <= str.length - n; i++) {
    set.add(str.slice(i, i + n));
  }
  return set;
}

function parseFrontmatter(md) {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (m) {
      fm[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return fm;
}

console.log('=== 机场主 jichangzhu.mom 自动化审计开始 ===\n');

// 1. Audit 48 articles
const mdFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).sort()
  : [];

console.log(`1. 文章数量检查: ${mdFiles.length} / 80`);

const articleStats = [];
let totalHan = 0;
let wordCountFailures = 0;
let clichéHits = [];
let internalHits = [];

for (const file of mdFiles) {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf-8');
  const fm = parseFrontmatter(raw);
  const minChars = Number(fm.minChars || 3500);
  const { count, hanStr } = stripMarkdownForHanCount(raw);
  totalHan += count;
  const ok = count >= minChars;
  if (!ok) wordCountFailures++;

  for (const term of FORBIDDEN_AI_CLICHES) {
    if (raw.includes(term)) clichéHits.push({ file, term });
  }
  for (const term of FORBIDDEN_INTERNAL_TERMS) {
    if (raw.includes(term)) internalHits.push({ file, term });
  }

  articleStats.push({
    file,
    slug: file.replace(/\.md$/, ''),
    category: fm.category || 'unknown',
    title: fm.title || file,
    minChars,
    hanCount: count,
    passed: ok,
    ngrams: getNgrams(hanStr, 10),
  });
}

console.log(`   有效正文汉字总量: ${totalHan.toLocaleString()} 字 (目标 >= 350,000)`);
console.log(`   字数未达标篇数: ${wordCountFailures}`);
console.log(`   AI 套话命中数: ${clichéHits.length}`);
console.log(`   内部工作用语命中数: ${internalHits.length}`);

// Pairwise 10-gram similarity across all 1128 pairs
let maxSim = 0;
let highSimPairs = [];
for (let i = 0; i < articleStats.length; i++) {
  for (let j = i + 1; j < articleStats.length; j++) {
    const a = articleStats[i].ngrams;
    const b = articleStats[j].ngrams;
    let intersect = 0;
    for (const g of a) {
      if (b.has(g)) intersect++;
    }
    const union = a.size + b.size - intersect;
    const jaccard = union > 0 ? intersect / union : 0;
    if (jaccard > maxSim) maxSim = jaccard;
    if (jaccard > 0.08) {
      highSimPairs.push({
        a: articleStats[i].slug,
        b: articleStats[j].slug,
        similarity: (jaccard * 100).toFixed(2) + '%',
      });
    }
  }
}
console.log(`   两两文章查重 (${(articleStats.length * (articleStats.length - 1)) / 2} 组): 最高 10-gram 重合率 ${(maxSim * 100).toFixed(2)}%, 异常重合 (>8%) 对数: ${highSimPairs.length}`);

// Save wordcount report
const reportLines = [
  '# 机场主 48 篇原创文章字数统计报告',
  '',
  `统计时间: ${new Date().toISOString()}`,
  `文章总数: ${articleStats.length}`,
  `有效正文汉字总量: ${totalHan}`,
  `未达标篇数: ${wordCountFailures}`,
  `最高两两 10-gram 重合率: ${(maxSim * 100).toFixed(2)}%`,
  '',
  '| 序号 | Slug | 分类 | 门槛 | 实际纯汉字 | 状态 |',
  '|---:|---|---|---:|---:|---|',
  ...articleStats.map(
    (s, idx) => `| ${idx + 1} | ${s.slug} | ${s.category} | ${s.minChars} | ${s.hanCount} | ${s.passed ? '通过' : '不足'} |`
  ),
];
fs.writeFileSync(path.join(REPORTS_DIR, 'article-wordcount.md'), reportLines.join('\n'), 'utf-8');

// 2. Audit dist-prod if built
if (fs.existsSync(DIST_PROD)) {
  console.log('\n2. 生产构建 dist-prod 检查:');
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(DIST_PROD);

  const titles = new Map();
  const descs = new Map();
  let indexableUrls = new Set();
  let missingH1 = [];
  let forbiddenInProd = [];
  let brokenLinks = [];

  for (const hf of htmlFiles) {
    const html = fs.readFileSync(hf, 'utf-8');
    const rel = '/' + path.relative(DIST_PROD, hf).replace(/\\/g, '/').replace(/index\.html$/, '');
    const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
    const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const robotsM = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

    if (h1Count !== 1) missingH1.push({ rel, h1Count });
    if (titleM) {
      const t = titleM[1];
      if (!titles.has(t)) titles.set(t, []);
      titles.get(t).push(rel);
    }
    if (descM) {
      const d = descM[1];
      if (!descs.has(d)) descs.set(d, []);
      descs.get(d).push(rel);
    }
    if (robotsM && robotsM[1].includes('index') && !robotsM[1].includes('noindex')) {
      indexableUrls.add(`https://jichangzhu.mom${rel}`);
    }

    for (const bad of ['localhost:4321', '127.0.0.1:4321', '127.0.0.1:4399', 'wendingtizi.mom', 'fanqiangbao.blog', 'jichanglun.click', 'tizicha.mom', 'C:\\Users', ...FORBIDDEN_AI_CLICHES, ...FORBIDDEN_INTERNAL_TERMS]) {
      if (html.includes(bad)) {
        forbiddenInProd.push({ rel, bad });
      }
    }

    // Check internal hrefs
    const hrefMatches = html.matchAll(/href="(\/[^"#?]*)"/g);
    for (const m of hrefMatches) {
      const target = m[1];
      if (target.includes('${')) continue;
      if (target.startsWith('/pagefind/') || target === '/favicon.svg' || target === '/rss.xml' || target === '/sitemap-index.xml') continue;
      const diskPath = path.join(DIST_PROD, target.replace(/^\//, ''), target.endsWith('/') ? 'index.html' : '');
      const diskHtml = path.join(DIST_PROD, target.replace(/^\//, '') + '.html');
      if (!fs.existsSync(diskPath) && !fs.existsSync(diskHtml) && !fs.existsSync(path.join(DIST_PROD, target.replace(/^\//, '')))) {
        brokenLinks.push({ from: rel, target });
      }
    }
  }

  const dupTitles = [...titles.entries()].filter(([, arr]) => arr.length > 1);
  const dupDescs = [...descs.entries()].filter(([, arr]) => arr.length > 1);

  // Sitemap check
  let sitemapUrls = new Set();
  const smPath = path.join(DIST_PROD, 'sitemap-0.xml');
  if (fs.existsSync(smPath)) {
    const smXml = fs.readFileSync(smPath, 'utf-8');
    for (const m of smXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      sitemapUrls.add(m[1]);
    }
  }
  const inIndexNotSitemap = [...indexableUrls].filter((u) => !sitemapUrls.has(u));
  const inSitemapNotIndex = [...sitemapUrls].filter((u) => !indexableUrls.has(u));

  console.log(`   生产 HTML 页面总数: ${htmlFiles.length}`);
  console.log(`   可索引页面数: ${indexableUrls.size}`);
  console.log(`   Sitemap URL 数: ${sitemapUrls.size}`);
  console.log(`   Sitemap 与可索引差集: +${inIndexNotSitemap.length} / -${inSitemapNotIndex.length}`);
  console.log(`   重复 Title 数: ${dupTitles.length}, 重复 Description 数: ${dupDescs.length}`);
  console.log(`   H1 异常页面数: ${missingH1.length}`);
  console.log(`   断链数: ${brokenLinks.length}`);
  console.log(`   生产禁用词/残留数: ${forbiddenInProd.length}`);

  if (forbiddenInProd.length > 0) console.log('   残留明细:', forbiddenInProd.slice(0, 10));
  if (brokenLinks.length > 0) console.log('   断链明细:', brokenLinks.slice(0, 10));
  if (inIndexNotSitemap.length > 0 || inSitemapNotIndex.length > 0) {
    console.log('   差集明细:', { inIndexNotSitemap, inSitemapNotIndex });
  }
} else {
  console.log('\n2. dist-prod 尚未生成，跳过生产产物审计。');
}
