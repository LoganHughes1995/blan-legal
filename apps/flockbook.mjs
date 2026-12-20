export default {
  slug: 'flockbook',
  effectiveDate: 'December 20, 2026',
  name: 'FlockBook',
  tagline: 'A one-tap egg log for backyard flocks, with flock records, cost per dozen and care guides.',
  listing: {
    subtitle: 'Egg & flock log',
    short: 'Count eggs in one tap, keep flock records, see what a dozen really costs, and read trusted care guides.',
    description: `Count your eggs in one tap and see what a dozen really costs. FlockBook keeps your backyard flock's records on your phone, with no account and no subscription.

ONE-TAP EGG LOG
• Tap + for each egg, or "No eggs today"
• Count by shell color if you like, and mark cracked or thrown-out eggs
• A missed day stays a gap, not a zero, so your lay rate stays honest
• Kids mode: one big egg to tap, nothing else to wander into

KNOW YOUR FLOCK
• Hens, roosters, ducks and quail, one at a time or as a group
• Age, expected laying age, breed, egg color and status (laying, molting, broody, resting)
• Meat birds too: processing age, losses, live and dressed weight, cost per bird and per pound
• Mark birds as gone without losing their records
• Several coops, counted together or apart

WHAT A DOZEN REALLY COSTS
• Feed, bedding and other costs, with setup costs kept apart
• Cost per dozen next to the store price
• Month and year totals for eggs, feed, costs, sales and net
• A sales and gifts log, and North Carolina's 30-dozen weekly limit for selling without a license

CARE GUIDES FROM EXTENSION, USDA AND CDC
• Why laying slowed down, winter light, molting, broody hens and hatching, feed, coop space, cold weather, predators
• Sick birds and bird flu: when to call a vet and who to report to, with tap-to-call numbers
• Every guide lists its sources

YOURS, ON THIS PHONE
• No account, no cloud, works offline
• Save a backup and export to a spreadsheet (Excel or CSV) any time

FlockBook is a record keeper, not a veterinarian. For a sick bird, call a vet or your extension office. For adults 18 and older.

Terms of Use: https://blanservicesllc.com/flockbook/terms.html
Privacy Policy: https://blanservicesllc.com/flockbook/privacy.html`,
  },
  about: {
    who: 'Backyard chicken, duck and quail keepers who want their egg count and costs without a spreadsheet.',
    highlights: [
      'A one-tap egg counter with color counts and cracked eggs',
      'Flock records with ages, laying age, status and gone birds kept',
      'Cost per dozen next to the store price, plus a sales and gifts log',
      'Care guides from extension, USDA and CDC, with sources',
      'A sick-bird and bird flu page with who to call',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  minorsNote: 'FlockBook is intended for adults. Children may use Kids mode only with a parent or guardian who accepts these Terms.',
  // No price is set and nothing is sold yet (src/lib/billing.ts paywall is off). When the owner sets a price and
  // switches purchases on: model 'free+iap', with iap text from the app's unlock screen (free keeps up to 2 hens;
  // FlockBook Full, one time, adds the rest; counting eggs, cost per dozen, care guides, backups and spreadsheets
  // always free), then bump effectiveDate and recopy.
  purchases: { model: 'free' },
  terms: {
    whatItIs: `<p>FlockBook is a record-keeping app with general care information drawn from U.S. Cooperative Extension services, USDA, CDC and state agencies. It <b>is not a veterinarian</b> and does not diagnose, treat or prevent any disease. Figures for space, feed, light, hatching, costs and store prices are general guidelines and can be wrong for your birds, breed, climate or situation.</p>
<p>Egg-sale rules are summarized for North Carolina only and are not legal advice. Rules differ by state, county, town and homeowners association. FlockBook is independent and is not sponsored by or affiliated with any agency, university or company it mentions.</p>`,
    safetyTitle: 'birds, eggs and sick birds',
    safety: `<ul><li>Wash your hands with soap and water after touching birds, eggs or anything in their area. CDC advises that children under 5 not handle poultry.</li>
<li>For a sick, hurt or dying bird, call a licensed veterinarian, your county extension office or your state veterinarian. Suspected bird flu must be reported; the USDA sick bird hotline is 1-866-536-7593.</li>
<li>Refrigerate eggs and cook them until the white and yolk are firm. Follow medicine labels and your veterinarian for any egg withdrawal time.</li>
<li>Never hang a heat lamp by its cord. Keep cords and lamps away from birds, water and bedding.</li>
<li>Check your state and local rules before you sell eggs or keep birds.</li></ul>`,
    risks: `<p>Keeping poultry and handling eggs involves real risks, including Salmonella and other illness, bird flu, injuries from birds and equipment, coop fires, predators, and food safety risks from eggs. Birds can sicken or die whatever you do. Following the App's guidance does not remove these risks.</p>`,
    extraLosses: 'LOSS OF BIRDS, EGGS OR RECORDS',
    indemnityFocus: 'your flock, eggs you sell or give away, and any care you give your birds',
  },
  privacy: {
    summary: 'FlockBook collects nothing about you. It has no accounts, ads, analytics or tracking, and your flock records stay on your device. The store apps check whether you bought FlockBook Full once purchases are switched on.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. Nothing leaves your device unless you export it or email us yourself, apart from, in the store apps once purchases are switched on, the check of your FlockBook Full purchase (section 4).</p>',
    device: '<p>Your birds, egg counts, costs, sales, health notes, hatch records, photos you add and settings, including any seller name and address you type for a carton label, are saved on your device. They leave it only when you export them yourself: Backup and export (in Settings) saves a spreadsheet (Excel or CSV) or a backup file, made on your device, and it goes only where you choose to save or send it. Bird photos stay on the device and are left out of backups.</p>',
    permissions: [
      '<b>Photos and camera (optional):</b> used only when you choose to add a picture of a bird. The picture stays on your device.',
      '<b>Notifications (optional):</b> used only for a daily count reminder and hatch-day reminders you turn on. They are scheduled on your device; nothing is sent to us.',
    ],
    thirdParties: [
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      '<b>Problem and crash reports:</b> Report a problem (in Settings) and Send a crash report (after something goes wrong) open your own email app with a message to us filled in: the app version, the screen, the date and time, the kind of device (on the website, the description your browser gives of itself) and, after a crash, the error message and the first lines of where it happened. Your flock records are not included. You read the email and choose whether to send it; nothing is sent on its own.',
      '<b>Read aloud (website):</b> plays recorded clips that come from FlockBook\'s own site, only when you tap it. Nothing is recorded and the microphone is never used.',
      '<b>Links out:</b> care guides link to extension, USDA, CDC and state pages, which open in your browser; phone numbers open your phone app; Contact starts an email to us. Those apps and sites have their own privacy practices.',
    ],
  },
};
