import { chromium } from 'playwright-core';
import fs from 'fs';
const FPS = 30, DUR = 37.6, N = Math.round(FPS * DUR);
const outDir = 'mv/frames';
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  headless: true, args: ['--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'],
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('ERR', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
await page.goto('http://127.0.0.1:8123/mv/index.html');
await page.waitForFunction('window.READY === true', null, { timeout: 30000 });
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const t = i / FPS;
  const d = await page.evaluate(tt => window.renderJpeg(tt, .95), t);
  fs.writeFileSync(`${outDir}/f_${String(i).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  if (i % 60 === 0) {
    const el = (Date.now() - t0) / 1000;
    console.log(`frame ${i}/${N}  t=${t.toFixed(2)}  elapsed=${el.toFixed(0)}s  eta=${((N - i) / (i + 1) * el).toFixed(0)}s`);
  }
}
console.log('DONE', ((Date.now() - t0) / 1000).toFixed(1) + 's');
await browser.close();
