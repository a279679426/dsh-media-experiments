import { chromium } from 'playwright-core';
import fs from 'fs';
const [start, end, fps, outDir] = [parseFloat(process.argv[2]), parseFloat(process.argv[3]), parseFloat(process.argv[4]), process.argv[5]];
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  headless: true, args: ['--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'],
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('ERR', e.message));
await page.goto('http://127.0.0.1:8123/mv/index.html');
await page.waitForFunction('window.READY === true', null, { timeout: 30000 });
const n = Math.round((end - start) * fps);
for (let i = 0; i < n; i++) {
  const t = start + i / fps;
  const d = await page.evaluate(tt => window.renderAt(tt), t);
  fs.writeFileSync(`${outDir}/${String(i).padStart(5, '0')}_${t.toFixed(2)}.png`, Buffer.from(d.split(',')[1], 'base64'));
}
console.log('done', n);
await browser.close();
