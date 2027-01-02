// BLAN Services, LLC - website and legal page generator.
// One template + one small file per app (apps/<slug>.mjs) -> self-contained HTML pages.
// docs/ is the public website (GitHub Pages, custom domain from company.json): home, one page per app,
// support, data deletion, website privacy, plus each app's Terms of Use and Privacy Policy.
//
//   node build.mjs                       build the whole site into docs/
//   node build.mjs --check               build, then fail if docs/ changed (CI uses this)
//   node build.mjs --copy <slug> <dir>   also write terms.html, privacy.html and legal-viewer.js for one app into <dir>
//                                        (the copy each app bundles so the pages open offline). An app with a Spanish
//                                        block (es) also gets terms-es.html and privacy-es.html there, and the
//                                        viewer that opens them when the app is in Spanish (embed/legal-viewer-es.js).
//
// Spanish (Español): an app with an es: { ... } block in its file also gets docs/<slug>/es/ (its page, Terms and
// Privacy in Spanish). The English version governs, and every Spanish page says so. See "Spanish" below.
//
// The pages are self-contained (inline CSS, no scripts, no external requests) so the same file
// works on the public site and inside an app with no connection.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync, cpSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import SLIDES from './slides.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const C = JSON.parse(readFileSync(join(root, 'company.json'), 'utf8'));
const out = join(root, 'docs');

const apps = [];
for (const f of readdirSync(join(root, 'apps')).filter(f => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(root, 'apps', f)).href);
  apps.push(mod.default);
}
// Apps shown on the site before their Terms and Privacy are published (previews/<slug>.mjs): a card in the list and a
// page of their own, but no legal pages and no entries on the support, privacy or delete-data pages.
const previews = [];
for (const f of (existsSync(join(root, 'previews')) ? readdirSync(join(root, 'previews')) : []).filter(f => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(root, 'previews', f)).href);
  previews.push({ ...mod.default, preview: true });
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
:root{--panel:#f1efe6;--ink:#17201b}@media (prefers-color-scheme:dark){:root{--panel:#19201b;--ink:#0d110e}}
body.site main{max-width:1080px}body.site{font-size:17px}
.top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;padding:4px 0 14px;border-bottom:1px solid var(--rule);margin-bottom:8px}
.brand{font-weight:700;font-size:19px;color:var(--fg);text-decoration:none;display:flex;align-items:center;gap:9px;margin-right:auto}
.brand svg.brandlogo{display:block;height:44px;width:130px}.menu{display:flex;gap:18px;flex-wrap:wrap}.top a.nav{font-size:16px;text-decoration:none;font-weight:500}.top a.nav:hover{text-decoration:underline}
.eyebrow{margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:36px;align-items:center;padding:40px 0 36px}
.hero.solo{grid-template-columns:minmax(0,1fr);max-width:760px}
.hero.withlogo{grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:32px;padding-top:30px}
.hero h1{font-size:clamp(31px,4.6vw,48px);line-height:1.1;letter-spacing:-.02em;margin:0 0 14px}
.lead{font-size:19px;line-height:1.55;color:var(--muted);margin:6px 0 0}.actions{margin:20px 0 0}
.iconfan{display:flex;flex-wrap:wrap;justify-content:center;gap:18px;max-width:360px;margin:0 auto}
.iconfan .appicon:nth-child(even){transform:translateY(18px)}
.appicon{display:inline-flex;align-items:center;justify-content:center;border-radius:22%;box-shadow:0 6px 18px rgba(0,0,0,.16);flex:none;background:var(--panel);color:var(--accent);font-weight:700}
.band{padding:34px 0;border-top:1px solid var(--rule)}
.band h2{font-size:clamp(23px,3vw,30px);line-height:1.2;letter-spacing:-.01em;color:var(--fg);margin:0 0 10px}
.intro{color:var(--muted);max-width:720px;margin:0 0 6px}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:14px}
.panel{background:var(--panel);border-radius:16px;padding:20px 22px}.panel h3{margin:0 0 6px;font-size:19px}.panel p{margin:8px 0 0}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin:18px 0;padding:0;list-style:none}
.card{border:1px solid var(--rule);border-radius:16px;padding:18px;margin:0;display:flex;flex-direction:column;gap:8px}
.card h3{margin:0;font-size:18px}.card p{margin:0;font-size:16px}.card .muted{font-size:14px}
.cardlink{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--fg)}.cardlink b{display:block;font-size:19px;color:var(--accent)}
.cardlink small{display:block;color:var(--muted);font-size:14px}.cardfoot{margin-top:auto!important}
.tool{background:var(--panel);border:0}.tool .ex{font-size:15px;color:var(--muted)}.tool .ex span{font-weight:600;color:var(--fg)}
.pill{display:inline-block;font-size:12px;border:1px solid var(--rule);border-radius:99px;padding:2px 10px;color:var(--muted)}.pill.live{color:var(--accent);border-color:var(--accent)}
.btn{display:inline-block;background:var(--accent);color:var(--bg);text-decoration:none;font-weight:600;border-radius:11px;padding:11px 18px;margin:4px 10px 4px 0;border:1px solid var(--accent)}
.btn.ghost{background:none;color:var(--accent)}
.checks{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px 24px}
.checks li{padding-left:28px;position:relative;margin:0}.checks li:before{content:"";position:absolute;left:2px;top:.45em;width:12px;height:7px;border-left:2.5px solid var(--accent);border-bottom:2.5px solid var(--accent);transform:rotate(-45deg)}
.pains{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.pains li{margin:0;padding:14px 16px;border-left:4px solid #e8c46a;background:var(--panel);border-radius:0 12px 12px 0}
.steps{list-style:none;padding:0;counter-reset:s;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.steps li{counter-increment:s;margin:0}.steps li:before{content:counter(s);display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:var(--accent);color:var(--bg);font-weight:700}
.steps h3{margin:10px 0 4px;font-size:18px}.steps p{margin:0}
.feature{display:flex;gap:18px;align-items:flex-start;max-width:760px}.feature p{margin:0 0 10px}
.cta{background:var(--panel);border:0;border-radius:18px;padding:28px 24px;margin:10px 0 24px}
.crumb{margin:10px 0 0;font-size:15px}.crumb a{text-decoration:none}
.backlink{display:inline-flex;align-items:center;gap:6px;padding:7px 15px;border:1px solid var(--rule);border-radius:99px;font-weight:600;background:var(--panel)}.backlink:hover{border-color:var(--accent)}.backfoot{margin:26px 0 0}
.appfilter{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 4px;align-items:center}
.appfilter button{font:inherit;font-size:15px;font-weight:600;padding:7px 14px;border-radius:99px;border:1px solid var(--rule);background:var(--bg);color:var(--fg);cursor:pointer}
.appfilter button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--bg)}.appfilter a{font-size:15px;font-weight:600;padding:7px 6px;text-decoration:none}
.appgroup{margin:22px 0 0}.appgroup[hidden]{display:none}.appgroup h3{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:0 0 10px}
.applist{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}
.appcard{border:1px solid var(--rule);border-radius:14px;background:var(--panel);display:flex;flex-direction:column}
.appcard-link{display:flex;gap:14px;align-items:flex-start;padding:14px 16px;color:var(--fg);text-decoration:none;flex:1;border-radius:14px}.appcard-link:hover .appcard-name{text-decoration:underline}
.appcard-text{display:flex;flex-direction:column;min-width:0}.appcard-name{font-size:19px;font-weight:700;color:var(--accent)}.appcard-sub{font-size:15px;font-weight:600;margin-top:1px}
.appcard-short{font-size:15px;color:var(--muted);margin-top:4px;line-height:1.45}.appcard-meta{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin-top:8px;font-size:13px;color:var(--muted)}
.appcard-try{display:block;padding:0 16px 13px 86px;font-size:15px;font-weight:600;text-decoration:none}
.apphead{display:flex;gap:22px;align-items:flex-start;padding:18px 0 26px}.apphead h1{font-size:clamp(28px,4vw,40px);margin:0;line-height:1.15}
.apphead .sub{margin:4px 0 0;font-weight:600;font-size:18px}.apphead .lead{font-size:17px}
.cols{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:40px;align-items:start;padding-bottom:20px}
.desc p{margin:0 0 14px}.desc ul{margin:0 0 14px;padding-left:22px}.desc li{margin:5px 0}
.kicker{font-size:13px;font-weight:700;letter-spacing:.08em;color:var(--accent);margin:26px 0 8px}
.facts{background:var(--panel);border-radius:16px;padding:6px 20px 16px;font-size:15px}.facts dt{margin-top:14px}
.storerow{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}
.store{display:inline-flex;flex-direction:column;justify-content:center;min-width:168px;padding:8px 16px;border-radius:12px;background:var(--ink);color:#fff;text-decoration:none;font-weight:600;font-size:17px;line-height:1.2;border:1px solid var(--ink)}
.store small{font-size:11px;font-weight:500;opacity:.8;letter-spacing:.02em}
.store.off{background:none;color:var(--muted);border:1px dashed var(--muted);cursor:default}.store.ghost{background:none;color:var(--accent);border-color:var(--accent)}
.getit .storerow+.storerow{margin-top:4px}
dl{margin:8px 0}dt{font-weight:600;margin-top:14px}dd{margin:2px 0 0 0}
details{border:1px solid var(--rule);border-radius:10px;padding:8px 14px;margin:8px 0;max-width:760px}summary{cursor:pointer;font-weight:600}
.appfeats{list-style:none;padding:0;margin:18px 0;display:grid;gap:18px}
.appfeat{padding:22px 24px;gap:0}.afhead{display:flex;gap:16px;align-items:center}.afhead>div{flex:1}
.afhead h3{font-size:22px}.afhead h3 a{text-decoration:none}.afhead h3 a:hover{text-decoration:underline}.afhead .sub{margin:2px 0 0;font-weight:600}.afhead .muted{margin:2px 0 0}
.afhead .pill{align-self:flex-start;white-space:nowrap}
.afbody{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:8px 32px;margin-top:16px}.afbody p{margin:0 0 12px}
.who{color:var(--muted)}.who b{color:var(--fg)}.hl{margin:0;padding-left:20px}.hl li{margin:0 0 7px;font-size:16px}
.ideanote{border:1px dashed var(--rule);border-radius:14px;padding:14px 18px;margin:6px 0 14px}
.sitelinks{margin-top:34px;border-top:1px solid var(--rule);padding-top:16px}
@media (max-width:760px){.hero{grid-template-columns:1fr;padding:26px 0 24px;gap:22px}.hero.withlogo{grid-template-columns:1fr;padding-top:18px}.hero .bxl{order:-1}.iconfan{gap:10px;max-width:none;justify-content:flex-start}.iconfan .appicon{width:56px;height:56px}.iconfan .appicon:nth-child(even){transform:none}
.cols{grid-template-columns:1fr;gap:10px}.apphead{gap:16px}.apphead .appicon{width:76px;height:76px}.feature{flex-direction:column}
.store{min-width:0;flex:1 1 150px}.afbody{grid-template-columns:1fr}.appfeat{padding:18px}.afhead{flex-wrap:wrap;gap:12px}.afhead .appicon{width:60px;height:60px}.applist{grid-template-columns:1fr}.appcard-link{padding:13px 14px}.appcard-try{padding-left:84px}.band{padding:28px 0}}`;

// lang, alt and css are for the Spanish pages (see "Spanish" below): alt is the <link rel="alternate"> tags that tie
// a page to its other language, css is extra style. A page that passes none of them comes out exactly as before.
const FOOTER = {
  en: `&copy; ${C.copyrightYear} ${C.name}. All rights reserved. App Store and iPhone are trademarks of Apple Inc. Google Play and Android are trademarks of Google LLC.`,
  es: `&copy; ${C.copyrightYear} ${C.name}. Todos los derechos reservados. App Store y iPhone son marcas comerciales de Apple Inc. Google Play y Android son marcas comerciales de Google LLC.`,
};
function page(title, body, { nav = '', description = '', path = '', site = false, lang = 'en', alt = '', css = '' } = {}) {
  const head = site ? `
<meta name="description" content="${description}"><link rel="canonical" href="${C.publicBaseUrl}/${path}">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml"><link rel="icon" href="/icon-192.png?v=2" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2"><meta name="theme-color" content="#2f6b3f">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:type" content="website"><meta property="og:url" content="${C.publicBaseUrl}/${path}">` : '';
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="robots" content="index,follow">${alt}${head}<style>${CSS}${site ? SITE_CSS : ''}${css}</style></head>
<body${site ? ' class="site"' : ''}><main>${nav}${body}
<footer>${FOOTER[lang]}</footer>
</main></body></html>
`;
}

// ---------------------------------------------------------------- purchases
function purchases(a) {
  const p = a.purchases || { model: 'free' };
  const stores = `Apple (App Store) or Google (Google Play) processes every payment under its own terms. We never see your card or billing details. Refund requests go to the store you bought from: Apple at reportaproblem.apple.com, Google in Google Play under Payments &amp; subscriptions. We cannot issue store refunds ourselves.`;
  const parts = [];
  // planned: the unlock is decided but not on sale yet (no store purchase in the app, or no split of free and paid
  // features), so the terms say so rather than describe a lock the App does not have.
  if (p.model === 'free+iap') parts.push(p.planned
    ? `<p>${a.name} is free to download. A one-time in-app purchase is planned but is not on sale yet, and until it is, every feature is free. Before it goes on sale, these terms will be updated with the final details, and the store will show the price in your currency before you buy.</p>`
    : `<p>${a.name} is free to download. Some features need an optional in-app purchase; the store shows the price in your currency before you buy.</p>`);
  if (p.model === 'included') parts.push(`<p>${p.iap}</p>`); // a part of another app, opened by that app's purchase
  if (p.model === 'free') parts.push(`<p>${a.name} is currently free. If we add paid features later, the price will be shown before you buy and these terms will be updated first.</p>`);
  if (p.model === 'paid' || p.model === 'paid+iap') parts.push(`<p>${a.name} is a paid download${p.price ? ` (${p.price} in the U.S. at the time of writing; the store shows the current price in your currency before you buy)` : ''}.</p>`);
  if (p.model === 'paid+iap' || p.model === 'free+iap') parts.push(`<p>${p.iap}</p>`);
  if (p.model === 'subscription') parts.push(`<p>${p.subscription}</p>
<p><b>Automatic renewal.</b> A subscription renews automatically for the same period at the then-current price unless you cancel at least 24 hours before the end of the current period. Your Apple ID or Google account is charged for renewal within 24 hours before the period ends. Cancel any time in your Apple ID settings (Settings &rsaquo; your name &rsaquo; Subscriptions) or in Google Play (Payments &amp; subscriptions &rsaquo; Subscriptions). Deleting the app does not cancel a subscription. After you cancel you keep access until the end of the period you already paid for. If we change the price, the store will notify you as its rules require.</p>`);
  if (p.testing) parts.push(`<p>${p.testing}</p>`);
  if (p.model !== 'free') parts.push(`<p>${stores}</p><p>A purchase belongs to the Apple ID or Google account that made it and can be restored on your other devices signed in to that account. ${p.moves ?? 'Purchases do not move between Apple and Google.'}</p>`);
  return parts.join('\n');
}

// ---------------------------------------------------------------- terms
// Apple renamed the Apple ID to Apple Account. An app whose own copy of these pages has been refreshed sets
// appleAccount: true in its file; the others keep the old name until their copy is made again.
const appleName = (a, html) => (a.appleAccount ? html.replaceAll('Apple ID', 'Apple Account') : html);

// copy: true for the file an app bundles (--copy), where the Spanish page sits beside this one as terms-es.html.
function terms(a, copy = false) {
  const kids = a.audience === 'kids';
  const s = [];
  s.push(`<h1>${a.name} Terms of Use</h1>
<p class="muted">Effective ${a.effectiveDate ?? C.effectiveDate}. Published by ${C.name}. Public copy: <a href="${url(a.slug, 'terms')}">${url(a.slug, 'terms')}</a></p>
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
<p>These Terms (with the Privacy Policy and any in-app safety notices) are the entire agreement between you and us about the App. If any part is found unenforceable, that part will be enforced to the maximum extent allowed and the rest stays in effect. Our failure to enforce a provision is not a waiver. You may not transfer these Terms; we may transfer them in connection with a merger, sale or reorganization. Headings are for convenience only.</p>${a.es ? `
<p><b>Language.</b> These Terms are written in English. We may provide a translation for your convenience. If a translation and the English version differ in any way, the English version governs.</p>` : ''}`);

  s.push(`<h2>15. Contact</h2>${contact}`);
  return appleName(a, page(`${a.name} Terms of Use - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="privacy.html">Privacy Policy</a> &middot; <a href="${C.publicBaseUrl}/">All BLAN Services apps</a>${a.es ? ` &middot; ${langLink('es', copy ? 'terms-es.html' : 'es/terms.html')}` : ''}</nav>`, alt: a.es ? hreflang(a, 'terms.html') : '' }));
}

// ---------------------------------------------------------------- privacy
function privacy(a, copy = false) {
  const P = a.privacy;
  const s = [];
  s.push(`<h1>${a.name} Privacy Policy</h1>
<p class="muted">Effective ${a.privacyDate ?? a.effectiveDate ?? C.effectiveDate}. Published by ${C.name}. Public copy: <a href="${url(a.slug, 'privacy')}">${url(a.slug, 'privacy')}</a></p>
<div class="box"><b>The short version:</b> ${P.summary}</div>`);
  s.push(`<h2>1. Information we collect</h2>${P.collect}`);
  s.push(`<h2>2. Information saved on your device</h2>${P.device}
<p>That information stays in the App's storage on your device. We cannot see it, back it up or recover it. Deleting the App (or clearing the website's data in your browser) deletes it.</p>`);
  s.push(`<h2>3. Device permissions</h2>${P.permissions?.length ? list(P.permissions) + '<p>You can say no to, or later turn off, any permission in your device settings; the rest of the App keeps working.</p>' : '<p>The App does not ask for access to your location, contacts, camera, microphone or photos.</p>'}`);
  s.push(`<h2>4. Services that receive information</h2>
${P.thirdParties?.length ? list(P.thirdParties) : ''}
<p>Apple, Google and our web host (GitHub Pages) deliver the App and, like any online service, may log technical information such as your IP address under their own privacy policies. We do not receive it.</p>
${P.ads || P.counting || '<p>The App contains <b>no advertising, analytics, tracking or data-broker software</b>, and we do not sell or share your personal information, or use it for targeted advertising.</p>'}`);
  s.push(`<h2>5. Children</h2>${P.children || `<p>${a.name} is not directed to children under 13, and we do not knowingly collect personal information from anyone, including children. If you believe a child has sent us personal information, contact us and we will delete it.</p>`}`);
  s.push(`<h2>6. Your choices and rights</h2>
<p>${P.rights ?? 'Because we do not keep personal information about you, you control your data directly on your device as described above. Depending on where you live (for example California, other U.S. states, or the EU/UK), you may have rights to know, access, correct or delete personal information and to opt out of its sale or sharing; we honor those requests, and since we hold none, the answer will normally be that there is nothing to provide. Email us to make a request.'} ${P.ads ? 'You can stop personalized ads at any time as described in section 4.' : P.counting ? 'You can turn off the anonymous counting as described in section 1; the App also honors Global Privacy Control.' : 'The App does not respond to "Do Not Track" signals because it does not track you.'}</p>`);
  s.push(`<h2>7. Security</h2><p>Information on your device is protected by your device's own security, such as its screen lock and encryption. Connections the App makes are encrypted (HTTPS). No method of storage or transmission is perfectly secure.</p>`);
  s.push(`<h2>8. Changes</h2><p>If this policy changes, the new version will be posted in the App and at the public address above with a new effective date. If a change would let us collect information we do not collect today, we will update this policy and ask for your consent first where the law requires it.</p>${a.es ? `
<p><b>Language.</b> This policy is written in English. We may provide a translation for your convenience. If a translation and the English version differ in any way, the English version governs.</p>` : ''}`);
  s.push(`<h2>9. Contact</h2>${contact}`);
  return appleName(a, page(`${a.name} Privacy Policy - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="terms.html">Terms of Use</a> &middot; <a href="${C.publicBaseUrl}/">All BLAN Services apps</a>${a.es ? ` &middot; ${langLink('es', copy ? 'privacy-es.html' : 'es/privacy.html')}` : ''}</nav>`, alt: a.es ? hreflang(a, 'privacy.html') : '' }));
}

// ---------------------------------------------------------------- website
// The BLAN Services logo (assets/brand). The "SERVICES, LLC" line follows the page's text color so it reads in dark mode.
const BRAND_SVG = readFileSync(join(root, 'assets', 'brand', 'blan-logo-print.svg'), 'utf8').trim();
const LOGO = BRAND_SVG.replace(/ xmlns="[^"]*"/, '').replace('<svg ', '<svg class="brandlogo" ').replace(/fill="#1d2126"/g, 'fill="currentColor"');
// Favicon: the orange B tile from the logo.
const B_TILE = BRAND_SVG.slice(BRAND_SVG.indexOf('>') + 1, BRAND_SVG.indexOf('<rect x="272"'));
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250">${B_TILE}</svg>\n`;
const mail = (subject, text = C.email) => `<a href="mailto:${C.email}${subject ? '?subject=' + encodeURIComponent(subject) : ''}">${text}</a>`;
const mailBtn = (subject, text, cls = 'btn') => `<a class="${cls}" href="mailto:${C.email}?subject=${encodeURIComponent(subject)}">${text}</a>`;
const header = `<header class="top"><a class="brand" href="/">${LOGO}</a>
<nav class="menu" aria-label="Main"><a class="nav" href="/#apps">Apps</a><a class="nav" href="/games/">Games</a><a class="nav" href="/custom-tools/">Custom tools</a><a class="nav" href="/reviews/">Reviews</a><a class="nav" href="/support/">Support</a></nav></header>`;
const siteFooterLinks = `<p class="muted sitelinks"><a href="/">Home</a> &middot; <a href="/#apps">Apps</a> &middot; <a href="/games/">Games</a> &middot; <a href="/custom-tools/">Custom tools</a> &middot; <a href="/ideas/">Share an app idea</a> &middot; <a href="/reviews/">Leave a review</a> &middot; <a href="/support/">Support</a> &middot; <a href="/privacy/">Website privacy</a> &middot; <a href="/client-privacy/">Client privacy</a> &middot; <a href="/delete-data/">Delete your data</a> &middot; ${mail('')}</p>
<p class="muted">${C.name} &middot; ${C.cityState}</p>`;
const sitePage = (title, body, description, path, alt = '') => page(title, header + body + siteFooterLinks, { site: true, description, path, alt });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const and = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);
const paid = a => !['free', 'included'].includes(a.purchases?.model || 'free');
const subscription = a => a.purchases?.model === 'subscription';
const withAccount = apps.filter(a => a.account); // apps with an optional sign-in
const usesRevenueCat = a => JSON.stringify(a.privacy).includes('RevenueCat');
const platforms = a => ['iPhone', 'iPad', 'Android', ...(a.desktop ? ['Windows', 'Mac'] : [])].join(', ');
// An app file may set purchases.label to say the price its own way (QuoteLedger: a free plan and a Pro subscription).
const priceLabel = a => a.purchases?.label || (a.purchases?.planned ? 'Free to download. A one-time unlock is planned, and nothing is sold yet' : null) || ({ free: 'Free', 'free+iap': 'Free, with optional in-app purchase', subscription: 'Free to try, then subscription', paid: 'Paid', 'paid+iap': 'Paid, with in-app purchases' })[a.purchases?.model || 'free'];

// App icons live in assets/icons/<slug>.png and are copied to docs/icons/.
const hasIcon = a => existsSync(join(root, 'assets', 'icons', `${a.slug}.png`));
const appIcon = (a, size, lazy = true) => hasIcon(a)
  ? `<img class="appicon" src="/icons/${a.slug}.png" width="${size}" height="${size}" alt="${esc(a.name)} icon"${lazy ? ' loading="lazy"' : ''}>`
  : `<span class="appicon mono" style="width:${size}px;height:${size}px;font-size:${Math.round(size / 2.2)}px" aria-hidden="true">${esc(a.name[0])}</span>`;

// The apps headed for the stores, grouped the way the home page lists and filters them. Inside a group they go
// A to Z. Every app with a store listing must be in a group: the build stops if one is missing.
const GROUPS = [
  { id: 'work', name: 'Work and trades', slugs: ['quoteledger', 'meathacker', 'rungout'] },
  { id: 'outdoors', name: 'Hunting and outdoors', slugs: ['dopesim', 'hidetan', 'trapsmith', 'freezerbook', 'knottedup', 'appamap'] },
  { id: 'home', name: 'Home and homestead', slugs: ['cribpm', 'flocktally', 'canner', 'supperdice'] },
  { id: 'family', name: 'Crafts and kids', slugs: ['basketcraft', 'wondercabin'] },
];
const groupOf = a => GROUPS.find(g => g.slugs.includes(a.slug));
// Games with a store listing (game: true) get an app page with their Terms and Privacy, but are listed on /games/.
const storeApps = apps.filter(a => a.listing && !a.game);
for (const a of [...storeApps, ...previews]) if (!groupOf(a)) throw new Error(`${a.slug}: add it to a group in GROUPS (build.mjs)`);
const byName = (x, y) => x.name.localeCompare(y.name, 'en', { sensitivity: 'base' });
const inGroup = (g, list) => list.filter(a => g.slugs.includes(a.slug)).sort(byName);
const featured = GROUPS.flatMap(g => inGroup(g, storeApps));
const listed = GROUPS.flatMap(g => inGroup(g, [...storeApps, ...previews]));
const others = apps.filter(a => !a.listing && !a.game && !a.unlisted); // unlisted: pages stay up, nothing on the site points to them
// The price in a few words for the short cards in the list (the app page gives it in full).
const shortPrice = a => a.preview && !a.priceSet ? '' : ({ free: 'Free', 'free+iap': 'Free to download', subscription: 'Free to try' })[a.purchases?.model || 'free'];

// Turns the store description (plain text: blank-line paragraphs, ALL-CAPS section titles, "• " bullets) into HTML.
// The Terms/Privacy URL lines at the end are left out because the page links to both already.
function listingHtml(text) {
  const out = [];
  for (const block of text.replace(/\r/g, '').trim().split(/\n\s*\n/)) {
    let lines = block.split('\n').map(l => l.trim()).filter(l => l && !/^(Terms of Use|Privacy Policy|Términos de uso|Política de privacidad):\s*https?:/.test(l));
    if (!lines.length) continue;
    const head = lines[0].split('(')[0];
    if (lines.length > 1 && /[A-Z]/.test(head) && head === head.toUpperCase()) { out.push(`<h3 class="kicker">${esc(lines[0])}</h3>`); lines = lines.slice(1); }
    let para = [], items = [];
    const flushP = () => { if (para.length) out.push(`<p>${esc(para.join(' '))}</p>`); para = []; };
    const flushL = () => { if (items.length) out.push(`<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`); items = []; };
    for (const l of lines) { if (l.startsWith('• ')) { flushP(); items.push(l.slice(2)); } else { flushL(); para.push(l); } }
    flushP(); flushL();
  }
  return out.join('\n');
}

// Store and review buttons. Until a store link is pasted into the app file they show as "Coming soon".
const withParam = (u, p) => u + (u.includes('?') ? '&' : '?') + p;
const storeBtn = (href, label, small, soon = 'Coming soon') => href
  ? `<a class="store" href="${esc(href)}" rel="noopener"><small>${small}</small>${label}</a>`
  : `<span class="store off" aria-disabled="true"><small>${soon}</small>${label}</span>`;
const isLive = a => !!(a.stores?.appStore || a.stores?.googlePlay);
function storeButtons(a) {
  const st = a.stores || {};
  return `<div class="storerow">${storeBtn(st.appStore, 'App Store', 'Download on the')}${storeBtn(st.googlePlay, 'Google Play', 'Get it on')}${st.web ? `<a class="store ghost" href="${esc(st.web)}"><small>Try it in</small>your browser</a>` : ''}</div>`;
}
function reviewButtons(a) {
  const st = a.stores || {};
  return `<div class="storerow">${storeBtn(st.appStore && withParam(st.appStore, 'action=write-review'), 'Review on the App Store', 'Enjoying it?')}${storeBtn(st.googlePlay, 'Review on Google Play', 'Enjoying it?')}</div>`;
}

// Questions shared by the app pages and the support page. Only the ones that apply to an app are shown.
function faq(a) {
  const q = [...(a.faq || [])];   // the app's own questions (apps/<slug>.mjs, faq: [[question, answer html], ...]) come first
  if (paid(a) && !a.purchases.planned) q.push(['How do I restore a purchase on a new phone?', `Install ${a.name} signed in to the same Apple ID or Google account you bought with, then use <i>Restore purchases</i> in the app's settings or menu. ${a.purchases.moves ?? 'Purchases do not move between Apple and Google.'}`]);
  if (subscription(a)) q.push(['How do I cancel my subscription?', `On iPhone or iPad: Settings &rsaquo; your name &rsaquo; Subscriptions. On Android: Google Play &rsaquo; your profile picture &rsaquo; Payments &amp; subscriptions &rsaquo; Subscriptions. Deleting the app does not cancel a subscription. You keep access until the end of the period you already paid for.`]);
  if (paid(a) && !a.purchases.planned) q.push(['How do I get a refund?', `Apple and Google handle every payment, so refunds are requested from the store you bought from: Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google in Google Play under Payments &amp; subscriptions (or at <a href="https://support.google.com/googleplay/answer/2479637">Google Play Help</a>). We cannot issue store refunds ourselves, but we are glad to help if something is not working.`]);
  if (!a.account) q.push(['Do I need an account?', `No. ${a.name} has no sign-up or account. Your information is saved on your own device.`]);
  q.push(['How do I delete my data?', `Delete the app from your device, which erases everything it saved. ${a.account ? `If you signed in, first delete your account in the app under ${a.account.where}. ` : ''}See <a href="/delete-data/">Delete your data</a> for step-by-step instructions${usesRevenueCat(a) ? ' and how to ask us to erase the purchase record' : ''}.`]);
  q.push(['I found a bug or wrong information.', `Please ${mail(a.name + ' problem', 'email us')} with the app name, your device and its system version, the app version (shown in the app's settings or menu) and what happened. A screenshot helps.`]);
  return q;
}
const faqHtml = qs => qs.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join('\n');

// An app with a free version in the browser (web in its app file): a button on its page and a line on the home page.
const webButton = a => (a.web ? `<p class="actions"><a class="btn" href="/${a.slug}/${a.web.path}">${a.web.button || 'Try it free in your browser'}</a></p>\n<p class="muted">${a.web.note}</p>` : '');

// "Back to apps" on each app page. If the visitor came from the list, it goes back in history, so the list opens
// where they left it, with their filter on. Otherwise it opens the list with the last filter they used.
const BACK_LINK = '<a class="backlink" href="/#apps" data-back>&lsaquo; Back to apps</a>';
// Where an app's page is. A game played on the website (hosted) has none: its address opens the game, so its card on /games/ stands in.
const homeOf = a => (a.hosted ? `/games/#game-${a.slug}` : `/${a.slug}/`);
const backLink = a => (a.game ? `<a class="backlink" href="/games/#game-${a.slug}">&lsaquo; Back to games</a>` : BACK_LINK);
const BACK_JS = `<script>(function(){var f;try{f=sessionStorage.getItem('blanApps')}catch(e){}
document.querySelectorAll('[data-back]').forEach(function(a){if(f&&f!=='all')a.href='/?apps='+encodeURIComponent(f)+'#apps';
a.addEventListener('click',function(e){try{var r=new URL(document.referrer);if(r.origin===location.origin&&r.pathname==='/'&&history.length>1){e.preventDefault();history.back()}}catch(x){}})})})();</script>`;

function appIndex(a) {
  const kids = a.audience === 'kids';
  const L = a.listing;
  const facts = `<aside class="facts"><dl><dt>${isLive(a) ? 'Works on' : 'Made for'}</dt><dd>${platforms(a)}</dd><dt>Price</dt><dd>${a.preview && !a.priceSet ? 'Set at launch' : priceLabel(a)}</dd>
<dt>Privacy at a glance</dt><dd>${a.privacy.summary}</dd>${kids ? `<dt>For parents</dt><dd>${a.name} is made for children. Anything that leaves the app (links, email, purchases) is behind a parent gate. Please read the <a href="privacy.html">Privacy Policy</a> and supervise any real-world activity the app suggests.</dd>` : ''}
${a.preview ? `<dt>Legal</dt><dd>The Terms of Use and Privacy Policy go up on this page before ${a.name} comes out.</dd>` : `<dt>Legal</dt><dd><a href="terms.html">Terms of Use</a> (includes safety notices and a release of liability)<br><a href="privacy.html">Privacy Policy</a><br><a href="/delete-data/">Delete your data</a></dd>`}</dl></aside>`;
  const body = `<p class="crumb">${backLink(a)}${a.es ? ` &middot; ${langLink('es', 'es/')}` : ''}</p>
<section class="apphead">${appIcon(a, 104, false)}<div><h1>${a.name}</h1>${L ? `<p class="sub">${esc(L.subtitle)}</p>` : ''}<p class="lead">${a.tagline}</p>
${a.unlisted ? '' : webButton(a) + storeButtons(a)}</div></section>
<div class="${L ? 'cols' : ''}">${L ? `<article class="desc">${listingHtml(L.description)}</article>` : ''}${facts}</div>
${a.unlisted ? `<section class="band"><p>${a.unlisted}</p></section>` : `<section class="band getit" id="get"><h2>Get ${a.name}</h2>
<p>${isLive(a) ? `Download ${a.name} from your phone's app store. If it earns a spot on your home screen, a quick review helps other people find it.` : `${a.name} is on its way to the App Store and Google Play. Download and review buttons go live here on launch day.`}</p>
${storeButtons(a)}${reviewButtons(a)}</section>`}
<section class="band" id="support"><h2>Support</h2>
<p>Email ${mail(a.name + ' support')}. We usually reply ${C.supportResponse}.</p>
${faqHtml(faq(a))}</section>
<p class="crumb backfoot">${backLink(a)}</p>${a.game ? '' : BACK_JS}`;
  return sitePage(`${a.name} - ${C.shortName}`, body, esc(L ? L.short : a.tagline), `${a.slug}/`, a.es ? hreflang(a, '') : '');
}

// ---------------------------------------------------------------- Spanish (Español)
// An app gets Spanish pages by adding an es: { ... } block to its file (apps/quoteledger.mjs is the model). The block
// holds the Spanish of every text field the pages print, under the same names as the English ones. The shared
// wording of the Terms, the Privacy Policy and the app page is below, sentence for sentence with the English
// templates above: when one changes, change the other. The build stops if an app's Spanish block is missing a
// field, or if a Spanish page does not have the same sections, paragraphs and list items as its English page.
//
// The English version governs. Every Spanish page carries a notice that says so, the English Terms and Privacy
// Policy of an app with a translation say so too ("Language"), and each page links to its other language.
//
// Button and menu names are each app's own Spanish labels. Words that stay in English (such as a line printed on a
// customer's paper) are inside <span class="ui-en">...</span>.
const ES = C.es;   // the company facts that read differently in Spanish (company.json)
const ES_MONTHS = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
// "December 30, 2026" -> "30 de diciembre de 2026"
function dateEs(d) {
  const m = /^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/.exec(d);
  if (!m || !ES_MONTHS[m[1]]) throw new Error(`"${d}" is not a date like "December 30, 2026"`);
  return `${Number(m[2])} de ${ES_MONTHS[m[1]]} de ${m[3]}`;
}
const esUrl = (slug, page) => `${C.publicBaseUrl}/${slug}/es/${page}`;
// The tags that tell search engines a page has another language. page: '' (the app's page), 'terms.html' or 'privacy.html'.
const hreflang = (a, page) => `<link rel="alternate" hreflang="en" href="${C.publicBaseUrl}/${a.slug}/${page}"><link rel="alternate" hreflang="es" href="${esUrl(a.slug, page)}"><link rel="alternate" hreflang="x-default" href="${C.publicBaseUrl}/${a.slug}/${page}">`;
const langLink = (lang, href) => `<a href="${href}" lang="${lang}" hreflang="${lang}">${lang === 'es' ? 'Español' : 'English'}</a>`;
const ES_CSS = `
.notice{border:2px solid var(--accent);background:rgba(47,107,63,.08)}.applang{margin:10px 0 0}`;
const contactEs = `<p>${C.name}<br>${ES.cityState}<br>Correo electrónico: <a href="mailto:${C.email}">${C.email}</a></p>`;

// The text fields an app's Spanish block must hold, wherever the English file has them.
const ES_FIELDS = { top: ['tagline', 'minorsNote', 'listing', 'about', 'faq', 'account', 'terms', 'privacy'], web: ['note', 'button'], purchases: ['label', 'price', 'iap', 'subscription', 'testing', 'moves'] };
function missingEs(en, es, path) {
  if (typeof en === 'string') return typeof es === 'string' && es.trim() ? [] : [path];
  if (Array.isArray(en)) return Array.isArray(es) && es.length === en.length ? en.flatMap((x, i) => missingEs(x, es[i], `${path}[${i}]`)) : [`${path} (a list of ${en.length})`];
  if (en && typeof en === 'object') return Object.keys(en).flatMap(k => missingEs(en[k], es?.[k], `${path}.${k}`));
  return [];
}
// The app as the Spanish templates read it: the same file with the Spanish text in place of the English.
function esApp(a) {
  const e = a.es;
  const missing = [...ES_FIELDS.top.flatMap(k => missingEs(a[k], e[k], `es.${k}`)),
    ...ES_FIELDS.web.flatMap(k => missingEs(a.web?.[k], e.web?.[k], `es.web.${k}`)),
    ...ES_FIELDS.purchases.flatMap(k => missingEs(a.purchases?.[k], e.purchases?.[k], `es.purchases.${k}`))];
  if (missing.length) throw new Error(`apps/${a.slug}.mjs: the Spanish block is missing ${missing.join(', ')}`);
  return { ...a, ...e, web: a.web && { ...a.web, ...e.web }, purchases: a.purchases && { ...a.purchases, ...e.purchases } };
}
// Apple renamed the Apple ID to Apple Account ("cuenta de Apple" in Spanish); see appleName above.
const appleEs = a => (a.appleAccount
  ? { su: 'su cuenta de Apple', a: 'a la cuenta de Apple', misma: 'la misma cuenta de Apple' }
  : { su: 'su Apple ID', a: 'al Apple ID', misma: 'el mismo Apple ID' });

// A Spanish page: lang="es", and the app's English button names marked as English for screen readers.
const esPage = (title, body, opts) => page(title, body, { ...opts, lang: 'es', css: ES_CSS }).replaceAll('<span class="ui-en">', '<span class="ui-en" lang="en">');
// The notice at the top of the Spanish Terms and Privacy Policy. english: where the English page is.
const noticeEs = (english, name) => `<div class="box notice"><b>Traducción de cortesía.</b> Este documento es una traducción al español que ofrecemos para su comodidad. La versión en inglés es la que rige: si hay alguna diferencia entre esta traducción y la versión en inglés, prevalece la versión en inglés. <a href="${english}" lang="en" hreflang="en">Versión en inglés (English): ${name}</a></div>`;
// The build stops if a Spanish page lost or gained a section, paragraph, list item or emphasis against its English
// page, or lost its notice. The notice itself is left out of the count: it is the one thing only the Spanish page has.
function sameShape(a, what, en, html, notice) {
  if (!html.includes(notice)) throw new Error(`${a.slug}: the Spanish ${what} has no "English governs" notice`);
  const es = html.replace(notice, '');
  const marks = ['<h2>', '<p>', '<p class="caps">', '<ul>', '<li>', '<b>', '<i>'];
  const off = marks.filter(m => en.split(m).length !== es.split(m).length).map(m => `${m} ${en.split(m).length - 1} in English, ${es.split(m).length - 1} in Spanish`);
  if (off.length) throw new Error(`${a.slug}: the Spanish ${what} does not match the English one: ${off.join('; ')}`);
  return html;
}

function purchasesEs(a) {
  const p = a.purchases || { model: 'free' };
  const ap = appleEs(a);
  const stores = `Apple (App Store) o Google (Google Play) procesa cada pago según sus propios términos. Nosotros nunca vemos los datos de su tarjeta ni de facturación. Las solicitudes de reembolso se hacen a la tienda donde usted compró: a Apple en reportaproblem.apple.com, a Google en Google Play, en Pagos y suscripciones. Nosotros no podemos emitir reembolsos de las tiendas.`;
  const parts = [];
  if (p.model === 'free+iap') parts.push(p.planned
    ? `<p>${a.name} se descarga gratis. Está prevista una compra única dentro de la aplicación, pero todavía no está a la venta y, hasta que lo esté, todas las funciones son gratuitas. Antes de que salga a la venta, estos términos se actualizarán con los detalles definitivos, y la tienda mostrará el precio en su moneda antes de que usted compre.</p>`
    : `<p>${a.name} se descarga gratis. Algunas funciones requieren una compra opcional dentro de la aplicación; la tienda muestra el precio en su moneda antes de que usted compre.</p>`);
  if (p.model === 'included') parts.push(`<p>${p.iap}</p>`);
  if (p.model === 'free') parts.push(`<p>${a.name} es gratuita por ahora. Si más adelante agregamos funciones de pago, el precio se mostrará antes de que usted compre y estos términos se actualizarán primero.</p>`);
  if (p.model === 'paid' || p.model === 'paid+iap') parts.push(`<p>${a.name} es una descarga de pago${p.price ? ` (${p.price} en EE. UU. al momento de redactar este texto; la tienda muestra el precio actual en su moneda antes de que usted compre)` : ''}.</p>`);
  if (p.model === 'paid+iap' || p.model === 'free+iap') parts.push(`<p>${p.iap}</p>`);
  if (p.model === 'subscription') parts.push(`<p>${p.subscription}</p>
<p><b>Renovación automática.</b> Una suscripción se renueva automáticamente por el mismo período al precio vigente en ese momento, a menos que usted la cancele al menos 24 horas antes del final del período en curso. El cargo por la renovación se hace a ${ap.su} o a su cuenta de Google dentro de las 24 horas anteriores al final del período. Puede cancelar en cualquier momento en la configuración de ${ap.su} (Configuración &rsaquo; su nombre &rsaquo; Suscripciones) o en Google Play (Pagos y suscripciones &rsaquo; Suscripciones). Eliminar la aplicación no cancela una suscripción. Después de cancelar, usted conserva el acceso hasta el final del período que ya pagó. Si cambiamos el precio, la tienda se lo notificará como lo exigen sus reglas.</p>`);
  if (p.testing) parts.push(`<p>${p.testing}</p>`);
  if (p.model !== 'free') parts.push(`<p>${stores}</p><p>Una compra pertenece ${ap.a} o a la cuenta de Google con la que se hizo y puede restaurarse en sus otros dispositivos que tengan la sesión iniciada en esa cuenta. ${p.moves ?? 'Las compras no se trasladan entre Apple y Google.'}</p>`);
  return parts.join('\n');
}

// copy: true for the file an app bundles (--copy): terms-es.html and privacy-es.html, beside the English terms.html
// and privacy.html. On the website the Spanish pages are in <slug>/es/, one folder below the English ones.
function termsEs(app, copy = false) {
  const a = esApp(app);
  const kids = a.audience === 'kids';
  const privacyHref = copy ? 'privacy-es.html' : 'privacy.html', english = copy ? 'terms.html' : '../terms.html';
  const notice = noticeEs(english, `${a.name} Terms of Use`);
  const s = [];
  s.push(`<h1>Términos de uso de ${a.name}</h1>
<p class="muted">Vigentes desde el ${dateEs(a.effectiveDate ?? C.effectiveDate)}. Publicados por ${C.name}. Copia pública: <a href="${esUrl(a.slug, 'terms.html')}">${esUrl(a.slug, 'terms.html')}</a></p>
${notice}
<div class="box"><b>Lea estos términos con atención.</b> Incluyen una <b>asunción de riesgos y exención de responsabilidad</b> (sección 4), una <b>exclusión de garantías</b> (sección 5), un <b>límite a nuestra responsabilidad</b> (sección 6) y reglas sobre <b>dónde se resuelven las disputas</b> (sección 12). ${kids ? 'Están escritos para el padre, la madre o el tutor que descarga la Aplicación para un niño.' : 'Al tocar "Acepto" ("I agree") o al descargar, abrir o usar la Aplicación, usted los acepta. Si no está de acuerdo, no use la Aplicación.'}</div>`);

  s.push(`<h2>1. Quiénes somos y qué cubren estos términos</h2>
<p>Estos Términos de uso (los "Términos") son un acuerdo entre usted y ${C.name}, una compañía de responsabilidad limitada de ${ES.state} ("BLAN Services", "nosotros", "nos"), sobre ${a.name} en iPhone, iPad, Android, la web${a.desktop ? ', Windows y Mac' : ''} y cualquier actualización (la "Aplicación"). Nuestra <a href="${privacyHref}">Política de privacidad</a> forma parte de estos Términos.</p>
${kids ? `<p>Si usted es padre, madre o tutor, acepta estos Términos en nombre propio y en nombre de su hijo o hija, y es responsable del uso que su hijo o hija haga de la Aplicación y de supervisar cualquier actividad en el mundo real que la Aplicación sugiera.</p>`
       : `<p>Usted debe tener al menos 18 años, o la mayoría de edad del lugar donde vive, para aceptar estos Términos. ${a.minorsNote || 'Cualquier persona más joven puede usar la Aplicación solo con la participación de un padre, una madre o un tutor que acepte estos Términos.'}</p>`}`);

  s.push(`<h2>2. Qué es la Aplicación y qué no es</h2>\n${a.terms.whatItIs}`);

  s.push(`<h2>3. Seguridad${a.terms.safetyTitle ? ': ' + a.terms.safetyTitle : ''}</h2>\n${a.terms.safety}`);

  s.push(`<h2>4. Asunción de riesgos y exención de responsabilidad</h2>
${a.terms.risks}
<p><b>Usted asume voluntariamente todos estos riesgos, conocidos y desconocidos.</b> Usted es el único responsable de sus propias decisiones y acciones, de su seguridad y la de los demás, y de comprobar cualquier información antes de confiar en ella. En la máxima medida que permita la ley, usted <b>renuncia a reclamar, y exime y libera</b> a ${C.name} y a sus miembros, gerentes, propietarios, empleados, contratistas y agentes (las "Partes de BLAN") de todos y cada uno de los reclamos, demandas y responsabilidades por lesiones, enfermedades, muerte, daños materiales u otras pérdidas que surjan de su uso de la Aplicación o de cualquier actividad que usted realice después de usarla, o que se relacionen con ese uso o esa actividad, <b>incluidos los reclamos basados en la negligencia ordinaria de una Parte de BLAN</b>. Esta exención no se aplica a la negligencia grave, a la conducta dolosa o intencional, ni a nada más que no pueda eximirse según la ley aplicable.</p>`);

  s.push(`<h2>5. Exclusión de garantías</h2>
<p class="caps">LA APLICACIÓN Y TODO SU CONTENIDO SE OFRECEN "TAL CUAL" Y "SEGÚN DISPONIBILIDAD", CON TODOS SUS DEFECTOS Y SIN GARANTÍAS DE NINGÚN TIPO, YA SEAN EXPRESAS, IMPLÍCITAS O LEGALES, INCLUIDA CUALQUIER GARANTÍA IMPLÍCITA DE COMERCIABILIDAD, IDONEIDAD PARA UN FIN DETERMINADO, TITULARIDAD, EXACTITUD, DISFRUTE PACÍFICO Y NO INFRACCIÓN. NO GARANTIZAMOS QUE LA APLICACIÓN O SU CONTENIDO SEAN EXACTOS, COMPLETOS, ACTUALES O LIBRES DE ERRORES, QUE SATISFAGAN SUS NECESIDADES, NI QUE FUNCIONEN SIN INTERRUPCIONES O DE FORMA SEGURA.</p>`);

  // extraLosses follows ", NI DE " here, so the Spanish field is a list of nouns in capitals.
  s.push(`<h2>6. Limitación de responsabilidad</h2>
<p class="caps">EN LA MÁXIMA MEDIDA QUE PERMITA LA LEY, LAS PARTES DE BLAN NO SERÁN RESPONSABLES DE NINGÚN DAÑO INDIRECTO, INCIDENTAL, ESPECIAL, CONSECUENTE, EJEMPLAR O PUNITIVO, NI DE NINGUNA PÉRDIDA DE GANANCIAS, INGRESOS, NEGOCIOS, DATOS O PRESTIGIO COMERCIAL${a.terms.extraLosses ? ', NI DE ' + a.terms.extraLosses : ''}, QUE SURJAN DE LA APLICACIÓN O DE ESTOS TÉRMINOS O SE RELACIONEN CON ELLOS, AUNQUE SE NOS HAYA INFORMADO DE QUE ERAN POSIBLES. NUESTRA RESPONSABILIDAD TOTAL POR TODOS LOS RECLAMOS RELACIONADOS CON LA APLICACIÓN SE LIMITA A LA MAYOR DE ESTAS DOS CANTIDADES: (A) LA CANTIDAD QUE USTED PAGÓ POR LA APLICACIÓN Y POR CUALQUIER COMPRA DENTRO DE LA APLICACIÓN EN LOS 12 MESES ANTERIORES A QUE SURGIERA EL RECLAMO, O (B) CINCUENTA DÓLARES ESTADOUNIDENSES (US $50).</p>
<p>Algunos lugares no permiten la exclusión de ciertas garantías ni la limitación de ciertos daños, por lo que una parte de las secciones 4 a 6 puede no aplicarse a usted. En ese caso, nuestra responsabilidad se limita a la cantidad más pequeña que la ley permita. Nada de lo dispuesto en estos Términos limita la responsabilidad que no puede limitarse por ley.</p>`);

  // indemnityFocus follows "que surja de su uso o mal uso de la Aplicación, " here, so the Spanish field starts with "de".
  s.push(`<h2>7. Indemnización</h2>
<p>En la medida que permita la ley, usted acepta defender, indemnizar y mantener indemnes a las Partes de BLAN frente a todo reclamo, daño, pérdida, responsabilidad, costo y gasto (incluidos los honorarios razonables de abogados) que presente un tercero y que surja de su uso o mal uso de la Aplicación, ${a.terms.indemnityFocus ? a.terms.indemnityFocus + ', ' : ''}de su incumplimiento de estos Términos, o de su infracción de cualquier ley o de los derechos de otra persona.</p>`);

  s.push(`<h2>8. Compras y reembolsos</h2>\n${purchasesEs(a)}`);

  s.push(`<h2>9. Licencia, propiedad y uso aceptable</h2>
<p>La Aplicación, incluidos su software, textos, datos, ilustraciones, animaciones, sonidos, nombre e ícono, es propiedad de ${C.name} y está protegida por derechos de autor y otras leyes. Le otorgamos una licencia personal, limitada, no exclusiva, intransferible y revocable para usar la Aplicación en dispositivos que usted posea o controle${a.terms.licenseUse ? ', ' + a.terms.licenseUse : ' para su uso personal y no comercial'}, sujeta a estos Términos y a las reglas de uso de la tienda donde la obtuvo.</p>
<p>Usted no puede copiar, modificar, traducir, aplicar ingeniería inversa, descompilar, revender, alquilar, redistribuir ni publicar la Aplicación ni ninguna parte de ella, quitar sus avisos, eludir ninguna protección técnica ni verificación de compra, ni usarla para nada ilegal.</p>`);

  s.push(`<h2>10. Contenido y servicios de terceros</h2>
${a.terms.thirdParty || ''}
<p>Los nombres de productos, lugares, organizaciones y marcas que aparecen en la Aplicación pertenecen a sus dueños y se usan solo para identificarlos. Que aparezcan no significa que patrocinen o respalden la Aplicación o a ${C.name}, ni que estén afiliados con ninguna de las dos, y no somos responsables de los productos, servicios, sitios web o información de terceros.</p>`);

  s.push(`<h2>11. Cambios, actualizaciones y fin de estos términos</h2>
<p>Podemos actualizar, cambiar o dejar de ofrecer la Aplicación o cualquier función en cualquier momento. Podemos actualizar estos Términos; la nueva versión se publicará en la dirección pública indicada arriba y en la Aplicación con una nueva fecha de vigencia, y cuando un cambio sea importante, la Aplicación le pedirá que lo acepte de nuevo. Seguir usando la Aplicación después de un cambio significa que usted lo acepta. Estos Términos duran hasta que se les ponga fin. Usted puede ponerles fin en cualquier momento eliminando la Aplicación. Su licencia termina automáticamente si usted incumple estos Términos. Las secciones 4 a 7, 9, 12 y 14 siguen vigentes después del fin de estos Términos.</p>`);

  s.push(`<h2>12. Ley aplicable y disputas</h2>
<p>Estos Términos y cualquier disputa sobre la Aplicación se rigen por las leyes del estado de ${ES.state}, EE. UU., sin tener en cuenta sus normas sobre conflicto de leyes. Antes de presentar un reclamo, usted acepta comunicarse con nosotros en <a href="mailto:${C.email}">${C.email}</a> y tratar de buena fe de resolverlo de manera informal durante al menos 30 días. Toda demanda judicial debe presentarse únicamente en los tribunales estatales ubicados en el ${ES.county}, ${ES.state}, o en el tribunal federal del ${ES.federalDistrict}, y usted y nosotros aceptamos la jurisdicción personal de esos tribunales; cualquiera de los dos puede, en cambio, presentar un reclamo individual ante un tribunal de reclamos menores cuando el reclamo reúna los requisitos. En la medida que permita la ley, los reclamos deben presentarse de forma individual y no como demandante o miembro de un grupo en ninguna acción colectiva o representativa, y todo reclamo debe presentarse dentro del plazo de un año después de que haya surgido. Si usted es un consumidor en un lugar cuya ley le da el derecho de demandar donde vive, nada de lo dispuesto aquí le quita ese derecho.</p>`);

  s.push(`<h2>13. Apple y Google</h2>
<p>Si obtuvo la Aplicación en el App Store de Apple: estos Términos son solo entre usted y ${C.name}, no con Apple, y Apple no es responsable de la Aplicación ni de su contenido. Apple no tiene ninguna obligación de dar mantenimiento ni soporte para la Aplicación. Si la Aplicación no cumple con alguna garantía aplicable, usted puede notificarlo a Apple, y Apple le reembolsará el precio de compra (si lo hubo); en la máxima medida que permita la ley, Apple no tiene ninguna otra obligación de garantía respecto de la Aplicación. ${C.name}, y no Apple, es responsable de atender cualquier reclamo relacionado con la Aplicación, incluidos los reclamos de responsabilidad por productos, los reclamos de que la Aplicación no cumple con algún requisito legal o reglamentario, los reclamos de protección al consumidor o de privacidad, y los reclamos de que la Aplicación o el uso que usted hace de ella infringe la propiedad intelectual de otra persona. Usted declara que no se encuentra en un país sujeto a un embargo del Gobierno de los EE. UU. ni designado como país que "apoya al terrorismo", y que no figura en ninguna lista del Gobierno de los EE. UU. de partes prohibidas o restringidas. Usted debe cumplir con los términos de terceros que correspondan al usar la Aplicación. Apple y sus subsidiarias son terceros beneficiarios de estos Términos y pueden hacerlos cumplir frente a usted.</p>
<p>Si obtuvo la Aplicación en Google Play, también se aplican los términos de Google para Google Play, y Google no es responsable de la Aplicación.</p>`);

  s.push(`<h2>14. Disposiciones generales</h2>
<p>Estos Términos (junto con la Política de privacidad y cualquier aviso de seguridad dentro de la Aplicación) son el acuerdo completo entre usted y nosotros sobre la Aplicación. Si se determina que alguna parte no puede hacerse cumplir, esa parte se hará cumplir en la máxima medida permitida y el resto seguirá vigente. Que no hagamos cumplir una disposición no es una renuncia a ella. Usted no puede ceder estos Términos; nosotros podemos cederlos en relación con una fusión, venta o reorganización. Los encabezados son solo para facilitar la lectura.</p>
<p><b>Idioma.</b> Estos Términos están escritos en inglés. Podemos ofrecer una traducción para su comodidad. Si una traducción y la versión en inglés difieren en algo, rige la versión en inglés.</p>`);

  s.push(`<h2>15. Contacto</h2>${contactEs}`);
  const html = esPage(`Términos de uso de ${a.name} - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="${privacyHref}">Política de privacidad</a> &middot; <a href="${C.publicBaseUrl}/">Todas las aplicaciones de BLAN Services (en inglés)</a> &middot; ${langLink('en', english)}</nav>`, alt: hreflang(a, 'terms.html') });
  return sameShape(a, 'Terms', terms(app, copy), html, notice);
}

function privacyEs(app, copy = false) {
  const a = esApp(app);
  const P = a.privacy;
  const termsHref = copy ? 'terms-es.html' : 'terms.html', english = copy ? 'privacy.html' : '../privacy.html';
  const notice = noticeEs(english, `${a.name} Privacy Policy`);
  const s = [];
  s.push(`<h1>Política de privacidad de ${a.name}</h1>
<p class="muted">Vigente desde el ${dateEs(a.privacyDate ?? a.effectiveDate ?? C.effectiveDate)}. Publicada por ${C.name}. Copia pública: <a href="${esUrl(a.slug, 'privacy.html')}">${esUrl(a.slug, 'privacy.html')}</a></p>
${notice}
<div class="box"><b>En resumen:</b> ${P.summary}</div>`);
  s.push(`<h2>1. Información que recopilamos</h2>${P.collect}`);
  s.push(`<h2>2. Información guardada en su dispositivo</h2>${P.device}
<p>Esa información permanece en el almacenamiento de la Aplicación en su dispositivo. Nosotros no podemos verla, hacerle una copia de seguridad ni recuperarla. Eliminar la Aplicación (o borrar los datos del sitio web en su navegador) la elimina.</p>`);
  s.push(`<h2>3. Permisos del dispositivo</h2>${P.permissions?.length ? list(P.permissions) + '<p>Usted puede rechazar cualquier permiso, o desactivarlo más adelante, en la configuración de su dispositivo; el resto de la Aplicación sigue funcionando.</p>' : '<p>La Aplicación no pide acceso a su ubicación, sus contactos, su cámara, su micrófono ni sus fotos.</p>'}`);
  s.push(`<h2>4. Servicios que reciben información</h2>
${P.thirdParties?.length ? list(P.thirdParties) : ''}
<p>Apple, Google y nuestro proveedor de alojamiento web (GitHub Pages) entregan la Aplicación y, como cualquier servicio en línea, pueden registrar información técnica, como su dirección IP, conforme a sus propias políticas de privacidad. Nosotros no la recibimos.</p>
${P.ads || P.counting || '<p>La Aplicación <b>no contiene software de publicidad, de análisis, de rastreo ni de corredores de datos</b>, y no vendemos ni compartimos su información personal, ni la usamos para publicidad dirigida.</p>'}`);
  s.push(`<h2>5. Niños</h2>${P.children || `<p>${a.name} no está dirigida a niños menores de 13 años, y no recopilamos a sabiendas información personal de nadie, incluidos los niños. Si usted cree que un niño nos ha enviado información personal, comuníquese con nosotros y la eliminaremos.</p>`}`);
  s.push(`<h2>6. Sus opciones y derechos</h2>
<p>${P.rights ?? 'Como no conservamos información personal sobre usted, usted controla sus datos directamente en su dispositivo, como se describe arriba. Según el lugar donde viva (por ejemplo, California, otros estados de EE. UU., o la UE o el Reino Unido), usted puede tener derecho a conocer, consultar, corregir o eliminar información personal y a oponerse a su venta o a que se comparta; atendemos esas solicitudes y, como no tenemos ninguna, la respuesta normalmente será que no hay nada que entregar. Escríbanos por correo electrónico para hacer una solicitud.'} ${P.ads ? 'Usted puede dejar de recibir anuncios personalizados en cualquier momento, como se describe en la sección 4.' : P.counting ? 'Usted puede desactivar el conteo anónimo como se describe en la sección 1; la Aplicación también respeta Global Privacy Control.' : 'La Aplicación no responde a las señales de "Do Not Track" (no rastrear) porque no lo rastrea a usted.'}</p>`);
  s.push(`<h2>7. Seguridad</h2><p>La información en su dispositivo está protegida por la seguridad propia del dispositivo, como el bloqueo de pantalla y el cifrado. Las conexiones que hace la Aplicación están cifradas (HTTPS). Ningún método de almacenamiento o de transmisión es perfectamente seguro.</p>`);
  s.push(`<h2>8. Cambios</h2><p>Si esta política cambia, la nueva versión se publicará en la Aplicación y en la dirección pública indicada arriba con una nueva fecha de vigencia. Si un cambio nos permitiera recopilar información que hoy no recopilamos, actualizaremos esta política y primero le pediremos su consentimiento cuando la ley lo exija.</p>
<p><b>Idioma.</b> Esta política está escrita en inglés. Podemos ofrecer una traducción para su comodidad. Si una traducción y la versión en inglés difieren en algo, rige la versión en inglés.</p>`);
  s.push(`<h2>9. Contacto</h2>${contactEs}`);
  const html = esPage(`Política de privacidad de ${a.name} - ${C.name}`, s.join('\n'),
    { nav: `<nav><a href="${termsHref}">Términos de uso</a> &middot; <a href="${C.publicBaseUrl}/">Todas las aplicaciones de BLAN Services (en inglés)</a> &middot; ${langLink('en', english)}</nav>`, alt: hreflang(a, 'privacy.html') });
  return sameShape(a, 'Privacy Policy', privacy(app, copy), html, notice);
}

// The app's own page in Spanish (docs/<slug>/es/index.html): the same parts as appIndex above. The rest of the
// website is in English, and the page says so where it links there.
const headerEs = `<header class="top"><a class="brand" href="/">${LOGO}</a>
<nav class="menu" aria-label="Principal"><a class="nav" href="/#apps">Aplicaciones</a><a class="nav" href="/games/">Juegos</a><a class="nav" href="/custom-tools/">Herramientas a medida</a><a class="nav" href="/reviews/">Reseñas</a><a class="nav" href="/support/">Soporte</a></nav></header>`;
const siteFooterLinksEs = `<p class="muted sitelinks"><a href="/">Inicio</a> &middot; <a href="/#apps">Aplicaciones</a> &middot; <a href="/games/">Juegos</a> &middot; <a href="/custom-tools/">Herramientas a medida</a> &middot; <a href="/ideas/">Comparta una idea de aplicación</a> &middot; <a href="/reviews/">Deje una reseña</a> &middot; <a href="/support/">Soporte</a> &middot; <a href="/privacy/">Privacidad del sitio web</a> &middot; <a href="/client-privacy/">Privacidad de clientes</a> &middot; <a href="/delete-data/">Eliminar sus datos</a> &middot; ${mail('')}</p>
<p class="muted">Las demás páginas de este sitio web están en inglés.</p>
<p class="muted">${C.name} &middot; ${ES.cityState}</p>`;
const priceLabelEs = a => a.purchases?.label || (a.purchases?.planned ? 'Se descarga gratis. Está previsto un desbloqueo único, y todavía no se vende nada' : null) || ({ free: 'Gratis', 'free+iap': 'Gratis, con una compra opcional dentro de la aplicación', subscription: 'Gratis para probar, luego suscripción', paid: 'De pago', 'paid+iap': 'De pago, con compras dentro de la aplicación' })[a.purchases?.model || 'free'];
const SOON_ES = 'Próximamente';
function storeButtonsEs(a) {
  const st = a.stores || {};
  return `<div class="storerow">${storeBtn(st.appStore, 'App Store', 'Descárguela en el', SOON_ES)}${storeBtn(st.googlePlay, 'Google Play', 'Disponible en', SOON_ES)}${st.web ? `<a class="store ghost" href="${esc(st.web)}"><small>Pruébela en</small>su navegador</a>` : ''}</div>`;
}
function reviewButtonsEs(a) {
  const st = a.stores || {};
  return `<div class="storerow">${storeBtn(st.appStore && withParam(st.appStore, 'action=write-review'), 'Reseña en el App Store', '¿Le gusta?', SOON_ES)}${storeBtn(st.googlePlay, 'Reseña en Google Play', '¿Le gusta?', SOON_ES)}</div>`;
}
// The shared questions of faq(a) above, in Spanish. a is the app as esApp gives it.
function faqEs(a) {
  const q = [...(a.faq || [])];
  const ap = appleEs(a);
  if (paid(a) && !a.purchases.planned) q.push(['¿Cómo restauro una compra en un teléfono nuevo?', `Instale ${a.name} con la sesión iniciada en ${ap.misma} o la misma cuenta de Google con la que compró, y luego use <i>Restaurar compras</i> en la configuración o el menú de la aplicación. ${a.purchases.moves ?? 'Las compras no se trasladan entre Apple y Google.'}`]);
  if (subscription(a)) q.push(['¿Cómo cancelo mi suscripción?', `En iPhone o iPad: Configuración &rsaquo; su nombre &rsaquo; Suscripciones. En Android: Google Play &rsaquo; su foto de perfil &rsaquo; Pagos y suscripciones &rsaquo; Suscripciones. Eliminar la aplicación no cancela una suscripción. Usted conserva el acceso hasta el final del período que ya pagó.`]);
  if (paid(a) && !a.purchases.planned) q.push(['¿Cómo obtengo un reembolso?', `Apple y Google manejan todos los pagos, así que los reembolsos se piden a la tienda donde usted compró: a Apple en <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, a Google en Google Play, en Pagos y suscripciones (o en la <a href="https://support.google.com/googleplay/answer/2479637">Ayuda de Google Play</a>). Nosotros no podemos emitir reembolsos de las tiendas, pero con gusto le ayudamos si algo no funciona.`]);
  if (!a.account) q.push(['¿Necesito una cuenta?', `No. ${a.name} no tiene registro ni cuenta. Su información se guarda en su propio dispositivo.`]);
  q.push(['¿Cómo elimino mis datos?', `Elimine la aplicación de su dispositivo, lo cual borra todo lo que guardó. ${a.account ? `Si inició sesión, primero elimine su cuenta en la aplicación, en ${a.account.where}. ` : ''}Consulte <a href="/delete-data/">Eliminar sus datos</a> (página en inglés) para ver instrucciones paso a paso${usesRevenueCat(a) ? ' y cómo pedirnos que borremos el registro de compra' : ''}.`]);
  q.push(['Encontré un error o información incorrecta.', `Por favor ${mail('Problema con ' + a.name, 'escríbanos por correo electrónico')} con el nombre de la aplicación, su dispositivo y la versión de su sistema, la versión de la aplicación (aparece en la configuración o el menú de la aplicación) y lo que pasó. Una captura de pantalla ayuda.`]);
  return q;
}
function appIndexEs(app) {
  const a = esApp(app);
  const kids = a.audience === 'kids';
  const L = a.listing;
  const back = a.game ? `<a class="backlink" href="/games/#game-${a.slug}">&lsaquo; Volver a los juegos</a>` : '<a class="backlink" href="/#apps" data-back>&lsaquo; Volver a las aplicaciones</a>';
  const facts = `<aside class="facts"><dl><dt>${isLive(a) ? 'Funciona en' : 'Hecha para'}</dt><dd>${platforms(a)}</dd><dt>Precio</dt><dd>${priceLabelEs(a)}</dd>
<dt>La privacidad de un vistazo</dt><dd>${a.privacy.summary}</dd>${kids ? `<dt>Para padres y madres</dt><dd>${a.name} está hecha para niños. Todo lo que sale de la aplicación (enlaces, correo electrónico, compras) está detrás de un control para adultos. Por favor lea la <a href="privacy.html">Política de privacidad</a> y supervise cualquier actividad en el mundo real que la aplicación sugiera.</dd>` : ''}
<dt>Legal</dt><dd><a href="terms.html">Términos de uso</a> (incluyen avisos de seguridad y una exención de responsabilidad)<br><a href="privacy.html">Política de privacidad</a><br><a href="/delete-data/">Eliminar sus datos</a> (página en inglés)</dd></dl></aside>`;
  // ?lang=es: the web version opens in Spanish for someone who has not chosen a language there yet
  const web = a.web ? `<p class="actions"><a class="btn" href="/${a.slug}/${a.web.path}?lang=es">${a.web.button || 'Pruébela gratis en su navegador'}</a></p>\n<p class="muted">${a.web.note}</p>` : '';
  const body = `<p class="crumb">${back} &middot; ${langLink('en', '../')}</p>
<p class="box notice">Esta página es una traducción de cortesía. Si hay alguna diferencia con la <a href="../" lang="en" hreflang="en">versión en inglés</a>, prevalece la versión en inglés.</p>
<section class="apphead">${appIcon(a, 104, false)}<div><h1>${a.name}</h1>${L ? `<p class="sub">${esc(L.subtitle)}</p>` : ''}<p class="lead">${a.tagline}</p>
${a.appLanguageNote ? `<p class="muted applang">${a.appLanguageNote}</p>\n` : ''}${a.unlisted ? '' : web + storeButtonsEs(a)}</div></section>
<div class="${L ? 'cols' : ''}">${L ? `<article class="desc">${listingHtml(L.description)}</article>` : ''}${facts}</div>
${a.unlisted ? `<section class="band"><p>${a.unlisted}</p></section>` : `<section class="band getit" id="get"><h2>Obtenga ${a.name}</h2>
<p>${isLive(a) ? `Descargue ${a.name} desde la tienda de aplicaciones de su teléfono. Si se gana un lugar en su pantalla de inicio, una reseña breve ayuda a que otras personas la encuentren.` : `${a.name} está en camino al App Store y a Google Play. Los botones de descarga y de reseña se activarán aquí el día del lanzamiento.`}</p>
${storeButtonsEs(a)}${reviewButtonsEs(a)}</section>`}
<section class="band" id="support"><h2>Soporte</h2>
<p>Escriba a ${mail('Soporte de ' + a.name)}. Normalmente respondemos ${ES.supportResponse}.</p>
${faqHtml(faqEs(a))}</section>
<p class="crumb backfoot">${back}</p>${a.game ? '' : BACK_JS}`;
  return esPage(`${a.name} en español - ${C.shortName}`, headerEs + body + siteFooterLinksEs,
    { site: true, description: esc(L ? L.short : a.tagline), path: `${a.slug}/es/`, alt: hreflang(a, '') });
}

// Examples of custom work, shared by the home page (first six) and the custom-tools page (all, with an example each).
const TOOLS = [
  ['Quotes and estimates', 'Calculators that turn a few measurements into materials, labor and a priced quote, using your own rates and markup.', 'A lawn-care quote built from yard size and the services picked, ready to text to the customer before you leave the curb.'],
  ['Scheduling and reminders', 'Online booking, a shared crew calendar and appointment reminders, set up on a calendar or booking service you control, to cut down on phone tag and no-shows.', 'Customers pick an open time from a link and get a reminder before the visit, so the slot doesn\'t sit empty.'],
  ['Paperwork that fills itself in', 'Invoices, work orders, checklists and inspection sheets that pull from what you already entered instead of making you type it twice.', 'Marking a job done creates the invoice with the customer, address and line items already filled in.'],
  ['Job, parts and equipment tracking', 'Know what\'s on the truck, what\'s running low and which machine is due for service, without a whiteboard.', 'A parts list that warns you before you run out of something you use every week.'],
  ['Customer intake', 'One simple form that collects what you need up front and sends it to your own inbox or spreadsheet, instead of texts, voicemails and sticky notes.', 'A service request form that asks for photos and the address, so you can price small jobs without a site visit.'],
  ['Reports you\'ll actually read', 'Weekly totals for revenue, hours, mileage or profit per job, pulled together from the records you already keep.', 'A Monday-morning summary of last week\'s jobs and every invoice still unpaid.'],
  ['Spreadsheet rescue', 'Turn the fragile spreadsheet only one person understands into a simple app with guardrails that the whole team can use.', 'A pricing sheet becomes a form your crew can fill out on a phone without breaking a formula.'],
  ['Getting your tools to talk', 'Where your software allows it, move information between the programs you already use, so nobody copies it over by hand.', 'Finished jobs from your quoting tool land in the spreadsheet your bookkeeper already uses.'],
];

// The interactive BLAN logo at the top of the home page (Logan's design): four steel letter blocks with six finishes each.
// The HTML holds a flat steel version, so it shows without JavaScript or 3D support; /blan-logo.js builds the
// 3D blocks, buttons and effects after the page loads. Its styles (assets/blan-logo.css) are all scoped under .bxl.
const LOGO_JS = readFileSync(join(root, 'assets', 'blan-logo.js'), 'utf8');
// A short fingerprint of the script goes in its URL, so phones that cached an older copy fetch the new one.
const LOGO_JS_VER = createHash('sha256').update(LOGO_JS).digest('hex').slice(0, 10);
const LOGO_CSS = readFileSync(join(root, 'assets', 'blan-logo.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim();
function logoBlock() {
  const face = L => `<div class="face" data-f="front"><span class="ltr">${L}</span><span class="rv tl"></span><span class="rv tr"></span><span class="rv bl"></span><span class="rv br"></span><span class="spec">01 &middot; MACHINED STEEL</span></div>`;
  const finishes = [['front', 'Steel'], ['right', 'Stencil'], ['back', 'Cast Iron'], ['left', 'Diamond'], ['top', 'Hazard'], ['bottom', 'Engraved']];
  return `<style>${LOGO_CSS}</style>
<figure class="bxl" id="blanlogo" role="group" aria-label="${C.shortName} logo">
<div class="bxl-stage" data-bx="stage" aria-label="Interactive BLAN logo. Drag a letter block to spin it; it snaps to 90 degree detents. Drag the background to tilt the view.">
<div class="bxl-cross"></div><span class="bxl-corner tl"></span><span class="bxl-corner tr"></span><span class="bxl-corner bl"></span><span class="bxl-corner br"></span>
<div class="bxl-shadow" data-bx="shadow"></div><div class="bxl-sel" data-bx="sel"></div>
<div class="bxl-flat" aria-hidden="true">${['B', 'L', 'A', 'N'].map(face).join('')}</div>
<div class="bxl-rig"><div class="bxl-mark" data-bx="mark"></div></div>
<canvas class="bxl-fx" data-bx="fx"></canvas><div class="bxl-hits" data-bx="hits"></div>
<div class="bxl-hud tl"><div class="dwg">DWG NO. BLN-001 &middot; REV B</div><div class="tag">BLAN SERVICES, LLC &mdash; CANTON, NC</div></div>
<div class="bxl-hud bl bxl-live" aria-hidden="true"><div class="bxl-gizmo" data-bx="gizmo"><div class="axis x"></div><div class="axis y"></div><div class="axis z"></div><div class="gizmo-dot"></div></div><div class="gizmo-cap">AXIS</div></div>
<div class="bxl-hud br bxl-live"><div>ROT X <b data-bx="axX">+000&deg;</b></div><div>ROT Y <b data-bx="axY">+000&deg;</b></div></div>
</div>
<div class="bxl-controls"><div class="btn-row" data-bx="poseRow">${finishes.map(([f, n]) => `<button type="button" class="vbtn" data-pose="${f}">${n}</button>`).join('')}<button type="button" class="vbtn" data-bx="btnShuffle">Shuffle</button><button type="button" class="vbtn spin" data-bx="btnSpin">Spin it</button></div>
</div>
<figcaption class="bxl-cap">Engineer by Trade</figcaption></figure>
<script src="/blan-logo.js?v=${LOGO_JS_VER}" defer></script>`;
}

// The rolling slides under the home page's opening section: one per app, words from slides.mjs, phone screens from
// assets/slides/<slug>.webp. They can be swiped without JavaScript; /slides.js adds the rolling and the buttons.
const DECK_JS = readFileSync(join(root, 'assets', 'slides.js'), 'utf8');
const DECK_JS_VER = createHash('sha256').update(DECK_JS).digest('hex').slice(0, 10);
const DECK_CSS = readFileSync(join(root, 'assets', 'slides.css'), 'utf8').trim();
// The lineup of the home page slides, in the owner's order. An app or game that isn't named here goes after these.
const SLIDE_ORDER = ['quoteledger', 'cratepit', 'meathacker', 'hidetan', 'flocktally', 'trapsmith'];
const deckItems = () => {
  const spot = d => (SLIDE_ORDER.indexOf(d.slug) + 1) || SLIDE_ORDER.length + 1;
  return [...featured.map(a => ({ slug: a.slug, name: a.name, href: `/${a.slug}/`, go: `See ${a.name}` })),
    ...GAMES.map(g => ({ slug: g.slug, name: g.name, href: g.play, go: `Play ${g.name}`, clip: g.clip }))]
    .filter(d => SLIDES[d.slug]).sort((a, b) => spot(a) - spot(b));
};
// The Play / Pause button on a gameplay clip: big and centered while the clip is still a picture, small once it has run.
const CLIP_BTN_CSS = `.clipbtn{position:absolute;right:10px;top:10px;min-height:44px;padding:8px 14px;border:0;border-radius:10px;background:rgba(15,25,20,.82);color:#fff;font:inherit;font-size:14px;font-weight:600;line-height:1.2;cursor:pointer}.clipbtn[hidden]{display:none}.clipbtn.big{right:auto;left:50%;top:50%;transform:translate(-50%,-50%);padding:14px 22px;font-size:17px;border:2px solid #fff;border-radius:999px;white-space:nowrap}.clipbtn.big:before{content:"";display:inline-block;margin-right:10px;border-left:13px solid;border-top:8px solid transparent;border-bottom:8px solid transparent;vertical-align:-2px}`;
function deckBlock() {
  const slides = deckItems().map((d, i) => {
    const s = SLIDES[d.slug];
    const shot = `<img class="slide-shot" src="/slides/${d.slug}.webp" width="830" height="980" alt="${esc(s.alt)}"${i ? ' loading="lazy"' : ''}>`;
    return `<li class="slide" style="--sbg:${s.bg};--sac:${s.accent}"><div>
<p class="slide-app"><img class="appicon" src="/icons/${d.slug}.png" width="46" height="46" alt=""><span>${esc(d.name)}<span class="slide-tag">${esc(s.tag)}</span></span></p>
<h3>${esc(s.title)}</h3>
<ul class="slide-points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
<ul class="slide-stats">${s.stats.map(([n, l]) => `<li><b>${esc(n)}</b> ${esc(l)}</li>`).join('')}</ul>
<a class="slide-go" href="${d.href}">${esc(d.go)}</a></div>
${d.clip ? `<div class="slide-media">${shot}<video class="slide-clip" data-src="/clips/${d.slug}.mp4" muted loop playsinline preload="none" aria-label="${esc(`A short silent clip of ${d.name}. ${d.clip}`)}"></video><button type="button" class="clipbtn big" hidden>Play clip</button></div>` : shot}</li>`;
  }).join('\n');
  const btn = (act, label, d) => `<button type="button" data-deck="${act}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  return `<style>${DECK_CSS}${deckItems().some(d => d.clip) ? '\n' + CLIP_BTN_CSS : ''}</style>
<section class="deck" id="deck" aria-label="A look at each app">
<ul class="deck-track" tabindex="0" aria-label="App slides">${slides}</ul>
<div class="deck-bar" hidden>${btn('prev', 'Previous slide', 'M15 5l-7 7 7 7')}${btn('play', 'Pause the slides', 'M9 5v14M15 5v14')}${btn('next', 'Next slide', 'M9 5l7 7-7 7')}<span class="deck-count"></span></div>
</section>
<script src="/slides.js?v=${DECK_JS_VER}" defer></script>`;
}

function siteIndex() {
  const card = a => `<li class="appcard" id="app-${a.slug}"><a class="appcard-link" href="/${a.slug}/">${appIcon(a, 56)}<span class="appcard-text">
<span class="appcard-name">${esc(a.name)}</span><span class="appcard-sub">${esc(a.listing.subtitle)}</span><span class="appcard-short">${esc(a.listing.short)}</span>
<span class="appcard-meta">${isLive(a) ? '<span class="pill live">In the stores</span>' : '<span class="pill">Coming soon</span>'}${shortPrice(a) ? `<span>${shortPrice(a)}</span>` : ''}${a.audience === 'kids' ? '<span>Ages 5 to 8</span>' : ''}</span></span></a>
${a.web ? `<a class="appcard-try" href="/${a.slug}/${a.web.path}">Try it free in your browser &rsaquo;</a>` : ''}</li>`;
  const groups = GROUPS.map(g => `<section class="appgroup" data-g="${g.id}" aria-labelledby="g-${g.id}"><h3 id="g-${g.id}">${g.name}</h3>
<ul class="applist">${inGroup(g, listed).map(card).join('\n')}</ul></section>`).join('\n');
  const filter = `<div class="appfilter" role="group" aria-label="Show apps for" hidden><button type="button" data-f="all" aria-pressed="true">All</button>${GROUPS.map(g => `<button type="button" data-f="${g.id}" aria-pressed="false">${g.name}</button>`).join('')}<a href="/games/">Games &rsaquo;</a></div>`;
  const filterJs = `<script>(function(){var bar=document.querySelector('.appfilter');if(!bar)return;bar.hidden=false;
var gs=[].slice.call(document.querySelectorAll('.appgroup')),bs=[].slice.call(bar.querySelectorAll('button'));
function set(f,keep){if(!bs.some(function(b){return b.dataset.f===f}))f='all';
bs.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===f))});gs.forEach(function(g){g.hidden=f!=='all'&&g.dataset.g!==f});
try{sessionStorage.setItem('blanApps',f)}catch(e){}if(keep)return;var u=new URL(location.href);
if(f==='all')u.searchParams.delete('apps');else u.searchParams.set('apps',f);u.hash='apps';history.replaceState(history.state,'',u)}
bs.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.f)})});
document.querySelectorAll('.appcard-link').forEach(function(a){a.addEventListener('click',function(){var u=new URL(location.href);u.hash=a.parentNode.id;history.replaceState(history.state,'',u)})});
set(new URLSearchParams(location.search).get('apps')||'all',true);
window.addEventListener('pageshow',function(){set(new URLSearchParams(location.search).get('apps')||'all',true)})})();</script>`;
  const tools = TOOLS.slice(0, 6).map(([t, d]) => `<li class="card tool"><h3>${t}</h3><p>${d}</p></li>`).join('\n');
  const hasOffline = ['QuoteLedger', 'DopeSim', 'HideTan', 'TrapSmith', 'BasketCraft', 'AppaMap'].filter(n => apps.some(a => a.name === n));
  const body = `<section class="hero withlogo"><div>
<p class="eyebrow">Software from ${C.cityState}</p>
<h1>Software that handles the tedious part, so you can get back to the work.</h1>
<p class="lead">${C.shortName} builds focused apps for the job site, the woods and the kitchen table, and custom tools that fix the small, everyday problems that slow a business down.</p>
<p class="actions"><a class="btn" href="#apps">Explore the apps</a><a class="btn ghost" href="/custom-tools/">Custom tools for your business</a></p></div>
${logoBlock()}</section>

${deckBlock()}

<section class="band"><h2>What we do</h2>
<div class="two"><div class="panel"><h3>Apps that do one job well</h3>
<p>Each of our apps is built around a single job: pricing work, running a meat processing shop, troubleshooting ladder logic, dialing in a rifle, tanning a hide, running a trapline, getting a deer from the field to the freezer, tying knots, weaving a basket, exploring the Appalachian Trail, keeping up a house, logging eggs, canning safely, picking what's for supper and sparking a kid's curiosity. No sign-up, no clutter, and what you enter stays on your device.</p>
<p><a href="#apps">See the apps &rsaquo;</a></p></div>
<div class="panel"><h3>Custom tools for small businesses</h3>
<p>Most businesses have a task that eats an hour a day, or a step that's easy to get wrong. We build small, focused software that takes it off your plate, shaped around the way you already work.</p>
<p><a href="/custom-tools/">See what we can build &rsaquo;</a></p></div></div></section>

<section class="band" id="apps"><h2>The apps</h2>
<p class="intro">Each one is coming to iPhone, iPad and Android. Pick a group, or tap an app for what it does, its price and support.</p>
${filter}
<div class="appgroups">${groups}</div>${filterJs}
<p class="ideanote">Taking a break? Play today's <a href="/cratepit/">CratePit daily pit</a>: a new shape and a new goal every day, the same for everyone, one try, free in your browser. Or play <a href="/mashheads/play/">Mash Heads</a>, our family guessing game, against the computer while the app is on its way to the stores. <a href="/games/">See our games &rsaquo;</a></p>
<p class="ideanote">Have an idea for an app that doesn't exist yet? <a href="/ideas/">We'd like to hear it &rsaquo;</a></p>
${others.length ? `<p class="muted">Also from ${C.shortName}: ${and(others.map(a => `<a href="/${a.slug}/">${a.name}</a>`))}.</p>` : ''}</section>

<section class="band" id="custom"><h2>Custom tools for the problems that slow you down</h2>
<p class="intro">If something in your business is slow, repetitive or easy to get wrong, a small piece of software can often fix it. A few of the things we build:</p>
<ul class="cards tools">${tools}</ul>
<p class="actions"><a class="btn" href="/custom-tools/">How custom tools work</a>${mailBtn('Custom tool idea', 'Tell us what\'s bugging you', 'btn ghost')}</p></section>

<section class="band"><h2>Built the way we'd want it</h2>
<ul class="checks"><li><b>No sign-up needed.</b> None of our apps make you sign up or log in to use them.${withAccount.length ? ` ${and(withAccount.map(a => a.name))} has an optional sign-in, only for using one subscription on more than one device.` : ''}</li>
<li><b>Your data stays on your device.</b> What you enter is saved on your phone, tablet or computer, not on our servers.</li>
<li><b>Nothing sold or shared.</b> We don't sell or share your personal information. Each app's Privacy Policy lists exactly which outside services it uses, if any.</li>
${hasOffline.length ? `<li><b>Made for places with no signal.</b> ${and(hasOffline)} keep working offline.</li>` : ''}</ul></section>

<section class="band about"><h2>About ${C.shortName}</h2>
<p>${C.name} is a small software company in ${C.cityState}, in the mountains west of Asheville. We build tools we'd want to use ourselves, and a real person answers every email.</p>
<p>Questions, ideas or a problem you'd like solved: ${mail('')}.</p></section>`;
  return sitePage(`${C.name} | Apps and custom software tools`, body, `${C.name} builds apps (${featured.map(a => a.name).join(', ')}) and custom software tools for small businesses, from ${C.cityState}.`, '');
}

function customToolsPage() {
  const pains = [
    'Quotes get written at the kitchen table after everyone else has gone to bed.',
    'The same customer details get typed into three different places.',
    'The schedule lives on a whiteboard, or in one person\'s head.',
    'Nobody is quite sure which jobs actually made money.',
    'Customers forget appointments, and the slot goes to waste.',
    'There\'s a spreadsheet that breaks if anyone else touches it.',
  ];
  const tools = TOOLS.map(([t, d, ex]) => `<li class="card tool"><h3>${t}</h3><p>${d}</p><p class="ex"><span>For example:</span> ${ex}</p></li>`).join('\n');
  const ql = apps.find(a => a.slug === 'quoteledger');
  const body = `<section class="hero solo"><div>
<p class="eyebrow">Custom tools for small businesses</p>
<h1>Fix the part of your day you dread.</h1>
<p class="lead">If a task in your business is slow, repetitive or easy to get wrong, a small piece of software built around the way you work can often take it off your plate. That's what we build.</p>
<p class="actions">${mailBtn('Custom tool idea', 'Tell us about it')}<a class="btn ghost" href="#examples">See examples</a></p></div></section>

<section class="band"><h2>Sound familiar?</h2>
<ul class="pains">${pains.map(p => `<li>${p}</li>`).join('')}</ul>
<p class="intro">Each of those costs a few minutes here and there. Over a year, it adds up to days of your time, plus the mistakes that slip through when you're tired.</p></section>

<section class="band" id="examples"><h2>Things we can build</h2>
<ul class="cards tools">${tools}</ul></section>

${ql ? `<section class="band"><h2>What it looks like in practice</h2>
<div class="feature">${appIcon(ql, 80)}<div><p><b><a href="/quoteledger/">QuoteLedger</a></b> is a good example of this kind of fix. Pricing a deck, slab or fence by hand meant measuring, looking up materials and doing the math every single time. QuoteLedger does the math from a quick sketch and hands the customer a clean PDF quote on the spot.</p>
<p>A custom tool for your business can be just as focused: one annoying job, handled well.</p></div></div></section>` : ''}

<section class="band"><h2>How it works</h2>
<ol class="steps"><li><h3>Tell us what's bugging you</h3><p>A few sentences by email is plenty: what the task is, who does it and how often it comes up.</p></li>
<li><h3>We find the simplest fix</h3><p>Sometimes that's a new app. Sometimes it's a better spreadsheet, or a setting in software you already pay for. Either way, you get a plain-English plan and a quote before any work begins.</p></li>
<li><h3>Try it on real work</h3><p>You use it on actual jobs while we adjust it, so the finished tool fits the way you work, not the other way around.</p></li></ol></section>

<section class="band"><h2>What you can expect</h2>
<ul class="checks"><li><b>Plain English.</b> No jargon, and no tech skills needed on your end.</li>
<li><b>Small and focused.</b> Tools that do one job well, not a giant system you have to learn.</li>
<li><b>Works on what you have.</b> Your phone, tablet or computer.</li>
<li><b>Your information stays yours.</b> We keep your data on your own devices and accounts wherever we can. See <a href="/client-privacy/">how we protect what you share</a>.</li></ul>
<p class="intro">Good fits include contractors and trades, landscaping and lawn care, cleaning crews, small shops and offices, and anyone running a business from a truck or a kitchen table.</p></section>

<section class="band cta"><h2>Have a problem in mind?</h2>
<p>Email ${mail('Custom tool idea')} with a sentence or two about it. We usually reply ${C.supportResponse}, and we'll tell you honestly whether a custom tool makes sense.</p>
<p class="actions">${mailBtn('Custom tool idea', 'Email us about your idea')}</p></section>`;
  return sitePage(`Custom software tools for small businesses - ${C.shortName}`, body, `Custom software tools that fix the slow, repetitive parts of running a small business: quotes, scheduling, paperwork, tracking and reports. From ${C.name} in ${C.cityState}.`, 'custom-tools/');
}

// How information a business shares for custom work is handled. Describe only what BLAN actually does.
const CLIENT_PRIVACY_DATE = 'December 15, 2026';
function clientPrivacyPage() {
  const body = `<section class="hero solo"><div>
<p class="eyebrow">Client privacy</p>
<h1>How we protect what you share with us</h1>
<p class="lead">When you ask ${C.name} to build a custom tool, you may share details about your business, your customers and how you work. This page explains what we ask for, how we use it, where it's kept and when it's deleted.</p>
<p class="muted">Effective ${CLIENT_PRIVACY_DATE}.</p></div></section>

<section class="band"><h2>The short version</h2>
<ul class="checks"><li><b>We ask only for what the project needs.</b> Sample or made-up data is usually enough.</li>
<li><b>We use it only for your project.</b> Building, testing and supporting your tool, nothing else.</li>
<li><b>We never sell it.</b> It goes only to the few services we use to do the work, listed below.</li>
<li><b>We delete it when you're done.</b> Or sooner, whenever you ask.</li></ul></section>

<section class="band"><h2>What we ask for</h2>
<p>Usually your name and contact details, a description of the problem, and examples of how the work gets done today, like a blank form, a sample quote or a copy of a spreadsheet.</p>
<p>A tool can almost always be built from sample data. Where you can, remove or change customer names, addresses and phone numbers before you send a file.</p>
<p>Please never email us passwords, payment card or bank account numbers, Social Security numbers or medical records. If a project truly needs access to one of your accounts or to real customer records, we'll talk it through first and agree on the safest way, such as a separate login that you create for us and can turn off at any time.</p></section>

<section class="band"><h2>How we use it</h2>
<p>Only to plan, build, test and support your tool, and to keep the business records the law requires, such as invoices. We don't use it for marketing or in work for other clients, and we won't name you as a client or show your tool to anyone without your permission.</p></section>

<section class="band"><h2>Who else handles it</h2>
<p>We're a small company, and we use a few well-known services to do the work. Each has its own privacy and security practices.</p>
<ul><li><b>Google Workspace</b> for our business email and documents.</li>
<li><b>GitHub</b> for storing code. Code for your tool is kept in a private repository.</li>
<li><b>AI development tools</b>, including Claude by Anthropic, which help us plan and write software. We give these tools the problem and sample data, not your customers' personal details.</li></ul>
<p>If your tool needs another service, for example to send reminders or collect form responses, we'll name it and get your OK before setting it up, ideally in an account you own. We don't sell, rent or trade your information. We would disclose it only if the law required us to, such as under a valid court order.</p></section>

<section class="band"><h2>Where your data lives once the tool is running</h2>
<p>Wherever we can, we build tools that keep your data on your own devices or in accounts you own, like your own Google account, not on our servers. Your business information stays under your control, and your tool keeps working even if you stop working with us.</p></section>

<section class="band"><h2>How long we keep it</h2>
<p>When your project is finished, we delete the sample files and data you sent us, keeping only what we need to support your tool and the records the law requires. You can ask us to delete anything you've shared at any time by emailing ${mail('Delete my project data')}. We'll do it within 30 days and let you know when it's done.</p></section>

<section class="band"><h2>If something goes wrong</h2>
<p>If we learn that information you shared with us was seen by someone who shouldn't have it, we'll tell you promptly, explain what happened and what we're doing about it, and take any steps the law requires.</p></section>

<section class="band"><h2>Confidentiality</h2>
<p>We treat what you share for a project as confidential. If your business needs a signed confidentiality agreement (NDA) before you share details, just ask. If we sign a written agreement for your project, its terms take priority over this page wherever they differ.</p>
<p>App ideas sent through our <a href="/ideas/">Share an idea</a> page are different: as that page explains, they aren't treated as confidential.</p></section>

<section class="band"><h2>Changes and contact</h2>
<p>If this page changes, we'll update the date at the top. Questions about your information: ${mail('Client privacy')}.</p>
${contact}</section>`;
  return sitePage(`Client privacy - ${C.shortName}`, body, `How ${C.name} uses, protects and deletes information a business shares for custom software work.`, 'client-privacy/');
}

function ideasPage() {
  const template = 'The problem:\n\n\nWho runs into it:\n\n\nHow people handle it now:\n\n\nWhat a good app would let you do:\n\n';
  const ideaHref = `mailto:${C.email}?subject=${encodeURIComponent('App idea')}&body=${encodeURIComponent(template)}`;
  const body = `<section class="hero solo"><div>
<p class="eyebrow">Share an idea</p>
<h1>Have an idea for an app that doesn't exist yet?</h1>
<p class="lead">A lot of useful tools start with someone saying "there really ought to be an app for that." If you've caught yourself thinking it, we'd like to hear what you had in mind.</p>
<p class="actions"><a class="btn" href="${ideaHref}">Email us your idea</a></p>
<p class="muted">The button opens your email app with a short outline to fill in. You can also write to ${mail('App idea')}.</p></div></section>

<section class="band"><h2>What helps</h2>
<p class="intro">A few sentences is plenty. You don't need a plan, a sketch or any tech know-how.</p>
<ol class="steps"><li><h3>The problem</h3><p>What's slow, confusing or missing, and who runs into it.</p></li>
<li><h3>How it's handled now</h3><p>Pen and paper, a spreadsheet, or an app that almost does the job.</p></li>
<li><h3>What better looks like</h3><p>What a good app would let you do that you can't do today.</p></li></ol></section>

<section class="band"><h2>What happens next</h2>
<p>Every idea gets read. We can't build all of them, but when one fits what we do, we'll write back to talk it through.</p>
<p>Is it a problem in your own business? Take a look at <a href="/custom-tools/">custom tools</a>, which may be a quicker fit.</p>
<p class="muted">Before you send: ideas aren't treated as confidential, and sending one doesn't create an agreement or obligation for you or for us. Please leave out anything you want to keep private, such as an invention you plan to patent.</p></section>`;
  return sitePage(`Share an app idea - ${C.shortName}`, body, `Have an idea for an app that doesn't exist yet? Tell ${C.name} about it.`, 'ideas/');
}

// Games: played in the browser for now. Each one has its own card on /games/ and a mention on the home page.
const GAMES = [{
  slug: 'cratepit', name: 'CratePit', sub: 'A 3D falling-crates puzzle',
  blurb: 'Drop crates into the pit and fill a whole layer with no holes to make it vanish. There are no levels, just one question: how long can your run last? Not in a hurry? Pick no rush, and each crate waits until you drop it.',
  daily: 'A new pit every day, with its own shape and its own goal. One day it might be a donut with gold crates to clear, the next a long trench with a blueprint to fill. Everyone gets the same pit and the same crates, with one try a day. When you finish, see how many of that day\'s other players you beat.',
  how: 'On a phone, drag to move, tap to spin and swipe down to drop. With a mouse, drag a crate where you want it and let go to drop it, or click to spin. The shadow shows where each crate will land, and you can undo as often as you like: the first two are free, then each one costs a bit more of your score.',
  play: '/cratepit/', page: '/cratepit/', hosted: true,
  // Filmed from the real game: assets/clips/<slug>.mp4 (silent, loops) and <slug>.jpg (the still shown until it plays, or if it can't).
  clip: 'A crate drops into the last gap, the whole layer vanishes, and the crates above come down.',
  privacy: 'CratePit has no accounts, ads or cookies. Your best runs, daily pit and settings are saved on your device.',
  counting: 'CratePit counts visits and daily pit scores anonymously, so we can see how many people play. Once a day it sends the date you first played and today\'s date, and when you finish a daily pit it sends that score with the layers cleared and crates placed, and shows you how many of that day\'s other scores you beat. Nobody sees anyone else\'s score. No name, account or device ID goes with it. The totals are kept by Supabase, our database host, which, like any web host, may log technical information such as your IP address. To opt out, open the game once with ?nocount at the end of its address (a daily score is then only compared, not kept), or turn on Global Privacy Control in your browser.',
}, {
  slug: 'mashheads', name: 'Mash Heads', sub: 'Guess the mixed-up character', status: 'Free to play in your browser',
  blurb: 'Everyone gets a secret character that is a mash-up of two things, like a Raccoon Game Warden. Take turns asking yes or no questions, cross off the ones it can\'t be, and make your guess. First to win 3 rounds takes the match.',
  how: 'Here, you play a match against the computer. The app will let you play on two phones or pass one back and forth, with no signal needed.',
  sets: 'You get the free Backwoods set here. The app has ten sets of 36 characters. The other nine each get one free game, then one unlock opens all of them.',
  privacy: 'Mash Heads collects no personal information from children or anyone else. The game is saved only on your device. No ads, analytics, tracking, chat or accounts.',
  page: '/mashheads/', play: '/mashheads/play/',
}];
const HOSTED = GAMES.filter(g => g.hosted);
const gameIcon = (g, size) => `<img class="appicon" src="/icons/${g.slug}.png" width="${size}" height="${size}" alt="${esc(g.name)} icon">`;
// The clip plays by itself, silently, only while it is on screen, and picks up again when the visitor comes back to the
// page. It stays a still picture with a big Play button when the device asks for less motion or less data, or won't start
// a video (an iPhone in Low Power Mode); with no JavaScript the browser's own controls show.
const clip = g => `<div class="clip"><video src="/clips/${g.slug}.mp4" poster="/clips/${g.slug}.jpg" width="540" height="646" muted loop playsinline preload="none" controls aria-label="${esc(`A short silent clip of ${g.name}. ${g.clip}`)}"><img src="/clips/${g.slug}.jpg" width="540" height="646" alt="${esc(g.clip)}"></video><button type="button" class="clipbtn" hidden>Play clip</button></div>`;
const CLIP_JS = `<style>.clip{position:relative;max-width:340px;margin:0 auto 16px}.clip video{display:block;width:100%;height:auto;aspect-ratio:540/646;border-radius:14px;background:#17251d}${CLIP_BTN_CSS}
@media (max-width:760px){.clipside{display:contents}.clip{order:-1;width:100%;max-width:300px;margin-bottom:8px}}</style>
<script>(function(){document.querySelectorAll('.clip').forEach(function(c){
var v=c.querySelector('video'),b=c.querySelector('button'),n=navigator.connection,seen=false,ran=false,stuck=!('IntersectionObserver' in window),
hold=!!(n&&n.saveData)||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
if(!v.play)return;v.muted=true;v.controls=false;b.classList.add('big');
function label(){b.textContent=v.paused?'Play clip':'Pause clip';b.hidden=!ran&&!hold&&!stuck;}
function go(){var p=v.play();if(p&&p.catch)p.catch(function(e){if(e.name!=='AbortError')stuck=true;label();});}
function again(){if(seen&&!hold&&!document.hidden&&v.paused)go();}
v.addEventListener('play',label);v.addEventListener('pause',label);label();
v.addEventListener('playing',function(){ran=true;stuck=false;b.classList.remove('big');label();});
b.addEventListener('click',function(){if(v.paused){hold=false;go();}else{hold=true;v.pause();}});
if(stuck)return;
if(!hold){v.autoplay=true;v.preload='auto';}
new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;if(!seen)v.pause();else again();},{threshold:.35}).observe(v);
document.addEventListener('visibilitychange',again);window.addEventListener('pageshow',again);v.addEventListener('canplay',again);
});})();</script>`;
function gamesPage() {
  const cards = GAMES.map(g => `<li class="card appfeat" id="game-${g.slug}"><div class="afhead">${gameIcon(g, 72)}
<div><h3>${esc(g.name)}</h3><p class="sub">${esc(g.sub)}</p><p class="muted">${g.hosted ? 'Free to play in your browser' : esc(g.status)}</p></div>${g.hosted ? '' : `<span class="pill">${g.play ? 'App coming soon' : 'Coming soon'}</span>`}</div>
<div class="afbody"><div><p>${esc(g.blurb)}</p>${g.daily ? `<p><b>Daily pit:</b> ${esc(g.daily)}</p>` : ''}<p>${esc(g.how)}</p>${g.sets ? `<p><b>Sets:</b> ${esc(g.sets)}</p>` : ''}
${g.play ? `<p class="actions"><a class="btn" href="${g.play}">Play ${esc(g.name)}</a></p>` : ''}${g.page ? `<p class="muted">${g.hosted ? '' : `<a href="${g.page}">Details and support</a> &middot; `}<a href="${g.page}terms.html">Terms of Use</a> &middot; <a href="${g.page}privacy.html">Privacy Policy</a></p>` : ''}</div>
${g.clip ? `<div class="clipside">${clip(g)}` : ''}<ul class="hl"><li>${esc(g.privacy)}</li>${g.counting ? '<li>Visits and daily scores are counted anonymously. See the <a href="' + g.page + 'privacy.html">Privacy Policy</a>.</li>' : ''}${g.play && !g.hosted ? '<li>Plays on iPhone, iPad, Android and computer browsers.</li>' : ''}${g.hosted ? '<li>Works on iPhone, iPad, Android and computer browsers. On a phone, add it to your home screen to play it like an app.</li>' : ''}</ul>${g.clip ? '</div>' : ''}</div></li>`).join('\n');
  const body = `<h1>Games</h1>
<p class="lead">Something to play when the work is done.</p>
<ul class="appfeats">${cards}</ul>${CLIP_JS}
<p class="ideanote"><b>More to come.</b> We're working on more games. Have one you'd like to see, or found a bug? ${mail('Game idea', 'Email us')}.</p>`;
  return sitePage(`Games - ${C.shortName}`, body, `Games from ${C.name}: ${GAMES.map(g => g.name).join(', ')}.`, 'games/');
}

// "Leave a review": one place that sends people to each app's store listing. The App Store link opens the
// write-a-review sheet (action=write-review); Google Play has no direct review link, so it opens the listing,
// where "Rate this app" sits under the description. Apps without a store link yet show "Coming soon".
function reviewsPage() {
  const list = [...featured, ...others.filter(a => isLive(a))];
  const rows = list.map(a => `<div class="box"><h2 style="display:flex;align-items:center;gap:12px;margin-top:4px">${appIcon(a, 40)}<a href="/${a.slug}/">${esc(a.name)}</a></h2>
<p class="muted">${esc(a.tagline || '')}</p>${reviewButtons(a)}</div>`).join('\n');
  const body = `<h1>Leave a review</h1>
<p class="lead">Thank you for using our apps. A short review in the App Store or Google Play helps other people find them and tells us what to make better.</p>
<p class="muted">On iPhone or iPad the button opens the review form. On Android it opens the app's Google Play page: scroll down to <i>Rate this app</i>. Something wrong or missing? ${mail('App feedback', 'Email us')} and a real person will read it.</p>
${rows}`;
  return sitePage(`Leave a review - ${C.shortName}`, body, `Review ${C.shortName} apps on the App Store and Google Play.`, 'reviews/');
}

function supportPage() {
  const shared = [
    ['How do I contact you?', `Email ${mail('Support')}. Please include the app name, your device and its system version, and the app version. We usually reply ${C.supportResponse}.`],
    ['How do I restore a purchase?', 'Install the app signed in to the same Apple ID or Google account you bought with, then use <i>Restore purchases</i> in the app\'s settings or menu. Purchases do not move between Apple and Google.'],
    ['How do I cancel a subscription?', 'On iPhone or iPad: Settings &rsaquo; your name &rsaquo; Subscriptions. On Android: Google Play &rsaquo; your profile picture &rsaquo; Payments &amp; subscriptions &rsaquo; Subscriptions. Deleting an app does not cancel its subscription.'],
    ['How do I get a refund?', 'Apple and Google process every payment, so refunds are requested from the store: Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Google in Google Play under Payments &amp; subscriptions. We cannot issue store refunds ourselves.'],
    ['How do I delete my data?', 'Our apps keep your information on your device, so deleting the app deletes it.' + (withAccount.length ? ` ${and(withAccount.map(a => a.name))} has an optional sign-in: if you used it, delete that account too.` : '') + ' See <a href="/delete-data/">Delete your data</a>.'],
    ['I want to report a safety problem or something that is wrong in an app.', `Please ${mail('Safety or content report', 'email us')} right away with the app name and what you saw. We read every report.`],
  ];
  const body = `<h1>Support</h1>
<p class="lead">Need help with one of our apps? Email ${mail('Support')} and a real person will reply, usually ${C.supportResponse}.</p>
<h2>Common questions</h2>
${faqHtml(shared)}
<h2>Help for each app</h2>
<ul>${apps.filter(a => !a.unlisted).map(a => `<li><a href="${a.hosted ? homeOf(a) : `/${a.slug}/#support`}">${a.name}</a> &middot; <a href="/${a.slug}/terms.html">Terms</a> &middot; <a href="/${a.slug}/privacy.html">Privacy</a></li>`).join('')}</ul>
<h2>Contact</h2>${contact}`;
  return sitePage(`Support - ${C.shortName}`, body, `Get help with ${C.shortName} apps: contact, purchases, refunds, subscriptions and data deletion.`, 'support/');
}

function deleteDataPage() {
  const withPurchases = apps.filter(usesRevenueCat);
  const ads = apps.filter(a => a.privacy.ads);
  const body = `<h1>Delete your data</h1>
<p class="muted">For every app published by ${C.name} (developer name on the App Store and Google Play: ${C.shortName}): ${apps.filter(a => !a.unlisted && !a.hosted).map(a => a.name).join(', ')}.</p>
<div class="box"><b>You do not need an account to use our apps.</b> What you enter is saved only on your device, so deleting the app deletes it.${withAccount.length ? ` ${and(withAccount.map(a => a.name))} has an optional sign-in by email. If you used it, delete that account too: see <a href="#account">Delete your account</a> below.` : ' There is no username, password or profile to close.'}</div>
<h2>1. Delete the data on your device</h2>
<dl><dt>iPhone or iPad</dt><dd>Touch and hold the app icon, tap <i>Remove App</i>, then <i>Delete App</i>. Or go to Settings &rsaquo; General &rsaquo; iPhone Storage, choose the app and tap <i>Delete App</i>.</dd>
<dt>Android</dt><dd>Touch and hold the app icon, tap <i>App info</i>, then <i>Uninstall</i>. To erase the data but keep the app, choose <i>Storage</i> &rsaquo; <i>Clear storage</i> instead.</dd>
<dt>Website versions and ${HOSTED.map(g => g.name).join(', ')}</dt><dd>Clear the site's data in your browser settings (cookies and site data / website data).</dd>
<dt>Windows or Mac (QuoteLedger desktop)</dt><dd>Uninstall the app, then delete the QuoteLedger folder in your user application-data folder.</dd></dl>
<p>Backups and exports you made yourself (for example files you saved or shared, or your device's own iCloud or Google backup) are yours; delete them where you saved them.</p>
${withAccount.map(a => `<h2 id="account">Delete your ${a.name} account</h2>
<p>Only if you chose to sign in to ${a.name}. The account holds ${a.account.keeps}. It holds none of your jobs, customers or prices.</p>
<ul><li><b>In the app:</b> ${a.account.where}. It is deleted right away.</li>
<li><b>Without the app:</b> ${mail(`Delete my ${a.name} account`, 'email us')} from the email address you signed in with, with the subject "Delete my ${a.name} account". We will confirm and delete it within 30 days.</li></ul>
<p>Deleting the account removes all of that, and the purchase record kept under its ID. The sign-in service's ordinary logs and backups may hold traces for a short time after. It does <b>not</b> cancel a subscription (Apple or Google does that, in your store account settings) and does not touch what is saved on your devices.</p>
`).join('')}<h2>2. Ask us to delete anything held by our service providers</h2>
<p>${withPurchases.length ? `In ${and(withPurchases.map(a => a.name))}, a purchase-checking service working for us (RevenueCat) keeps a random ID with your purchase status and store receipt. ` : ''}If you have emailed us, we have that email.</p>
<p>To have these deleted, ${mail('Data deletion request', 'email us')} with the subject "Data deletion request", the app name, and (for purchases) the date of purchase or the ID shown in the app's settings, if it shows one. We will confirm and delete it within 30 days.</p>
<ul><li><b>What is deleted:</b> the purchase-checking record and your emails with us.</li>
<li><b>What may be kept:</b> records we must keep by law (for example tax or accounting records, for as long as the law requires). Apple and Google keep their own purchase records under their privacy policies; deleting our record does not cancel a subscription or remove a purchase from your Apple ID or Google account. After deletion, use <i>Restore purchases</i> to unlock a paid feature again.</li></ul>
${ads.length ? `<h2>3. Advertising data</h2><p>${and(ads.map(a => a.name))} shows ads from Google AdMob in the iPhone and Android apps. We do not receive that data. To limit it: on iPhone, turn off Settings &rsaquo; Privacy &amp; Security &rsaquo; Tracking for the app; on Android, delete or reset your advertising ID in Settings &rsaquo; Privacy &rsaquo; Ads. Google's controls are at <a href="https://myadcenter.google.com">myadcenter.google.com</a>.</p>` : ''}
<h2>Questions</h2>${contact}`;
  return sitePage(`Delete your data - ${C.shortName}`, body, `How to delete your data, and a QuoteLedger account if you made one, from ${C.shortName} apps.`, 'delete-data/');
}

function sitePrivacyPage() {
  const body = `<h1>Privacy</h1>
<p class="muted">Effective December 30, 2026.</p>
<h2>Our apps</h2>
<p>Each app has its own Privacy Policy that says exactly what it does with information:</p>
<ul>${apps.filter(a => !a.unlisted).map(a => `<li><a href="/${a.slug}/privacy.html">${a.name} Privacy Policy</a></li>`).join('')}</ul>
<h2>Our games</h2>
<p>${HOSTED.map(g => esc([g.privacy, g.counting].filter(Boolean).join(' '))).join(' ')} ${and(HOSTED.map(g => g.name))} ${HOSTED.length > 1 ? 'are' : 'is'} hosted by GitHub Pages, like this website (see below).</p>
<h2>QuoteLedger in your browser</h2>
<p>The free web version of QuoteLedger keeps the quotes, customer details and business details you type only in your own browser, on your device. They are not sent to us, and we cannot see or recover them. It also remembers there how many quotes you made this month. Clearing your browsing data deletes your quotes. Like every page here, it is counted anonymously (see <i>This website</i> below), and it also counts that a quote was started, never what is in it. The <a href="/quoteledger/privacy.html">QuoteLedger Privacy Policy</a> applies to it too.</p>
<h2>Mash Heads in your browser</h2>
<p>The free web version of Mash Heads keeps the game in progress and its score only in your own browser, on your device. Nothing is sent to us. Clearing your browsing data deletes it. The <a href="/mashheads/privacy.html">Mash Heads Privacy Policy</a> applies to it too.</p>
<h2>RungOut in your browser</h2>
<p>The free web version of RungOut keeps your scores, settings and the ladder you are working on only in your own browser, on your device. Nothing is sent to us. A code or file from a friend is read on your device. Clearing your browsing data deletes all of it. The <a href="/rungout/privacy.html">RungOut Privacy Policy</a> applies to it too.</p>
<h2>This website</h2>
<p>We count visits to this website anonymously, so we can see which pages people read. Once a day for each page you open, your browser sends us the date and which page it is. Nothing else goes with it: no name, account, cookie, device ID or anything you type. In the free web version of QuoteLedger it also sends a note when a quote is started, never what is in the quote. The free Mash Heads and RungOut games are not counted. The totals are kept by Supabase, our database host, which, like any web host, may log technical information such as your IP address. To opt out, open any page once with ?nocount at the end of its address (for example ${C.domain}/?nocount), or turn on Global Privacy Control in your browser.</p>
<p>Apart from that counting and the games and web versions described above, this website has no accounts, forms, cookies, ads or tracking. It is hosted by GitHub Pages, which, like any web host, may log technical information such as your IP address to deliver and secure the site; see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. We do not receive those logs.</p>
<p>If you email us, we receive your email address and whatever you write, and use it only to answer you, to keep records the law requires, and to fix problems you report. We do not sell or share it, or add you to a mailing list. Our email is hosted by Google Workspace. To have your emails deleted, see <a href="/delete-data/">Delete your data</a>.</p>
<h2>Custom work</h2>
<p>If your business shares information with us for a custom software project, see <a href="/client-privacy/">Client privacy</a> for how we use, protect and delete it.</p>
<h2>Your rights</h2>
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
// The same tile as picture files: phones do not use an SVG icon for tabs, bookmarks or the home screen (assets/favicon).
for (const f of ['favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) copyFileSync(join(root, 'assets', 'favicon', f), join(out, f));
write(join(out, 'blan-logo.js'), LOGO_JS);
write(join(out, 'slides.js'), DECK_JS);
mkdirSync(join(out, 'slides'), { recursive: true });
for (const d of deckItems()) copyFileSync(join(root, 'assets', 'slides', `${d.slug}.webp`), join(out, 'slides', `${d.slug}.webp`));
write(join(out, 'support', 'index.html'), supportPage());
write(join(out, 'reviews', 'index.html'), reviewsPage());
write(join(out, 'games', 'index.html'), gamesPage());
// Each game is a finished copy from its own repository in assets/games/<slug>, published as docs/<slug>/.
for (const g of HOSTED) cpSync(join(root, 'assets', 'games', g.slug), join(out, g.slug), { recursive: true });
for (const g of GAMES.filter(g => g.clip)) { mkdirSync(join(out, 'clips'), { recursive: true }); for (const x of ['mp4', 'jpg']) copyFileSync(join(root, 'assets', 'clips', `${g.slug}.${x}`), join(out, 'clips', `${g.slug}.${x}`)); }
for (const g of GAMES) { mkdirSync(join(out, 'icons'), { recursive: true }); copyFileSync(join(root, 'assets', 'icons', `${g.slug}.png`), join(out, 'icons', `${g.slug}.png`)); }
// The free web version of QuoteLedger (see README).
cpSync(join(root, 'assets', 'web', 'quoteledger-try'), join(out, 'quoteledger', 'try'), { recursive: true });
// Mash Heads against the computer, free set only (see README).
cpSync(join(root, 'assets', 'web', 'mashheads-play'), join(out, 'mashheads', 'play'), { recursive: true });
// RungOut, the free part only (see README).
cpSync(join(root, 'assets', 'web', 'rungout-play'), join(out, 'rungout', 'play'), { recursive: true });
write(join(out, 'custom-tools', 'index.html'), customToolsPage());
write(join(out, 'ideas', 'index.html'), ideasPage());
write(join(out, 'client-privacy', 'index.html'), clientPrivacyPage());
write(join(out, 'delete-data', 'index.html'), deleteDataPage());
write(join(out, 'privacy', 'index.html'), sitePrivacyPage());
write(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${C.publicBaseUrl}/sitemap.xml\n`);
// app-ads.txt must sit at the root of the developer website listed in the stores, for Google AdMob.
write(join(out, 'app-ads.txt'), C.admobPublisherId
  ? `google.com, ${C.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`
  : `# ${C.name} - authorized ad sellers for our apps (IAB app-ads.txt).\n# Add the AdMob publisher ID (pub-...) to company.json as admobPublisherId and rebuild.\n`);
const sitemapPaths = ['', 'games/', ...HOSTED.map(g => `${g.slug}/`), ...previews.map(a => `${a.slug}/`), 'custom-tools/', 'reviews/', 'client-privacy/', 'ideas/', 'support/', 'privacy/', 'delete-data/', ...apps.filter(a => !a.unlisted).flatMap(a => [...(a.hosted ? [] : [`${a.slug}/`]), ...(a.web ? [`${a.slug}/${a.web.path}`] : []), `${a.slug}/terms.html`, `${a.slug}/privacy.html`, ...(a.es ? [...(a.hosted ? [] : [`${a.slug}/es/`]), `${a.slug}/es/terms.html`, `${a.slug}/es/privacy.html`] : [])])];
write(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map(p => `<url><loc>${C.publicBaseUrl}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
for (const a of previews) {
  if (hasIcon(a)) { mkdirSync(join(out, 'icons'), { recursive: true }); copyFileSync(join(root, 'assets', 'icons', `${a.slug}.png`), join(out, 'icons', `${a.slug}.png`)); }
  write(join(out, a.slug, 'index.html'), appleName(a, appIndex(a)));
}
for (const a of apps) {
  if (hasIcon(a)) { mkdirSync(join(out, 'icons'), { recursive: true }); copyFileSync(join(root, 'assets', 'icons', `${a.slug}.png`), join(out, 'icons', `${a.slug}.png`)); }
  if (!a.hosted) write(join(out, a.slug, 'index.html'), appleName(a, appIndex(a)));   // hosted: that address is the game itself
  write(join(out, a.slug, 'terms.html'), terms(a));
  write(join(out, a.slug, 'privacy.html'), privacy(a));
  if (a.es) {   // the Spanish pages (see "Spanish" above)
    if (!a.hosted) write(join(out, a.slug, 'es', 'index.html'), appIndexEs(a));
    write(join(out, a.slug, 'es', 'terms.html'), termsEs(a));
    write(join(out, a.slug, 'es', 'privacy.html'), privacyEs(a));
  }
  // Files an app downloads from the website (QuoteLedger's catalog price list): assets/files/<slug>/<name> is
  // published as docs/<slug>/<name>, byte for byte. --check fails if the published copy differs from the source.
  const files = join(root, 'assets', 'files', a.slug);
  if (existsSync(files)) for (const f of readdirSync(files).sort()) {
    if (['index.html', 'terms.html', 'privacy.html', 'es'].includes(f)) throw new Error(`assets/files/${a.slug}/${f} would replace a generated page`);
    if (f.endsWith('.json')) JSON.parse(readFileSync(join(files, f), 'utf8'));   // a damaged file must not be published
    copyFileSync(join(files, f), join(out, a.slug, f));
  }
}
// Apps that changed name: the old addresses (in emails, old test builds, search results) lead to the new pages.
const RENAMED = { dopebook: 'dopesim', flockbook: 'flocktally', 'at-map': 'appamap', wonderhouse: 'wondercabin' };
for (const [old, now] of Object.entries(RENAMED)) {
  const name = apps.find(a => a.slug === now).name;
  for (const [file, page] of [['index.html', ''], ['terms.html', 'terms.html'], ['privacy.html', 'privacy.html']]) {
    const to = `${C.publicBaseUrl}/${now}/${page}`;
    write(join(out, old, file), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Now ${esc(name)}</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"></head>
<body><p>This app is now called ${esc(name)}. <a href="${to}">Go to its page</a>.</p></body></html>
`);
  }
}
// The picture shown when any page of the site is shared as a link (Facebook, texts, X and the like): the BLAN logo,
// 1200x630, whole and centered, so a square preview crops to the full logo. Every .html page gets the same tags,
// the copied games and web versions included; any share picture a page had of its own is replaced.
mkdirSync(join(out, 'share'), { recursive: true });
copyFileSync(join(root, 'assets', 'share', 'blan-share.png'), join(out, 'share', 'blan-share.png'));
const SHARE_IMG = `${C.publicBaseUrl}/share/blan-share.png`, SHARE_ALT = `${C.name} logo`;
const SHARE_TAGS = `<meta property="og:image" content="${SHARE_IMG}"><meta property="og:image:type" content="image/png">` +
  `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(SHARE_ALT)}">` +
  `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SHARE_IMG}"><meta name="twitter:image:alt" content="${esc(SHARE_ALT)}">`;
for (const e of readdirSync(out, { withFileTypes: true, recursive: true })) {
  if (!e.isFile() || !e.name.endsWith('.html')) continue;
  const p = join(e.parentPath ?? e.path, e.name);
  const html = readFileSync(p, 'utf8')
    .replace(/[ \t]*<meta\s[^>]*(?:property|name)=["'](?:og:image(?::[a-z_]+)?|twitter:image(?::[a-z_]+)?|twitter:card)["'][^>]*>[ \t]*\r?\n?/gi, '');
  if (!html.includes('</head>')) throw new Error(`${p} has no </head> for the share picture`);
  writeFileSync(p, html.replace('</head>', SHARE_TAGS + '</head>'));
}

// Anonymous page counting (stats/README.md): every page loads /count.js with its own path,
// except redirect pages, CratePit (it counts for itself) and the free Mash Heads and RungOut
// games, whose privacy policies promise that nothing is sent.
copyFileSync(join(root, 'assets', 'count', 'count.js'), join(out, 'count.js'));
const NOT_COUNTED = ['cratepit/', 'mashheads/play/', 'rungout/play/'];
for (const e of readdirSync(out, { withFileTypes: true, recursive: true })) {
  if (!e.isFile() || !e.name.endsWith('.html')) continue;
  const p = join(e.parentPath ?? e.path, e.name);
  const rel = relative(out, p).split(sep).join('/');
  if (NOT_COUNTED.some(x => rel.startsWith(x))) continue;
  const html = readFileSync(p, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const path = rel === '404.html' ? '/404' : '/' + rel.replace(/(^|\/)index\.html$/, '$1');
  if (!/^\/[a-z0-9/._-]{0,100}$/.test(path)) throw new Error(`${rel}: page name ${path} would not be counted`);
  writeFileSync(p, html.replace('</head>', `<script src="/count.js" data-page="${path}" defer></script></head>`));
}
console.log(`docs/:${apps.length} apps (${apps.map(a => a.slug).join(', ')})`);

const ci = process.argv.indexOf('--copy');
if (ci > 0) {
  const [slug, dir] = process.argv.slice(ci + 1, ci + 3);
  const a = apps.find(x => x.slug === slug);
  if (!a || !dir) throw new Error('usage: node build.mjs --copy <slug> <dir>');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'terms.html'), terms(a, true));
  writeFileSync(join(dir, 'privacy.html'), privacy(a, true));
  if (a.es) {
    writeFileSync(join(dir, 'terms-es.html'), termsEs(a, true));
    writeFileSync(join(dir, 'privacy-es.html'), privacyEs(a, true));
  }
  // An app with Spanish pages gets the viewer that knows about the -es files; every other app gets the plain one,
  // which never looks for a file that is not there.
  writeFileSync(join(dir, 'legal-viewer.js'), readFileSync(join(root, 'embed', a.es ? 'legal-viewer-es.js' : 'legal-viewer.js'), 'utf8'));
  console.log(`copied ${slug} terms.html + privacy.html${a.es ? ' + terms-es.html + privacy-es.html' : ''} + legal-viewer.js -> ${dir}`);
}

if (process.argv.includes('--check')) {
  const after = snapshot(out);
  const changed = Object.keys({ ...before, ...after }).filter(k => before[k] !== after[k]);
  if (changed.length) { console.error('docs/ is out of date; run node build.mjs and commit:\n' + changed.join('\n')); process.exit(1); }
}

function snapshot(dir) {
  const r = {};
  for (const e of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (e.isFile()) { const p = join(e.parentPath ?? e.path, e.name); r[p] = readFileSync(p).toString('base64'); }
  }
  return r;
}
