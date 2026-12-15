export default {
  slug: 'wonderhouse',
  name: 'Wonder House: Kids Science',
  tagline: 'A playful house of discovery for kids ages 5 to 8, with real-world activities for grown-ups to share.',
  audience: 'kids',
  purchases: {
    model: 'free+iap',
    iap: 'The free version includes two complete rooms. <b>Unlock all rooms</b> is a one-time, non-consumable in-app purchase (US $3.99 at the time of writing). It is offered only in the grown-ups area, behind a parent gate, so children cannot buy it. It is not a subscription.',
    testing: 'Test builds and the website version may include every room at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>Wonder House: Kids Science is an educational app for children ages 5 to 8, meant to be enjoyed with a grown-up. It contains simulations (for example, mixing in the kitchen, building, gardening and games) and suggestions for real-world activities. Simulations are simplified and are not instructions to repeat in real life without an adult. Educational content is general information, not professional, medical, nutritional or safety advice.</p>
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
    summary: 'Wonder House: Kids Science collects no personal information from children or anyone else. Progress, badges and photos are saved only on your device. No ads, analytics, tracking, chat or social features.',
    collect: '<p>None. The App does not ask for a name, email address, birthday, location, contacts or any other personal information, and it does not send any information about how it is used to us or to anyone else.</p>',
    device: '<p>To remember your child\'s progress the App saves discoveries, dishes, builds, badges, daily missions, saved designs, settings (such as read-aloud and sound) and any photos a grown-up adds. You can erase it all in Grown-ups &rsaquo; Erase all progress.</p>',
    permissions: [
      '<b>Camera and photos (grown-ups only, optional):</b> used only when a grown-up taps "Add a photo" after a real-world activity. The photo is shrunk and saved on the device only. We recommend not photographing children\'s faces.',
      '<b>Read-aloud:</b> uses your device\'s built-in text-to-speech to read the App\'s own words. The App never uses the microphone and never records your child.',
    ],
    thirdParties: [
      '<b>Purchases:</b> the one-time unlock is sold and processed by Apple or Google. To check whether it was bought, the App asks Apple\'s or Google\'s own purchase system on the device; no information is sent to us or to any other company.',
    ],
    children: `<p>Wonder House: Kids Science is designed for children ages 5 to 8. It is built to comply with the U.S. Children's Online Privacy Protection Act (COPPA), Apple's Kids Category rules and the Google Play Families Policy. Because we do not collect personal information from children, there is nothing for us to review, share or delete. If we ever add a feature that would collect personal information from children, we will update this policy first and obtain verifiable parental consent before any collection begins. Parents may contact us at any time with questions.</p>`,
  },
};
