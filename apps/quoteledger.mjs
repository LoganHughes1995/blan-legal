export default {
  slug: 'quoteledger',
  effectiveDate: 'December 30, 2026',
  privacyDate: 'December 30, 2026',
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
• Walk me through it: answer one plain question at a time and the form fills in
• The costs that get forgotten are on the form: tear-out and haul-off, subfloor prep, stairs, panel upgrades, permits, travel and tight access

SKETCH IT, AND THE NUMBERS FOLLOW
• Draw a deck with railings and stairs, a slab, a floor, a roof or a fence line on a grid
• The estimate updates as you draw

HOW IT IS CHECKED
• Checked with more than 300,000 simulated test jobs: every job type, odd shapes, and strict and lenient building rules
• Deck framing and footings are sized from the national code tables, with a snow load choice
• Pick your state and new estimates start from the statewide building rules we have on file for it, or the national code where we have none. Your local building office decides what applies

MAKE IT YOURS
• Change quantities, swap items and add your own lines, with undo and redo
• Save your usual add-ons: dumpster, permit, stain and more
• Rename, hide or preset the inputs for each job type
• A day look and a night look that follow your phone, or pick one in Settings
• A catalog of 1,900+ standard items with ballpark prices. Load your own prices, or import and export them as a spreadsheet (CSV)
• Standard prices can keep themselves up to date; a price you set is never changed, and you can turn updates off

QUOTES CUSTOMERS TAKE SERIOUSLY
• Job details, materials, labor, travel and fuel, tax and your target margin
• An hour predictor for your crew
• Your logo on a clean quote you can preview, print, or share as a PDF

GET IT SIGNED, GET PAID
• Customers sign on your screen, or you send the quote for signature as a PDF and add the signed copy they send back
• Signed quotes lock, so the price you agreed on is the price
• Deposit, progress and final invoices, with payments recorded and past-due totals
• Add your own payment link and invoices carry a pay button and a QR code

KNOW WHAT YOU'RE MAKING
• Win rate, profit, margin and profit per labor hour, with charts
• Follow-ups and a check on how close your estimates came

YOUR DATA, YOUR PHONE
• No account needed: open it and start quoting
• One-file backup and restore, plus an automatic copy each day on the device. Your jobs live only on your device, so save a backup file somewhere safe

ENGLISH AND SPANISH
• QuoteLedger will launch in English and Spanish (español)
• The plan: work in one language and hand your customer a quote or invoice in the other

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
      "Customers sign on your screen or send back a signed PDF, then you send deposit, progress and final invoices",
      "A catalog of 1,900+ standard items with ballpark prices that can keep themselves up to date, or load your own",
      "Win rate, profit and profit per labor hour, so you know which jobs paid",
      "Works with no signal. Free for 3 new quotes a month; Pro is $12.99 a month or $129.99 a year",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  // The free version that runs on this website (assets/web/quoteledger-try; see README).
  web: { path: 'try/', note: 'A small sample, only part of the free app: decks, concrete, fencing and roofing, with the sketch tool and a PDF quote. 3 new quotes a month, no sign-up. The free app has every trade and the full catalog.' },
  audience: 'adult',
  appleAccount: true,       // these pages say "Apple Account", Apple's current name for the Apple ID (build.mjs)
  desktop: true,
  minorsNote: 'QuoteLedger is a business tool for adults.',
  purchases: {
    model: 'subscription',
    label: 'Free for 3 new quotes a month. Optional QuoteLedger Pro subscription: US $12.99 a month or US $129.99 a year, bought in the iPhone, iPad and Android apps',
    // Said in place of "Purchases do not move between Apple and Google" (build.mjs).
    moves: 'The subscription itself stays with the store that sold it and does not move between Apple and Google.',
    subscription: `QuoteLedger is free to download. It has two plans: <b>Free</b> and <b>QuoteLedger Pro</b>, a paid subscription.</p>
<p><b>Free.</b> You can create <b>3 new quotes each calendar month</b> on a device, using the estimating and sketch tools, the catalog and your customers list. The count starts again each calendar month. Deleting a quote, erasing the App's data or restoring a backup does not give a quote back. On the Free plan a quote is a basic PDF without your logo, and it carries a small "Made with QuoteLedger" line. The Free plan does not include getting a quote signed (on your screen, by adding a signed copy, or with Send for signature), creating invoices, a payment link and QR code on invoices, your logo, or some smaller extras the App marks as Pro. The plans screen in the App shows what each plan includes at the time you buy.</p>
<p><b>Pro.</b> QuoteLedger Pro removes the monthly limit and includes everything listed above. It is a subscription that renews automatically, monthly or yearly, sold only in the phone and tablet apps, through the app store you downloaded the App from (Apple's App Store or Google Play), at the price that store shows before you buy (US $12.99 per month or US $129.99 per year at the time of writing; prices can differ by country and can change). Payment is charged to your account with that store when you confirm the purchase. <b>Free trial:</b> if the store offers you a free trial, the App shows it before you confirm. The store decides who can have one (normally new subscribers, once per store account). When a free trial ends the subscription becomes paid at the price shown, unless you cancel at least 24 hours before it ends.</p>
<p><b>If your subscription ends.</b> Nothing is deleted. Everything already on your device, including your quotes, signatures, signed copies, invoices, customers and catalog, stays yours to open, print, export and back up. You can still edit quotes that are not signed and record payments on the invoices you already have. Creating new items that need Pro pauses, and new quotes go back to the Free plan's monthly limit, until you subscribe again.</p>
<p><b>Checking your subscription.</b> The store apps check your subscription with the store when the App opens and when it comes back to the front, and remember the answer on your device so that Pro works with no signal. A device that stays offline keeps Pro until 7 days after the end of the paid period the App last saw; after that it needs a connection to check again.</p>
<p><b>Pro on more than one device.</b> Devices that use the same Apple Account or Google account can restore the subscription through the store. The App also has an optional sign-in by email (section 2). Once both subscriptions and sign-in are switched on, signing in with the same email on your own devices, including the Windows and Mac versions and the App in a browser, lets them use the one subscription you bought in a phone or tablet app. It is for your own use: do not share a sign-in with other people or businesses. Signing in does not copy your quotes, customers or prices from one device to another. A signed-in computer remembers Pro with no internet until 7 days after the end of the paid period it last saw. If you sign out, or delete your account, the devices that did not buy the subscription go back to the Free plan.`,
    testing: 'Pro is not sold on the website or in the Windows and Mac versions. A subscription bought in a store app unlocks them only when you are signed in there with the same email, once that is switched on; until then it does not. Until subscriptions are switched on in the store apps, the website, the Windows and Mac versions and test builds may be offered with every feature unlocked; once subscriptions are switched on, they offer the Free plan. Unlocked use of a test build, the website or a desktop version does not entitle anyone to free use of Pro.',
  },
  // Questions for this app's web page, shown before the shared ones.
  faq: [
    ['What is free, and what does Pro add?', 'Free gives you 3 new quotes every calendar month, with the estimating and sketch tools, the catalog and your customers list. Free quotes are a basic PDF with a small "Made with QuoteLedger" line. QuoteLedger Pro (US $12.99 a month or US $129.99 a year, bought in the iPhone, iPad and Android apps) adds unlimited quotes, your logo, customer signatures, invoices and your own payment link on invoices.'],
    ['What is the free web version?', '<a href="/quoteledger/try/">QuoteLedger in your browser</a> is a small sample for trying it out, and only part of what the free app does: decks, concrete, fencing and roofing, typed in or drawn, about 350 materials and 3 new quotes a month. Your quotes stay in that browser, so save a PDF of each one you need. The free app adds every other trade, the full catalog and your own saved items and prices. Pro adds unlimited quotes, your logo, signatures and invoices. Quotes do not move from the web version to the app.'],
    ['What happens to my quotes if I stop paying for Pro?', 'Nothing is deleted. Everything you already made stays on your device, and you can still open, print, export and back it up, and edit quotes that are not signed. Making new invoices and other Pro-only items pauses, and new quotes go back to 3 a month, until you subscribe again.'],
    ['Where is my data, and how do I back it up?', 'Everything is saved only on your own phone, tablet or computer. We have no copy and cannot get it back for you. Go to Settings &rsaquo; Backups &rsaquo; <i>Back up my data now</i> and save the file somewhere off the device, such as a cloud drive or an email to yourself. Do it regularly: a lost or broken phone with no saved backup file means the data is gone.'],
    ['Do I have to sign in?', 'No. There is no account to make: open the app and start quoting. There is an optional sign-in with your email and a code we send to it, still being tested. It is meant for using one Pro subscription on both your phone and your computer, which is not switched on yet. You sign in once on each device. It never copies your quotes, which stay on the device you made them on, and quoting works with no internet whether you are signed in or not.'],
    ['Does QuoteLedger go online?', 'It works with no signal. When it is online it does two things by itself: about once a day it downloads our public catalog price list from this website (nothing about you or your business is sent, and you can turn it off under Catalog &rsaquo; Price updates), and in the store apps it checks your subscription with Apple or Google. If you choose to sign in, it also contacts our sign-in service. Everything else leaves your device only when you share, export or email it yourself. See the <a href="privacy.html">Privacy Policy</a>.'],
    ['Does QuoteLedger take card payments or verify signatures?', 'No. A payment link is your own link from a payment service you choose; your customer pays that service, and the app never sees card details or whether you were paid. A signature on your screen or on a returned PDF is a record for your files. QuoteLedger does not check who signed and is not a certified e-signature service.'],
  ],
  // The app has an optional sign-in: the shared answers and the delete-your-data page say so (build.mjs).
  account: {
    faq: 'No. You can use everything in the free app without signing up. There is an optional sign-in by email, meant for using one Pro subscription on more than one device. Your quotes and customers are saved only on your own device either way.',
    where: 'Settings &rsaquo; Sign in &rsaquo; Delete my account',
    keeps: 'your email address, a random ID, and a record of your sign-ins (dates, IP address and kind of device)',
  },
  terms: {
    whatItIs: `<p>QuoteLedger (formerly called Job Pricer) is a calculator that produces <b>rough estimates</b> from the information you enter. It is not a quote, bid, guarantee, or engineering, legal, tax, accounting or other professional advice.</p>
<p><b>You are 100% responsible for every price you give anyone.</b> Before quoting, you must review and confirm every cost: materials, quantities, waste, current prices, labor hours and rates, travel and fuel, equipment, delivery, disposal, permits, inspections, taxes, fees, insurance and local building-code requirements. Catalog prices are ballpark figures that may be wrong, out of date or different where you work. Calculations, sketches and the hour predictor can contain mistakes or leave items out.</p>
<p><b>Catalog prices can update by themselves.</b> The standard catalog comes with ballpark prices. A newer price list arrives with app updates and, when your device is online, the App downloads one from our website about once a day. An update changes only standard items whose price you have not changed. It never changes a price you set, and it never changes the prices already on a quote. You can choose Automatically, Ask me first or Off under Catalog &rsaquo; Price updates (also in Settings), and you can undo the last update. Standard prices are our own estimates. They start from typical retail prices, and each month we move them using U.S. government price indexes for each kind of material (the producer price indexes of the U.S. Bureau of Labor Statistics) and, if you choose a state, a U.S. government figure for how prices differ by state. Those figures measure how prices change in general, not what any store charges. No store supplies, endorses or keeps these prices up to date, and the price at a store today can differ. A price list is not a quote or offer from any store, may not match prices where you work, and may stop being published. Check current prices with your supplier before you send a quote.</p>
<p><b>The math is an aid, not advice.</b> Totals, tax, margin, markup, deposit, profit and report figures are arithmetic on the numbers and rates you enter. They are not tax, legal or accounting advice, and the App does not know the tax rules, deposit limits or contract rules where you work.</p>
<p><b>Sketches are estimates.</b> Material lists made from a sketch or from measurements you type are estimates. They depend on what you draw and enter and on general rules of thumb, and they are not engineering, structural design or a substitute for measuring and checking the job site.</p>
<p><b>Signatures.</b> The App can record a signature drawn on your screen, keep a photo or scan of a signed paper copy, and, with Send for signature, make a PDF of the quote with a box that your customer signs and sends back to you outside the App. The App does not check who signed, does not confirm anyone's identity or authority to sign, and does not send, track or certify the signing. It is not a certified, notarized or audited electronic-signature service. Whether a signature obtained in any of these ways is enough for your contract under the law where you work is your responsibility.</p>
<p><b>Payments.</b> The App does not collect, hold or process payments and never sees card or bank details. If you add a payment link, it is your own link from a payment service you choose, and your customer pays that service directly under its terms and fees. Payments shown in the App are the ones you record by hand.</p>
<p><b>Optional sign-in.</b> You can use the App without an account. If you choose to sign in, you give an email address that is yours and type a code we email to it; that creates an account that holds your email address and a random ID, and nothing from your jobs. Keep your email account secure, because anyone who can read your email can sign in as you. You stay signed in on a device until you sign out, delete the App or its data, or delete your account. You can delete your account at any time in the App under Settings &rsaquo; Sign in &rsaquo; Delete my account, or by emailing us. Deleting your account does not cancel a subscription and does not delete anything saved on your device. The sign-in service can be slow, unavailable or discontinued; the App's estimating and quoting do not depend on it. We may close an account that is used to break these Terms or to share Pro with other people.</p>`,
    safetyTitle: 'your business and your jobs',
    safety: `<ul><li>Check every quantity and price against your supplier and the job site before quoting.</li>
<li>Follow building codes, permit and licensing rules, and safety regulations for the work you price. The App does not check them.</li>
<li>You are responsible for holding any contractor, trade or business license, registration, bond and insurance your work requires, and for pulling the permits it needs.</li>
<li>Signatures, signed copies and invoices are tools for your own records. The App does not check that a contract, an electronic signature, a deposit, a cancellation notice, a sales tax charge or an invoice meets the law where you work. Get your own advice.</li>
<li>The App does not process payments. A payment link is one you add from a service you choose, under that service's terms and fees; check that it works and that it is yours. The App cannot see whether a customer paid.</li>
<li>Your jobs, customers, signatures, invoices and prices are stored only on your device. Signing in does not change that: there is no copy on our side, and an account cannot bring them back. If the device is lost, stolen, broken, reset or replaced, or the App or its data is removed, everything is gone unless you saved a backup file somewhere else. Back up regularly (Settings &rsaquo; Backups) and keep the file off the device. The App may remind you. The automatic daily copies it keeps, and the daily backup file the phone and tablet apps save, are on the same device: they do not protect against losing the device and are not a substitute for a copy you keep somewhere else. If your phone's own iCloud or Google backup is turned on, the daily backup file is meant to be included in it, but that backup is run by Apple or Google under your account, not by us; we do not control it and cannot promise that it runs, is complete or can be restored. We cannot recover lost data.</li>
<li>A backup file and the PDFs and spreadsheets you export are not encrypted and contain your customers' details. Keep them somewhere safe and share them only with people you trust.</li></ul>`,
    risks: `<p>Using estimates in your business carries financial and legal risk, including overquoting, underquoting, lost jobs or bids, cost overruns, unpaid work, disputes with customers, contractors or inspectors, disputes about signatures or contracts, a signature that turns out not to be valid or not to be from the person you thought, payments sent to a wrong or broken link, tax mistakes, catalog prices that are wrong or changed by an update, material lists that are short or over, licensing, permit or code problems, and lost data. You accept those risks and are solely responsible for every quote, contract and job.</p>`,
    extraLosses: 'LOST JOBS OR BIDS, OVERQUOTING OR UNDERQUOTING, COST OVERRUNS, UNPAID WORK OR CUSTOMER DISPUTES',
    indemnityFocus: 'any quote, bid, contract or job you prepare or perform',
    licenseUse: 'for use in your own business',
    thirdParty: '<p>Catalog prices and store names (for example, Home Depot) are ballpark figures supplied for convenience; those retailers do not supply, check or endorse them. The price lists the App downloads are prepared by us, not by any retailer.</p><p>Subscriptions are sold and billed by the app store you downloaded the App from (the Apple App Store or Google Play) and checked through RevenueCat, a subscription service working for us. The optional sign-in runs on Supabase, a hosting service working for us, and its sign-in emails are sent by Resend, an email delivery service working for us. A payment service whose link you add to your invoices is chosen by you and is not our service provider; we are not a party to payments between you and your customers.</p>',
  },
  privacy: {
    summary: 'QuoteLedger does not collect, sell or share your business information. Customers, jobs, quotes, signatures, invoices and photos stay on your own device unless you share them yourself. You do not need an account. If you choose to sign in, your email address, a random ID and a record of your sign-ins are kept online, and nothing from your jobs. There are no ads, analytics or tracking in the App. The free web version on our website is counted anonymously, like every page there, and counts that a quote was started, never what is in it. By itself the App only downloads a public catalog price list from our website (which you can turn off) and, in the store apps, checks your subscription.',
    collect: `<p>Your customers, jobs, quotes, signatures, invoices, photos and prices are never sent to us, whether or not you sign in. You can use the App without an account, and then we do not collect personal information through it apart from the subscription check described below.</p>
<p><b>If you choose to sign in</b>, we keep these online so that one Pro subscription can work on more than one of your devices:</p>
<ul><li>your <b>email address</b>;</li>
<li>a <b>random ID</b> made for your account;</li>
<li>a <b>record of your sign-ins</b>: when the account was made and last used, and for each device that is signed in, its IP address and the kind of browser or device it is. The sign-in service makes this record to run and protect the sign-in.</li></ul>
<p>We use them only to sign you in, to check whether your account has Pro, and to keep the sign-in secure. There is no password, and we do not ask for your name or phone number.</p>
<p>Information leaves your device only in these ways, each explained below:</p>
<ul><li><b>When you share or export something yourself</b> (section 3): a quote or invoice PDF, a quote sent for signature, a spreadsheet (CSV or Excel) or a backup file goes where you send it.</li>
<li><b>When you email us yourself</b> (section 4): Email support and Report a problem open your own email app; nothing is sent unless you press send.</li>
<li><b>The catalog price list</b> (section 4): about once a day when online, the App downloads a public price list from our website. The request carries no ID and nothing from the App about you or your business; like any web request, it shows our web host your IP address. You can turn it off.</li>
<li><b>The subscription check</b> (section 4): in the iPhone, iPad and Android apps, once subscriptions are switched on, the App checks your subscription through Apple or Google and RevenueCat.</li>
<li><b>The free web version on our website</b> (section 4): it is counted anonymously, with no ID and nothing you type.</li>
<li><b>The optional sign-in</b> (section 4): only if you choose to sign in. From then on the App contacts our sign-in service to keep you signed in and, on a computer or in a browser, to ask whether your account has Pro.</li></ul>`,
    device: '<p>Customers (names, phone numbers, email and postal addresses, your notes), jobs, estimates, sketches, quotes, signatures, photos and scans of signed quotes, invoices, the payments you record, your business details, logo and payment link, prices, catalog items, settings, the automatic daily backups, a technical error log, the number of quotes made this month, the last answer from the subscription check and, if you sign in, your email address, your account\'s random ID and the keys that keep you signed in are saved on your device (or, for the Windows and Mac versions, in the app\'s private storage in your computer\'s user folder).</p><p><b>Daily backup file and records spreadsheet (phone and tablet apps).</b> Once there is something to keep, the phone and tablet apps also save two files in the App\'s own folder on the device: a backup file, named "QuoteLedger backup.json", and a spreadsheet of your records, named "QuoteLedger records.xlsx". They are written the first time the App is opened each day and again after you change a quote. Each new file replaces the one before, so there is only ever one of each. The backup file holds the same information as a backup you make yourself, including your customers\' details, signatures and signed copies; the spreadsheet lists your quotes, invoices, payments and customers. Neither is encrypted beyond your device\'s own protection. On iPhone and iPad they appear in the Files app under On My iPhone (or iPad) &rsaquo; QuoteLedger; on Android they are kept in the App\'s private storage and leave it only if you press Share. If you have turned on your device\'s own backup, that backup is stored under your own Apple or Google account, under that company\'s terms and privacy policy. On iPhone and iPad, Apple\'s iCloud or computer backup takes everything the App has saved on the device: all of the information listed above, including both files. On Android, Google\'s backup takes the backup file and nothing else from the App. We never receive any of this and have no access to those backups. <i>Erase all data</i> in Settings, or removing the App, deletes the App\'s information and both files from the device; a copy already inside your device\'s own backup is managed in your Apple or Google account settings.</p><p>You are responsible for the customer information you enter and for how you share it, including any privacy duties you owe your own customers.</p>',
    permissions: [
      '<b>Camera and photos:</b> used only when you choose to photograph or pick a signed quote or your logo. The picture is saved smaller, without its location details, on your device and in the backup files you make. We never receive it.',
      '<b>Files and sharing:</b> when you save or send a quote or invoice PDF, a quote for signature, a spreadsheet (CSV or Excel) export or a backup, the App hands the file to your device\'s share sheet or save dialog. Quotes and invoices you share contain your customer\'s details and, if signed, their signature; a backup file contains everything. These files are not encrypted. Where they go next (Mail, Messages, Files, a cloud drive) is your choice and is covered by that service\'s privacy policy. Opening or restoring a file only reads the one file you pick.',
    ],
    rights: 'If you do not sign in, we keep no personal information about you beyond the purchase record described in section 4 and any email you send us, and you control your data directly on your device as described above. If you sign in, you can see your email address in Settings and delete your account there at any time. Depending on where you live (for example California, other U.S. states, or the EU/UK), you may have rights to know, access, correct or delete personal information and to opt out of its sale or sharing; we honor those requests, and we never sell or share it. Email us to make a request. We may ask you to write from the email address on the account, so that nobody else can ask for your information.',
    // In place of the shared sentences (build.mjs): this app has an optional sign-in, so "we do not collect personal
    // information from anyone" would be untrue, and its free web version is counted, so "no analytics" is said of the apps.
    children: '<p>QuoteLedger is a business tool for adults. It is not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.</p>',
    counting: '<p>The iPhone, iPad, Android, Windows and Mac apps contain <b>no advertising, analytics, tracking or data-broker software</b>. The free web version on our website has no advertising either; the only measuring it does is the anonymous counting described above. We do not sell or share your personal information, or use it for targeted advertising.</p>',
    thirdParties: [
      '<b>Catalog price list (our website):</b> about once a day, when the App is opened or brought back to the front while your device is online, it downloads one public file, the standard catalog price list, from blanservicesllc.com. The same file is sent to everyone. The request carries no account, no cookie, no ID for you, your device or your copy of the App, and nothing from your catalog, jobs or customers. Like any web request, it does show the company that hosts our website (GitHub Pages) your IP address, the time and the basic technical details every browser sends; the host may keep those in its ordinary server logs under its own privacy policy. We do not receive those logs and do not use the download to identify or follow anyone. To stop it, choose <b>Off</b> under Catalog &rsaquo; Price updates (or Settings &rsaquo; Catalog prices). <i>Ask me first</i> still downloads the list but changes nothing until you agree.',
      '<b>Subscriptions (iPhone, iPad and Android apps, once switched on):</b> purchases are made with Apple or Google, which handle your payment details; we never see them. RevenueCat, a subscription service working for us, receives a random ID (one created in the App for that install or, if you sign in, the random ID of your account; never your name, email or Apple or Google account name), your subscription status and the store\'s purchase receipt (which product, when, price and currency, store country), your IP address and basic technical details (app version, device model, operating system version, language and region setting). It does not receive your customers or anything else you enter in the App. We use this only to unlock Pro and to keep purchase records. See revenuecat.com/privacy. The website and the Windows and Mac versions do not contact Apple, Google or RevenueCat. If you are signed in there, our sign-in service asks RevenueCat for them whether your account\'s random ID has Pro.',
      '<b>Sign-in (only if you choose it):</b> the sign-in runs on Supabase, a hosting service working for us, on servers in the United States. It receives and keeps your email address, the random ID of your account and the record of your sign-ins described in section 1, and, like any online service, sees your IP address and basic technical details each time the App contacts it. Resend, an email delivery service working for us, receives your email address and the message with the code, to deliver it. Neither receives anything about your customers or jobs, and we do not send you marketing. We keep your account until you delete it. To delete it, use Settings &rsaquo; Sign in &rsaquo; Delete my account in the App, or email us as described at <a href="https://blanservicesllc.com/delete-data/">blanservicesllc.com/delete-data</a>. That removes your email address, the random ID, your sign-ins and the purchase record kept under that ID; ordinary service logs and backups may hold traces for a short time after. See supabase.com/privacy and resend.com/legal/privacy-policy.',
      '<b>Email you send us:</b> <i>Email support</i> opens your own email app addressed to us. <i>Report a problem</i> first shows you exactly what it will put in the email: the app version, the kind of device and browser, your plan, screen and text size, units, whether the App\'s files passed their self-check, and the App\'s technical error log. It never adds your jobs, customers or prices, and you can edit the message before sending. Nothing is sent unless you press send in your email app. If you email us we receive your email address and what you wrote, and use it only to answer you, fix the problem and keep records the law requires. Our email is hosted by Google Workspace. To have your emails, your account or the purchase record deleted, see <a href="https://blanservicesllc.com/delete-data/">blanservicesllc.com/delete-data</a>.',
      '<b>Free web version on our website:</b> like every page of blanservicesllc.com, QuoteLedger in your browser is counted anonymously: once a day your browser sends the date and which page it is, and when you start a quote it sends a note that a quote was started. Nothing else goes with it: no name, account, cookie, device ID, and nothing from your quotes, customers or prices. The totals are kept by Supabase, our database host, which, like any web host, may log technical information such as your IP address. To opt out, open the page once with ?nocount at the end of its address, or turn on Global Privacy Control in your browser. The iPhone, iPad, Android, Windows and Mac apps do not do this.',
      '<b>Your payment link (optional):</b> if you add a link from a payment service, it is printed on your invoices as a button and a QR code. The App never contacts that service and never sees card details or whether a customer paid. Customers who open it deal with the service directly, under its own privacy policy.',
      '<b>App store ratings:</b> in the iPhone, iPad and Android apps, after you finish something the App may now and then show Apple\'s or Google\'s own rating sheet. Your rating goes straight to the store under Apple\'s or Google\'s privacy policy; the App never sees it, and we do not offer anything in return for a rating.',
      '<b>Links you tap:</b> the App can open our website (for example the public Terms of Use and Privacy Policy, or the "Made with QuoteLedger" link on a quote), the App Store or Google Play subscription page, a store\'s or supplier\'s website when you tap <i>Check today\'s price</i> on a catalog item, and your phone or email app when you tap a customer\'s phone number or email address. Those open in your browser or other apps, which have their own privacy practices.',
    ],
  },
};
