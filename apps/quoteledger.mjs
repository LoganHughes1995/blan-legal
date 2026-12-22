export default {
  slug: 'quoteledger',
  effectiveDate: 'December 22, 2026',
  name: 'QuoteLedger',
  tagline: 'Job estimating, quotes, signatures and invoices for contractors (formerly Job Pricer).',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Quotes, signatures, invoices",
    short: "Price the job on site, send a PDF quote, get it signed and send the invoice.",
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
• A catalog of 1,918 standard items with ballpark prices. Load your own prices, or import and export them as a spreadsheet (CSV)

QUOTES CUSTOMERS TAKE SERIOUSLY
• Job details, materials, labor, travel and fuel, tax and your target margin
• An hour predictor for your crew
• Your logo on a clean quote you can preview, print, or share as a PDF

GET IT SIGNED, GET PAID
• Customers sign on your screen, or you snap a photo of the signed paper copy
• Signed quotes lock, so the price you agreed on is the price
• Deposit and final invoices, with payments recorded and past-due totals
• Add your own payment link and invoices carry a pay button and a QR code

KNOW WHAT YOU'RE MAKING
• Win rate, profit, margin and profit per labor hour, with charts
• Follow-ups and a check on how close your estimates came

YOUR DATA, YOUR PHONE
• No account and no sign-up
• One-file backup and restore, plus an automatic copy each day on the device

Try it free: your first 2 quotes are on us, with every feature. After that, new subscribers get their first month free, then it's $9.99 a month or $100 a year (US prices). When the free month ends, the subscription renews automatically at the price shown unless cancelled at least 24 hours before. You can manage or cancel it in your store account settings.

Every result is an estimate. Check quantities, prices and local code before you quote.

Terms of Use: https://blanservicesllc.com/quoteledger/terms.html
Privacy Policy: https://blanservicesllc.com/quoteledger/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Contractors, handymen and side-job crews who'd rather be working than doing paperwork.",
    highlights: [
      "Sketch a deck, slab, roof or fence on a grid and watch the estimate update as you draw",
      "Materials, labor, travel, tax and your target margin on one clean PDF quote with your logo",
      "Customers sign on your screen, then you send the deposit and final invoices",
      "A catalog of 1,918 standard items with ballpark prices, or load your own",
      "Win rate, profit and profit per labor hour, so you know which jobs paid",
      "Works with no signal. Your first 2 quotes are free, and so is your first month as a new subscriber",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  desktop: true,
  minorsNote: 'QuoteLedger is a business tool for adults.',
  purchases: {
    model: 'subscription',
    subscription: 'The store versions of QuoteLedger are free to download and let you create <b>two quotes</b> free, to try the App. Deleting a quote does not give back a free quote. Creating more quotes requires an active paid subscription, monthly or yearly, at the price shown in the store before you buy (US $9.99 per month or US $100 per year at the time of writing; prices can differ by country and can change). Payment is charged to your Apple ID or Google Play account when you confirm the purchase. <b>Free month:</b> new subscribers may be offered the first month free, once per store account; the store decides who can have it and the App shows it before you confirm. When the free month ends the subscription becomes paid at the price shown, unless you cancel at least 24 hours before it ends. If your subscription ends, your existing quotes, signatures and invoices stay available to you.',
    testing: 'Test builds, the website version and the desktop version may be offered without a subscription; that does not entitle anyone to free use of the store versions.',
  },
  terms: {
    whatItIs: `<p>QuoteLedger (formerly called Job Pricer) is a calculator that produces <b>rough estimates</b> from the information you enter. It is not a quote, bid, guarantee, or engineering, legal, tax, accounting or other professional advice.</p>
<p><b>You are 100% responsible for every price you give anyone.</b> Before quoting, you must review and confirm every cost: materials, quantities, waste, current prices, labor hours and rates, travel and fuel, equipment, delivery, disposal, permits, inspections, taxes, fees, insurance and local building-code requirements. Catalog prices are ballpark figures that may be wrong, out of date or different where you work. Calculations, sketches and the hour predictor can contain mistakes or leave items out.</p>`,
    safetyTitle: 'your business and your jobs',
    safety: `<ul><li>Check every quantity and price against your supplier and the job site before quoting.</li>
<li>Follow building codes, permit and licensing rules, and safety regulations for the work you price. The App does not check them.</li>
<li>Signatures, signed copies and invoices are tools for your own records. The App does not check that a contract, an electronic signature, a deposit, a cancellation notice, a sales tax charge or an invoice meets the law where you work. Get your own advice.</li>
<li>The App does not process payments. A payment link is one you add from a service you choose, under that service's terms and fees; check that it works and that it is yours. The App cannot see whether a customer paid.</li>
<li>Your jobs, customers, signatures, invoices and prices are stored only on your device: back them up regularly (Settings &rsaquo; Backups). We cannot recover lost data.</li></ul>`,
    risks: `<p>Using estimates in your business carries financial and legal risk, including overquoting, underquoting, lost jobs or bids, cost overruns, unpaid work, disputes with customers, contractors or inspectors, disputes about signatures or contracts, payments sent to a wrong or broken link, tax mistakes, and lost data. You accept those risks and are solely responsible for every quote, contract and job.</p>`,
    extraLosses: 'LOST JOBS OR BIDS, OVERQUOTING OR UNDERQUOTING, COST OVERRUNS, UNPAID WORK OR CUSTOMER DISPUTES',
    indemnityFocus: 'any quote, bid, contract or job you prepare or perform',
    licenseUse: 'for use in your own business',
    thirdParty: '<p>Catalog prices and store names (for example, Home Depot) are ballpark figures supplied for convenience; those retailers do not supply, check or endorse them.</p>',
  },
  privacy: {
    summary: 'QuoteLedger does not collect, sell or share your business information. Customers, jobs, quotes, signatures, invoices and photos stay on your own device. It has no accounts, ads, analytics or tracking.',
    collect: '<p>We do not collect your personal or business information. The only information that leaves your device is, in the store apps once subscriptions are switched on, the subscription check (section 4).</p>',
    device: '<p>Customers, jobs, estimates, quotes, signatures, photos and scans of signed quotes, invoices, the payments you record, your logo and payment link, prices, catalog items, settings and the automatic backups are saved on your device (or, for the desktop version, in your computer\'s user folder).</p>',
    permissions: [
      '<b>Camera and photos:</b> used only when you choose to photograph or pick a signed quote or your logo. The picture is saved smaller, without its location details, on your device and in the backup files you make. We never receive it.',
      '<b>Files and sharing:</b> when you save a quote PDF or a backup, the App hands the file to your device\'s share sheet or save dialog. Quotes and invoices you share contain your customer\'s details and, if signed, their signature. Where they go next (Mail, Messages, Files, a cloud drive) is your choice and is covered by that service\'s privacy policy.',
    ],
    thirdParties: [
      '<b>Your payment link (optional):</b> if you add a link from a payment service, it is printed on your invoices. The App never contacts that service. Customers who open it deal with the service directly, under its own privacy policy.',
      '<b>Subscriptions (store apps, once switched on):</b> RevenueCat, a subscription-checking service working for us, receives an anonymous app-generated ID, your subscription status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
    ],
  },
};
