// The picture that stands on /2026/ until the globe is drawn: the frame that its opening move begins with, its edges faded out.
// The house of the same frame is on the front page's band that leads there, opening/year.webp.
// Usage, with the built site served: node film/2026/still.mjs ../khe-kuul http://127.0.0.1:8000
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [kuul, site] = process.argv.slice(2);
const { chromium } = createRequire(resolve(kuul, 'package.json'))('@playwright/test');
const PX = 1200;
/** story.css shows it so many times as wide as the glass's box. */
const WIDE = 2.2;
const side = Math.round(PX / WIDE);
const browser = await chromium.launch(process.platform === 'darwin' ? { args: ['--use-angle=metal', '--enable-gpu'] } : {});
const page = await browser.newPage({ viewport: { width: PX, height: PX } });
// it stays where the move begins: the globe also sways with the time, so its clock stands
await page.addInitScript(() => {
  const next = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (draw) => next(() => draw(1000));
});
await page.route('**/2026/story.js*', async (route) => {
  const code = await (await route.fetch()).text();
  const held = code.replace('opening ? 0.7 : 0.55', '0');
  if (held === code) throw new Error('still: the opening move is not where it was');
  await route.fulfill({ body: held, contentType: 'text/javascript' });
});
await page.goto(`${site}/2026/`);
await page.addStyleTag({ content: `.globe { left: ${(PX - side) / 2}px !important; top: ${(PX - side) / 2}px !important; right: auto !important; width: ${side}px; height: ${side}px !important; }
  .waits, .shade, header, main, .progress { display: none !important; }` });
await page.setViewportSize({ width: PX - 1, height: PX });
await page.setViewportSize({ width: PX, height: PX });
await page.locator('.globe canvas.drawn').waitFor();
await page.waitForTimeout(1200);
const shot = (await page.screenshot()).toString('base64');
const [webp, year] = await page.evaluate(async (png) => {
  const image = Object.assign(new Image(), { src: `data:image/png;base64,${png}` });
  await image.decode();
  const { width, height } = image;
  const sheet = Object.assign(document.createElement('canvas'), { width, height });
  const ctx = sheet.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const cut = Object.assign(document.createElement('canvas'), { width: 480, height: 350 });
  cut.getContext('2d').drawImage(image, 236, 281, 727, 530, 0, 0, 480, 350);
  ctx.globalCompositeOperation = 'destination-in';
  for (const [x, y] of [[width, 0], [0, height]]) {
    const fade = ctx.createLinearGradient(0, 0, x, y);
    for (const [at, alpha] of [[0, 0], [0.14, 1], [0.86, 1], [1, 0]]) fade.addColorStop(at, `rgba(0,0,0,${alpha})`);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, width, height);
  }
  return [sheet.toDataURL('image/webp', 0.6), cut.toDataURL('image/webp', 0.75)].map((url) => url.split(',')[1]);
}, shot);
writeFileSync(new URL('../../src/landing/2026/waits.webp', import.meta.url), Buffer.from(webp, 'base64'));
writeFileSync(new URL('../../src/landing/opening/year.webp', import.meta.url), Buffer.from(year, 'base64'));
await browser.close();
