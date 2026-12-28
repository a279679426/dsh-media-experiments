import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const times = process.argv.slice(2).map(Number).filter(n => !isNaN(n));
const outDir = process.env.OUT || 'mv/preview';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  headless: true,
  args: ['--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'],
});
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('console', m => console.log('PAGE', m.text()));
page.on('pageerror', e => console.log('ERR', e.message));
await page.goto('http://127.0.0.1:8123/mv/index.html');
await page.waitForFunction('window.READY === true', null, { timeout: 30000 });
for (const t of times) {
  const d = await page.evaluate(tt => window.renderAt(tt), t);
  const b = Buffer.from(d.split(',')[1], 'base64');
  const f = path.join(outDir, `t_${t.toFixed(2)}.png`);
  fs.writeFileSync(f, b);
  console.log('wrote', f, (b.length / 1024).toFixed(0) + 'KB');
}
await browser.close();
