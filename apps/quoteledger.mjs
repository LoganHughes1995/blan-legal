export default {
  slug: 'quoteledger',
  effectiveDate: 'December 23, 2026',
  name: 'QuoteLedger',
  tagline: 'Job estimating, quotes, signatures and invoices for contractors (formerly Job Pricer).',
  // The app's web page text. Keep it in step with the store listing (QuoteLedger docs/STORE-ASSETS.md). Dec 23, 2026:
  // launch plans are Free and Pro.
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

TESTED HARD
• Checked with more than 300,000 simulated test jobs: every job type, odd shapes, and strict and lenient building rules
• Deck framing and footings are sized from the national code tables, with a snow load choice
• Pick your state and new estimates start from its confirmed building rules, or the national code where we have none

MAKE IT YOURS
• Change quantities, swap items and add your own lines, with undo and redo
• Save your usual add-ons: dumpster, permit, stain and more
• Rename, hide or preset the inputs for each job type
• A catalog of 1,918 standard items with ballpark prices. Load your own prices, or import and export them as a spreadsheet (CSV)
• Standard prices can keep themselves up to date; a price you set is never changed, and you can turn updates off

QUOTES CUSTOMERS TAKE SERIOUSLY
• Job details, materials, labor, travel and fuel, tax and your target margin
• An hour predictor for your crew
• Your logo on a clean quote you can preview, print, or share as a PDF

GET IT SIGNED, GET PAID
• Customers sign on your screen, or you send the quote for signature as a PDF and add the signed copy they send back
• Signed quotes lock, so the price you agreed on is the price
• Deposit and final invoices, with payments recorded and past-due totals
• Add your own payment link and invoices carry a pay button and a QR code

KNOW WHAT YOU'RE MAKING
• Win rate, profit, margin and profit per labor hour, with charts
• Follow-ups and a check on how close your estimates came

YOUR DATA, YOUR PHONE
• No account and no sign-up
• One-file backup and restore, plus an automatic copy each day on the device. Your data lives only on your device, so save a backup file somewhere safe

FREE AND PRO
• Free: 3 new quotes every month with the estimating and sketch tools, the catalog and your customers list. Quotes are a basic PDF with a small "Made with QuoteLedger" line
• Pro: unlimited quotes, your logo, customer signatures, invoices and your payment link, for $12.99 a month or $129.99 a year (US prices)
• Everything you already made stays yours to open, print and export on either plan

QuoteLedger Pro is an optional subscription bought in the iPhone, iPad and Android apps. It renews automatically at the price shown unless cancelled at least 24 hours before the end of the current period. You can manage or cancel it in your store account settings.

Every result is an estimate. Check quantities, prices and local code before you quote. QuoteLedger does not process payments or verify signatures.

Terms of Use: https://blanservicesllc.com/quoteledger/terms.html
Privacy Policy: https://blanservicesllc.com/quoteledger/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Contractors, handymen and side-job crews who'd rather be working than doing paperwork.",
    highlights: [
      "Sketch a deck, slab, roof or fence on a grid and watch the estimate update as you draw",
      "Checked with more than 300,000 simulated test jobs, with deck sizes from the national code tables and a pick-your-state setting",
      "Materials, labor, travel, tax and your target margin on one clean PDF quote with your logo",
      "Customers sign on your screen or send back a signed PDF, then you send the deposit and final invoices",
      "A catalog of 1,918 standard items with ballpark prices that can keep themselves up to date, or load your own",
      "Win rate, profit and profit per labor hour, so you know which jobs paid",
      "Works with no signal. Free for 3 new quotes a month; Pro is $12.99 a month or $129.99 a year",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  // The free version that runs on this website (assets/web/quoteledger-try; see README).
  web: { path: 'try/', note: 'A small sample, only part of the free app: decks, concrete, fencing and roofing, with the sketch tool and a PDF quote. 3 new quotes a month, no sign-up. The free app has every trade and the full catalog.' },
  audience: 'adult',
  desktop: true,
  minorsNote: 'QuoteLedger is a business tool for adults.',
  purchases: {
    model: 'subscription',
    label: 'Free for 3 new quotes a month. Optional QuoteLedger Pro subscription: US $12.99 a month or US $129.99 a year, bought in the iPhone, iPad and Android apps',
    subscription: `QuoteLedger is free to download. It has two plans: <b>Free</b> and <b>QuoteLedger Pro</b>, a paid subscription.</p>
<p><b>Free.</b> You can create <b>3 new quotes each calendar month</b> on a device, using the estimating and sketch tools, the catalog and your customers list. The count starts again each calendar month. Deleting a quote, erasing the App's data or restoring a backup does not give a quote back. On the Free plan a quote is a basic PDF without your logo, and it carries a small "Made with QuoteLedger" line. The Free plan does not include getting a quote signed (on your screen, by adding a signed copy, or with Send for signature), creating invoices, a payment link and QR code on invoices, your logo, or some smaller extras the App marks as Pro. The plans screen in the App shows what each plan includes at the time you buy.</p>
<p><b>Pro.</b> QuoteLedger Pro removes the monthly limit and includes everything listed above. It is a subscription that renews automatically, monthly or yearly, sold only in the phone and tablet apps, through the app store you downloaded the App from (Apple's App Store or Google Play), at the price that store shows before you buy (US $12.99 per month or US $129.99 per year at the time of writing; prices can differ by country and can change). Payment is charged to your account with that store when you confirm the purchase. <b>Free trial:</b> if the store offers you a free trial, the App shows it before you confirm. The store decides who can have one (normally new subscribers, once per store account). When a free trial ends the subscription becomes paid at the price shown, unless you cancel at least 24 hours before it ends.</p>
<p><b>If your subscription ends.</b> Nothing is deleted. Everything already on your device, including your quotes, signatures, signed copies, invoices, customers and catalog, stays yours to open, print, export and back up, and you can still record payments on the invoices you already have. Creating new items that need Pro pauses, and new quotes go back to the Free plan's monthly limit, until you subscribe again.</p>
<p><b>Checking your subscription.</b> The store apps check your subscription with the store when the App opens and when it comes back to the front, and remember the answer on your device so that Pro works with no signal. A device that stays offline keeps Pro until 7 days after the end of the paid period the App last saw; after that it needs a connection to check again.`,
    testing: 'Pro is not sold on the website or in the Windows and Mac versions, and a subscription bought in a store app does not unlock them. Until subscriptions are switched on in the store apps, the website, the Windows and Mac versions and test builds may be offered with every feature unlocked; once subscriptions are switched on, they offer the Free plan. Unlocked use of a test build, the website or a desktop version does not entitle anyone to free use of Pro.',
  },
  // Questions for this app's web page, shown before the shared ones.
  faq: [
    ['What is free, and what does Pro add?', 'Free gives you 3 new quotes every calendar month, with the estimating and sketch tools, the catalog and your customers list. Free quotes are a basic PDF with a small "Made with QuoteLedger" line. QuoteLedger Pro (US $12.99 a month or US $129.99 a year, bought in the iPhone, iPad and Android apps) adds unlimited quotes, your logo, customer signatures, invoices and your own payment link on invoices.'],
    ['What is the free web version?', '<a href="/quoteledger/try/">QuoteLedger in your browser</a> is a small sample for trying it out, and only part of what the free app does: decks, concrete, fencing and roofing, typed in or drawn, about 325 materials and 3 new quotes a month. Your quotes stay in that browser, so save a PDF of each one you need. The free app adds every other trade, the full catalog and your own saved items and prices. Pro adds unlimited quotes, your logo, signatures and invoices. Quotes do not move from the web version to the app.'],
    ['What happens to my quotes if I stop paying for Pro?', 'Nothing is deleted. Everything you already made stays on your device, and you can still open, print, export and back it up. Making new invoices and other Pro-only items pauses, and new quotes go back to 3 a month, until you subscribe again.'],
    ['Where is my data, and how do I back it up?', 'Everything is saved only on your own phone, tablet or computer. We have no copy and cannot get it back for you. Go to Settings &rsaquo; Backups &rsaquo; <i>Back up my data now</i> and save the file somewhere off the device, such as a cloud drive or an email to yourself. Do it regularly: a lost or broken phone with no saved backup file means the data is gone.'],
    ['Does QuoteLedger go online?', 'It works with no signal. When it is online it does two things by itself: about once a day it downloads our public catalog price list from this website (nothing about you or your business is sent, and you can turn it off under Catalog &rsaquo; Price updates), and in the store apps it checks your subscription with Apple or Google. Everything else leaves your device only when you share, export or email it yourself. See the <a href="privacy.html">Privacy Policy</a>.'],
    ['Does QuoteLedger take card payments or verify signatures?', 'No. A payment link is your own link from a payment service you choose; your customer pays that service, and the app never sees card details or whether you were paid. A signature on your screen or on a returned PDF is a record for your files. QuoteLedger does not check who signed and is not a certified e-signature service.'],
  ],
  terms: {
    whatItIs: `<p>QuoteLedger (formerly called Job Pricer) is a calculator that produces <b>rough estimates</b> from the information you enter. It is not a quote, bid, guarantee, or engineering, legal, tax, accounting or other professional advice.</p>
<p><b>You are 100% responsible for every price you give anyone.</b> Before quoting, you must review and confirm every cost: materials, quantities, waste, current prices, labor hours and rates, travel and fuel, equipment, delivery, disposal, permits, inspections, taxes, fees, insurance and local building-code requirements. Catalog prices are ballpark figures that may be wrong, out of date or different where you work. Calculations, sketches and the hour predictor can contain mistakes or leave items out.</p>
<p><b>Catalog prices can update by themselves.</b> The standard catalog comes with ballpark prices. A newer price list arrives with app updates and, when your device is online, the App downloads one from our website about once a day. An update changes only standard items whose price you have not changed. It never changes a price you set, and it never changes the prices already on a quote. You can choose Automatically, Ask me first or Off under Catalog &rsaquo; Price updates (also in Settings), and you can undo the last update. A price list is not a quote or offer from any store, may not match prices where you work, and may stop being published. Check current prices with your supplier before you quote.</p>
<p><b>The math is an aid, not advice.</b> Totals, tax, margin, markup, deposit, profit and report figures are arithmetic on the numbers and rates you enter. They are not tax, legal or accounting advice, and the App does not know the tax rules, deposit limits or contract rules where you work.</p>
<p><b>Sketches are estimates.</b> Material lists made from a sketch or from measurements you type are estimates. They depend on what you draw and enter and on general rules of thumb, and they are not engineering, structural design or a substitute for measuring and checking the job site.</p>
<p><b>Signatures.</b> The App can record a signature drawn on your screen, keep a photo or scan of a signed paper copy, and, with Send for signature, make a PDF of the quote with a box that your customer signs and sends back to you outside the App. The App does not check who signed, does not confirm anyone's identity or authority to sign, and does not send, track or certify the signing. It is not a certified, notarized or audited electronic-signature service. Whether a signature obtained in any of these ways is enough for your contract under the law where you work is your responsibility.</p>
<p><b>Payments.</b> The App does not collect, hold or process payments and never sees card or bank details. If you add a payment link, it is your own link from a payment service you choose, and your customer pays that service directly under its terms and fees. Payments shown in the App are the ones you record by hand.</p>`,
    safetyTitle: 'your business and your jobs',
    safety: `<ul><li>Check every quantity and price against your supplier and the job site before quoting.</li>
<li>Follow building codes, permit and licensing rules, and safety regulations for the work you price. The App does not check them.</li>
<li>You are responsible for holding any contractor, trade or business license, registration, bond and insurance your work requires, and for pulling the permits it needs.</li>
<li>Signatures, signed copies and invoices are tools for your own records. The App does not check that a contract, an electronic signature, a deposit, a cancellation notice, a sales tax charge or an invoice meets the law where you work. Get your own advice.</li>
<li>The App does not process payments. A payment link is one you add from a service you choose, under that service's terms and fees; check that it works and that it is yours. The App cannot see whether a customer paid.</li>
<li>Your jobs, customers, signatures, invoices and prices are stored only on your device. There is no account and no copy on our side. If the device is lost, stolen, broken, reset or replaced, or the App or its data is removed, everything is gone unless you saved a backup file somewhere else. Back up regularly (Settings &rsaquo; Backups) and keep the file off the device. The App may remind you. The automatic daily copies it keeps, and the daily backup file the phone and tablet apps save, are on the same device: they do not protect against losing the device and are not a substitute for a copy you keep somewhere else. If your phone's own iCloud or Google backup is turned on, the daily backup file is meant to be included in it, but that backup is run by Apple or Google under your account, not by us; we do not control it and cannot promise that it runs, is complete or can be restored. We cannot recover lost data.</li>
<li>A backup file and the PDFs and spreadsheets you export are not encrypted and contain your customers' details. Keep them somewhere safe and share them only with people you trust.</li></ul>`,
    risks: `<p>Using estimates in your business carries financial and legal risk, including overquoting, underquoting, lost jobs or bids, cost overruns, unpaid work, disputes with customers, contractors or inspectors, disputes about signatures or contracts, a signature that turns out not to be valid or not to be from the person you thought, payments sent to a wrong or broken link, tax mistakes, catalog prices that are wrong or changed by an update, material lists that are short or over, licensing, permit or code problems, and lost data. You accept those risks and are solely responsible for every quote, contract and job.</p>`,
    extraLosses: 'LOST JOBS OR BIDS, OVERQUOTING OR UNDERQUOTING, COST OVERRUNS, UNPAID WORK OR CUSTOMER DISPUTES',
    indemnityFocus: 'any quote, bid, contract or job you prepare or perform',
    licenseUse: 'for use in your own business',
    thirdParty: '<p>Catalog prices and store names (for example, Home Depot) are ballpark figures supplied for convenience; those retailers do not supply, check or endorse them. The price lists the App downloads are prepared by us, not by any retailer.</p><p>Subscriptions are sold and billed by the app store you downloaded the App from (the Apple App Store or Google Play) and checked through RevenueCat, a subscription service working for us. A payment service whose link you add to your invoices is chosen by you and is not our service provider; we are not a party to payments between you and your customers.</p>',
  },
  privacy: {
    summary: 'QuoteLedger does not collect, sell or share your business information. Customers, jobs, quotes, signatures, invoices and photos stay on your own device unless you share them yourself. It has no accounts, ads, analytics or tracking. By itself the App only downloads a public catalog price list from our website (which you can turn off) and, in the store apps, checks your subscription.',
    collect: `<p>We do not collect your personal or business information, and the App has no account or sign-in. Your customers, jobs, quotes, signatures, invoices, photos and prices are never sent to us.</p>
<p>Information leaves your device only in these ways, each explained below:</p>
<ul><li><b>When you share or export something yourself</b> (section 3): a quote or invoice PDF, a quote sent for signature, a spreadsheet (CSV) or a backup file goes where you send it.</li>
<li><b>When you email us yourself</b> (section 4): Email support and Report a problem open your own email app; nothing is sent unless you press send.</li>
<li><b>The catalog price list</b> (section 4): about once a day when online, the App downloads a public price list from our website. The request carries no ID and nothing from the App about you or your business; like any web request, it shows our web host your IP address. You can turn it off.</li>
<li><b>The subscription check</b> (section 4): in the iPhone, iPad and Android apps, once subscriptions are switched on, the App checks your subscription through Apple or Google and RevenueCat.</li></ul>`,
    device: '<p>Customers (names, phone numbers, email and postal addresses, your notes), jobs, estimates, sketches, quotes, signatures, photos and scans of signed quotes, invoices, the payments you record, your business details, logo and payment link, prices, catalog items, settings, the automatic daily backups, a technical error log, the number of quotes made this month and the last answer from the subscription check are saved on your device (or, for the Windows and Mac versions, in the app\'s private storage in your computer\'s user folder).</p><p><b>Daily backup file (phone and tablet apps).</b> Once there is something to keep, the phone and tablet apps also save one backup file, named "QuoteLedger backup.json", in the App\'s own folder on the device, about once a day when the App is opened. Each day\'s file replaces the one before, so there is only ever one. It holds the same information as a backup you make yourself, including your customers\' details, signatures and signed copies, and it is not encrypted beyond your device\'s own protection. On iPhone and iPad it appears in the Files app under On My iPhone (or iPad) &rsaquo; QuoteLedger; on Android it is kept in the App\'s private storage and leaves it only if you press Share. If you have turned on your device\'s own backup (Apple\'s iCloud or computer backup, or Google\'s backup), that file is included in it and stored under your own Apple or Google account, under that company\'s terms and privacy policy. We never receive the file and have no access to those backups. <i>Erase all data</i> in Settings, or removing the App, deletes the file from the device; a copy already inside your device\'s own backup is managed in your Apple or Google account settings.</p><p>You are responsible for the customer information you enter and for how you share it, including any privacy duties you owe your own customers.</p>',
    permissions: [
      '<b>Camera and photos:</b> used only when you choose to photograph or pick a signed quote or your logo. The picture is saved smaller, without its location details, on your device and in the backup files you make. We never receive it.',
      '<b>Files and sharing:</b> when you save or send a quote or invoice PDF, a quote for signature, a spreadsheet (CSV) export or a backup, the App hands the file to your device\'s share sheet or save dialog. Quotes and invoices you share contain your customer\'s details and, if signed, their signature; a backup file contains everything. These files are not encrypted. Where they go next (Mail, Messages, Files, a cloud drive) is your choice and is covered by that service\'s privacy policy. Opening or restoring a file only reads the one file you pick.',
    ],
    thirdParties: [
      '<b>Catalog price list (our website):</b> about once a day, when the App is opened or brought back to the front while your device is online, it downloads one public file, the standard catalog price list, from blanservicesllc.com. The same file is sent to everyone. The request carries no account, no cookie, no ID for you, your device or your copy of the App, and nothing from your catalog, jobs or customers. Like any web request, it does show the company that hosts our website (GitHub Pages) your IP address, the time and the basic technical details every browser sends; the host may keep those in its ordinary server logs under its own privacy policy. We do not receive those logs and do not use the download to identify or follow anyone. To stop it, choose <b>Off</b> under Catalog &rsaquo; Price updates (or Settings &rsaquo; Catalog prices). <i>Ask me first</i> still downloads the list but changes nothing until you agree.',
      '<b>Subscriptions (iPhone, iPad and Android apps, once switched on):</b> purchases are made with Apple or Google, which handle your payment details; we never see them. RevenueCat, a subscription service working for us, receives an anonymous ID created in the App for that install (not your name, email or Apple or Google account name), your subscription status and the store\'s purchase receipt (which product, when, price and currency, store country), your IP address and basic technical details (app version, device model, operating system version, language and region setting). It does not receive your customers or anything else you enter in the App. We use this only to unlock Pro and to keep purchase records. See revenuecat.com/privacy. The website and the Windows and Mac versions do not contact Apple, Google or RevenueCat.',
      '<b>Email you send us:</b> <i>Email support</i> opens your own email app addressed to us. <i>Report a problem</i> first shows you exactly what it will put in the email: the app version, the kind of device and browser, your plan, screen and text size, units, whether the App\'s files passed their self-check, and the App\'s technical error log. It never adds your jobs, customers or prices, and you can edit the message before sending. Nothing is sent unless you press send in your email app. If you email us we receive your email address and what you wrote, and use it only to answer you, fix the problem and keep records the law requires. Our email is hosted by Google Workspace. To have your emails or the anonymous purchase record deleted, see <a href="https://blanservicesllc.com/delete-data/">blanservicesllc.com/delete-data</a>.',
      '<b>Your payment link (optional):</b> if you add a link from a payment service, it is printed on your invoices as a button and a QR code. The App never contacts that service and never sees card details or whether a customer paid. Customers who open it deal with the service directly, under its own privacy policy.',
      '<b>App store ratings:</b> in the iPhone, iPad and Android apps, after you finish something the App may now and then show Apple\'s or Google\'s own rating sheet. Your rating goes straight to the store under Apple\'s or Google\'s privacy policy; the App never sees it, and we do not offer anything in return for a rating.',
      '<b>Links you tap:</b> the App can open our website (for example the public Terms of Use and Privacy Policy, or the "Made with QuoteLedger" link on a quote), the App Store or Google Play subscription page, and your phone or email app when you tap a customer\'s phone number or email address. Those open in your browser or other apps, which have their own privacy practices.',
    ],
  },
};
