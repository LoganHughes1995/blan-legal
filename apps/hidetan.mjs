export default {
  slug: 'hidetan',
  effectiveDate: 'December 20, 2026',
  name: 'HideTan',
  tagline: 'Step-by-step hide tanning guide, calculators and project tracker.',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Tan deer hides & furs at home",
    short: "Step-by-step guides to tan deer hides, furs and buckskin at home. Works offline.",
    description: `Turn your deer hide into soft leather or a hair-on rug you'll keep for years. HideTan walks you through every step, from fleshing to finishing, for the animal you have and the method that suits it.

Made for hunters, trappers and homesteaders who don't want to waste a good hide. It works offline in the barn or the shop, and keeps your projects on your phone.

FIND THE RIGHT METHOD
• Pick your animal and answer up to six quick questions: hair on or off, what you want to make, chemicals or natural, time and experience
• Get your top 3 methods, with the reasons for each

11 STEP-BY-STEP METHODS
• Salt and alum, commercial bath tans and brush-on tans
• Brain-tan and egg-yolk buckskin, wet or dry scrape, and hair-on brain or egg tans
• Bark (vegetable) tan, rawhide, glycerin preserving for snakes, and fish skin
• Every step has clear instructions, tips, what to watch for, a "done when" check and safety notes, with a still picture where one shows that exact step, and Read aloud in the web version

35 NORTH AMERICAN ANIMALS
Deer to snakes: size, thickness, fat, difficulty, prime season, best methods, best uses, hazards and legal notes.

TOOLS THAT DO THE MATH
• 12 calculators for salt, alum, acid, bath volume and more, sized to your hide, in US or metric units
• Step timers and reminders so you don't miss a soak
• Track each project with a checklist, pH and temperature log and photo notes

FIX IT WHEN IT GOES WRONG
27 common problems, including hair slip, stiff spots, holes, pH drift, smells and bugs, with causes, fixes and how to prevent them.

Free to start: the method finder, safety, gear, animal guide, glossary and the full Salt and Alum and Rawhide guides, with project tracking for those two methods. HideTan Full is a one-time unlock, not a subscription: every method, all calculators, project tracking for every method and the troubleshooting guide.

Tanning uses salt, acids and other chemicals. Follow the safety steps in the app and the product labels, and check your local hunting and trapping rules. For adults 18 and older.

Terms of Use: https://blanservicesllc.com/hidetan/terms.html
Privacy Policy: https://blanservicesllc.com/hidetan/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Hunters, trappers and homesteaders who don't want to waste a good hide.",
    highlights: [
      "A method finder that suggests the best 3 methods for your animal and what you want to make",
      "11 step-by-step methods, from salt and alum to brain-tan buckskin",
      "35 North American animals, with difficulty, prime season, best methods and hazards",
      "12 calculators, soak timers and a project tracker with a pH and temperature log",
      "27 common problems, like hair slip and stiff spots, with causes and fixes",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  minorsNote: 'HideTan is intended for adults. Minors may tan hides only under the direct supervision of a parent or guardian who accepts these Terms.',
  purchases: {
    model: 'free+iap',
    iap: 'The free version includes the method finder, safety information, gear lists and a sample of complete guides. <b>HideTan Full</b> is a one-time, non-consumable in-app purchase (US $7.99 at the time of writing) that unlocks every guide and tool. It is not a subscription. Content may change or be added over time.',
    testing: 'Test builds and the website version may include every guide at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>HideTan provides general educational information about hide tanning: step-by-step guides, calculators, timers and a project tracker. Its instructions, amounts and times are <b>starting guidelines, not guaranteed procedures</b>. Every hide, animal, climate, water supply and product is different, and results are never guaranteed.</p>
<p>Nothing in the App is professional, medical, chemical-safety, veterinary or legal advice. Calculators and timers are planning aids based on commonly published ratios and can be wrong for your hide, water, temperature or product. HideTan is independent and is not sponsored by, paid by, endorsed by or affiliated with any manufacturer, retailer or brand it mentions.</p>`,
    safetyTitle: 'tools, chemicals and animal tissue',
    safety: `<ul><li>Read and follow every product label and Safety Data Sheet (SDS). Where a label differs from the App, follow the label.</li>
<li>Wear eye protection, chemical-resistant gloves and protective clothing, and work with good ventilation. Keep chemicals, blades and hides away from children and pets.</li>
<li>Raw hides and wild animals can carry disease and parasites. Wash well, and see a doctor for deep cuts, bites or any illness after handling animals, and tell them what you were handling.</li>
<li>If a chemical gets in your eyes, flush with clean water right away and get medical help. For swallowed or inhaled chemicals call 911 or, in the U.S., Poison Help at 1-800-222-1222.</li>
<li>Hunting, trapping, salvage, possession, transport and sale of animals, hides and parts are regulated by federal, state and tribal laws. Dispose of chemicals and animal waste legally.</li></ul>`,
    risks: `<p>Hide tanning involves sharp knives and fleshing tools, pressure washers, fire and smoke, caustic and acidic chemicals, salt and alum, heavy lifting, and raw animal tissue that can carry disease. These can cause cuts, burns, chemical injury, eye damage, infection, allergic reaction, illness and property damage, and a hide can be ruined. Following the App's guidance does not remove these risks.</p>`,
    extraLosses: 'LOSS OF HIDES, MATERIALS OR TROPHIES',
    indemnityFocus: 'any tanning, chemical use or disposal you carry out',
  },
  privacy: {
    summary: 'HideTan collects nothing about you. It has no accounts, ads, analytics or tracking, and your projects and notes stay on your device unless you export them yourself. The store apps check whether you bought HideTan Full.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. The only information that leaves your device is, in the store apps once purchases are switched on, the check of your HideTan Full purchase (section 4).</p>',
    device: '<p>Your projects, project logs, notes, favorites, timers, photos you add and settings are saved on your device. They leave your device only if you export them yourself, as CSV files or a backup file of everything. An export downloads a file in the web version or opens your device\'s share sheet in the apps, so you choose where it goes. Restoring a backup only reads the file you choose.</p>',
    permissions: [
      '<b>Photos and camera (optional):</b> used only when you choose to add a picture to a project. The picture stays on your device.',
      '<b>Notifications (optional):</b> used only for timers and reminders you set. They are scheduled on your device; nothing is sent to us.',
    ],
    thirdParties: [
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      '<b>Read aloud (web version, only when you tap it):</b> the step voiceovers are recordings that come from the HideTan website itself, like the rest of its pages. Nothing you say or do is recorded or sent anywhere.',
      '<b>Links out:</b> Settings opens the public Terms of Use page in your browser and can start an email to us. Report a problem (and the crash screen) starts an email to us filled in with the app version, the kind of device and, after a crash, the error message; you read it and choose whether to send it. Those use your browser and email app, which have their own privacy practices.',
    ],
  },
};
