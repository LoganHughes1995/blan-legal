const fishingRisk = `<p>Fishing, wading, boating and travel in the mountains are dangerous activities that can cause serious injury, illness or death. Risks include drowning; slipping on wet or mossy rocks; falls from banks, cliffs and waterfalls; sudden high water from rain or dam releases; cold water and hypothermia; heat illness; lightning; hooks and sharp tools; boat and paddle-craft accidents; wildlife (including bears, venomous snakes and ticks that carry disease); contaminated water; getting lost; lack of cell service; delayed rescue; narrow, steep and unpaved roads; and the actions of other people. Stream flows, water temperatures, fishing regulations, stocking, access areas, parking, roads and land ownership change, close or move without notice. Much of the land along streams in Western North Carolina is private property.</p>`;
export { fishingRisk };

// SnagMap is no longer its own app: it is the fishing maps inside AppaMap, opened by AppaMap's paid unlock (owner, Dec 27,
// 2026). These pages stay because the fishing maps link to them; `node build.mjs --copy snagmap ../AppaMap/_fishing`.
// It covers 14 states, so it has its own wording.
const snagRisk = `<p>Fishing, wading, boating and travel in the mountains are dangerous activities that can cause serious injury, illness or death. Risks include drowning; slipping on wet or mossy rocks; falls from banks, cliffs and waterfalls; sudden high water from rain or dam releases; cold water and hypothermia; heat illness; lightning; hooks and sharp tools; boat and paddle-craft accidents; wildlife (including bears, moose, venomous snakes and ticks that carry disease); contaminated water; getting lost; lack of cell service; delayed rescue; narrow, steep and unpaved roads; and the actions of other people. Stream flows, water temperatures, fishing regulations, stocking, access areas, parking, roads and land ownership change, close or move without notice. Much of the land along streams in the regions the App covers is private property.</p>`;

export default {
  slug: 'snagmap',
  effectiveDate: 'December 28, 2026',
  unlisted: 'SnagMap is part of <a href="/appamap/">AppaMap</a> now. Its fishing maps open with Remove Ads + Fishing Maps in the AppaMap app.',
  name: 'SnagMap',
  tagline: 'The funny, semi-accurate fishing maps inside AppaMap, from North Georgia to Maine.',
  audience: 'general',
  purchases: {
    model: 'included',
    label: 'Included with Remove Ads + Fishing Maps in AppaMap',
    iap: 'SnagMap is the fishing maps inside AppaMap. It opens with <b>Remove Ads + Fishing Maps</b>, an optional one-time, non-consumable in-app purchase in AppaMap (US $4.99 at the time of writing; the store shows the price in your currency before you buy). It is not a subscription and SnagMap is not sold separately. Test versions may open it at no charge; that does not entitle anyone to it free in the store versions.',
  },
  terms: {
    whatItIs: `<p>SnagMap is an illustrated, humorous fishing map of mountain regions along the Appalachian Trail, from North Georgia to Maine, for <b>entertainment and trip-planning inspiration only</b>. Stream, lake, highway and trail locations, names, elevations, trout water classifications, access points, parking, species, bait and lure suggestions, regulation summaries and live stream-gauge readings are approximate, simplified, may be incomplete or out of date, and may be wrong. Jokes and stories are fictional.</p>
<p><b>SnagMap is not a navigation tool and not a source of fishing regulations.</b> Do not use it to navigate, to decide whether water is safe to wade or boat, or to decide what is legal. Regulation summaries are plain-language simplifications; the official rules of the state fish and wildlife agency for the water you fish (and of the National Park Service, tribal nations, the U.S. Forest Service, utilities or other land managers where they apply) and posted signs always control. Waters on a state line may need more than one state's license. A point or line on the map does not mean land is public or that you have permission to enter it. SnagMap is not affiliated with or endorsed by any state fish and wildlife agency, the U.S. Geological Survey, the U.S. Census Bureau, the National Park Service, the Appalachian Trail Conservancy, the U.S. Forest Service or any other agency.</p>`,
    safetyTitle: 'on the water',
    safety: `<ul><li>Before any trip, check current official sources (the state wildlife agency linked in the App, the land manager, posted signs and an up-to-date map) for regulations, seasons, licenses, access, closures and directions.</li>
<li>Carry a valid fishing license for the state you fish, plus any required trout or other privileges. Know the rules for the exact water you fish.</li>
<li>Respect private property. Get permission before crossing or fishing from private land.</li>
<li>Check the weather and stream flow, watch for rising water and dam-release schedules, and wear a life jacket when boating or wading big water.</li>
<li>Tell someone your plan, and do not count on cell service.</li></ul>`,
    risks: snagRisk,
    indemnityFocus: 'any fishing, boating or other trip you take',
    thirdParty: '<p>Public access points come from the open data of each state\'s fish and wildlife or natural resource agency (Georgia, North Carolina, Tennessee, Virginia, West Virginia, Maryland, Pennsylvania, New Jersey, New York, Connecticut, Massachusetts, Vermont, New Hampshire and Maine). North Carolina trout water classifications come from the North Carolina Wildlife Resources Commission. Rivers and lakes come from the USGS National Hydrography Dataset, summit names from USGS GNIS, elevation from AWS Terrain Tiles (including USGS 3DEP data), county borders, towns and highways from the U.S. Census Bureau, the Appalachian Trail line from the National Park Service, and live stream flow and temperature from USGS Water Data (provisional). They are credited with thanks; none of them endorse the App. The "Directions" button opens Google Maps, a separate service with its own terms.</p>',
  },
  privacy: {
    summary: 'We collect nothing about you. If you tap the location button, your location is used on your device to show where you are and what is nearby; it is never sent to us. Live gauge readings are fetched from the U.S. Geological Survey.',
    collect: '<p>We (BLAN Services) do not receive, store, sell or share any information about you or how you use the App.</p>',
    device: '<p>Your acceptance of these terms and the last region you viewed are saved on your device. Nothing else about you is stored.</p>',
    permissions: [
      '<b>Location (optional):</b> only if you tap the location button and allow it. Your position is used inside the App on your device to draw your dot, suggest the matching region and list nearby waters and access points. It is not stored after you close the App and is never sent to us or to any third party by the App.',
    ],
    thirdParties: [
      '<b>U.S. Geological Survey (live stream gauges):</b> when you open a gauge or a water with a gauge, the App asks USGS Water Services for that gauge\'s latest readings. USGS receives your IP address and the gauge number, like any website visit. See usgs.gov/privacy-policy.',
      '<b>Links out:</b> "Directions" opens Google Maps with the access point\'s coordinates (not your location), and some links open state wildlife agency sites or waterdata.usgs.gov. Those sites have their own privacy policies.',
    ],
  },
};
