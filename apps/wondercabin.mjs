export default {
  slug: 'wondercabin',
  effectiveDate: 'December 28, 2026',
  name: 'Wonder Cabin: Kids Science',
  tagline: 'A playful cabin of discovery for kids ages 5 to 8, with real-world activities for grown-ups to share.',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Mix, cook & build at home",
    short: "Mix, cook and build in a pretend cabin, then try real science at home. Ages 5-8",
    description: `A cozy cabin full of science for kids ages 5 to 8. Kids mix, cook and build in a pretend cabin, then do the real thing at home with a grown-up.

Every activity starts with a guess, so kids learn to wonder first and find out second. Everything can be read aloud, with big buttons and picture choices for early readers.

SCIENCE LAB
Pour, stir, shake, wait or freeze kitchen-safe ingredients, guess what will happen, then watch. 28 discoveries, from fizzy volcanoes to oobleck and rock candy.

KITCHEN
Follow one of 19 recipes, make it your own way, or mix any of 42 ingredients and bake, boil, fry, blend or freeze them. See why food browns, melts and bubbles, and why some foods must be cooked.

WORKSHOP
Build a craft-stick bridge and load it with pennies, aim a catapult, float a foil boat through waves and wind, and build and paint a birdhouse to see who moves in.

GAME ROOM
Nine science games: sink or float, magnets, solid-liquid-gas, living or not, memory match, put it in order, color mixing and a balance scale.

GARDEN
Plant, water, shade, compost and weed six garden beds, then wait for the bees and harvest.

TRY IT FOR REAL
Check off what's in your kitchen and get simple projects to do together, with grown-up steps clearly marked. Snap a photo when you're done.

MY ROOM
A science notebook with every discovery, dish, build, photo and badge.

FOR GROWN-UPS
• Free to try: the Science Lab, Kitchen and My Room. One purchase unlocks every room, with no subscription
• No ads, no accounts and no data collection. Progress stays on your device
• Purchases and grown-up settings sit behind a parent gate
• Real-world activities use common kitchen supplies and always need an adult

Terms of Use: https://blanservicesllc.com/wondercabin/terms.html
Privacy Policy: https://blanservicesllc.com/wondercabin/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Kids ages 5 to 8, and the grown-ups who do the real-world projects with them.",
    highlights: [
      "A science lab, kitchen, workshop, game room and garden to explore",
      "Every activity starts with a guess, so kids learn to wonder first and find out second",
      "Real projects to try at home with common kitchen supplies, with the grown-up steps clearly marked",
      "Read-aloud text, big buttons and picture choices for early readers",
      "No ads, no accounts and no data collection, with purchases behind a parent gate",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'kids',
  purchases: {
    model: 'free+iap',
    iap: 'The free version includes three rooms: the Science Lab, the Kitchen and My Room. <b>Unlock all rooms</b> is a one-time, non-consumable in-app purchase (US $3.99 at the time of writing). It is offered only in the grown-ups area, behind a parent gate, so children cannot buy it. It is not a subscription.',
    testing: 'Test builds and the website version may include every room at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>Wonder Cabin: Kids Science is an educational app for children ages 5 to 8, meant to be enjoyed with a grown-up. It contains simulations (for example, mixing in the kitchen, building, gardening and games) and suggestions for real-world activities. Simulations are simplified and are not instructions to repeat in real life without an adult. Educational content is general information, not professional, medical, nutritional or safety advice.</p>
<p>The App has no ads, no chat, no social features and no links out of the App for children. The grown-ups area, including the only purchase, is protected by a parent gate.</p>`,
    safetyTitle: 'real-world activities',
    safety: `<ul><li>An adult must supervise every real-world activity the App suggests, including cooking, building, crafts, gardening and outdoor play.</li>
<li>Adults should handle anything hot, sharp or electrical, tools, and cleaning or garden products. Check for food allergies before any cooking or tasting activity.</li>
<li>Small parts, seeds, beads and similar materials are choking hazards for young children.</li>
<li>Decide whether an activity is right for your child's age, abilities and health, and for your space.</li></ul>`,
    risks: `<p>Real-world activities suggested by the App, such as cooking, building, crafts, gardening and play, carry risks of cuts, burns, falls, choking, allergic reaction, illness and property damage. The parent or guardian decides whether and how to do any activity and is responsible for supervision.</p>`,
    indemnityFocus: 'any real-world activity you or your child carry out',
  },
  privacy: {
    summary: 'Wonder Cabin: Kids Science collects no personal information from children or anyone else. Progress, badges and photos are saved only on your device. No ads, analytics, tracking, chat or social features.',
    collect: '<p>None. The App does not ask for a name, email address, birthday, location, contacts or any other personal information, and it does not send any information about how it is used to us or to anyone else.</p>',
    device: '<p>To remember your child\'s progress the App saves discoveries, dishes, builds, badges, daily missions, saved designs, settings (such as read-aloud and sound) and any photos a grown-up adds. You can erase it all in Grown-ups &rsaquo; Erase all progress.</p>',
    permissions: [
      '<b>Camera and photos (grown-ups only, optional):</b> used only when a grown-up taps "Add a photo" after a real-world activity. The photo is shrunk and saved on the device only. We recommend not photographing children\'s faces.',
      '<b>Read-aloud:</b> uses your device\'s built-in text-to-speech to read the App\'s own words. The App never uses the microphone and never records your child.',
    ],
    thirdParties: [
      '<b>Purchases:</b> the one-time unlock is sold and processed by Apple or Google. To check whether it was bought, the App asks Apple\'s or Google\'s own purchase system on the device; no information is sent to us or to any other company.',
    ],
    children: `<p>Wonder Cabin: Kids Science is designed for children ages 5 to 8. It is built to comply with the U.S. Children's Online Privacy Protection Act (COPPA), Apple's Kids Category rules and the Google Play Families Policy. Because we do not collect personal information from children, there is nothing for us to review, share or delete. If we ever add a feature that would collect personal information from children, we will update this policy first and obtain verifiable parental consent before any collection begins. Parents may contact us at any time with questions.</p>`,
  },
};
