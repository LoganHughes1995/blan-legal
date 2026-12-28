export default {
  slug: 'flocktally',
  effectiveDate: 'December 28, 2026',
  name: 'FlockTally',
  tagline: 'A one-tap egg log for backyard flocks, with flock records, hatching, cost per dozen and care guides.',
  listing: {
    subtitle: 'Egg & flock log',
    short: 'Count eggs in one tap, keep flock records and see what a dozen really costs.',
    description: `Count your eggs in one tap and see what a dozen really costs. FlockTally keeps your backyard flock's records on your phone, with no account and no subscription. The hens do the hard part.

ONE-TAP EGG LOG
• Tap + for each egg, type a number, or tap "No eggs today"
• Count by shell color if you like, and mark cracked or thrown-out eggs
• A 7-day strip, your lay rate, and how many days in a row you've counted
• A missed day stays a gap, not a zero, so your lay rate stays honest
• A month calendar of past days: tap any day to fix its count or add a note
• Kids mode: one big egg to tap, and a press-and-hold to leave, so little thumbs stay put

KNOW YOUR FLOCK
• Chickens, ducks and quail, one at a time or as a group
• Age, expected laying age, breed, egg color, coop, status (laying, molting, broody and more) and a photo if you add one
• Health notes, with an egg-hold date you enter from your vet or the label
• Meat birds too: processing age, losses, live and dressed weight, cost per bird and per pound
• Mark birds as gone without losing their records
• Several coops, counted together or apart

HATCHING
• Chicken eggs under a broody hen or in an incubator, day by day: candling, lockdown and hatch day
• Reminders for each, and a record of how many hatched

WHAT A DOZEN REALLY COSTS
• Feed, bedding and other costs, with setup costs kept apart
• Cost per dozen next to the U.S. average store price
• Month and year totals for eggs, feed, costs, sales and net
• A sales and gifts log, and North Carolina's 30-dozen weekly limit for selling without a license, with a carton label

CARE GUIDES FROM EXTENSION, USDA AND CDC
• 12 guides: sick birds and bird flu, collecting and storing eggs, selling eggs, why laying slowed, winter light, molting, broody hens and hatching, feed and water, coop and run space, cold weather, predator-proofing, and town rules and roosters
• Sick birds and bird flu: when to call a vet and who to report to, with tap-to-call numbers
• A problem helper for 24 signs in a bird and 21 egg problems: what each can be linked to, what to do now and when to call. It never diagnoses
• A breed finder for 37 common breeds and crosses, by egg color, comb, legs and more
• Search every guide, sign, breed and tool
• Every guide lists its sources

YOURS, ON THIS PHONE
• No account, no cloud, works offline
• A daily reminder to count, if you want one
• Bigger or smaller text, your choice
• Save a backup and export to a spreadsheet (Excel or CSV) any time

FlockTally is a record keeper, not a veterinarian. For a sick bird, call a vet or your extension office. For adults 18 and older.

Terms of Use: https://blanservicesllc.com/flocktally/terms.html
Privacy Policy: https://blanservicesllc.com/flocktally/privacy.html`,
  },
  about: {
    who: 'Backyard chicken, duck and quail keepers who want their egg count, hatches and costs without a spreadsheet.',
    highlights: [
      'A one-tap egg counter with color counts, cracked eggs and a past-days calendar',
      'Flock records with ages, laying age, status, health notes and gone birds kept',
      'A day-by-day hatching timeline with reminders',
      'Cost per dozen next to the store price, plus a sales and gifts log',
      '12 care guides from extension, USDA and CDC, with sources, a problem helper and a breed finder',
      'A sick-bird and bird flu page with who to call',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  minorsNote: 'FlockTally is intended for adults. Children may use Kids mode only with a parent or guardian who accepts these Terms.',
  // Dec 26: priced at a one-time $4.99 (price sheet). The purchase is built (RevenueCat) but switched off
  // (src/lib/billing.ts paywall). Free for 2 hens (owner, Dec 27, 2026).
  purchases: {
    model: 'free+iap',
    iap: 'The free version keeps records for up to 2 hens. Counting eggs, cost per dozen, the care guides, backups and spreadsheets are free in every version. <b>FlockTally Full</b> is a one-time, non-consumable in-app purchase (US $4.99 at the time of writing) that adds the rest of your flock. It is not a subscription.',
    testing: 'Test builds and the website version may include every feature at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>FlockTally is a record-keeping app with general care information drawn from U.S. Cooperative Extension services, USDA, CDC and state agencies. It <b>is not a veterinarian</b> and does not diagnose, treat or prevent any disease. Figures for space, feed, light, hatching, costs and store prices are general guidelines and can be wrong for your birds, breed, climate or situation.</p>
<p>Egg-sale rules are summarized for North Carolina only and are not legal advice. Rules differ by state, county, town and homeowners association. FlockTally is independent and is not sponsored by or affiliated with any agency, university or company it mentions.</p>
<p><b>Pictures may be AI-generated.</b> Some pictures in FlockTally may have been made with AI. They may not show every detail correctly, such as a breed's colors and comb or what a healthy or sick bird looks like. Never identify a breed, or decide whether a bird is sick or well, based on a picture alone. For a sick or hurt bird, call a licensed veterinarian, your county extension office or your state veterinarian.</p>`,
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
    summary: 'FlockTally collects nothing about you. It has no accounts, ads, analytics or tracking, and your flock records stay on your device. The store apps check whether you bought FlockTally Full once purchases are switched on.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. Nothing leaves your device unless you export it or email us yourself, apart from, in the store apps once purchases are switched on, the check of your FlockTally Full purchase (section 4).</p>',
    device: '<p>Your birds, egg counts, costs, sales, health notes, hatch records, photos you add and settings, including any seller name and address you type for a carton label, are saved on your device. They leave it only when you export them yourself: Backup and export (in Settings) saves a spreadsheet (Excel or CSV) or a backup file, made on your device, and it goes only where you choose to save or send it. Bird photos stay on the device and are left out of backups.</p>',
    permissions: [
      '<b>Photos and camera (optional):</b> used only when you choose to add a picture of a bird. The picture stays on your device.',
      '<b>Notifications (optional):</b> used only for a daily count reminder and hatch-day reminders you turn on. They are scheduled on your device; nothing is sent to us.',
    ],
    thirdParties: [
      '<b>App store ratings:</b> in the store apps, after you finish something the App may now and then show Apple\'s or Google\'s own rating sheet. Your rating goes straight to the store under Apple\'s or Google\'s privacy policy; the App never sees it, and we do not offer anything in return for a rating. The website never asks.',
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      '<b>Problem and crash reports:</b> Report a problem (in Settings) and Send a crash report (after something goes wrong) open your own email app with a message to us filled in: the app version, the screen, the date and time, the kind of device (on the website, the description your browser gives of itself) and, after a crash, the error message and the first lines of where it happened. Your flock records are not included. You read the email and choose whether to send it; nothing is sent on its own.',
      '<b>Read aloud (website):</b> plays recorded clips that come from FlockTally\'s own site, only when you tap it. Nothing is recorded and the microphone is never used.',
      '<b>Links out:</b> care guides link to extension, USDA, CDC and state pages, which open in your browser; phone numbers open your phone app; Contact starts an email to us. Those apps and sites have their own privacy practices.',
    ],
  },
};
