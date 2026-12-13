const trailRisk = `<p>Hiking and backpacking, including on the Appalachian Trail, are dangerous activities that can cause serious injury, illness or death. Risks include falls, steep and rocky terrain, river and stream crossings, lightning, hypothermia, heat illness, dehydration, contaminated water, wildlife (including bears, snakes and ticks that carry disease), getting lost, lack of cell service, delayed rescue, vehicle traffic at road crossings, and the actions of other people. Trail routes, shelters, water sources, parking, roads and town services change, close or move without notice.</p>`;
export { trailRisk };

export default {
  slug: 'at-map',
  name: 'AT Map',
  tagline: 'A funny, friendly illustrated map of the Appalachian Trail, Springer Mountain to Katahdin.',
  audience: 'general',
  purchases: {
    model: 'free+iap',
    iap: 'AT Map is supported by banner ads in the iPhone and Android apps. <b>Remove Ads</b> is an optional one-time, non-consumable in-app purchase (US $2.99 at the time of writing) that turns the ads off. It is not a subscription. We do not choose or endorse the advertisers; ads are provided by Google AdMob, and a purchase or click on an ad is between you and the advertiser.',
    testing: 'Test builds may show test ads or no ads, and the website version shows no ads.',
  },
  terms: {
    whatItIs: `<p>AT Map is an illustrated, humorous map of the Appalachian Trail for <b>entertainment and trip-planning inspiration only</b>. Mileages, elevations, water sources, shelter capacities, access points, parking and town services are approximate, simplified and may be out of date. Characters, jokes and stories are fictional. The virtual hike is a game.</p>
<p><b>AT Map is not a navigation tool.</b> Do not use it to navigate, to find water or shelter, or to make safety decisions. AT Map is not affiliated with or endorsed by the Appalachian Trail Conservancy, the National Park Service, the U.S. Forest Service or any trail club, and uses no official logos or blazes.</p>`,
    safetyTitle: 'on the trail',
    safety: `<ul><li>Before any hike, check current official sources (the Appalachian Trail Conservancy, the National Park Service, the land manager and local trail clubs) for route, closures, water, weather, permits and regulations.</li>
<li>Carry a real map and compass or a dedicated navigation device, and know how to use them. Tell someone your plan.</li>
<li>Carry enough water, food, clothing and gear for the conditions, and treat all water.</li>
<li>Follow Leave No Trace principles and all regulations, including food-storage and camping rules.</li></ul>`,
    risks: trailRisk,
    indemnityFocus: 'any hike or trip you take',
    thirdParty: '<p>State borders are simplified from Natural Earth (public domain). The trail route is simplified from the NPS Appalachian National Scenic Trail / ATC official route centerline, credited with thanks; those organizations do not endorse the App.</p>',
  },
  privacy: {
    summary: 'We collect nothing about you, and your passport stamps, virtual hike and settings stay on your device. The iPhone and Android apps show banner ads from Google AdMob, which receives device information to show and measure ads (personalized only if you allow it). Remove Ads turns them off.',
    collect: '<p>We (BLAN Services) do not receive, store, sell or share any information about you or how you use the App. In the iPhone and Android apps, the advertising and purchase services in section 4 receive information directly.</p>',
    device: '<p>Your Trail Passport stamps, virtual-hike progress, season and unit settings are saved on your device.</p>',
    permissions: [
      '<b>Sharing:</b> when you share a postcard, the App hands the image to your device\'s share sheet; where it goes next is your choice.',
    ],
    thirdParties: [
      '<b>Advertising (iPhone and Android apps):</b> Google AdMob shows the banner ads. To show, limit and measure ads and prevent fraud it receives your IP address (and the approximate location it implies), device and app information, ad interactions and, only where you allow it, your device\'s advertising ID. See policies.google.com/technologies/ads.',
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us (only for Remove Ads), receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
    ],
    ads: '<p><b>Ads and your choices.</b> The iPhone and Android apps show banner ads from Google AdMob. The website version has no ads. On iPhone, ads are personalized only if you tap <i>Allow</i> when the App asks to track; otherwise they are not, and you can change this in Settings &rsaquo; Privacy &amp; Security &rsaquo; Tracking. On Android you can delete or reset your advertising ID in Settings &rsaquo; Privacy &rsaquo; Ads. In the EU, UK and Switzerland the App asks for your consent first, and you can change it from the menu (Ad privacy choices). Ads are never shown to people who buy Remove Ads. We do not sell your personal information, and AT Map is not directed to children.</p>',
  },
};
