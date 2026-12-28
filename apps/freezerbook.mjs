export default {
  slug: 'freezerbook',
  effectiveDate: 'December 28, 2026',
  privacyDate: 'December 26, 2026',   // privacy only; the terms keep effectiveDate
  name: 'FreezerBook',
  tagline: 'Your deer and ten more animals, from the field to the freezer.',
  listing: {
    subtitle: 'Deer & game, field to freezer',
    short: 'Field dress, butcher and freeze deer, elk, hog, fish and more, step by step.',
    description: `Everything that happens after the shot, in one place. FreezerBook walks you from the field to the freezer one clear step at a time, with big buttons you can hit with a gloved (or bloody) knuckle and every step read aloud. Deer gets the full treatment, and ten more animals get their own walk from start to finish.

Made for new and returning hunters and anglers, and for anyone processing a goat or sheep they raised. It works offline in the woods.

GENERAL INSTRUCTIONS, FOR ANY ANIMAL
• 12 guides that work for any animal, fish or bird: before you start, field dress or clean it, cool it fast, skin, pluck or scale, quarter and break it down, cuts and trim, grind, weigh your yield, wrap and label, freeze, store and rotate, thaw and cook

YOUR ANIMAL, START TO FINISH
• Deer: 17 guides in 7 stages, from the field kit and tagging to pressure canning and cooking
• Bear, wild hog, elk, moose, wild turkey, fish, rabbit, squirrel, goat and sheep: each has its own walk, and every step links back to the general step it follows
• What is different about each animal is spelled out: 160°F for bear and wild hog, gloves for rabbit fever, elk and moose quartered where they fall

DEER, IN THE FIELD AND AT HOME
• Field dressing step by step, the gutless method for packing out, and getting a deer cool fast
• Chronic wasting disease: what to watch for and where to find your state's testing and carcass rules
• Hanging and aging, butchering at home or taking it to a processor, grinding, wrapping, and the hide and antlers
• Pressure canning venison the way tested USDA recipes do it, and how to check a jar before you open it

TAP THE DEER
• Tap any part of the deer to see the cuts that come from it and what each is best for
• A yield estimate from live weight, field-dressed weight or chest girth

CUT SHEET FOR YOUR PROCESSOR
• Pick steaks, roasts, grind and sausage, thickness, pack size and fat, then text or email it in one tap

FREEZER, OLDEST FIRST
• Log every package with its animal and date, see what to thaw first, and get a monthly reminder to eat the oldest before it becomes a mystery package
• My animals keeps one record per animal: weights, CWD test for deer, elk and moose, your processor with a Call button, and its packages

EASY TO FIND YOUR PLACE
• Pick up where you left off: your deer and any guide you started wait at the top. Swipe a row left to clear it
• Search every step, guide, cut and state
• Still pictures where they show the step exactly, with the words right under them
• "Where the sources differ" notes when trusted sources disagree, and the sources on every guide
• Bigger or smaller text, your choice

SLIDES
• One step per screen with big Previous, Play and Next buttons that stay in the same place, the screen stays on, and Play reads the step to you

YOURS, ON THIS PHONE
• No account, no ads, works offline
• Back up and restore everything, and export your freezer list and your animals as spreadsheet (CSV) files

FreezerBook teaches; your state's current regulations are the law. Hunting, fishing, butchering and canning involve knives, firearms, cold, raw meat and pressure canners. Follow the safety steps in the app, and follow a tested recipe when you can. For adults 18 and older.

Terms of Use: https://blanservicesllc.com/freezerbook/terms.html
Privacy Policy: https://blanservicesllc.com/freezerbook/privacy.html`,
  },
  about: {
    who: 'New and returning hunters and anglers, and anyone processing a goat or sheep they raised, who want to handle their own meat or hand a processor exactly what they want.',
    highlights: [
      '12 general guides for any animal, then a start-to-finish walk for deer and 10 more: bear, wild hog, elk, moose, turkey, fish, rabbit, squirrel, goat and sheep',
      'Deer\'s 17 guides in 7 stages, field dressing to pressure canning, checked against extension, USDA, CDC and state agency sources',
      'Tap-the-deer cut chart, a yield estimate and a processor cut sheet you can text or email',
      'A freezer list by animal, sorted oldest first, with a monthly reminder',
      'Slides: one step per screen, big buttons, screen kept on, Play reads each step',
      'Pick up where you left off, search, backup and CSV export',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  minorsNote: 'FreezerBook is intended for adults. Minors may use it only under the direct supervision of a parent or guardian who accepts these Terms.',
  // Dec 26: Logan set a one-time $4.99 unlock (price sheet; whole deer and the safety and CWD pages free). The
  // purchase is built (RevenueCat) but nothing is locked yet and the split is not in the code, so the Terms call it
  // planned. When the split is built: drop planned, say what is free, bump effectiveDate and recopy.
  purchases: {
    model: 'free+iap',
    planned: true,
    iap: 'The planned unlock, <b>FreezerBook Full</b>, is a one-time, non-consumable in-app purchase (US $4.99 at the time of writing). It will not be a subscription.',
  },
  terms: {
    whatItIs: `<p>FreezerBook provides general educational information about handling a deer or other animal (wild game, fish, or a goat or sheep you raised): field dressing, cooling, aging, butchering, grinding, wrapping, freezer storage, pressure canning and cooking, plus a cut chart, a yield estimate, a processor cut sheet, a freezer list and a list of state wildlife agencies. Its instructions, weights, temperatures and times are <b>general guidelines drawn from published sources, not guaranteed procedures</b>. Yield figures are estimates; real yields vary with the deer, the shot and the butchering.</p>
<p><b>Canning steps are not a recipe.</b> The App's canning guide describes the general pattern of tested pressure-canning recipes. You must follow a tested, published recipe (such as the USDA Complete Guide to Home Canning, the National Center for Home Food Preservation or your extension office) and your canner's manual exactly. Improperly canned meat can cause botulism, which can be fatal.</p>
<p><b>FreezerBook is not the law.</b> It does not state current seasons, bag limits, tagging and check-in rules, chronic wasting disease (CWD) testing or carcass transport rules, or where hunting is allowed. These differ by state, zone and year and change often. You are responsible for following the current federal, state, tribal and local regulations that apply to you.</p>
<p>Nothing in the App is medical, veterinary, food-safety certification, legal or firearms advice. FreezerBook is independent and is not sponsored by, paid by, endorsed by or affiliated with any wildlife or food-safety agency, university, processor or brand it mentions.</p>
<p><b>Pictures may be AI-generated.</b> Some pictures in FreezerBook may have been made with AI. They are there to help you follow along and may not show every detail correctly, such as where a cut goes, where an organ or gland sits or what good meat looks like. If a picture and the written step do not match, go by the written step. Never decide where to put a knife, or whether meat is safe to eat, based on a picture alone.</p>`,
    safetyTitle: 'knives, raw meat and the outdoors',
    safety: `<ul><li>Read and follow your state's current regulations on tagging, check-in, CWD testing and moving a carcass before you hunt and before you travel with a deer.</li>
<li>Knives and saws cause serious cuts. Cut away from yourself, keep blades sharp and wear cut-resistant gloves.</li>
<li>Wear gloves when field dressing and butchering, and wash well. Do not eat meat from a deer that looked sick, and follow your state's advice on CWD testing.</li>
<li>Cool the carcass quickly and keep meat cold. Cook wild game to a safe internal temperature checked with a food thermometer.</li>
<li>Can meat only in a pressure canner, adjusted for your elevation, following a tested recipe exactly. Never taste food from a jar that lost its seal or shows signs of spoiling.</li>
<li>Treat every firearm as loaded, take care in cold weather and on rough ground, and tell someone where you will be.</li></ul>`,
    risks: `<p>Hunting, butchering and canning involve knives, saws, firearms, heavy lifting, cold, remote terrain, pressure canners, boiling liquids and raw meat that can carry bacteria, parasites and disease, including CWD. These can cause cuts, burns, strain injuries, hypothermia, foodborne illness including botulism, infection, spoiled meat and legal penalties. Following the App's guidance does not remove these risks.</p>`,
    extraLosses: 'LOSS OR SPOILAGE OF MEAT, CARCASSES, HIDES OR ANTLERS, OR FINES AND PENALTIES',
    indemnityFocus: 'any hunting, field dressing, butchering, processing, canning, storage or cooking activity you carry out',
    thirdParty: `<p>The "Watch it done" videos are made by other people and are linked for reference only. We do not make, check or endorse them or their channels, and they may differ from the App's steps; where they do, follow the App's steps.</p>`,
  },
  privacy: {
    summary: 'FreezerBook collects nothing about you. It has no accounts, ads, analytics, tracking or location, and your animals, cut sheet and freezer list stay on your device unless you export them yourself. The store apps will check whether you bought FreezerBook Full once purchases are switched on.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. FreezerBook never uses your location. Nothing you enter leaves your device unless you export or share it yourself (sections 2 and 4), or send us a problem report yourself (section 4), apart from, in the store apps once purchases are switched on, the check of your FreezerBook Full purchase (section 4).</p>',
    device: '<p>Your animals (dates, weights, state, processor name and phone number, CWD notes and your notes), your cut sheet, your freezer list, your progress through the guides, your chosen state and your settings are saved only on your device and are never uploaded. They leave your device only if you export them yourself, as a CSV file (your freezer list or your animals) or a backup file of everything. An export downloads a file on the website or opens your phone\'s share sheet in the app, so you choose where it goes. Restoring a backup only reads the file or text you give it.</p>',
    permissions: [
      '<b>Notifications (optional):</b> used only for the monthly reminder to eat the oldest packages first. It is scheduled on your device; nothing is sent to us.',
      '<b>Read aloud:</b> in the phone apps, steps are spoken by your phone\'s own text-to-speech voice. On the website, Read aloud plays recordings that come from the FreezerBook site itself, fetched only when a step is read; if one can\'t play, your browser\'s own voice reads instead. Nothing you say is recorded, and we do not receive any audio.',
    ],
    thirdParties: [
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      `<b>Watch it done videos:</b> The "Watch it done" videos are links to YouTube. Nothing loads from YouTube until you tap a link; it then opens on YouTube, where YouTube's (Google's) own privacy policy applies, not this one. The videos are made by other people and linked for reference only; we do not make, check or endorse them.`,
      '<b>App store ratings:</b> in the store apps, after you finish something the App may now and then show Apple\'s or Google\'s own rating sheet. Your rating goes straight to the store under Apple\'s or Google\'s privacy policy; the App never sees it, and we do not offer anything in return for a rating. The website never asks.',
      '<b>Sharing you start:</b> when you share a cut sheet, the App hands the text to your phone\'s share sheet, messages or email app, and it goes only to the people you send it to. When you tap Call, your phone app opens with the processor\'s number.',
      '<b>Links out:</b> the App can open state wildlife agency, extension and food-safety websites, the HideTan and DopeSim pages on blanservicesllc.com and the public Terms of Use page in your browser, and can start an email to us. Report a problem in Settings (and the screen shown after a crash) starts an email to us filled in with the app version, the kind of device or browser and, after a crash, the error message; you read it and choose whether to send it. Those use your browser and email app, which have their own privacy practices.',
    ],
  },
};
