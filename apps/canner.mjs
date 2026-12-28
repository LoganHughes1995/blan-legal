// Canner (website app at loganhughes1995.github.io/Canner/). Terms come from the app's safety disclaimer
// (tools/template.html showDisclaimer); the privacy text uses the app's own PRIVACY sentences word for word
// (tools/build_app.py), and Canner's harness checks that each one appears in this privacy page.
export default {
  slug: 'canner',
  effectiveDate: 'December 28, 2026',
  privacyDate: 'December 24, 2026',   // privacy only; the terms keep effectiveDate
  name: 'Canner',
  tagline: 'June\'s step-by-step field guide to safe home canning. Tested recipes only.',
  listing: {
    subtitle: 'June\'s guide to home canning',
    short: 'Learn safe home canning one step at a time with June. Tested recipes only.',
    description: `Learn the method of safe home canning, one clear step at a time, with June. Canner teaches how canning works; the amounts, jar sizes, headspace, times and pressure always come from your tested recipe.

SAFETY FIRST
• Nine steps to read before your first batch, right at the top of the home screen

WHAT ARE YOU CANNING?
• Pick one of 35 foods and Canner chooses the method, then walks you through it start to finish in one flow
• 19 water bath foods: pickles, jams, jellies, fruit, tomatoes, salsa and ketchup
• 13 pressure-canned foods: green beans, corn, carrots, potatoes, soups, chili, broth, beef, venison, chicken, fish and more
• Sauerkraut, kimchi and pickled eggs, which live in the fridge and are not canned at all
• Every step names your food, and its numbers match the general instructions

GENERAL INSTRUCTIONS
• Ten sections, 173 steps: know your gear, pantry staples and spices, garden to kitchen, prep like June, water bath canning, pressure canning, pickles, jam and fruit, tomatoes, vegetables and meals, cool, seal and store, and fix it
• A still picture of June doing it on most steps
• "Play" reads each step in June's voice, at the speed you pick
• Pick what you're canning on Garden, Prep, Water Bath and Pressure, and the picture and notes change to match
• "Watch it done" videos for water bath, pressure, pickles and jam, and tomatoes and vegetables, made by other people and linked for reference only

TOOLS
• A processing timer, a canning-day checklist, a jar inventory and a unit converter
• Reference charts for pressure, altitude and headspace (your tested recipe still has the final say)
• A batch and pantry log and a notebook
• Fix-It: quick answers for unsealed jars, siphoning, cloudy brine, buckled lids, pressure drops and suspect jars
• Search finds foods, steps and tools

YOUR STUFF STAYS YOURS
• Batches, notes, inventory and checklist export as spreadsheets
• Back up to a file and restore it on this phone
• Text size from Small to Extra large, for the whole app
• No account, no ads, no tracking

Canner teaches the method, not a recipe. Low-acid food is pressure-canned only. Always follow a current tested USDA, Extension or Ball recipe, adjusted for your altitude. When in doubt, throw it out.

Terms of Use: https://blanservicesllc.com/canner/terms.html
Privacy Policy: https://blanservicesllc.com/canner/privacy.html`,
  },
  about: {
    who: 'Home canners, new and returning, who want to do it safely with a tested recipe.',
    highlights: [
      'Pick one of 35 foods and follow it start to finish in one flow',
      'Safety first, then general instructions for gear, prep, water bath and pressure canning, storage and fixes',
      'A still picture of June on most steps, and "Play" in June\'s voice',
      'A processing timer, canning-day checklist, jar inventory, unit converter and reference charts',
      'A batch and pantry log and a notebook, with spreadsheet export and backup',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  // Dec 26: Logan set a one-time $1.99 unlock; Dec 28 he raised it to $2.99 (price sheet). Canner has no purchase code yet, so the Terms call it
  // planned. When it is built: drop planned, say what is free, add the purchase check to privacy, bump effectiveDate.
  purchases: {
    model: 'free+iap',
    planned: true,
    iap: 'The planned unlock, <b>Canner Full</b>, is a one-time, non-consumable in-app purchase (US $2.99 at the time of writing). It will not be a subscription.',
  },
  terms: {
    whatItIs: `<p>Canner teaches the <b>method</b> of home canning. It does not replace a tested recipe. Amounts, jar sizes, headspace, processing times, pressure and altitude adjustments must always come from a current tested USDA, Extension or Ball recipe, and your canner manufacturer's instructions.</p>
<p>By continuing you agree you are responsible for following a tested recipe and safe canning practice. BLAN Services, LLC is not responsible for food canned without following tested guidance.</p>
<p><b>Pictures may be AI-generated.</b> Some pictures in Canner may have been made with AI. They are there to help you follow along and may not show every detail correctly, such as headspace, jar and lid parts, how full a canner is or what a gauge reads. Never take an amount, headspace, time or pressure from a picture, and never decide a jar is safe because it looks like one. Go by your current tested recipe and your canner manufacturer's instructions. A canning mistake can cause botulism, which can be fatal.</p>`,
    safetyTitle: 'tested recipes, pressure and botulism',
    safety: `<ul><li>Low-acid food (plain vegetables, beans, soups, meats) is <b>pressure-canned only</b>.</li>
<li>Never use oven, inversion, open-kettle or dishwasher methods.</li>
<li>Botulism can be present with no smell, taste or visible sign. Never taste a suspect jar; when in doubt, throw it out.</li>
<li>Amounts, jar sizes, headspace, processing times, pressure and altitude adjustments always come from a current tested USDA, Extension or Ball recipe, and your canner manufacturer's instructions.</li></ul>`,
    risks: `<p>Home canning involves pressure canners, boiling water and syrups, hot jars, steam and sharp tools, and food that is not processed exactly as a tested recipe says can carry botulism, which can be fatal, and other foodborne illness. These can cause burns, cuts, illness, death and spoiled food. Following the App's guidance does not remove these risks.</p>`,
    extraLosses: 'LOSS OR SPOILAGE OF FOOD, JARS OR EQUIPMENT',
    indemnityFocus: 'any food you can, store, eat, give away or sell',
    thirdParty: `<p>The "Watch it done" YouTube videos are made by other people and linked for reference only; BLAN Services, LLC does not make, check or endorse them, and where one differs from Canner's steps, follow the steps and your tested recipe.</p>`,
  },
  privacy: {
    summary: 'Canner has no account, no sign-in, no ads and no analytics or tracking. What you type into Canner stays on your phone unless you export it or email it yourself.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. Nothing you type leaves your device unless you export it or email it yourself (sections 2 and 4).</p>',
    device: `<p>Your batches, notebook notes, jar inventory, canning-day checklist, saved place in each sequence, and your text size, units and voice speed settings are kept in this browser's storage on this device. They are never sent to us or anyone else. If the app hits an error, the error message is also kept here so you can choose to report it.</p>
<p>"Export spreadsheet (CSV)" on Batches, Notebook, the jar inventory and the checklist, and "Back up my data" in Settings, save a file to your device through your browser. Your data leaves the device only if you then share, upload or move that file yourself. Restoring a backup reads the file you pick, on your phone, and asks before replacing anything.</p>
<p>Delete single batches or notes in the app, or clear this site's data in your browser settings (or remove the home-screen app) to erase everything Canner kept on this device. We hold no copy, so there is nothing for us to delete.</p>`,
    permissions: [],
    thirdParties: [
      `<b>Report a problem and crash reports:</b> "Report a problem" (or "Send crash report" after an error) opens your own mail app with an email to blanservicesllc@blanservicesllc.com, filled in with the app name and version, the screen you were on, the time and, after a crash, the error message. Nothing is sent until you read it and tap Send yourself, and you can edit or delete anything in it first.`,
      `<b>June's voice:</b> "Play" plays June's recorded clips. They come from Canner's own site, the same place as the app, and only download when you tap the button; your phone keeps a copy so they work offline later. If a clip cannot play, nothing is read in its place. Canner never uses your microphone and never records what you say.`,
      `<b>Watch it done videos:</b> The "Watch it done" videos are links to YouTube. Nothing loads from YouTube until you tap a link; it then opens on YouTube, where YouTube's (Google's) own privacy policy applies, not this one.`,
      `<b>Fonts and hosting:</b> Canner's pages, pictures, voice clips and its two typefaces (Bitter and Inter) all come from Canner's own site, served by GitHub Pages. Nothing is loaded from Google Fonts or any other outside service. Like any website, GitHub Pages receives the basic details every browser sends when it asks for a file (such as your IP address and browser type) under GitHub's own privacy policy. Canner sends it nothing you have typed.`,
    ],
  },
};
