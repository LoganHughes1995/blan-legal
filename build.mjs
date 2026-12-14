// BLAN Services, LLC - website and legal page generator.
// One template + one small file per app (apps/<slug>.mjs) -> self-contained HTML pages.
// docs/ is the public website (GitHub Pages, custom domain from company.json): home, one page per app,
// support, data deletion, website privacy, plus each app's Terms of Use and Privacy Policy.
//
//   node build.mjs                       build the whole site into docs/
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

// Extra styles for the website pages only (the legal pages keep the plain CSS above).
const SITE_CSS = `
.top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;padding:4px 0 14px;border-bottom:1px solid var(--rule);margin-bottom:18px}
.brand{font-weight:700;font-size:18px;color:var(--fg);text-decoration:none;display:flex;align-items:center;gap:8px;margin-right:auto}
.brand svg{width:28px;height:28px}.top a.nav{font-size:15px;text-decoration:none}.top a.nav:hover{text-decoration:underline}
.hero{padding:18px 0 6px}.hero h1{font-size:32px}.lead{font-size:18px;color:var(--muted);margin:6px 0 0}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin:16px 0;padding:0;list-style:none}
.card{border:1px solid var(--rule);border-radius:14px;padding:14px 16px;margin:0;display:flex;flex-direction:column;gap:6px}
.card h3{margin:0;font-size:17px}.card h3 a{text-decoration:none}.card p{margin:0;font-size:15px}.card .muted{font-size:13px}
.pill{display:inline-block;font-size:12px;border:1px solid var(--rule);border-radius:99px;padding:1px 9px;color:var(--muted)}
.btn{display:inline-block;background:var(--accent);color:var(--bg);text-decoration:none;font-weight:600;border-radius:10px;padding:9px 16px;margin:4px 8px 4px 0}
.btn.ghost{background:none;color:var(--accent);border:1px solid var(--accent)}
dl{margin:8px 0}dt{font-weight:600;margin-top:14px}dd{margin:2px 0 0 0}
details{border:1px solid var(--rule);border-radius:10px;padding:8px 14px;margin:8px 0}summary{cursor:pointer;font-weight:600}`;

function page(title, body, { nav = '', description = '', path = '', site = false } = {}) {
  const head = site ? `
<meta name="description" content="${description}"><link rel="canonical" href="${C.publicBaseUrl}/${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#2f6b3f">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:type" content="website"><meta property="og:url" content="${C.publicBaseUrl}/${path}">` : '';
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="robots" content="index,follow">${head}<style>${CSS}${site ? SITE_CSS : ''}</style></head>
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

// ---------------------------------------------------------------- website
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2f6b3f"/><path d="M8 48 24 24l9 13 7-9 16 20z" fill="#fbfaf6"/><circle cx="46" cy="18" r="6" fill="#e8c46a"/></svg>`;
const FAVICON = LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', '') + '\n';
const mail = (subject, text = C.email) => `<a href="mailto:${C.email}${subject ? '?subject=' + encodeURIComponent(subject) : ''}">${text}</a>`;
const header = `<header class="top"><a class="brand" href="/">${LOGO}<span>${C.shortName}</span></a>
<a class="nav" href="/#apps">Apps</a><a class="nav" href="/support/">Support</a><a class="nav" href="/privacy/">Privacy</a><a class="nav" href="/delete-data/">Delete your data</a></header>`;
const siteFooterLinks = `<p class="muted"><a href="/">Home</a> &middot; <a href="/support/">Support</a> &middot; <a href="/privacy/">Website privacy</a> &middot; <a href="/delete-data/">Delete your data</a> &middot; ${mail('')}</p>`;
const sitePage = (title, body, description, path) => page(title, header + body + siteFooterLinks, { site: true, description, path });

const and = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);
const paid = a => (a.purchases?.model || 'free') !== 'free';
const subscription = a => a.purchases?.model === 'subscription';
const usesRevenueCat = a => JSON.stringify(a.privacy).includes('RevenueCat');
const platforms = a => ['iPhone', 'iPad', 'Android', ...(a.desktop ? ['Windows', 'Mac'] : [])].join(', ');
const priceLabel = a => ({ free: 'Free', 'free+iap': 'Free, with optional in-app purchase', subscription: 'Free to try, then subscription', paid: 'Paid', 'paid+iap': 'Paid, with in-app purchases' })[a.purchases?.model || 'free'];
function storeButtons(a) {
  const st = a.stores || {};
  const b = [];
  if (st.appStore) b.push(`<a class="btn" href="${st.appStore}">Download on the App Store</a>`);
  if (st.googlePlay) b.push(`<a class="btn" href="${st.googlePlay}">Get it on Google Play</a>`);
  if (st.web) b.push(`<a class="btn ghost" href="${st.web}">Open in your browser</a>`);
  return b.length ? `<p>${b.join('')}</p>` : `<p><span class="pill">Coming soon to the App Store and Google Play</span></p>`;
}

// Questions shared by the app pages and the support page. Only the ones that apply to an app are shown.
function faq(a) {
  const q = [];
  if (paid(a)) q.push(['How do I restore a purchase on a new phone?', `Install ${a.name} signed in to the same Apple ID or Google account you bought with, then use <i>Restore purchases</i> in the app's settings or menu. Purchases do not move between Apple and Google.`]);
  if (subscription(a)) q.push(['How do I cancel my subscription?', `On iPhone or iPad: Settings &rsaquo; your name &rsaquo; Subscriptions. On Android: Google Play &rsaquo; your profile picture &rsaquo; Payments &amp; subscriptions &rsaquo; Subscriptions. Deleting the app does not cancel a subscription. You keep access until the end of the period you already paid for.`]);
  if (paid(a)) q.push(['How do I get a refund?', `Apple and Google handle every payment, so refunds are requested from the store you bought from: Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google in Google Play under Payments &amp; subscriptions (or at <a href="https://support.google.com/googleplay/answer/2479637">Google Play Help</a>). We cannot issue store refunds ourselves, but we are glad to help if something is not working.`]);
  q.push(['Do I need an account?', `No. ${a.name} has no sign-up or account. Your information is saved on your own device.`]);
  q.push(['How do I delete my data?', `Delete the app from your device, which erases everything it saved. See <a href="/delete-data/">Delete your data</a> for step-by-step instructions${usesRevenueCat(a) ? ' and how to ask us to erase the anonymous purchase record' : ''}.`]);
  q.push(['I found a bug or wrong information.', `Please ${mail(a.name + ' problem', 'email us')} with the app name, your device and its system version, the app version (shown in the app's settings or menu) and what happened. A screenshot helps.`]);
  return q;
}
const faqHtml = qs => qs.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join('\n');

function appIndex(a) {
  const kids = a.audience === 'kids';
  const body = `<p class="muted"><a href="/#apps">All apps</a></p>
<h1>${a.name}</h1><p class="lead">${a.tagline}</p>
${storeButtons(a)}
<dl><dt>Works on</dt><dd>${platforms(a)}</dd><dt>Price</dt><dd>${priceLabel(a)}</dd>
<dt>Privacy at a glance</dt><dd>${a.privacy.summary}</dd>${kids ? `<dt>For parents</dt><dd>${a.name} is made for children. Anything that leaves the app (links, email, purchases) is behind a parent gate. Please read the <a href="privacy.html">Privacy Policy</a> and supervise any real-world activity the app suggests.</dd>` : ''}</dl>
<h2>Legal</h2>
<ul><li><a href="terms.html">Terms of Use</a> (includes safety notices and a release of liability)</li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="/delete-data/">Delete your data</a></li></ul>
<h2 id="support">Support</h2>
<p>Email ${mail(a.name + ' support')}. We usually reply ${C.supportResponse}.</p>
${faqHtml(faq(a))}`;
  return sitePage(`${a.name} - ${C.shortName}`, body, a.tagline, `${a.slug}/`);
}

function siteIndex() {
  const cards = apps.map(a => `<li class="card"><h3><a href="/${a.slug}/">${a.name}</a></h3><p>${a.tagline}</p>
<p class="muted">${priceLabel(a)}${a.audience === 'kids' ? ' &middot; for kids 5 to 8' : ''}</p>
<p class="muted"><a href="/${a.slug}/">Details &amp; support</a> &middot; <a href="/${a.slug}/terms.html">Terms</a> &middot; <a href="/${a.slug}/privacy.html">Privacy</a></p></li>`).join('\n');
  const body = `<section class="hero"><h1>Small, honest apps from the mountains of North Carolina.</h1>
<p class="lead">${C.name} makes apps for the trail, the river, the shop and the kitchen table, from ${C.cityState}.</p>
<p><a class="btn" href="#apps">See our apps</a><a class="btn ghost" href="/support/">Get support</a></p></section>
<h2 id="apps">Our apps</h2>
<ul class="cards">${cards}</ul>
<h2>How we treat your information</h2>
<ul><li><b>No accounts.</b> None of our apps ask you to sign up or log in.</li>
<li><b>Your data stays on your device.</b> What you enter is saved on your phone, tablet or computer, not on our servers.</li>
<li><b>We do not sell or share your personal information.</b> Each app's Privacy Policy lists exactly which outside services it uses, if any.</li></ul>
<h2>About us</h2>
<p>${C.name} is a ${C.state} company based in ${C.cityState}. Questions, problems or ideas: ${mail('')}.</p>`;
  return sitePage(C.name, body, `${C.name} makes apps from ${C.cityState}: ${apps.map(a => a.name).join(', ')}.`, '');
}

function supportPage() {
  const shared = [
    ['How do I contact you?', `Email ${mail('Support')}. Please include the app name, your device and its system version, and the app version. We usually reply ${C.supportResponse}.`],
    ['How do I restore a purchase?', 'Install the app signed in to the same Apple ID or Google account you bought with, then use <i>Restore purchases</i> in the app\'s settings or menu. Purchases do not move between Apple and Google.'],
    ['How do I cancel a subscription?', 'On iPhone or iPad: Settings &rsaquo; your name &rsaquo; Subscriptions. On Android: Google Play &rsaquo; your profile picture &rsaquo; Payments &amp; subscriptions &rsaquo; Subscriptions. Deleting an app does not cancel its subscription.'],
    ['How do I get a refund?', 'Apple and Google process every payment, so refunds are requested from the store: Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google in Google Play under Payments &amp; subscriptions. We cannot issue store refunds ourselves.'],
    ['How do I delete my data?', 'Our apps have no accounts and keep your information on your device, so deleting the app deletes it. See <a href="/delete-data/">Delete your data</a>.'],
    ['I want to report a safety problem or something that is wrong in an app.', `Please ${mail('Safety or content report', 'email us')} right away with the app name and what you saw. We read every report.`],
  ];
  const body = `<h1>Support</h1>
<p class="lead">Need help with one of our apps? Email ${mail('Support')} and a real person will reply, usually ${C.supportResponse}.</p>
<h2>Common questions</h2>
${faqHtml(shared)}
<h2>Help for each app</h2>
<ul>${apps.map(a => `<li><a href="/${a.slug}/#support">${a.name}</a> &middot; <a href="/${a.slug}/terms.html">Terms</a> &middot; <a href="/${a.slug}/privacy.html">Privacy</a></li>`).join('')}</ul>
<h2>Contact</h2>${contact}`;
  return sitePage(`Support - ${C.shortName}`, body, `Get help with ${C.shortName} apps: contact, purchases, refunds, subscriptions and data deletion.`, 'support/');
}

function deleteDataPage() {
  const withPurchases = apps.filter(usesRevenueCat);
  const ads = apps.filter(a => a.privacy.ads);
  const body = `<h1>Delete your data</h1>
<p class="muted">For every app published by ${C.name} (developer name on the App Store and Google Play: ${C.shortName}): ${apps.map(a => a.name).join(', ')}.</p>
<div class="box"><b>Our apps have no accounts.</b> There is no username, password or profile to close. Everything you enter is saved only on your device, so deleting the app deletes your data.</div>
<h2>1. Delete the data on your device</h2>
<dl><dt>iPhone or iPad</dt><dd>Touch and hold the app icon, tap <i>Remove App</i>, then <i>Delete App</i>. Or go to Settings &rsaquo; General &rsaquo; iPhone Storage, choose the app and tap <i>Delete App</i>.</dd>
<dt>Android</dt><dd>Touch and hold the app icon, tap <i>App info</i>, then <i>Uninstall</i>. To erase the data but keep the app, choose <i>Storage</i> &rsaquo; <i>Clear storage</i> instead.</dd>
<dt>Website versions</dt><dd>Clear this site's data in your browser settings (cookies and site data / website data).</dd>
<dt>Windows or Mac (QuoteLedger desktop)</dt><dd>Uninstall the app, then delete the QuoteLedger folder in your user application-data folder.</dd></dl>
<p>Backups and exports you made yourself (for example files you saved or shared, or your device's own iCloud or Google backup) are yours; delete them where you saved them.</p>
<h2>2. Ask us to delete anything held by our service providers</h2>
<p>We do not keep personal information on our own servers. ${withPurchases.length ? `In ${and(withPurchases.map(a => a.name))}, a purchase-checking service working for us (RevenueCat) keeps an anonymous app-generated ID with your purchase status and store receipt. ` : ''}If you have emailed us, we have that email.</p>
<p>To have these deleted, ${mail('Data deletion request', 'email us')} with the subject "Data deletion request", the app name, and (for purchases) the date of purchase or the anonymous ID shown in the app's settings, if it shows one. We will confirm and delete it within 30 days.</p>
<ul><li><b>What is deleted:</b> the purchase-checking record and your emails with us.</li>
<li><b>What may be kept:</b> records we must keep by law (for example tax or accounting records, for as long as the law requires). Apple and Google keep their own purchase records under their privacy policies; deleting our record does not cancel a subscription or remove a purchase from your Apple ID or Google account. After deletion, use <i>Restore purchases</i> to unlock a paid feature again.</li></ul>
${ads.length ? `<h2>3. Advertising data</h2><p>${and(ads.map(a => a.name))} shows ads from Google AdMob in the iPhone and Android apps. We do not receive that data. To limit it: on iPhone, turn off Settings &rsaquo; Privacy &amp; Security &rsaquo; Tracking for the app; on Android, delete or reset your advertising ID in Settings &rsaquo; Privacy &rsaquo; Ads. Google's controls are at <a href="https://myadcenter.google.com">myadcenter.google.com</a>.</p>` : ''}
<h2>Questions</h2>${contact}`;
  return sitePage(`Delete your data - ${C.shortName}`, body, `How to delete your data from ${C.shortName} apps. No accounts; data is on your device.`, 'delete-data/');
}

function sitePrivacyPage() {
  const body = `<h1>Privacy</h1>
<p class="muted">Effective ${C.effectiveDate}.</p>
<h2>Our apps</h2>
<p>Each app has its own Privacy Policy that says exactly what it does with information:</p>
<ul>${apps.map(a => `<li><a href="/${a.slug}/privacy.html">${a.name} Privacy Policy</a></li>`).join('')}</ul>
<h2>This website</h2>
<p>This website (${C.domain}) has no accounts, forms, cookies, ads, analytics or tracking. It is hosted by GitHub Pages, which, like any web host, may log technical information such as your IP address to deliver and secure the site; see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. We do not receive those logs.</p>
<p>If you email us, we receive your email address and whatever you write, and use it only to answer you, to keep records the law requires, and to fix problems you report. We do not sell or share it, or add you to a mailing list. Our email is hosted by Google Workspace. To have your emails deleted, see <a href="/delete-data/">Delete your data</a>.</p>
<p>Depending on where you live, you may have rights to know, access, correct or delete personal information about you. Email us to make a request.</p>
<h2>Contact</h2>${contact}`;
  return sitePage(`Privacy - ${C.shortName}`, body, `Privacy at ${C.name}: this website and links to each app's Privacy Policy.`, 'privacy/');
}

function notFoundPage() {
  return sitePage(`Page not found - ${C.shortName}`, `<h1>Page not found</h1><p>That page does not exist. Try the <a href="/">home page</a> or <a href="/support/">support</a>.</p>`, 'Page not found', '404.html');
}

// ---------------------------------------------------------------- write
const written = {};
function write(file, html) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html); written[file] = html; }

const before = existsSync(out) ? snapshot(out) : {};
write(join(out, 'index.html'), siteIndex());
write(join(out, '.nojekyll'), '');
write(join(out, 'CNAME'), C.domain + '\n');
write(join(out, '404.html'), notFoundPage());
write(join(out, 'favicon.svg'), FAVICON);
write(join(out, 'support', 'index.html'), supportPage());
write(join(out, 'delete-data', 'index.html'), deleteDataPage());
write(join(out, 'privacy', 'index.html'), sitePrivacyPage());
write(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${C.publicBaseUrl}/sitemap.xml\n`);
// app-ads.txt must sit at the root of the developer website listed in the stores, for Google AdMob.
write(join(out, 'app-ads.txt'), C.admobPublisherId
  ? `google.com, ${C.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`
  : `# ${C.name} - authorized ad sellers for our apps (IAB app-ads.txt).\n# Add the AdMob publisher ID (pub-...) to company.json as admobPublisherId and rebuild.\n`);
const sitemapPaths = ['', 'support/', 'privacy/', 'delete-data/', ...apps.flatMap(a => [`${a.slug}/`, `${a.slug}/terms.html`, `${a.slug}/privacy.html`])];
write(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map(p => `<url><loc>${C.publicBaseUrl}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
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
