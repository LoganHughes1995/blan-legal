const trailRisk = `<p>Hiking and backpacking, including on the Appalachian Trail, are dangerous activities that can cause serious injury, illness or death. Risks include falls, steep and rocky terrain, river and stream crossings, lightning, hypothermia, heat illness, dehydration, contaminated water, wildlife (including bears, snakes and ticks that carry disease), getting lost, lack of cell service, delayed rescue, vehicle traffic at road crossings, and the actions of other people. Trail routes, shelters, water sources, parking, roads and town services change, close or move without notice.</p>`;
export { trailRisk };
import { fishingRisk } from './snagmap.mjs';

export default {
  slug: 'appamap',
  effectiveDate: 'December 28, 2026',
  name: 'AppaMap',
  tagline: 'A funny, friendly illustrated map of the Appalachian Trail, Springer Mountain to Katahdin.',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Funny painted map, GA to Maine",
    short: "A funny, hand-painted map of the whole trail, with a virtual thru-hike to join.",
    description: `The whole Appalachian Trail, Springer Mountain to Katahdin, on one funny, hand-painted map. Zoom from all 14 states down to a single shelter, and meet the trail one joke at a time.

For anyone who has hiked it, dreams about it, or just loves a good map. Everything is built in, so it works with no signal.

EXPLORE 532 REAL PLACES
• Landmarks, shelters, water, gaps and trail towns, each with its own card and story
• Mile, elevation, water, shelter size, and the next shelter and town
• Town cards for where to eat, resupply, sleep and shower
• 105 popular trail access points with road and parking notes
• Search by name, mile, nearby city, state or park

TAKE A VIRTUAL THRU-HIKE
• Your hiker walks the trail at a real thru-hiker's pace, about 12 miles a day
• Tap him to see where he is, how far he's come, the miles to Katahdin and a joke for every day of the hike
• Or move him to match a real hiker you're following

COLLECT AND SHARE
• Stamp your Trail Passport state by state
• Share a postcard from any landmark
• Watch the map change with the seasons, from spring green to fall color and winter snow
• An elevation profile you can scrub along the whole trail

FISHING MAPS
A one-time purchase removes the ads and unlocks fishing maps for 12 regions from Georgia to Maine: creeks, rivers, lakes, public access points, live stream gauges and what's biting, in the same painted style.

AppaMap is for fun and trip-planning inspiration. It is not a navigation tool: carry a real map and guide on the trail. AppaMap is independent and is not affiliated with or endorsed by the Appalachian Trail Conservancy or the National Park Service.

Terms of Use: https://blanservicesllc.com/appamap/terms.html
Privacy Policy: https://blanservicesllc.com/appamap/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Anyone who has hiked the Appalachian Trail, dreams about it, or just loves a good map.",
    highlights: [
      "532 real places: landmarks, shelters, water, gaps and trail towns, each with its own card",
      "A virtual thru-hike at a real thru-hiker's pace, with a joke for every day",
      "Trail Passport stamps, postcards to share and a map that changes with the seasons",
      "Search by name, mile, nearby city, state or park, all with no signal",
      "A one-time purchase removes the ads and adds fishing maps for 12 regions",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'general',
  purchases: {
    model: 'free+iap',
    iap: 'AppaMap is supported by banner ads in the iPhone and Android apps. <b>Remove Ads + Fishing Maps</b> is an optional one-time, non-consumable in-app purchase (US $4.99 at the time of writing) that turns the ads off and unlocks the fishing maps. It is not a subscription. We do not choose or endorse the advertisers; ads are provided by Google AdMob, and a purchase or click on an ad is between you and the advertiser.',
    testing: 'Test builds may show test ads or no ads. The website version shows no ads and does not include the fishing maps.',
  },
  terms: {
    whatItIs: `<p>AppaMap is an illustrated, humorous map of the Appalachian Trail for <b>entertainment and trip-planning inspiration only</b>. Mileages, elevations, water sources, shelter capacities, access points, parking and town services are approximate, simplified and may be out of date. Characters, jokes and stories are fictional. The virtual hike is a game.</p>
<p>The <b>fishing maps</b> (included with Remove Ads + Fishing Maps) show streams, rivers, lakes, highways, public access points, live stream-gauge readings, species, bait and lure suggestions and plain-language regulation summaries for regions along the trail. They are also approximate, simplified, may be incomplete or out of date, and may be wrong. <b>They are not a source of fishing regulations:</b> the official rules of each state's wildlife agency (and of the National Park Service or tribal authorities where they apply) and posted signs always control, and a point or line on the map does not mean land is public or that you may enter it. When you first open the fishing maps you are also asked to accept their own fishing Terms of Use.</p>
<p><b>AppaMap is not a navigation tool.</b> Do not use it to navigate, to find water or shelter, or to make safety decisions. AppaMap is not affiliated with or endorsed by the Appalachian Trail Conservancy, the National Park Service, the U.S. Forest Service or any trail club, and uses no official logos or blazes.</p>`,
    safetyTitle: 'on the trail',
    safety: `<ul><li>Before any hike, check current official sources (the Appalachian Trail Conservancy, the National Park Service, the land manager and local trail clubs) for route, closures, water, weather, permits and regulations.</li>
<li>Carry a real map and compass or a dedicated navigation device, and know how to use them. Tell someone your plan.</li>
<li>Carry enough water, food, clothing and gear for the conditions, and treat all water.</li>
<li>Follow Leave No Trace principles and all regulations, including food-storage and camping rules.</li>
<li>Fishing: carry a valid license, know the rules for the exact water you fish, respect private property, check the weather and stream flow, and wear a life jacket when boating or wading big water.</li></ul>`,
    risks: trailRisk + fishingRisk.replace(' Much of the land along streams in Western North Carolina is private property.', ' Much of the land along mountain streams is private property.'),
    indemnityFocus: 'any hike, fishing, boating or other trip you take',
    thirdParty: '<p>State borders are simplified from Natural Earth (public domain). The trail route is simplified from the NPS Appalachian National Scenic Trail / ATC official route centerline, credited with thanks; those organizations do not endorse the App. The fishing maps use USGS hydrography, elevation (AWS Terrain Tiles, including USGS 3DEP) and live water data (provisional), U.S. Census roads and county borders, and each state wildlife agency\'s published public access data, credited with thanks; those agencies do not endorse the App. The "Directions" button opens Google Maps, a separate service with its own terms.</p>',
  },
  privacy: {
    summary: 'We collect nothing about you, and your passport stamps, virtual hike and settings stay on your device. The iPhone and Android apps show banner ads from Google AdMob, which receives device information to show and measure ads (personalized only if you allow it). Remove Ads + Fishing Maps turns them off. In the fishing maps, your location (only if you tap the location button) stays on your device, and live gauge readings are fetched from the U.S. Geological Survey.',
    collect: '<p>We (BLAN Services) do not receive, store, sell or share any information about you or how you use the App. In the iPhone and Android apps, the advertising and purchase services in section 4 receive information directly.</p>',
    device: '<p>Your Trail Passport stamps, virtual-hike progress, season and unit settings, and in the fishing maps your last region and terms acceptance, are saved on your device.</p>',
    permissions: [
      '<b>Sharing:</b> when you share a postcard, the App hands the image to your device\'s share sheet; where it goes next is your choice.',
      '<b>Location (optional, fishing maps only):</b> only if you tap the location button in the fishing maps and allow it. Your position is used inside the App on your device to draw your dot and list nearby waters and access points. It is not stored after you close the App and is never sent to us or to any third party by the App.',
    ],
    thirdParties: [
      '<b>Advertising (iPhone and Android apps):</b> Google AdMob shows the banner ads. To show, limit and measure ads and prevent fraud it receives your IP address (and the approximate location it implies), device and app information, ad interactions and, only where you allow it, your device\'s advertising ID. See policies.google.com/technologies/ads.',
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us (only for Remove Ads + Fishing Maps), receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS). See revenuecat.com/privacy.',
      '<b>U.S. Geological Survey (fishing maps, live stream gauges):</b> when you open a gauge or a water with a gauge, the App asks USGS Water Services for that gauge\'s latest readings. USGS receives your IP address and the gauge number, like any website visit. See usgs.gov/privacy-policy.',
      '<b>Links out:</b> in the menu, "Support the trail" opens the Appalachian Trail Conservancy\'s own donation page in your browser; the App sends nothing with it, and any donation is made with the ATC, never through the App or us. In the fishing maps, "Directions" opens Google Maps with the access point\'s coordinates (not your location), and some links open state wildlife agency sites or waterdata.usgs.gov. Those sites have their own privacy policies.',
    ],
    ads: '<p><b>Ads and your choices.</b> The iPhone and Android apps show banner ads from Google AdMob. The website version has no ads. On iPhone, ads are personalized only if you tap <i>Allow</i> when the App asks to track; otherwise they are not, and you can change this in Settings &rsaquo; Privacy &amp; Security &rsaquo; Tracking. On Android you can delete or reset your advertising ID in Settings &rsaquo; Privacy &rsaquo; Ads. In the EU, UK and Switzerland the App asks for your consent first, and you can change it from the menu (Ad privacy choices). Ads are never shown to people who buy Remove Ads + Fishing Maps. We do not sell your personal information, and AppaMap is not directed to children.</p>',
  },
};
