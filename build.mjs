// BLAN Services, LLC - legal page generator.
// One template + one small file per app (apps/<slug>.mjs) -> self-contained HTML pages.
//
//   node build.mjs                       build every app into docs/ (the public GitHub Pages site)
//   node build.mjs --check               build, then fail if docs/ changed (CI uses this)
//   node build.mjs --copy <slug> <dir>   also write terms.html, privacy.html and legal-viewer.js for one app into <dir>
//                                        (the copy each app bundles so the pages open offline)
//
// The pages are self-contained (inline CSS, no scripts, no external requests) so the same file
// works on the public site and inside an app with no connection.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const C = JSON.parse(readFileSync(join(root, 'company.json'), 'utf8'));
const out = join(root, 'docs');

const apps = [];
for (const f of readdirSync(join(root, 'apps')).filter(f => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(root, 'apps', f)).href);
  apps.push(mod.default);
}

const url = (slug, page) => `${C.publicBaseUrl}/${slug}/${page}.html`;
const contact = `<p>${C.name}<br>${C.cityState}<br>Email: <a href="mailto:${C.email}">${C.email}</a></p>`;
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

const CSS = `
:root{color-scheme:light dark;--fg:#1d2420;--bg:#fbfaf6;--muted:#5d665f;--accent:#2f6b3f;--rule:#d9d6cc}
@media (prefers-color-scheme:dark){:root{--fg:#e7ece8;--bg:#121614;--muted:#9aa59d;--accent:#8fd19e;--rule:#2c332e}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;
padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) 64px max(18px,env(safe-area-inset-left))}
main{max-width:760px;margin:0 auto}h1{font-size:26px;line-height:1.25;margin:8px 0 4px}h2{font-size:18px;margin:30px 0 6px;color:var(--accent)}
h3{font-size:16px;margin:18px 0 4px}a{color:var(--accent)}.muted{color:var(--muted);font-size:14px}.caps{text-transform:none;font-weight:600}
.box{border:1px solid var(--rule);border-radius:12px;padding:12px 16px;margin:16px 0}nav{font-size:14px;margin-bottom:6px}
li{margin:4px 0}footer{margin-top:40px;border-top:1px solid var(--rule);padding-top:12px;font-size:13px;color:var(--muted)}`;

function page(title, body, { nav = '' } = {}) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="robots" content="index,follow"><style>${CSS}</style></head>
<body><main>${nav}${body}
<footer>&copy; ${C.copyrightYear} ${C.name}. All rights reserved. App Store and iPhone are trademarks of Apple Inc. Google Play and Android are trademarks of Google LLC.</footer>
</main></body></html>
`;
}

// ---------------------------------------------------------------- purchases
function purchases(a) {
  const p = a.purchases || { model: 'free' };
  const stores = `Apple (App Store) or Google (Google Play) processes every payment under its own terms. We never see your card or billing details. Refund requests go to the store you bought from: Apple at reportaproblem.apple.com, Google in Google Play under Payments &amp; subscriptions. We cannot issue store refunds ourselves.`;
  const parts = [];
  if (p.model === 'free+iap') parts.push(`<p>${a.name} is free to download. Some features need an optional in-app purchase; the store shows the price in your currency before you buy.</p>`);
  if (p.model === 'free') parts.push(`<p>${a.name} is currently free. If we add paid features later, the price will be shown before you buy and these terms will be updated first.</p>`);
  if (p.model === 'paid' || p.model === 'paid+iap') parts.push(`<p>${a.name} is a paid download${p.price ? ` (${p.price} in the U.S. at the time of writing; the store shows the current price in your currency before you buy)` : ''}.</p>`);
  if (p.model === 'paid+iap' || p.model === 'free+iap') parts.push(`<p>${p.iap}</p>`);
  if (p.model === 'subscription') parts.push(`<p>${p.subscription}</p>
<p><b>Automatic renewal.</b> A subscription renews automatically for the same period at the then-current price unless you cancel at least 24 hours before the end of the current period. Your Apple ID or Google account is charged for renewal within 24 hours before the period ends. Cancel any time in your Apple ID settings (Settings &rsaquo; your name &rsaquo; Subscriptions) or in Google Play (Payments &amp; subscriptions &rsaquo; Subscriptions). Deleting the app does not cancel a subscription. After you cancel you keep access until the end of the period you already paid for. If we change the price, the store will notify you as its rules require.</p>`);
  if (p.testing) parts.push(`<p>${p.testing}</p>`);
  if (p.model !== 'free') parts.push(`<p>${stores}</p><p>A purchase belongs to the Apple ID or Google account that made it and can be restored on your other devices signed in to that account. Purchases do not move between Apple and Google.</p>`);
  return parts.join('\n');
}

// ---------------------------------------------------------------- terms
function terms(a) {
  const kids = a.audience === 'kids';
  const s = [];
  s.push(`<h1>${a.name} Terms of Use</h1>
<p class="muted">Effective ${C.effectiveDate}. Published by ${C.name}. Public copy: <a href="${url(a.slug, 'terms')}">${url(a.slug, 'terms')}</a></p>
<div class="box"><b>Please read these terms carefully.</b> They include an <b>assumption of risk and release of liability</b> (section 4), a <b>disclaimer of warranties</b> (section 5), a <b>limit on our liability</b> (section 6) and rules about <b>where disputes are decided</b> (section 12). ${kids ? 'They are written for the parent or guardian who downloads the App for a child.' : 'By tapping "I agree" or by downloading, opening or using the App, you agree to them. If you do not agree, do not use the App.'}</div>`);

  s.push(`<h2>1. Who we are and what these terms cover</h2>
<p>These Terms of Use ("Terms") are an agreement between you and ${C.name}, a ${C.state} limited liability company ("BLAN Services", "we", "us"), about ${a.name} on iPhone, iPad, Android, the web${a.desktop ? ', Windows and Mac' : ''} and any updates (the "App"). Our <a href="privacy.html">Privacy Policy</a> is part of these Terms.</p>
${kids ? `<p>If you are a parent or guardian, you accept these Terms for yourself and on behalf of your child, and you are responsible for your child's use of the App and for supervising any real-world activity the App suggests.</p>`
       : `<p>You must be at least 18 years old, or the age of majority where you live, to accept these Terms. ${a.minorsNote || 'Anyone younger may use the App only with the involvement of a parent or guardian who accepts these Terms.'}</p>`}`);

  s.push(`<h2>2. What the App is, and what it is not</h2>\n${a.terms.whatItIs}`);

  s.push(`<h2>3. Safety${a.terms.safetyTitle ? ': ' + a.terms.safetyTitle : ''}</h2>\n${a.terms.safety}`);

  s.push(`<h2>4. Assumption of risk and release of liability</h2>
${a.terms.risks}
<p><b>You voluntarily assume all of these risks, known and unknown.</b> You are solely responsible for your own decisions and actions, for the safety of yourself and others, and for checking any information before you rely on it. To the fullest extent permitted by law, you <b>release, waive and discharge</b> ${C.name} and its members, managers, owners, employees, contractors and agents (the "BLAN Parties") from any and all claims, demands and liability for injury, illness, death, property damage or other loss arising out of or related to your use of the App or any activity you undertake after using it, <b>including claims based on the ordinary negligence of a BLAN Party</b>. This release does not apply to gross negligence, willful or intentional misconduct, or anything else that cannot be released under applicable law.</p>`);

  s.push(`<h2>5. Disclaimer of warranties</h2>
<p class="caps">THE APP AND ALL OF ITS CONTENT ARE PROVIDED "AS IS" AND "AS AVAILABLE", WITH ALL FAULTS AND WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, ACCURACY, QUIET ENJOYMENT AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP OR ITS CONTENT IS ACCURATE, COMPLETE, CURRENT OR ERROR-FREE, THAT IT WILL MEET YOUR NEEDS, OR THAT IT WILL BE UNINTERRUPTED OR SECURE.</p>`);

  s.push(`<h2>6. Limitation of liability</h2>
<p class="caps">TO THE FULLEST EXTENT PERMITTED BY LAW, THE BLAN PARTIES WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, BUSINESS, DATA, GOODWILL${a.terms.extraLosses ? ', ' + a.terms.extraLosses : ''}, ARISING OUT OF OR RELATED TO THE APP OR THESE TERMS, EVEN IF WE WERE TOLD THEY WERE POSSIBLE. OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE APP IS LIMITED TO THE GREATER OF (A) THE AMOUNT YOU PAID FOR THE APP AND ANY IN-APP PURCHASES IN THE 12 MONTHS BEFORE THE CLAIM AROSE, OR (B) FIFTY U.S. DOLLARS (US $50).</p>
<p>Some places do not allow the exclusion of certain warranties or the limitation of certain damages, so some of sections 4 to 6 may not apply to you. In that case our liability is limited to the smallest amount the law allows. Nothing in these Terms limits liability that cannot be limited by law.</p>`);

  s.push(`<h2>7. Indemnification</h2>
<p>To the extent permitted by law, you agree to defend, indemnify and hold harmless the BLAN Parties from any claims, damages, losses, liabilities, costs and expenses (including reasonable attorneys' fees) brought by a third party and arising out of your use or misuse of the App, ${a.terms.indemnityFocus ? a.terms.indemnityFocus + ', ' : ''}your violation of these Terms, or your violation of any law or the rights of another person.</p>`);

  s.push(`<h2>8. Purchases and refunds</h2>\n${purchases(a)}`);

  s.push(`<h2>9. License, ownership and acceptable use</h2>
<p>The App, including its software, text, data, illustrations, animations, sounds, name and icon, is owned by ${C.name} and protected by copyright and other laws. We grant you a personal, limited, non-exclusive, non-transferable, revocable license to use the App on devices you own or control${a.terms.licenseUse ? ', ' + a.terms.licenseUse : ' for your personal, non-commercial use'}, subject to these Terms and the usage rules of the store you got it from.</p>
<p>You may not copy, modify, translate, reverse engineer, decompile, resell, rent, redistribute or publish the App or any part of it, remove its notices, get around any technical protection or purchase check, or use it for anything unlawful.</p>`);

  s.push(`<h2>10. Third-party content and services</h2>
${a.terms.thirdParty || ''}
<p>Names of products, places, organizations and brands that appear in the App belong to their owners and are used only to identify them. Their appearance does not mean they sponsor, endorse or are affiliated with the App or with ${C.name}, and we are not responsible for third-party products, services, websites or information.</p>`);

  s.push(`<h2>11. Changes, updates and ending these terms</h2>
<p>We may update, change or stop offering the App or any feature at any time. We may update these Terms; the new version will be posted at the public address above and in the App with a new effective date, and where a change is significant the App will ask you to accept it again. Continuing to use the App after a change means you accept it. These Terms last until ended. You may end them at any time by deleting the App. Your license ends automatically if you break these Terms. Sections 4 to 7, 9, 12 and 14 survive the end of these Terms.</p>`);

  s.push(`<h2>12. Governing law and disputes</h2>
<p>These Terms and any dispute about the App are governed by the laws of the State of ${C.state}, U.S.A., without regard to its conflict-of-law rules. Before filing a claim, you agree to contact us at <a href="mailto:${C.email}">${C.email}</a> and try in good faith to resolve it informally for at least 30 days. Any lawsuit must be brought only in the state courts located in ${C.county}, ${C.state}, or the federal court for ${C.federalDistrict}, and you and we consent to the personal jurisdiction of those courts; either of us may instead bring an individual claim in small-claims court where it qualifies. To the extent permitted by law, claims must be brought individually and not as a plaintiff or class member in any class or representative action, and any claim must be filed within one year after it arose. If you are a consumer in a place whose law gives you the right to sue where you live, nothing here takes that right away.</p>`);

  s.push(`<h2>13. Apple and Google</h2>
<p>If you got the App from Apple's App Store: these Terms are between you and ${C.name} only, not Apple, and Apple is not responsible for the App or its content. Apple has no obligation to provide maintenance or support for the App. If the App fails to conform to any applicable warranty, you may notify Apple and Apple will refund the purchase price (if any); to the maximum extent permitted by law, Apple has no other warranty obligation for the App. ${C.name}, not Apple, is responsible for addressing any claims relating to the App, including product-liability claims, claims that the App fails to meet any legal or regulatory requirement, consumer-protection or privacy claims, and claims that the App or your use of it infringes someone else's intellectual property. You represent that you are not located in a country subject to a U.S. Government embargo or designated as a "terrorist supporting" country, and that you are not on any U.S. Government list of prohibited or restricted parties. You must comply with any applicable third-party terms when using the App. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.</p>
<p>If you got the App from Google Play, Google's terms for Google Play also apply, and Google is not responsible for the App.</p>`);

  s.push(`<h2>14. General</h2>
<p>These Terms (with the Privacy Policy and any in-app safety notices) are the entire agreement between you and us about the App. If any part is found unenforceable, that part will be enforced to the maximum extent allowed and the rest stays in effect. Our failure to enforce a provision is not a waiver. You may not transfer these Terms; we may transfer them in connection with a merger, sale or reorganization. Headings are for convenience only.</p>`);

  s.push(`<h2>15. Contact</h2>${contact}`);
  return page(`${a.name} Terms of Use - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="privacy.html">Privacy Policy</a> &middot; <a href="${C.publicBaseUrl}/">All BLAN Services apps</a></nav>` });
}

// ---------------------------------------------------------------- privacy
function privacy(a) {
  const P = a.privacy;
  const s = [];
  s.push(`<h1>${a.name} Privacy Policy</h1>
<p class="muted">Effective ${C.effectiveDate}. Published by ${C.name}. Public copy: <a href="${url(a.slug, 'privacy')}">${url(a.slug, 'privacy')}</a></p>
<div class="box"><b>The short version:</b> ${P.summary}</div>`);
  s.push(`<h2>1. Information we collect</h2>${P.collect}`);
  s.push(`<h2>2. Information saved on your device</h2>${P.device}
<p>That information stays in the App's storage on your device. We cannot see it, back it up or recover it. Deleting the App (or clearing the website's data in your browser) deletes it.</p>`);
  s.push(`<h2>3. Device permissions</h2>${P.permissions?.length ? list(P.permissions) + '<p>You can say no to, or later turn off, any permission in your device settings; the rest of the App keeps working.</p>' : '<p>The App does not ask for access to your location, contacts, camera, microphone or photos.</p>'}`);
  s.push(`<h2>4. Services that receive information</h2>
${P.thirdParties?.length ? list(P.thirdParties) : ''}
<p>Apple, Google and our web host (GitHub Pages) deliver the App and, like any online service, may log technical information such as your IP address under their own privacy policies. We do not receive it.</p>
${P.ads || '<p>The App contains <b>no advertising, analytics, tracking or data-broker software</b>, and we do not sell or share your personal information, or use it for targeted advertising.</p>'}`);
  s.push(`<h2>5. Children</h2>${P.children || `<p>${a.name} is not directed to children under 13, and we do not knowingly collect personal information from anyone, including children. If you believe a child has sent us personal information, contact us and we will delete it.</p>`}`);
  s.push(`<h2>6. Your choices and rights</h2>
<p>Because we do not keep personal information about you, you control your data directly on your device as described above. Depending on where you live (for example California, other U.S. states, or the EU/UK), you may have rights to know, access, correct or delete personal information and to opt out of its sale or sharing; we honor those requests, and since we hold none, the answer will normally be that there is nothing to provide. Email us to make a request. ${P.ads ? 'You can stop personalized ads at any time as described in section 4.' : 'The App does not respond to "Do Not Track" signals because it does not track you.'}</p>`);
  s.push(`<h2>7. Security</h2><p>Information on your device is protected by your device's own security, such as its screen lock and encryption. Connections the App makes are encrypted (HTTPS). No method of storage or transmission is perfectly secure.</p>`);
  s.push(`<h2>8. Changes</h2><p>If this policy changes, the new version will be posted in the App and at the public address above with a new effective date. If a change would let us collect information we do not collect today, we will update this policy and ask for your consent first where the law requires it.</p>`);
  s.push(`<h2>9. Contact</h2>${contact}`);
  return page(`${a.name} Privacy Policy - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="terms.html">Terms of Use</a> &middot; <a href="${C.publicBaseUrl}/">All BLAN Services apps</a></nav>` });
}

function appIndex(a) {
  return page(`${a.name} - ${C.name}`, `<h1>${a.name}</h1><p>${a.tagline}</p>
<ul><li><a href="terms.html">Terms of Use</a> (includes safety notices and liability waiver)</li><li><a href="privacy.html">Privacy Policy</a></li>
<li>Support: <a href="mailto:${C.email}?subject=${encodeURIComponent(a.name)}">${C.email}</a></li></ul>`,
    { nav: `<nav><a href="${C.publicBaseUrl}/">All BLAN Services apps</a></nav>` });
}

function siteIndex() {
  return page(C.name, `<h1>${C.name}</h1><p class="muted">${C.cityState} &middot; <a href="mailto:${C.email}">${C.email}</a></p>
<p>Terms of Use, safety notices and privacy policies for our apps.</p>
${list(apps.map(a => `<b><a href="${a.slug}/">${a.name}</a></b> &mdash; ${a.tagline}<br><a href="${a.slug}/terms.html">Terms of Use</a> &middot; <a href="${a.slug}/privacy.html">Privacy Policy</a>`))}`);
}

// ---------------------------------------------------------------- write
const written = {};
function write(file, html) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html); written[file] = html; }

const before = existsSync(out) ? snapshot(out) : {};
write(join(out, 'index.html'), siteIndex());
write(join(out, '.nojekyll'), '');
for (const a of apps) {
  write(join(out, a.slug, 'index.html'), appIndex(a));
  write(join(out, a.slug, 'terms.html'), terms(a));
  write(join(out, a.slug, 'privacy.html'), privacy(a));
}
console.log(`docs/: ${apps.length} apps (${apps.map(a => a.slug).join(', ')})`);

const ci = process.argv.indexOf('--copy');
if (ci > 0) {
  const [slug, dir] = process.argv.slice(ci + 1, ci + 3);
  const a = apps.find(x => x.slug === slug);
  if (!a || !dir) throw new Error('usage: node build.mjs --copy <slug> <dir>');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'terms.html'), terms(a));
  writeFileSync(join(dir, 'privacy.html'), privacy(a));
  writeFileSync(join(dir, 'legal-viewer.js'), readFileSync(join(root, 'embed', 'legal-viewer.js'), 'utf8'));
  console.log(`copied ${slug} terms.html + privacy.html + legal-viewer.js -> ${dir}`);
}

if (process.argv.includes('--check')) {
  const after = snapshot(out);
  const changed = Object.keys({ ...before, ...after }).filter(k => before[k] !== after[k]);
  if (changed.length) { console.error('docs/ is out of date; run node build.mjs and commit:\n' + changed.join('\n')); process.exit(1); }
}

function snapshot(dir) {
  const r = {};
  for (const e of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (e.isFile()) { const p = join(e.parentPath ?? e.path, e.name); r[p] = readFileSync(p, 'utf8'); }
  }
  return r;
}
