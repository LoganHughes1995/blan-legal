export default {
  slug: 'hidetan',
  name: 'HideTan',
  tagline: 'Step-by-step hide tanning guide, calculators and project tracker.',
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
    summary: 'HideTan collects nothing about you. It has no accounts, ads, analytics or tracking, and your projects and notes stay on your device. The store apps check whether you bought HideTan Full.',
    collect: '<p>We do not receive, store, sell or share any information about you or how you use the App. The only information that leaves your device is, in the store apps once purchases are switched on, the check of your HideTan Full purchase (section 4).</p>',
    device: '<p>Your projects, notes, timers, photos you add and settings are saved on your device.</p>',
    permissions: [
      '<b>Photos and camera (optional):</b> used only when you choose to add a picture to a project. The picture stays on your device.',
      '<b>Notifications (optional):</b> used only for timers and reminders you set. They are scheduled on your device; nothing is sent to us.',
    ],
    thirdParties: [
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      '<b>Links out:</b> Settings opens the public Terms of Use page in your browser and can start an email to us. Those use your browser and email app, which have their own privacy practices.',
    ],
  },
};
