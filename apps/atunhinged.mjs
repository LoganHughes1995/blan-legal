import { trailRisk } from './appamap.mjs';

export default {
  slug: 'atunhinged',
  unlisted: 'ATUnhinged is no longer being made and is not coming to the stores.', // the owner stopped this one (Dec 27, 2026); its pages stay for old copies that link to them
  name: 'ATUnhinged',
  tagline: 'A comedy survival game: hike the Appalachian Trail from Springer Mountain to Katahdin.',
  audience: 'general',
  purchases: { model: 'free' },
  terms: {
    whatItIs: `<p>ATUnhinged is a <b>fictional comedy game</b>. Characters, events, prices, encounters and cell-service coverage are made up or exaggerated for gameplay. Trail distances, shelter locations and conditions are approximate and fictionalized. Survival choices in the game are jokes and game mechanics, not advice: <b>never make a real-world decision based on the game</b>.</p>
<p>ATUnhinged is not affiliated with or endorsed by the Appalachian Trail Conservancy, the National Park Service or any trail organization. Any resemblance of a character to a real person is coincidental.</p>`,
    safetyTitle: 'real hiking',
    safety: `<ul><li>If the game inspires a real hike, plan it with current official sources (the Appalachian Trail Conservancy, the National Park Service, the land manager and local trail clubs).</li>
<li>Carry real navigation, enough water, food and gear, treat all water, tell someone your plan, and follow Leave No Trace and all regulations.</li></ul>`,
    risks: trailRisk,
    indemnityFocus: 'any hike or trip you take',
  },
  privacy: {
    summary: 'ATUnhinged collects nothing. Your saved game, endings and achievements stay on your device. No accounts, ads, analytics or tracking.',
    collect: '<p>Nothing. We do not receive, store, sell or share any information about you or how you play.</p>',
    device: '<p>Your saved run, endings, achievements, best score and settings are saved on your device.</p>',
    permissions: [],
    thirdParties: [
      '<b>Fonts:</b> the web version loads its typefaces from Google Fonts, which receives your IP address and browser details when the fonts download. See policies.google.com/privacy.',
    ],
  },
};
