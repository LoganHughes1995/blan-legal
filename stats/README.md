# Anonymous page counting

The website counts, anonymously, how many people open each page each day, how many
open the free web version of QuoteLedger, and how many quotes are started there.

- **What is sent:** the visitor's date and the page's name (for example `/quoteledger/try/`),
  once a day per page per browser, and `quoteledger-try:quote-started` when someone presses
  Create on a new job (or adds an estimate to a new job) in QuoteLedger in your browser.
  No cookie, ID, name, or anything typed on a page.
- **Where:** the `site` schema of the CratePit Supabase project (free plan; no new project).
  `assets/count/count.js` is the script; `build.mjs` adds it to every page except redirect
  pages, CratePit (it counts for itself) and the free Mash Heads and RungOut games.
- **Not counted:** any page opened once with `?nocount` (remembered in that browser, for your
  own visits and tests), browsers with Global Privacy Control on, automated browsers, and any
  copy not on blanservicesllc.com. If the counter is blocked or down, pages work the same.
- **Setup (once):** run `stats/setup.sql` in Supabase > SQL Editor of the CratePit project.
  Until then the script's calls fail quietly and nothing is counted.
- **Reading the numbers:** Supabase > Table Editor > schema `site`:
  `report_days` (visits, home page, QuoteLedger opened, quotes started, per day) and
  `report_pages` (each page, per day).
- The privacy wording is on `/privacy/` (This website) and in the QuoteLedger Privacy Policy.
