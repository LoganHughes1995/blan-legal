export default {
  slug: 'quoteledger',
  name: 'QuoteLedger',
  tagline: 'Job estimating, quotes and profit history for contractors (formerly Job Pricer).',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Estimate jobs, send PDF quotes",
    short: "Price a deck, slab, roof or fence on site and send a clean PDF quote.",
    description: `Price the job before you leave the driveway. QuoteLedger turns a few measurements into materials, labor hours and a clean customer quote you can send as a PDF on the spot.

Built for contractors, handymen and side-job crews who'd rather be working than doing paperwork. It works with no signal, and your jobs stay on your phone.

ESTIMATE ANY COMMON JOB
• Decks, patios, concrete slabs, holes and footings
• Fencing, roofing, drywall and paint, flooring
• Electrical, plumbing, cleanup, grading and landscape

SKETCH IT, AND THE NUMBERS FOLLOW
• Draw a deck with railings and stairs, a slab, a floor, a roof or a fence line on a grid
• The estimate updates as you draw

MAKE IT YOURS
• Change quantities, swap items and add your own lines, with undo and redo
• Save your usual add-ons: dumpster, permit, stain and more
• Rename, hide or preset the inputs for each job type
• A catalog of 1,898 standard items with ballpark prices. Load your own prices, or import and export them as a spreadsheet (CSV)

QUOTES CUSTOMERS TAKE SERIOUSLY
• Job details, materials, labor, travel and fuel, tax and your target margin
• An hour predictor for your crew
• Your business name on a clean quote you can preview, print, or share as a PDF

KNOW WHAT YOU'RE MAKING
• Win rate, profit, margin and profit per labor hour, with charts
• Follow-ups and a check on how close your estimates came

YOUR DATA, YOUR PHONE
• No account and no sign-up
• One-file backup and restore, plus an automatic copy each day on the device

Try it free: your first 2 quotes are on us. After that, a monthly or yearly subscription keeps the quotes coming. Subscriptions renew automatically unless cancelled at least 24 hours before the period ends, and you can manage or cancel them in your App Store or Google Play account settings.

Every result is an estimate. Check quantities, prices and local code before you quote.

Terms of Use: https://blanservicesllc.com/quoteledger/terms.html
Privacy Policy: https://blanservicesllc.com/quoteledger/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Contractors, handymen and side-job crews who'd rather be working than doing paperwork.",
    highlights: [
      "Sketch a deck, slab, roof or fence on a grid and watch the estimate update as you draw",
      "Materials, labor, travel, tax and your target margin on one clean PDF quote",
      "A catalog of 1,898 standard items with ballpark prices, or load your own",
      "Win rate, profit and profit per labor hour, so you know which jobs paid",
      "Works with no signal, and your first 2 quotes are free",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  desktop: true,
  minorsNote: 'QuoteLedger is a business tool for adults.',
  purchases: {
    model: 'subscription',
    subscription: 'The store versions of QuoteLedger are free to download and let you create <b>two quotes</b> free, to try the App. Deleting a quote does not give back a free quote. Creating more quotes requires an active paid subscription, monthly or yearly, at the price shown in the store before you buy (US $9.99 per month or US $100 per year at the time of writing; prices can differ by country and can change). Payment is charged to your Apple ID or Google Play account when you confirm the purchase. Any free trial, if offered, converts to a paid subscription at its end unless you cancel before then.',
    testing: 'Test builds, the website version and the desktop version may be offered without a subscription; that does not entitle anyone to free use of the store versions.',
  },
  terms: {
    whatItIs: `<p>QuoteLedger (formerly called Job Pricer) is a calculator that produces <b>rough estimates</b> from the information you enter. It is not a quote, bid, guarantee, or engineering, legal, tax, accounting or other professional advice.</p>
<p><b>You are 100% responsible for every price you give anyone.</b> Before quoting, you must review and confirm every cost: materials, quantities, waste, current prices, labor hours and rates, travel and fuel, equipment, delivery, disposal, permits, inspections, taxes, fees, insurance and local building-code requirements. Catalog prices are ballpark figures that may be wrong, out of date or different where you work. Calculations, sketches and the hour predictor can contain mistakes or leave items out.</p>`,
    safetyTitle: 'your business and your jobs',
    safety: `<ul><li>Check every quantity and price against your supplier and the job site before quoting.</li>
<li>Follow building codes, permit and licensing rules, and safety regulations for the work you price. The App does not check them.</li>
<li>Your jobs, customers and prices are stored only on your device: back them up regularly (Settings &rsaquo; Backups). We cannot recover lost data.</li></ul>`,
    risks: `<p>Using estimates in your business carries financial and legal risk, including overquoting, underquoting, lost jobs or bids, cost overruns, unpaid work, disputes with customers, contractors or inspectors, tax mistakes, and lost data. You accept those risks and are solely responsible for every quote, contract and job.</p>`,
    extraLosses: 'LOST JOBS OR BIDS, OVERQUOTING OR UNDERQUOTING, COST OVERRUNS, UNPAID WORK OR CUSTOMER DISPUTES',
    indemnityFocus: 'any quote, bid, contract or job you prepare or perform',
    licenseUse: 'for use in your own business',
    thirdParty: '<p>Catalog prices and store names (for example, Home Depot) are ballpark figures supplied for convenience; those retailers do not supply, check or endorse them.</p>',
  },
  privacy: {
    summary: 'QuoteLedger does not collect, sell or share your business information. Customers, jobs, quotes and prices stay on your own device. It has no accounts, ads, analytics or tracking.',
    collect: '<p>We do not collect your personal or business information. The only information that leaves your device is, in the store apps once subscriptions are switched on, the subscription check (section 4).</p>',
    device: '<p>Customers, jobs, estimates, quotes, prices, catalog items, settings and the automatic backups are saved on your device (or, for the desktop version, in your computer\'s user folder).</p>',
    permissions: [
      '<b>Files and sharing:</b> when you save a quote PDF or a backup, the App hands the file to your device\'s share sheet or save dialog. Where it goes next (Mail, Messages, Files, a cloud drive) is your choice and is covered by that service\'s privacy policy.',
    ],
    thirdParties: [
      '<b>Subscriptions (store apps, once switched on):</b> RevenueCat, a subscription-checking service working for us, receives an anonymous app-generated ID, your subscription status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
    ],
  },
};
