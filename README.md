# BLAN Services, LLC - public legal pages

This public repository holds the **Terms of Use** (with safety notices and liability waiver) and **Privacy Policy**
for every BLAN Services app. It is published with GitHub Pages at:

**https://loganhughes1995.github.io/blan-legal/**

| App | Terms | Privacy |
|---|---|---|
| AT Map | [terms](https://loganhughes1995.github.io/blan-legal/at-map/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/at-map/privacy.html) |
| ATUnhinged | [terms](https://loganhughes1995.github.io/blan-legal/atunhinged/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/atunhinged/privacy.html) |
| DopeBook | [terms](https://loganhughes1995.github.io/blan-legal/dopebook/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/dopebook/privacy.html) |
| HideTan | [terms](https://loganhughes1995.github.io/blan-legal/hidetan/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/hidetan/privacy.html) |
| SnagMap WNC | [terms](https://loganhughes1995.github.io/blan-legal/snagmap/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/snagmap/privacy.html) |
| QuoteLedger | [terms](https://loganhughes1995.github.io/blan-legal/quoteledger/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/quoteledger/privacy.html) |
| Wonder House | [terms](https://loganhughes1995.github.io/blan-legal/wonderhouse/terms.html) | [privacy](https://loganhughes1995.github.io/blan-legal/wonderhouse/privacy.html) |

These are the URLs to paste into App Store Connect ("Privacy Policy URL", and the EULA/Terms link in the
app description) and Google Play Console ("Privacy policy").

## How it works

- `company.json` - company name, email, city/state, governing law, effective date. Change once, every page updates.
- `apps/<slug>.mjs` - what is specific to one app: what it is, safety notes, risks, purchases, data it uses.
- `build.mjs` - one shared template. `node build.mjs` writes `docs/` (the public site).
- `node build.mjs --copy <slug> <app-folder>` writes that app's `terms.html` and `privacy.html` into an app, so the app
  ships an offline copy that is identical to the public one.

Never edit `docs/` by hand: the check workflow fails if it does not match `build.mjs`.

## Adding a new app

1. Copy the closest file in `apps/` to `apps/<new-slug>.mjs` and rewrite its app-specific text.
2. `node build.mjs`, then `node build.mjs --copy <new-slug> ../<NewApp>/` (or the app's legal folder).
3. Commit both repos. In the app, link Settings/Menu -> Terms of Use and Privacy Policy, and require
   "I agree" on first launch (see the `blan-app-release` skill).

## Changing the terms

Edit the template or app file, bump `effectiveDate` in `company.json`, rebuild, recopy into each app, and bump each
app's terms version so people are asked to accept again.

Not legal advice: have a North Carolina attorney review these pages before the apps go on sale.
