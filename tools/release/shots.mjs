// Pictures for the release checker: today's app next to the picture the website shows, one image per app.
//   node tools/release/shots.mjs <out folder> [slug ...]
//     --base <address>   take the screens from here instead of the app's test website (one app at a time)
// Writes <slug>-compare.png (left: the website's slide, right: the app today) and <slug>-<screen>.png for each screen.
// Needs Playwright. It opens the test websites only, agrees to the first-run terms in a throwaway browser and saves
// nothing in the app. What to tap for each screen is in apps.mjs.
//
//   node tools/release/shots.mjs --slide <slug> <back.png> <front.png> <out.webp>
// Makes a new home page slide from two phone screenshots, in the same layout as the others (830 x 980, on the slide's
// own color). Look at it, then save it as assets/slides/<slug>.webp and run node build.mjs.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import WHERE from './apps.mjs';
import SLIDES from '../../slides.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = createRequire(import.meta.url)('playwright');
const args = process.argv.slice(2);
const uri = (f) => `data:image/${f.endsWith('.webp') ? 'webp' : 'png'};base64,${readFileSync(f).toString('base64')}`;
const browser = await chromium.launch();

if (args[0] === '--slide') {
  const [, slug, back, front, out] = args;
  if (!SLIDES[slug] || !out) { console.error('usage: shots.mjs --slide <slug> <back.png> <front.png> <out.webp> (the slug needs an entry in slides.mjs)'); process.exit(2); }
  const page = await browser.newPage({ viewport: { width: 830, height: 980 } });
  await page.setContent(`<style>body{margin:0;width:830px;height:980px;background:${SLIDES[slug].bg};overflow:hidden;position:relative}
img{position:absolute;box-sizing:border-box;border:12px solid #15181a;outline:2px solid #55595c;outline-offset:-2px;box-shadow:0 18px 40px #0007;display:block}
.b{width:366px;left:52px;top:128px;border-radius:50px;transform:rotate(-8deg)}.f{width:440px;left:366px;top:20px;border-radius:58px}</style>
<img class="b" src="${uri(back)}"><img class="f" src="${uri(front)}">`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  const png = (await page.screenshot()).toString('base64');
  const webp = await page.evaluate(async (d) => { const i = new Image(); i.src = `data:image/png;base64,${d}`; await i.decode();
    const c = document.createElement('canvas'); c.width = 830; c.height = 980; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', 0.86).split(',')[1]; }, png);
  writeFileSync(out, Buffer.from(webp, 'base64')); console.log(`Saved ${out}`);
  await browser.close(); process.exit(0);
}

const bi = args.indexOf('--base'); const base = bi < 0 ? null : args.splice(bi, 2)[1];
const [outArg, ...only] = args;
if (!outArg) { console.error('usage: node tools/release/shots.mjs <out folder> [slug ...]'); process.exit(2); }
const out = resolve(outArg); mkdirSync(out, { recursive: true });
const slugs = only.length ? only : Object.keys(SLIDES).filter((s) => WHERE[s]?.test);
let failed = 0;

// The first-run agreement: tick its box if it has one, press its button, then skip the welcome tour. Every app words
// it a little differently.
async function agree(page) {
  const box = page.locator('input[type=checkbox]:visible, [role=checkbox]:visible').filter({ visible: true }).first();
  const button = page.locator('button:visible, [role=button]:visible').filter({ hasText: /^\W*(i (understand and )?agree|i understand|agree and continue|continue)\b/i }).last();
  if (!await button.count()) return;
  if (await box.count()) await box.click();
  await button.click(); await page.waitForTimeout(1200);
  const skip = page.locator('button:visible, [role=button]:visible').filter({ hasText: /^\s*skip\s*$/i }).first(); // the welcome tour
  if (await skip.count()) { await skip.click(); await page.waitForTimeout(900); }
}

async function one(slug) {
  const where = WHERE[slug];
  if (!where) throw new Error('not in tools/release/apps.mjs');
  const address = base ?? where.test;
  if (!address) throw new Error('no test website');
  const files = await Promise.all(where.shots.map(async (shot) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    try {
      const page = await ctx.newPage();
      const r = await page.goto(address, { waitUntil: 'load', timeout: 45000 });
      if (!r.ok()) throw new Error(`the test website answered ${r.status()}`);
      await page.waitForTimeout(3000); await agree(page);
      for (const step of shot.tap) {
        const optional = step.startsWith('?'); const t = optional ? step.slice(1) : step;
        if (t === 'scroll:bottom') {
          // The part that scrolls is the page itself in some apps and a box inside it in others.
          await page.evaluate(() => { for (const e of [document.scrollingElement, ...document.querySelectorAll('body *')]) if (e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 300) e.scrollTop = e.scrollHeight; });
          await page.waitForTimeout(600); continue;
        }
        const typed = t.match(/^type:(.+)=([^=]*)$/);
        const el = (typed ? page.locator(typed[1]) : t.startsWith('css:') ? page.locator(t.slice(4)) : page.getByText(t, { exact: false }).filter({ visible: true })).first();
        if (optional && !await el.count()) continue;
        await (typed ? el.fill(typed[2], { timeout: 8000 }) : el.click({ timeout: 8000 })).catch(() => { throw new Error(`screen "${shot.name}": could not do the step "${t}" (fix the steps in tools/release/apps.mjs)`); });
        await page.waitForTimeout(900);
      }
      await page.waitForTimeout(800);
      const f = join(out, `${slug}-${shot.name}.png`); await page.screenshot({ path: f }); return f;
    } finally { await ctx.close(); }
  }));
  const slide = join(root, 'assets/slides', `${slug}.webp`);
  const page = await browser.newPage({ viewport: { width: 560 + files.length * 300, height: 700 } });
  await page.setContent(`<style>body{margin:16px;font:16px sans-serif;display:flex;gap:16px;background:#fff}figure{margin:0}img{height:620px;display:block;border:1px solid #999}</style>
${existsSync(slide) ? `<figure><figcaption>On the website</figcaption><img src="${uri(slide)}"></figure>` : '<p>No picture on the website</p>'}
${files.map((f, i) => `<figure><figcaption>App today: ${where.shots[i].name}</figcaption><img src="${uri(f)}"></figure>`).join('')}`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.screenshot({ path: join(out, `${slug}-compare.png`), fullPage: true }); await page.close();
  console.log(`${slug}: ${join(out, `${slug}-compare.png`)}`);
}

const queue = [...slugs];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) { const s = queue.shift(); try { await one(s); } catch (e) { failed++; console.log(`${s}: FAILED, ${e.message.split('\n')[0]}`); } }
}));
await browser.close();
process.exit(failed ? 1 : 0);
