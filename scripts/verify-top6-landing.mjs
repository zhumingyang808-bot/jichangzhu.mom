import { chromium } from 'playwright-core';

const TOP_SIX = [
  { name: '快狸', url: 'https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm', code: 'OYKzjZdm' },
  { name: '极连云', url: 'https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr', code: 'PeduYWnr' },
  { name: '光年梯', url: 'https://1579.gntaff.com/#/?code=PzvG9uPl', code: 'PzvG9uPl' },
  { name: '大佬云', url: 'https://liu01.dalaoyunaff.com/#/?code=2t5G89x2', code: '2t5G89x2' },
  { name: '光速云', url: 'https://mdlky.gsyaff.com/#/?code=vEef8x6o', code: 'vEef8x6o' },
  { name: '暮光加速', url: 'https://varnexa.twilightaff.com/#/?code=hQ6chyv1', code: 'hQ6chyv1' },
];

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});

try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  for (const item of TOP_SIX) {
    const page = await context.newPage();
    try {
      const resp = await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 12000 });
      await page.waitForTimeout(1800);
      const finalUrl = page.url();
      const title = await page.title();
      const bodyLen = await page.evaluate(() => (document.body?.innerText || '').trim().length);
      const hasCode = finalUrl.includes(item.code);
      console.log(
        JSON.stringify({
          brand: item.name,
          status: resp?.status() ?? null,
          finalUrl,
          codePreserved: hasCode,
          title,
          bodyChars: bodyLen,
          blankScreen: bodyLen < 20,
        })
      );
    } catch (err) {
      console.log(
        JSON.stringify({
          brand: item.name,
          status: 'ERROR',
          error: String(err).split('\n')[0],
        })
      );
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
