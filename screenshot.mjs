// Screenshot a localhost URL with Puppeteer.
//
//   node screenshot.mjs http://localhost:3000
//   node screenshot.mjs http://localhost:3000 hero
//   node screenshot.mjs http://localhost:3000/logo.html plate --w 1600 --h 1100 --scale 2
//   node screenshot.mjs http://localhost:3000/logo.html --out "brand_assets/logo.png"
//
// Saves to ./temporary screenshots/screenshot-N.png (auto-incremented) unless --out is given.
// Flags: --w <px>  --h <px>  --scale <n>  --full  --out <path>  --wait <ms>
import { createRequire } from 'node:module';
import { mkdir, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const require = createRequire('C:/Users/user/AppData/Local/Temp/puppeteer-test/');
const puppeteer = require('puppeteer');

const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? fallback : argv[i + 1];
};
const positional = argv.filter((a, i) => {
  if (a.startsWith('--')) return false;
  const prev = argv[i - 1];
  return !(prev && prev.startsWith('--') && prev !== '--full');
});

const url = positional[0] ?? 'http://localhost:3000';
const label = positional[1];
const width = Number(flag('w', 1440));
const height = Number(flag('h', 900));
const scale = Number(flag('scale', 2));
const fullPage = argv.includes('--full');
const wait = Number(flag('wait', 600));
const out = flag('out');
const clipArg = flag('clip'); // "x,y,w,h" in CSS pixels

const dir = 'temporary screenshots';
await mkdir(dir, { recursive: true });

let target;
if (out) {
  target = resolve(out);
} else {
  const files = await readdir(dir);
  const used = files
    .map((f) => /^screenshot-(\d+)/.exec(f))
    .filter(Boolean)
    .map((m) => Number(m[1]));
  const n = (used.length ? Math.max(...used) : 0) + 1;
  target = resolve(dir, `screenshot-${n}${label ? `-${label}` : ''}.png`);
}

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: scale });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, wait));
if (clipArg) {
  const [x, y, w, h] = clipArg.split(',').map(Number);
  await page.screenshot({ path: target, clip: { x, y, width: w, height: h } });
} else {
  await page.screenshot({ path: target, fullPage });
}
await browser.close();

console.log(`saved ${target}  (${width}x${fullPage ? 'full' : height} @${scale}x)`);
