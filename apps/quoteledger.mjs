export default {
  slug: 'quoteledger',
  name: 'QuoteLedger',
  tagline: 'Job estimating, quotes and profit history for contractors (formerly Job Pricer).',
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
