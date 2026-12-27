// Release check, the part a computer can decide. Compares each app's repository with this website and changes nothing.
//   node tools/release/check.mjs [slug ...]      every app, or only these
//     --apps <dir>   folder that holds the app repositories (default: the folder this repository is in)
//     --offline      skip the live website
//     --json <file>  also save the results there (keep it out of this public repository)
// Levels: FIX = wrong, LOOK = a person or the release-checker agent should judge it, SKIP = could not be checked.
// Ends with code 1 when something needs fixing.
import { readFileSync, existsSync, writeFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import WHERE from './apps.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const flag = (n) => { const i = args.indexOf(n); return i < 0 ? false : !!args.splice(i, 1); };
const appsDir = resolve(opt('--apps') ?? join(root, '..'));
const jsonOut = opt('--json');
const offline = flag('--offline');
const unknown = args.filter((s) => !WHERE[s]);
if (unknown.length) { console.error(`Unknown app: ${unknown.join(', ')}. Known: ${Object.keys(WHERE).join(', ')}`); process.exit(2); }

const results = [];
const add = (app, level, what) => results.push({ app, level, what });
// An app's folder, whatever capitals it was cloned with (CratePit or cratepit).
const folders = readdirSync(appsDir);
const repoDir = (slug) => { const want = WHERE[slug].repo; return join(appsDir, folders.find((f) => f === want) ?? folders.find((f) => f.toLowerCase() === want.toLowerCase()) ?? want); };
const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : null);
const git = (dir, ...a) => execFileSync('git', ['-C', dir, ...a], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
const load = async (f) => (await import(pathToFileURL(join(root, f)).href)).default;
const SLIDES = await load('slides.mjs');
const company = JSON.parse(read(join(root, 'company.json')));
const all = {};
for (const f of readdirSync(join(root, 'apps'))) { const a = await load(`apps/${f}`); all[a.slug] = a; }

// Prices a page may mention, as a sorted list of "$7.99".
const prices = (s) => [...new Set(String(s ?? '').match(/\$\d+(?:\.\d\d)?/g) ?? [])].sort();

function versions(slug, dir) {
  const found = {};
  const take = (name, file, re) => { const m = read(join(dir, file))?.match(re); if (m) found[name] = m[1]; };
  take('package.json', 'package.json', /"version"\s*:\s*"([^"]+)"/);
  take('js/version.js', 'js/version.js', /APP_VERSION\s*=\s*["']([^"']+)/);
  take('app.json', 'app.json', /"version"\s*:\s*"([^"]+)"/);
  take('Android', 'android/app/build.gradle', /versionName\s+"([^"]+)"/);
  take('iPhone', 'ios/App/App.xcodeproj/project.pbxproj', /MARKETING_VERSION = ([^;]+);/);
  const list = Object.entries(found);
  if (new Set(Object.values(found)).size > 1) add(slug, 'FIX', `Version numbers disagree: ${list.map(([k, v]) => `${k} ${v}`).join(', ')}`);
  else if (list.length) add(slug, 'OK', `Version ${list[0][1]} everywhere (${list.map(([k]) => k).join(', ')})`);
  else add(slug, 'SKIP', 'No version number found');
}

function legal(slug, dir) {
  if (!all[slug]) return;
  const where = (WHERE[slug].legalOnly ? [WHERE[slug].legalOnly] : ['', 'public', 'assets/legal']).map((d) => join(dir, d)).find((d) => existsSync(join(d, 'terms.html')));
  if (!where) return add(slug, 'LOOK', 'No bundled terms.html found in the app');
  const stale = ['terms.html', 'privacy.html'].filter((f) => read(join(where, f)) !== read(join(root, 'docs', slug, f)));
  if (stale.length) add(slug, 'FIX', `The app's own ${stale.join(' and ')} no longer match the website (node build.mjs --copy ${slug} <app folder>)`);
  else add(slug, 'OK', 'Terms and Privacy in the app match the website');
}

function priceCheck(slug, dir) {
  const a = all[slug]; const plan = read(join(dir, 'LAUNCH.md'))?.match(/^(?:Price plan|Plans at launch|Plans?):?.*$|^Plans at launch:.*$/m)?.[0];
  if (!a || !plan) return;
  const p = prices(plan); const site = prices(JSON.stringify(a));
  const missing = p.filter((x) => !site.includes(x)); const extra = site.filter((x) => !p.includes(x));
  if (missing.length) add(slug, 'FIX', `LAUNCH.md has a price the website does not: ${missing.join(', ')} (website: ${site.join(', ') || 'none'})`);
  else if (extra.length) add(slug, 'LOOK', `The website mentions ${extra.join(', ')}, which is not in LAUNCH.md's price plan`);
  else add(slug, 'OK', `Prices match LAUNCH.md (${p.join(', ') || 'free'})`);
}

function launchDoc(slug, dir) {
  const text = read(join(dir, 'LAUNCH.md')); const wf = read(join(dir, '.github/workflows/android.yml'));
  if (text && wf && /Android test app on every push/.test(text) && !/^\s+push:/m.test(wf)) add(slug, 'FIX', 'LAUNCH.md says GitHub builds the Android app on every push, but that build only runs by hand now');
}

// How far the app has moved on since the website's picture was made. Only a hint: the screenshots decide.
function pictures(slug, dir) {
  const a = all[slug];
  if (a?.listing || SLIDES[slug]) {
    if (!SLIDES[slug] && !a?.game) add(slug, 'FIX', 'No slide on the home page: no entry in slides.mjs');
    if (SLIDES[slug] && !existsSync(join(root, 'assets/slides', `${slug}.webp`))) add(slug, 'FIX', `Slide picture is missing: assets/slides/${slug}.webp`);
    if (!existsSync(join(root, 'assets/icons', `${slug}.png`))) add(slug, 'FIX', `No app icon on the website: assets/icons/${slug}.png`);
  }
  const pic = `assets/slides/${slug}.webp`;
  if (!dir || !existsSync(join(root, pic))) return;
  try {
    const made = git(root, 'log', '-1', '--format=%aI', '--', pic).toString().trim();
    if (!made) return;
    // A clone with only recent history gives its oldest commit's date to every older file, so the dates mean nothing.
    for (const d of [root, dir]) if (git(d, 'rev-parse', '--is-shallow-repository').toString().trim() === 'true') return add(slug, 'SKIP', `Picture age not checked: ${d.split(sep).pop()} has only recent history here (git -C ${d} fetch --unshallow)`);
    // %aI and a filter here, because --since goes by the commit date, which a rebase or merge can move.
    const ui = ['.', ...['tests', 'docs', 'desktop', 'electron', 'android', 'ios', 'store', '.github', 'overhaul', 'tools', 'scripts', '*.md', '*lock.json'].map((x) => `:(exclude)${x}`)];
    const after = git(dir, 'log', '--no-merges', '--format=%aI%x09%s', '--', ...ui).toString().trim().split('\n').filter((l) => l && Date.parse(l.split('\t')[0]) > Date.parse(made));
    if (after.length) add(slug, 'LOOK', `Slide picture was added ${made.slice(0, 10)}; ${after.length} app change${after.length > 1 ? 's' : ''} since, newest: "${after[0].split('\t')[1].slice(0, 90)}"`);
    else add(slug, 'OK', `No app changes since the slide picture was added (${made.slice(0, 10)})`);
  } catch (e) { add(slug, 'SKIP', `Could not read picture dates: ${e.message.split('\n')[0]}`); }
}

// The website's icon against the app's, both drawn at 64 x 64: 0 is identical, 255 is black against white.
async function icons(list) {
  const pairs = list.map((s) => ({ s, site: join(root, 'assets/icons', `${s}.png`), app: join(repoDir(s), WHERE[s].icon) }))
    .filter((p) => existsSync(p.site) && existsSync(repoDir(p.s)));
  if (!pairs.length) return;
  let browser;
  try { const { createRequire } = await import('node:module'); browser = await createRequire(import.meta.url)('playwright').chromium.launch(); }
  catch { return add('website', 'SKIP', 'App icons not compared: Playwright is not installed here'); }
  const page = await browser.newPage();
  const uri = (f) => `data:image/png;base64,${readFileSync(f).toString('base64')}`;
  for (const p of pairs) {
    if (!existsSync(p.app)) { add(p.s, 'SKIP', `App icon not found at ${WHERE[p.s].icon}`); continue; }
    const d = await page.evaluate(async (srcs) => {
      const [a, b] = await Promise.all(srcs.map(async (src) => {
        const im = new Image(); im.src = src; await im.decode();
        const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
        x.fillStyle = '#888'; x.fillRect(0, 0, 64, 64); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 64, 64);
        return x.getImageData(8, 8, 48, 48).data; // the middle, so rounded corners do not count
      }));
      let t = 0; for (let i = 0; i < a.length; i++) t += Math.abs(a[i] - b[i]);
      return t / (a.length * 0.75);
    }, [uri(p.site), uri(p.app)]);
    add(p.s, d > 12 ? 'LOOK' : 'OK', d > 12 ? `Website icon looks different from the app's icon (difference ${d.toFixed(0)} of 255)` : "Website icon is the app's icon");
  }
  await browser.close();
}

function build() {
  // Build a copy, so that checking never rewrites docs/ here.
  const tmp = mkdtempSync(join(tmpdir(), 'blan-check-'));
  try {
    execFileSync('cp', ['-R', ...['apps', 'assets', 'docs', 'embed', 'previews', 'build.mjs', 'slides.mjs', 'company.json'].map((f) => join(root, f)).filter(existsSync), tmp]);
    execFileSync(process.execPath, ['build.mjs', '--check'], { cwd: tmp, stdio: 'pipe' });
    add('website', 'OK', 'docs/ matches its sources');
  } catch (e) { add('website', 'FIX', `docs/ is not up to date: ${String(e.stderr || e.message).trim().split('\n').slice(0, 4).join(' ')}`); }
  finally { rmSync(tmp, { recursive: true, force: true }); }
}

// Is what visitors see what is on main? And does every link on the site work?
async function live() {
  const files = git(root, 'ls-tree', '-r', '--name-only', 'origin/main', 'docs').toString().trim().split('\n').filter((f) => !/\/(\.nojekyll|CNAME)$/.test(f));
  const names = new Set(files.map((f) => f.slice(5))); const outside = new Map(); const bad = []; const broken = new Set();
  const get = async (u, o) => { for (let i = 0; ; i++) try { return await fetch(u, { signal: AbortSignal.timeout(20000), ...o }); } catch (e) { if (i > 1) throw e; } };
  const each = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
  await each(files, 12, async (f) => {
    const name = f.slice(5); const want = git(root, 'show', `origin/main:${f}`);
    if (name.endsWith('.html')) for (const [, href] of want.toString().replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^(mailto|tel|data|javascript):|^#/.test(href)) continue;
      const u = new URL(href.replace(/&amp;/g, '&'), `${company.publicBaseUrl}/${name}`);
      if (u.origin !== company.publicBaseUrl) { outside.set(u.href.split('#')[0], name); continue; }
      const p = decodeURIComponent(u.pathname.slice(1));
      if (!names.has(p) && !names.has(join(p, 'index.html').split(sep).join('/'))) broken.add(`/${p} (on ${name})`);
    }
    try {
      const r = await get(`${company.publicBaseUrl}/${name.replace(/(^|\/)index\.html$/, '$1')}`);
      if (!r.ok && name !== '404.html') bad.push(`${name} (${r.status})`);
      else if (!want.equals(Buffer.from(await r.arrayBuffer()))) bad.push(`${name} (older or different)`);
    } catch (e) { bad.push(`${name} (${e.cause?.code ?? e.name})`); }
  });
  if (bad.length) add('website', 'FIX', `${bad.length} of ${files.length} live files differ from main: ${bad.slice(0, 8).join(', ')}`);
  else add('website', 'OK', `All ${files.length} live files match main`);
  if (broken.size) add('website', 'FIX', `Broken links: ${[...broken].slice(0, 10).join(', ')}`); else add('website', 'OK', 'No broken links inside the site');
  const dead = []; const unsure = [];
  await each(outside.keys(), 8, async (u) => {
    try { const r = await get(u, { method: 'GET', redirect: 'follow' }); if (r.status === 404 || r.status === 410) dead.push(`${u} (${r.status})`); else if (!r.ok) unsure.push(new URL(u).host); }
    catch { unsure.push(new URL(u).host); }
  });
  if (dead.length) add('website', 'FIX', `Dead outside links: ${dead.join(', ')}`);
  if (unsure.length) add('website', 'SKIP', `Outside links that could not be tested from here: ${[...new Set(unsure)].join(', ')}`);
}

// Apps marked unlisted are left out, unless apps.mjs says which part of them is still in use.
const slugs = (args.length ? args : [...new Set([...Object.keys(all), ...Object.keys(SLIDES)])]).filter((s) => args.length || !all[s]?.unlisted || WHERE[s]);
for (const slug of slugs) {
  if (!WHERE[slug]) { add(slug, 'FIX', 'Not set up: add it to tools/release/apps.mjs'); pictures(slug, null); continue; }
  const dir = repoDir(slug); const here = existsSync(dir);
  if (WHERE[slug].legalOnly) { if (here) legal(slug, dir); else add(slug, 'SKIP', `Repository ${WHERE[slug].repo} is not here`); continue; }
  if (here) { versions(slug, dir); legal(slug, dir); priceCheck(slug, dir); launchDoc(slug, dir); }
  else add(slug, 'SKIP', `Repository ${WHERE[slug].repo} is not here, so only the website side was checked`);
  pictures(slug, here ? dir : null);
}
await Promise.all([icons(slugs.filter((s) => WHERE[s] && !WHERE[s].legalOnly)), (async () => build())(), offline ? null : live().catch((e) => add('website', 'SKIP', `Live site not checked: ${e.message.split('\n')[0]}`))]);

const rank = { FIX: 0, LOOK: 1, SKIP: 2, OK: 3 };
for (const s of ['website', ...slugs]) {
  const mine = results.filter((r) => r.app === s).sort((a, b) => rank[a.level] - rank[b.level]);
  if (mine.length) console.log(`\n${s}\n${mine.map((r) => `  ${r.level.padEnd(4)}  ${r.what}`).join('\n')}`);
}
const n = (l) => results.filter((r) => r.level === l).length;
console.log(`\n${n('FIX')} to fix, ${n('LOOK')} to look at, ${n('SKIP')} not checked, ${n('OK')} fine.`);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(results, null, 1));
process.exit(n('FIX') ? 1 : 0);
