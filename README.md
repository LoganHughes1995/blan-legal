# BLAN Services, LLC - website and legal pages

This public repository is the company website, **https://blanservicesllc.com**, published with GitHub Pages from
the `docs/` folder. It holds the home page, a page for each app (description, support and FAQ), the support page, the
data-deletion page, website privacy, and each app's **Terms of Use** (with safety notices and liability waiver) and
**Privacy Policy**.

## What to paste into the stores

| App | Support URL and Marketing URL | Privacy Policy URL | Terms of Use (EULA) |
|---|---|---|---|
| AppaMap | https://blanservicesllc.com/appamap/ | https://blanservicesllc.com/appamap/privacy.html | https://blanservicesllc.com/appamap/terms.html |
| ATUnhinged (stopped, unlisted) | https://blanservicesllc.com/atunhinged/ | https://blanservicesllc.com/atunhinged/privacy.html | https://blanservicesllc.com/atunhinged/terms.html |
| DopeSim | https://blanservicesllc.com/dopesim/ | https://blanservicesllc.com/dopesim/privacy.html | https://blanservicesllc.com/dopesim/terms.html |
| HideTan | https://blanservicesllc.com/hidetan/ | https://blanservicesllc.com/hidetan/privacy.html | https://blanservicesllc.com/hidetan/terms.html |
| SnagMap (fishing maps inside AppaMap, unlisted) | https://blanservicesllc.com/snagmap/ | https://blanservicesllc.com/snagmap/privacy.html | https://blanservicesllc.com/snagmap/terms.html |
| QuoteLedger | https://blanservicesllc.com/quoteledger/ | https://blanservicesllc.com/quoteledger/privacy.html | https://blanservicesllc.com/quoteledger/terms.html |
| Wonder Cabin: Kids Science | https://blanservicesllc.com/wondercabin/ | https://blanservicesllc.com/wondercabin/privacy.html | https://blanservicesllc.com/wondercabin/terms.html |
| FreezerBook | https://blanservicesllc.com/freezerbook/ | https://blanservicesllc.com/freezerbook/privacy.html | https://blanservicesllc.com/freezerbook/terms.html |
| FlockTally | https://blanservicesllc.com/flocktally/ | https://blanservicesllc.com/flocktally/privacy.html | https://blanservicesllc.com/flocktally/terms.html |
| MeatHacker | https://blanservicesllc.com/meathacker/ | https://blanservicesllc.com/meathacker/privacy.html | https://blanservicesllc.com/meathacker/terms.html |
| Canner | https://blanservicesllc.com/canner/ | https://blanservicesllc.com/canner/privacy.html | https://blanservicesllc.com/canner/terms.html |

Same for every app:

- **Company website** (Apple developer account, Google Play developer website, AdMob): https://blanservicesllc.com
- **Support email:** blanservicesllc@blanservicesllc.com
- **Google Play "Delete account URL" / Data safety deletion link:** https://blanservicesllc.com/delete-data/ (QuoteLedger has an optional sign-in, and the page says how to delete that account; our other apps have no accounts;
  the page explains how to delete on-device data and how to ask us to delete anything a service provider holds)
- **App Store terms:** in App Store Connect, App Information, either keep Apple's standard EULA and put the Terms
  link at the end of the app description, or paste the terms as a custom EULA. Subscription apps (QuoteLedger) must
  show working Terms of Use and Privacy Policy links in the description and in the purchase screen.
- **AdMob:** once you have your AdMob publisher ID (`pub-` and 16 digits), put it in `company.json` as
  `admobPublisherId` and rebuild; that fills in https://blanservicesllc.com/app-ads.txt, which AdMob checks.

## Connecting the domain (one time)

The domain is registered with Squarespace Domains and email runs on Google Workspace. Do these in order, so the
live site never points at a domain that does not work yet:

1. **Squarespace Domains** (domains.squarespace.com) &rsaquo; blanservicesllc.com &rsaquo; DNS. Delete the
   *Squarespace Defaults* records (or any other A/CNAME records for `@` and `www`). **Keep every Google Workspace
   record (MX, TXT for `google-site-verification` and SPF) or email stops working.** Then add:

   | Host | Type | Data |
   |---|---|---|
   | @ | A | 185.199.108.153 |
   | @ | A | 185.199.109.153 |
   | @ | A | 185.199.110.153 |
   | @ | A | 185.199.111.153 |
   | @ | AAAA | 2606:50c0:8000::153 |
   | @ | AAAA | 2606:50c0:8001::153 |
   | @ | AAAA | 2606:50c0:8002::153 |
   | @ | AAAA | 2606:50c0:8003::153 |
   | www | CNAME | loganhughes1995.github.io |

2. **GitHub, verify the domain** (stops anyone else claiming it): your profile picture &rsaquo; Settings &rsaquo;
   Pages &rsaquo; Add a domain &rsaquo; `blanservicesllc.com`, then add the TXT record it shows in Squarespace DNS and
   click Verify.
3. **Merge this branch into `main`.** The `docs/CNAME` file tells GitHub Pages to serve the site at the domain.
4. **This repository &rsaquo; Settings &rsaquo; Pages:** check that *Source* is `main` / `docs` and *Custom domain*
   shows `blanservicesllc.com` with a green check (DNS can take up to a day). Then tick **Enforce HTTPS**.
5. Open https://blanservicesllc.com and https://www.blanservicesllc.com. The old
   `loganhughes1995.github.io/blan-legal/...` links redirect to the new domain automatically, so app builds that
   still carry the old address keep working.

## How it works

- `company.json` - company name, domain, email, city/state, governing law, effective date, AdMob publisher ID.
  Change once, every page updates.
- `apps/<slug>.mjs` - what is specific to one app: what it is, safety notes, risks, purchases, data it uses.
  `listing` holds the store page text (subtitle, short description, full description) shown on the app's web page;
  apps with a listing are featured on the home page. `stores: { appStore, googlePlay, web }` turns the "Coming soon"
  buttons into download and review buttons: paste the store links there once each app is live, then rebuild.
- `assets/icons/<slug>.png` - the app's icon (192 x 192), copied to the site by the build.
- `assets/files/<slug>/<name>` - a file an app downloads from the website, published unchanged as
  `https://blanservicesllc.com/<slug>/<name>`. Today that is one file: QuoteLedger's catalog price list (below).
- `purchases.label` (optional) replaces the standard "Price" line on the app's web page, and `faq` (optional, a list
  of `[question, answer]`) adds the app's own questions above the shared ones in its Support section.
- The home page, `/custom-tools/` (custom software for small businesses) and `/ideas/` (share an app idea by email)
  are written in `build.mjs` under "website".
- `build.mjs` - the shared templates. `node build.mjs` writes `docs/` (the public site).
- `node build.mjs --copy <slug> <app-folder>` writes that app's `terms.html`, `privacy.html` and `legal-viewer.js`
  into an app, so the app ships an offline copy with the same text as the public one (the public pages also carry
  the share-picture tags below). An app with Spanish pages also gets `terms-es.html` and `privacy-es.html`, and a
  viewer that opens them when the app is in Spanish (see "Spanish (Español)" below).
- Share picture: `assets/share/blan-share.png` (the BLAN logo, 1200x630) is what Facebook, texts and the like show
  when any page of the site is shared. The build adds its tags to every `.html` page in `docs/`, copied games and web
  versions included, replacing any share picture a page had of its own.
- Visit counter: anonymous counts per page per day, plus QuoteLedger try-it opens and quotes started.
  See `stats/README.md` (setup SQL, what is and is not counted, where to read the numbers).

Never edit `docs/` by hand: the check workflow fails if it does not match `build.mjs`.

## Adding a new app

1. Copy the closest file in `apps/` to `apps/<new-slug>.mjs` and rewrite its app-specific text.
2. `node build.mjs`, then `node build.mjs --copy <new-slug> ../<NewApp>/` (or the app's legal folder).
3. Commit both repos. In the app, link Settings/Menu -> Terms of Use and Privacy Policy, and require
   "I agree" on first launch (see the `blan-app-release` skill).

## Publishing QuoteLedger's catalog price list

The QuoteLedger apps look for a newer standard price list about once a day at
**https://blanservicesllc.com/quoteledger/prices.json** (`BILLING.prices` in QuoteLedger `js/billing.js`). The build
publishes `assets/files/quoteledger/prices.json` at that address. Each app release also carries the same file, so a
list with the same version as the one inside the app changes nothing on anyone's phone; only a newer version does.

To publish next month's list:

1. In the QuoteLedger repository, update the prices in `data/materials_catalog_STANDARD_data.csv`, then run
   `node tools/make_prices.mjs` and `npm run manifest` (the steps are at the top of `tools/make_prices.mjs`). That
   writes `data/prices.json` with the new version, for example `2027-01`.
2. Copy it here: `cp ../QuoteLedger/data/prices.json assets/files/quoteledger/prices.json`
3. `node build.mjs` (copies it to `docs/quoteledger/prices.json`), then `node build.mjs --check`.
4. Commit both files and merge to `main`. GitHub Pages serves the new list within a few minutes, and phones pick it
   up at their next daily check. People who chose "Ask me first" are asked; people who chose "Off" are not contacted.

Rules: never edit `docs/quoteledger/prices.json` by hand (the check fails if it differs from the file in
`assets/files/`), never publish a list with a lower version than the last one, and never rename or move the file:
apps already on phones only know this address. The file must stay a plain public file with no cookies or redirects
to another site. The store and desktop apps read it from a different origin, so the host must send
`Access-Control-Allow-Origin: *` with it; GitHub Pages does that for static files. After the first deploy, confirm
with `curl -sI https://blanservicesllc.com/quoteledger/prices.json` (expect `200`, `content-type: application/json`
and `access-control-allow-origin: *`). The price list holds item IDs and ballpark prices only: nothing private.

## Games

The game at https://blanservicesllc.com/cratepit/ is a copy of the CratePit repository. Change the game there, then copy
`index.html`, `manifest.webmanifest` and `icons/` into `assets/games/cratepit/` and run `node build.mjs`. If what a game
saves, counts or shows (such as ads) changes, update its entry in `GAMES` in `build.mjs` and its Terms and Privacy in
`apps/cratepit.mjs`. `hosted: true` there means `/cratepit/` is the game, so no app page is made for it.

## QuoteLedger in the browser

https://blanservicesllc.com/quoteledger/try/ is a small free version of QuoteLedger: decks, concrete, fencing and roofing,
with its own short price list and 3 new quotes a month (counted in the browser). `web` in `apps/quoteledger.mjs`
puts its link on the QuoteLedger page and the home page and its address in the sitemap; remove that entry to unlink it. Its own
script sends nothing anywhere: quotes stay in the visitor's browser. Like every page here it is counted anonymously (`stats/README.md`). Do not edit `assets/web/quoteledger-try/` by hand: in the QuoteLedger repository run
`npm run build:web -- <this repository>/assets/web/quoteledger-try`, then `node build.mjs` here. Its prices are the ones
in QuoteLedger's catalog on the day it was built.

## Mash Heads in the browser

https://blanservicesllc.com/mashheads/play/ is a match against the computer with the free Backwoods set. Nothing from the paid sets
is in its files, and it sells nothing. The game in progress is saved only in the visitor's browser. `web` in `apps/mashheads.mjs`
puts its button on the Mash Heads page and its address in the sitemap; `play` in its `GAMES` entry in `build.mjs` puts the button
on the Games page. Do not edit `assets/web/mashheads-play/` by hand: in the MashHeads repository run
`node scripts/play-page.mjs <empty folder>`, copy the files here, then run `node build.mjs`.

## RungOut in the browser

https://blanservicesllc.com/rungout/play/ is the free part of RungOut: 2 logic and 2 wiring work orders, 1 mystery fault, the
lessons, the element library and opening a buddy's hand-made fault. The other work orders, faults and answers are not in its files,
and it sells nothing. Scores stay in the visitor's browser. `web` in `apps/rungout.mjs` puts its button on the RungOut page and its
address in the sitemap. Do not edit `assets/web/rungout-play/` by hand: in the RungOut repository run
`node scripts/play-page.mjs <empty folder>` (it stops if anything from the paid part is left in), copy the files here, then run
`node build.mjs`. If what is free changes in the app, change it there and here together.

## The rolling slides on the home page

The words, colors and picture descriptions are in `slides.mjs`, one entry per app; the phone screens are
`assets/slides/<slug>.webp` (830 x 980, on the same solid color as the entry's `bg`). Slides follow the home page's app
order, games last, and an app without an entry has no slide. Edit, then run `node build.mjs`. When an app's numbers
change (guides, recipes, catalog items), change them in `slides.mjs` too.

## Spanish (Español)

QuoteLedger has its page, Terms of Use and Privacy Policy in Spanish at `https://blanservicesllc.com/quoteledger/es/`
(`docs/quoteledger/es/index.html`, `terms.html`, `privacy.html`). Another app gets the same by adding a Spanish block
to its file.

- **The English version governs.** Every Spanish page has a notice near the top that says so and links to the English
  page. The English Terms and Privacy Policy of an app with a translation say it too (a "Language" paragraph in
  Terms section 14 and Privacy section 8), and so do their Spanish twins. Apps without a Spanish block are not changed.
- **Where the Spanish is.** `es: { ... }` at the end of `apps/<slug>.mjs` holds the Spanish of every text field of
  that file, under the same names. The shared wording is in `build.mjs` under "Spanish" (`termsEs`, `privacyEs`,
  `purchasesEs`, `appIndexEs`, `faqEs`). The company facts that read differently in Spanish are in `company.json`
  under `es`.
- **Keeping the two in step.** When an English sentence changes, change its Spanish twin, in the app file or in
  `build.mjs`. The build stops if the Spanish block is missing a field, or if a Spanish Terms or Privacy page does not
  have the same number of sections, paragraphs, list items and bold phrases as the English one.
- **Button and menu names.** The app's own button and menu names are left in English inside
  `<span class="ui-en">...</span>` until the app's Spanish screens are final. Search for `ui-en` in the app file and
  in `build.mjs` to find them. The store description is plain text with no tags, so there they are described in
  Spanish instead.
- **"The app is in English for now."** `es.appLanguageNote` in the app file is one sentence shown on the Spanish app
  page only. Delete that one line when the app's Spanish version is out.
- **In the app.** `node build.mjs --copy quoteledger <folder>` also writes `terms-es.html` and `privacy-es.html`. In
  those copies the links between Terms and Privacy point to the `-es` files, and the "English" link to `terms.html`
  or `privacy.html`. The `legal-viewer.js` written for an app with Spanish pages is `embed/legal-viewer-es.js`: it
  opens the Spanish copy when the app's page has `<html lang="es">` at that moment, and the English one otherwise.
  Every other app still gets `embed/legal-viewer.js`, unchanged. Keep the two viewer files in step.
- The rest of the website is in English. The Spanish pages say so where they link to it.

## Changing the terms

Edit the template or app file (and, for an app with Spanish pages, the Spanish twin of what you changed), bump `effectiveDate` (in the app file if it has its own, otherwise in `company.json`), rebuild, recopy into each app, and bump each
app's terms version so people are asked to accept again.

When only an app's privacy policy changes, set `privacyDate` in its app file instead; the privacy page uses it and the terms keep
`effectiveDate`.

When the shared privacy wording in `build.mjs` changes (every app's policy at once), set `privacyDate` in `company.json` to
the day it goes live. Each privacy page shows the later of that date and the app's own, and the terms are not touched.
Recopy the pages into each app, as above.

Not legal advice: have a North Carolina attorney review these pages before the apps go on sale.
